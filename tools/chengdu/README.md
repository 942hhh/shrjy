# 游戏地图许可

道路、步道、车站、河湖、地表和建筑数据库包含 © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) 的数据，衍生地图数据库按 [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) 提供。道路和水系经过裁剪、投影、简化与连接调整。建筑的署名和许可见[建筑轮廓与高度](footprints.md)。游戏场景仅供游玩。

## 读取游戏内的衍生数据

用 Node.js 22 或更新版本在工程目录运行下列命令。解码器读取已随游戏提供的数据。请为输出选择新的文件名。

```sh
node tools/chengdu/extract.mjs "dist/守护软件园.html" roads.json
node tools/chengdu/extract.mjs src/chengdu-map/pidu-data.js pidu.json
node tools/chengdu/extract.mjs src/chengdu-map/qingshui-water.js qingshui.json
node tools/chengdu/extract.mjs src/chengdu-map/pidu-ground.js pidu-ground.json
node tools/chengdu/extract.mjs src/chengdu-map/urban-ground.js urban-ground.json
node tools/chengdu/extract.mjs src/chengdu-map/lake-data.js lakes.json
```

地表使用分级网格表达草地、田地、林木和铺砌区域，较细的网格覆盖粗网格中的中心留白。游戏坐标以米为单位，X 朝东，Z 朝南。桥面、坡道和地下通路经过游戏化调整。

## 地形署名

龙泉山地形使用 [Copernicus DEM GLO-30](https://dataspace.copernicus.eu/explore-data/data-collections/copernicus-contributing-missions/collections-description/COP-DEM)，经过重采样和高度调整。

produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA, all rights reserved.
