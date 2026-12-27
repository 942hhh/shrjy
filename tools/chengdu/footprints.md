# 建筑轮廓与高度

游戏的建筑数据库包含 © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) 的作品，衍生数据库按 [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) 共享。补充轮廓包含 [Overture Maps Foundation](https://docs.overturemaps.org/attribution/) Buildings 中的下列作品。补充数据遵循 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)，已裁剪、投影、简化、匹配与估高。

- Qian Shi、Jiajun Zhu、Zhengyu Liu、Haonan Guo、Mengxi Liu、Zihong Liu、Xiaoping Liu（2023），[A first high-quality vector data of buildings in East Asian countries based on a comprehensive large-scale mapping framework](https://doi.org/10.5281/zenodo.8174931)。
- Wanben Wu（2023），[CNBH-10 m](https://doi.org/10.5281/zenodo.7923866)。
- Yecheng Zhang、Huimin Zhao、Ying Long（2025），[CMAB v2](https://doi.org/10.6084/m9.figshare.27992417.v2)。
- Yue Zheng、Xucai Zhang、Geng Liu、Yangzi Che、Youli Zeng、Yan Yi、Caigang Zhuang、Xiaoping Liu（2026），[CBMF v2](https://doi.org/10.5281/zenodo.18595960)。高度字段源自 [3D-gloBFP](https://doi.org/10.5281/zenodo.11397014)。

在工程目录运行以下命令，读取随游戏提供的衍生建筑数据。输出为 GeoJSON，使用新路径以避免覆盖。

```sh
node tools/chengdu/footprints_extract.mjs --all all-buildings.geojson
```

输出包含完整游戏楼群。标为 `game block proxy` 的是简化后的游戏楼体，采用旋转方盒或少量墙段。位置、开间、朝向和层数经过道路退让、通行与风格适配。游戏内楼高和轮廓仅供游玩，不能用作建筑测量结果。[路网与地形许可](README.md)
