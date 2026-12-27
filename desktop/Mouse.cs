using System;
using System.Drawing;
using System.Globalization;
using System.Runtime.InteropServices;
using System.Windows.Forms;

namespace ChengduPark {
    internal sealed partial class Game {
        // Keep clicks and wheel events in WebView2. Only physical relative
        // movement comes through this path, never a cursor warp or screen X/Y.
        [StructLayout(LayoutKind.Sequential)]
        struct Device {public ushort Page,Usage;public uint Flags;public IntPtr Target;}
        [StructLayout(LayoutKind.Sequential)]
        struct Header {public uint Type,Size;public IntPtr Device,Param;}
        [StructLayout(LayoutKind.Sequential)]
        struct RawMouse {
            public Header Header;
            public ushort Flags;
            public uint Buttons,RawButtons;
            public int X,Y;
            public uint Extra;
        }
        [StructLayout(LayoutKind.Sequential)]
        struct Clip {public int Left,Top,Right,Bottom;}
        [DllImport("user32.dll")] static extern IntPtr GetForegroundWindow();
        [DllImport("user32.dll")] static extern bool ClipCursor(ref Clip box);
        [DllImport("user32.dll")] static extern bool ClipCursor(IntPtr clear);
        [DllImport("user32.dll")] static extern bool GetClipCursor(out Clip box);
        [DllImport("user32.dll")] static extern bool RegisterRawInputDevices(ref Device device,uint count,uint size);
        [DllImport("user32.dll")] static extern uint GetRawInputData(IntPtr data,uint type,out RawMouse packet,ref uint size,uint header);
        static readonly uint PacketSize=(uint)Marshal.SizeOf(typeof(RawMouse)),HeaderSize=(uint)Marshal.SizeOf(typeof(Header));
        readonly Timer mouseWatch=new Timer{Interval=200};
        int mouseToken,mouseAlive,mouseX,mouseY;
        bool mousePending,mouseClipped;
        Clip mouseClip;

