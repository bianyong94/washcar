# 极速洗车素材说明

跑车及其轮组改编自 vicent091036 的 [Ferrari 458 Italia](https://threejs.org/examples/webgl_materials_car.html)，依 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 使用。模型经过格式转换、量化、几何与材质调整。原始模型由 [Three.js 示例](https://github.com/mrdoob/three.js/blob/dev/examples/models/gltf/ferrari.glb) 分发。

其余车身由程序化几何体生成，参考现实车型的车长、轴距、车顶线条和前脸。47 款车身使用独立轮廓参数并共享曲面、车灯和内外饰生成逻辑，轮胎与轮毂按车类和轮辐样式生成，属于简化游戏模型。出租、救援等为对应车型的用途改装。车型名称用于指代参考对象。

洗车房、户外背景、手持及护理工具使用图像生成工具制作。水、泥与泡沫采用实时材质、粒子和表面采样模拟。声音由 Web Audio 实时合成。
