# 豆包角色来源

正面造型依据项目内提供的 `docs/brand/ref/doubao-official-crop.jpg`。原图仅裁切用于验收对比，不进入游戏。原图与品牌形象权益归相应权利人所有。

本轮沿用项目自有的骨架、动作和参数化模型生成器。发型、衣物褶皱、绒毛、流苏、明线和鞋底由 Blender 4.5.9 后台 Python 脚本生成。离线纹理由 `tools/blender/doubao-character/bake.py` 使用 NumPy 和 Pillow 生成。silk、fleece、rib、stitch、twill、yarn、hide、rubber 八张 WebP 均为本项目的程序化材质。未引入第三方模型、动作、CC0 贴图或外部下载素材。

运行时使用工程已有的 three.js、GLTFLoader 和 WebGL2。发丝反射采用基于 Kajiya–Kay 模型的双高光近似，代码为本地实现。