        bool Foreground() {
            return !closing && Visible && WindowState!=FormWindowState.Minimized && IsHandleCreated && GetForegroundWindow()==Handle;
        }
        bool MouseDevice(bool enable) {
            // Keyboard focus is in a different process (the WebView2 child).
            // Register only while playing in the foreground, discard late
            // packets on focus loss, and unregister before leaving the game.
            const uint InputSink=0x100,Remove=1;
            var d=new Device{Page=1,Usage=2,Flags=enable?InputSink:Remove,Target=enable?Handle:IntPtr.Zero};
            return RegisterRawInputDevices(ref d,1,(uint)Marshal.SizeOf(typeof(Device)));
        }
        static bool SameClip(Clip a,Clip b) {
            return a.Left==b.Left && a.Top==b.Top && a.Right==b.Right && a.Bottom==b.Bottom;
        }
        void MouseReply(string value) {
            // A browser process can disappear between WM_INPUT and delivery.
            try {Send(value);}
            catch(InvalidOperationException){ReleaseMouse(false);}
            catch(COMException){ReleaseMouse(false);}
        }
        bool CenterMouse() {
            if(!Foreground() || ClientSize.Width<2 || ClientSize.Height<2)return false;
            var p=PointToScreen(new Point(ClientSize.Width/2,ClientSize.Height/2));
            if(!Screen.FromPoint(p).Bounds.Contains(p))return false;
            var box=new Clip{Left=p.X,Top=p.Y,Right=p.X+1,Bottom=p.Y+1};
            Clip current;
            if(mouseClipped && SameClip(box,mouseClip) && GetClipCursor(out current) && SameClip(current,box))return true;
            if(!ClipCursor(ref box))return false;
            mouseClip=box;mouseClipped=true;
            return GetClipCursor(out current) && SameClip(current,box) && Foreground();
        }
        void ReleaseMouse(bool notify) {
            int token=mouseToken;
            if(token==0)return;
            mouseToken=mouseX=mouseY=0;mousePending=false;mouseWatch.Stop();
            if(mouseClipped) {
                // Another foreground program may already own a new rectangle.
                Clip current;
                if(!GetClipCursor(out current) || SameClip(current,mouseClip))ClipCursor(IntPtr.Zero);
                mouseClipped=false;
            }
            if(!diagnostic)MouseDevice(false);
            if(notify)MouseReply("mouse:lost:"+token);
        }
        void CheckMouse() {
            // Also free the system cursor if the renderer stalls or disappears.
            if(mouseToken!=0 && (unchecked((uint)(Environment.TickCount-mouseAlive))>4000 ||
                WindowState==FormWindowState.Minimized || (!diagnostic && !CenterMouse())))ReleaseMouse(true);
        }
        void TakeMouse(int token) {
            ReleaseMouse(false);
            bool allowed=false;
#if TEST_HOST
            if(diagnostic)allowed=simulateMouse;
#endif
            if(!diagnostic)allowed=Foreground() && MouseDevice(true);
            if(allowed) {
                mouseToken=token;mouseAlive=Environment.TickCount;
                if(diagnostic || CenterMouse()){
                    mouseWatch.Start();MouseReply("mouse:held:"+token);return;
                }
                ReleaseMouse(false);
            }
            MouseReply("mouse:denied:"+token);
        }
        void MouseMessage(string value) {
            var parts=value.Split(':');
#if TEST_HOST
            if(diagnostic && parts.Length>=2 && parts[1]=="test"){TestMouse(parts);return;}
#endif
            int token;
            if(parts.Length!=3 || !Int32.TryParse(parts[2],NumberStyles.None,CultureInfo.InvariantCulture,out token) || token<=0)return;
            if(parts[1]=="take"){TakeMouse(token);return;}
            if(token!=mouseToken)return;
            if(parts[1]=="free")ReleaseMouse(false);
            else if(parts[1]=="pulse")mouseAlive=Environment.TickCount;
            else if(parts[1]=="ack"){mousePending=false;FlushMouse();}
        }
        void FlushMouse() {
            // One in-flight packet bounds the WebView queue on high-polling
            // mice. Sum unconsumed deltas, with no speed cap or interpolation.
            if(mousePending || mouseToken==0 || (mouseX==0 && mouseY==0))return;
            if(!diagnostic && !Foreground()){ReleaseMouse(true);return;}
            mousePending=true;
            MouseReply(String.Format(CultureInfo.InvariantCulture,"mouse:move:{0}:{1}:{2}",mouseToken,mouseX,mouseY));
            mouseX=mouseY=0;
        }
        void MouseMotion(RawMouse packet) {
            const int MouseAbsolute=1;
            if(mouseToken==0 || packet.Header.Type!=0 || (packet.Flags&MouseAbsolute)!=0)return;
            mouseX+=packet.X;mouseY+=packet.Y;FlushMouse();
        }
        protected override void WndProc(ref Message m) {
            const int Input=0xff;
            const uint ReadInput=0x10000003;
            if(m.Msg==Input && mouseToken!=0 && !diagnostic) {
                if(!Foreground())ReleaseMouse(true);
                else {
                    RawMouse packet;
                    uint size=PacketSize;
                    if(GetRawInputData(m.LParam,ReadInput,out packet,ref size,HeaderSize)==PacketSize)MouseMotion(packet);
                }
            }
            base.WndProc(ref m);
        }
#if TEST_HOST
        // The loopback-only build exercises the same delivery and release
        // path without registering a device or touching the desktop cursor.
        bool simulateMouse;
        void TestMouse(string[] parts){
            if(parts.Length<3)return;
            if(parts[2]=="enable")simulateMouse=true;
            else if(parts[2]=="disable"){simulateMouse=false;ReleaseMouse(true);}
            else if(parts[2]=="lost")ReleaseMouse(true);
            else if(parts[2]=="expire"){mouseAlive=unchecked(Environment.TickCount-5000);CheckMouse();}
            else if(parts.Length==5 && (parts[2]=="move" || parts[2]=="absolute")){
                int x,y;
                if(Int32.TryParse(parts[3],out x) && Int32.TryParse(parts[4],out y))
                    MouseMotion(new RawMouse{Flags=(ushort)(parts[2]=="absolute"?1:0),X=x,Y=y});
            }
        }
#endif
    }
}
