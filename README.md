# 光伏太阳能板缺陷检测系统

## 项目简介

本项目是一个基于深度学习的光伏太阳能板缺陷检测系统，支持多种图像类型（可见光、电致发光EL、红外热成像）的缺陷检测和分割任务。系统采用 YOLOv11 模型，提供跨平台部署能力，支持 Windows 桌面应用、移动端应用和远程推理服务。

## 主要功能

- **多图像类型支持**: 可见光、EL、热成像图像检测
- **多任务支持**: 目标检测和语义分割
- **跨平台部署**: Windows 桌面、移动端、远程服务
- **实时检测**: 支持图像、视频、摄像头实时检测
- **模型训练**: 支持自定义数据集训练
- **许可证管理**: 商业化许可证验证和管理

## 技术栈

- **深度学习框架**: PyTorch, YOLOv11
- **推理引擎**: ONNX Runtime, TensorRT, TensorFlow Lite
- **桌面应用**: PySide6 (Qt6)
- **移动应用**: Flutter
- **远程服务**: FastAPI, gRPC, WebSocket
- **容器化**: Docker, Kubernetes

## 目录结构

```
项目根目录/
│
├── 📁 core/                      # 核心业务逻辑层（跨平台通用）
│   ├── 📁 inference/             # 推理引擎模块
│   ├── 📁 model/                 # 模型管理模块
│   ├── 📁 postprocessing/        # 后处理模块
│   ├── 📁 preprocessing/         # 图像预处理模块
│   └── 📁 utils/                 # 通用工具模块
│
├── 📁 platforms/                 # 平台适配层（表现层）
│   │
│   ├── 📁 windows/               # Windows 桌面应用
│   │   ├── 📁 app/               # 应用逻辑
│   │   ├── 📁 resources/         # 资源文件
│   │   │   ├── 📁 fonts/         # 字体
│   │   │   ├── 📁 icons/         # 图标
│   │   │   └── 📁 images/        # 图片
│   │   └── 📁 ui/                # UI 界面模块
│   │       ├── 📁 components/    # UI 组件库
│   │       └── 📁 styles/        # 样式文件
│   │
│   ├── 📁 mobile/                # 移动端应用
│   │   ├── 📁 flutter_app/       # Flutter 应用
│   │   │   └── 📁 lib/           # Flutter 源码
│   │   │       ├── 📁 models/    # 数据模型
│   │   │       ├── 📁 screens/   # 页面
│   │   │       ├── 📁 services/  # 服务
│   │   │       ├── 📁 themes/    # 主题
│   │   │       └── 📁 widgets/   # 组件
│   │   │
│   │   └── 📁 python_backend/    # Python 后端（可选）
│   │
│   └── 📁 web/                   # Web 应用（可选）
│   │   ├── 📁 backend/           # 后端
│   │   │   └── 📁 routes/        # 路由
│   │   └
│   │   └── 📁 frontend/          # 前端
│   │       └── 📁 src/
│   │           ├── 📁 components/ # 组件
│   │           ├── 📁 pages/     # 页面
│   │           └── 📁 services/  # 服务
│
├── 📁 services/                  # 远程服务层
│   │
│   ├── 📁 api/                   # REST API 服务
│   │   ├── 📁 middleware/        # 中间件
│   │   ├── 📁 routes/            # API 路由
│   │   └── 📁 schemas/           # 数据模型
│   │
│   ├── 📁 grpc/                  # gRPC 服务
│   │   └── 📁 proto/             # Protobuf 定义
│   │
│   └── 📁 websocket/             # WebSocket 服务
│
├── 📁 deployment/                # 部署配置
│   ├── 📁 docker/                # Docker 配置
│   ├── 📁 k8s/                   # Kubernetes 配置
│   └── 📁 scripts/               # 部署脚本
│
├── 📁 config/                    # 配置文件目录
│
├── 📁 data/                      # 数据目录
│   ├── 📁 cache/                 # 缓存数据
│   ├── 📁 datasets/              # 数据集
│   ├── 📁 models/                # 模型文件
│   ├── 📁 temp/                  # 临时文件
│   └── 📁 utils_data/            # 数据处理工具
│
├── 📁 tests/                     # 测试目录
│   ├── 📁 e2e/                   # 端到端测试
│   ├── 📁 integration/           # 集成测试
│   └── 📁 unit/                  # 单元测试
│   │   ├── 📁 postprocessing/    # 后处理测试
│   │   └── 📁 preprocessing/     # 预处理测试
│
├── 📁 docs/                      # 文档目录
│   ├── 📁 api/                   # API 文档
│   ├── 📁 decisions/             # 决策记录
│   ├── 📁 guides/                # 使用指南
│   ├── 📁 research/              # 调研报告
│   ├── 📁 standards/             # 规范文档
│   └ DIRECTORY_STRUCTURE.md      # 目录结构详细说明
│
├── 📁 scripts/                   # 工具脚本目录
│
├── 📁 src/                       # 原有源码目录（待迁移）
│   ├── 📁 locales/               # 多语言配置
│   ├── api_server.py             # Flask API 服务
│   ├── auth.py                   # 认证模块
│   ├── check_license.py          # 许可证验证
│   ├── chinese_name_list.py      # 中文名称列表
│   ├── generate_license.py       # 许可证生成
│   ├── image_optimizer.py        # 图像优化
│   ├── license_features.py       # 许可证功能
│   ├── log.py                    # 日志模块
│   ├── model.py                  # YOLO 模型封装
│   ├── naming_config.py          # 命名配置
│   ├── streamlit_config.py       # Streamlit 配置
│   ├── train_det.py              # 检测模型训练
│   ├── train_interface.py        # 训练接口
│   ├── train_seg.py              # 分割模型训练
│   ├── ui.py                     # Streamlit UI
│   ├── ui_style.py               # UI 样式
│   ├── utils.py                  # 工具函数
│   └── web.py                    # Web UI 类
│
├── 📁 ultralytics/               # YOLO 模型库
│   ├── 📁 cfg/                   # 配置文件
│   │   ├── 📁 models/            # 模型配置
│   │   │   ├── 📁 v10/           # YOLOv10 配置
│   │   │   ├── 📁 v11/           # YOLOv11 配置
│   │   │   ├── 📁 v3/            # YOLOv3 配置
│   │   │   ├── 📁 v5/            # YOLOv5 配置
│   │   │   ├── 📁 v6/            # YOLOv6 配置
│   │   │   ├── 📁 v8/            # YOLOv8 配置
│   │   │   ├── 📁 v9/            # YOLOv9 配置
│   │   │   └── README.md         # 模型配置说明
│   │   ├── 📁 solutions/         # 解决方案配置
│   │   ├── 📁 trackers/          # 跟踪器配置
│   │   ├── __init__.py
│   │   └ default.yaml            # 默认配置
│   │
│   ├── 📁 data/                  # 数据处理
│   │   ├── 📁 explorer/          # 数据探索
│   │   │   ├── 📁 gui/           # GUI 界面
│   │   │   ├── explorer.py      # 数据探索器
│   │   │   ├── utils.py         # 工具函数
│   │   │   └── __init__.py
│   │   ├── 📁 scripts/           # 数据脚本
│   │   ├── annotator.py         # 标注工具
│   │   ├── augment.py           # 数据增强
│   │   ├── base.py               # 基础类
│   │   ├── build.py              # 数据构建
│   │   ├── converter.py          # 数据转换
│   │   ├── dataset.py            # 数据集类
│   │   ├── loaders.py            # 数据加载器
│   │   ├── split_dota.py         # DOTA 数据集分割
│   │   ├── utils.py              # 工具函数
│   │   └── __init__.py
│   │
│   ├── 📁 engine/                # 核心引擎
│   │   ├── exporter.py           # 模型导出
│   │   ├── model.py              # 模型基类
│   │   ├── predictor.py          # 预测器
│   │   ├── results.py            # 结果类
│   │   ├── trainer.py            # 训练器
│   │   ├── tuner.py              # 超参数调优
│   │   ├── validator.py          # 验证器
│   │   └── __init__.py
│   │
│   ├── 📁 hub/                   # Ultralytics Hub
│   │   ├── 📁 google/            # Google 集成
│   │   ├── auth.py               # 认证
│   │   ├── session.py            # 会话管理
│   │   ├── utils.py              # 工具函数
│   │   └── __init__.py
│   │
│   ├── 📁 models/                # 模型实现
│   │   ├── 📁 fastsam/           # FastSAM 模型
│   │   ├── 📁 nas/               # NAS 模型
│   │   ├── 📁 rtdetr/            # RT-DETR 模型
│   │   ├── 📁 sam/               # SAM 模型
│   │   │   ├── 📁 modules/       # SAM 模块
│   │   │   ├── amg.py            # AMG 工具
│   │   │   ├── build.py          # 模型构建
│   │   │   ├── model.py          # 模型类
│   │   │   ├── predict.py        # 预测
│   │   │   └── __init__.py
│   │   ├── 📁 utils/             # 模型工具
│   │   ├── 📁 yolo/              # YOLO 模型
│   │   │   ├── 📁 classify/      # 分类任务
│   │   │   ├── 📁 detect/        # 检测任务
│   │   │   └── __init__.py
│   │   └── __init__.py
│   │
│   ├── 📁 nn/                    # 神经网络模块
│   │   ├── 📁 modules/           # 网络模块
│   │   │   ├── 📁 block.py       # 基础块
│   │   │   ├── 📁 conv.py        # 卷积层
│   │   │   ├── 📁 head.py        # 检测头
│   │   │   ├── 📁 transformer.py # Transformer 模块
│   │   │   ├── 📁 utils.py       # 工具函数
│   │   │   └── __init__.py
│   │   ├── 📁 extra_modules/     # 扩展模块
│   │   │   ├── 📁 modules/       # 扩展模块实现
│   │   │   ├── activation.py     # 激活函数
│   │   │   ├── block.py          # 扩展块
│   │   │   ├── conv.py           # 扩展卷积
│   │   │   ├── head.py           # 扩展检测头
│   │   │   ├── transformer.py    # 扩展 Transformer
│   │   │   ├── utils.py          # 工具函数
│   │   │   └ __init__.py
│   │   ├── autobackend.py        # 自动后端
│   │   ├── autodecoder.py        # 自动解码器
│   │   ├── tasks.py              # 任务定义
│   │   └ __init__.py
│   │
│   ├── 📁 solutions/             # 解决方案
│   │   ├── ai_gym.py             # AI 健身
│   │   ├── analytics.py          # 分析工具
│   │   ├── distance_calculation.py # 距离计算
│   │   ├── heatmap.py            # 热力图
│   │   ├── object_counter.py     # 目标计数
│   │   ├── parking_management.py # 停车管理
│   │   ├── queue_management.py   # 队列管理
│   │   ├── solutions.py          # 解决方案基类
│   │   ├── speed_estimation.py   # 速度估计
│   │   ├── streamlit_inference.py # Streamlit 推理
│   │   └ __init__.py
│   │
│   ├── 📁 trackers/              # 目标跟踪
│   │   ├── 📁 utils/             # 跟踪工具
│   │   │   ├── gmc.py            # GMC
│   │   │   ├── kalman_filter.py  # 卡尔曼滤波
│   │   │   ├── matching.py       # 匹配算法
│   │   │   └ __init__.py
│   │   ├── basetrack.py          # 基础跟踪
│   │   ├── bot_sort.py           # BoT-SORT
│   │   ├── byte_tracker.py       # ByteTrack
│   │   ├── README.md             # 跟踪器说明
│   │   ├── track.py              # 跟踪类
│   │   └ __init__.py
│   │
│   ├── 📁 utils/                 # 工具函数
│   │   ├── 📁 callbacks/         # 回调函数
│   │   │   ├── base.py           # 基础回调
│   │   │   ├── clearml.py        # ClearML
│   │   │   ├── comet.py          # Comet
│   │   │   ├── dvc.py            # DVC
│   │   │   ├── hub.py            # Hub
│   │   │   ├── mlflow.py         # MLflow
│   │   │   ├── neptune.py        # Neptune
│   │   │   ├── raytune.py        # Ray Tune
│   │   │   ├── tensorboard.py    # TensorBoard
│   │   │   ├── wb.py             # Weights & Biases
│   │   │   └ __init__.py
│   │   ├── atss.py               # ATSS
│   │   ├── autobatch.py          # 自动批处理
│   │   ├── benchmarks.py         # 性能基准
│   │   ├── checks.py             # 检查工具
│   │   ├── dist.py               # 分布式训练
│   │   ├── downloads.py          # 下载工具
│   │   ├── errors.py             # 错误定义
│   │   ├── files.py              # 文件工具
│   │   ├── instance.py           # 实例工具
│   │   ├── loss.py               # 损失函数
│   │   ├── metrics.py            # 评估指标
│   │   ├── ops.py                # 操作工具
│   │   ├── patches.py            # 补丁
│   │   ├── plotting.py           # 绘图工具
│   │   ├── tal.py                # TAL
│   │   ├── torch_utils.py        # PyTorch 工具
│   │   ├── triton.py             # Triton
│   │   ├── tuner.py              # 超参数调优
│   │   └ __init__.py
│   │
│   ├── 📁 weights/               # 预训练权重
│   │   ├── yolo11n-seg.pt        # YOLOv11n 分割
│   │   ├── yolo11n.pt            # YOLOv11n 检测
│   │   ├── yolo11s-el.pt         # YOLOv11s EL
│   │   ├── yolo11s-seg.pt        # YOLOv11s 分割
│   │   ├── yolo11s-thermo-hui.pt # YOLOv11s 热成像
│   │   ├── yolo11s-thermo-seg.pt # YOLOv11s 热成像分割
│   │   ├── yolo11s-thermo.pt     # YOLOv11s 热成像检测
│   │   ├── yolo11s-visible-seg.pt # YOLOv11s 可见光分割
│   │   ├── yolo11s-visible.pt    # YOLOv11s 可见光检测
│   │   ├── yolo11s.pt            # YOLOv11s 检测
│   │   ├── yolov8l-seg.pt        # YOLOv8l 分割
│   │   ├── yolov8n.pt            # YOLOv8n 检测
│   │   ├── yolov8s-seg.pt        # YOLOv8s 分割
│   │   └ yolov8s.pt              # YOLOv8s 检测
│   │
│   └ __init__.py                 # 包初始化
│
├── 📁 weights/                   # 模型权重文件（原有）
│   └── [与 ultralytics/weights/ 相同]
│
├── 📁 demo_test/                 # 演示测试脚本
│   ├── demo_test_camera.py       # 摄像头测试
│   ├── demo_test_contour.py      # 轮廓测试
│   ├── demo_test_gps_parsing.py  # GPS 解析测试
│   ├── demo_test_image.py        # 图像测试
│   └ demo_test_video.py          # 视频测试
│
├── 📁 example/                   # 示例数据
│   ├── 📁 EL/                    # EL 图像
│   │   └── 📁 image/
│   ├── 📁 Thermo/                # 热成像图像
│   │   ├── 📁 image/
│   │   └ 📁 video/
│   └── 📁 Visible/               # 可见光图像
│       └ 📁 image/
│
├── 📁 fonts/                     # 字体文件
│   └ Arial.ttf                   # Arial 字体
│
├── 📁 icon/                      # 图标文件
│   ├── icon.jpg                  # 应用图标
│   ├── ini.jpg                   # 初始化图标
│   └ logo.jpg                    # Logo 图标
│
├── 📁 backup/                    # 原有项目备份
│   └── [完整的项目备份]
│
├── 📁 .github/                   # GitHub 配置
│   ├── 📁 ISSUE_TEMPLATE/        # Issue 模板
│   │   ├── bug_report.md         # Bug 报告模板
│   │   └ feature_request.md     # 功能请求模板
│   ├── 📁 workflows/             # GitHub Actions
│   │   ├── docker-image.yml      # Docker 构建
│   │   ├── fast-check.yml        # 快速检查
│   │   ├── python-test.yml       # Python 测试
│   │   └ release.yml             # 发布流程
│   └ dependabot.yml              # Dependabot 配置
│
├── 📁 .vscode/                   # VS Code 配置
│   └ settings.json               # 编辑器设置
│
├── 📄 main.py                    # 项目主入口
├── 📄 build_exe.py               # PyInstaller 打包脚本
├── 📄 git_info.py                # Git 信息收集
├── 📄 collect_git_info.py        # Git 信息收集脚本
├── 📄 dev.ps1                    # Windows 开发脚本
├── 📄 start_services.bat         # Windows 服务启动
├── 📄 start_services.sh          # Linux 服务启动
├── 📄 install_system_deps.sh     # 系统依赖安装
├── 📄 mediamtx.yml               # MediaMTX 配置
│
├── 📄 requirements.txt           # Python 依赖
├── 📄 requirements-dev.txt       # 开发依赖
├── 📄 setup.cfg                  # 安装配置
├── 📄 Dockerfile                 # Docker 配置
├── 📄 docker-compose.yml         # Docker Compose
├── 📄 Makefile                   # Make 构建脚本
│
├── 📄 .env.example               # 环境变量示例
├── 📄 .gitignore                 # Git 忽略配置
├── 📄 .flake8                    # Flake8 配置
├── 📄 .pre-commit-config.yaml    # Pre-commit 配置
├── 📄 pytest.ini                 # Pytest 配置
├── 📄 mypy.ini                   # Mypy 配置
│
├── 📄 LICENSE                    # 许可证
├── 📄 CHANGELOG.md               # 变更日志
├── 📄 CONTRIBUTING.md            # 贡献指南
├── 📄 User_Manual.md             # 用户手册
├── 📄 AGENTS.md                  # AI Agent 指南
├── 📄 ARCHITECTURE.md            # 系统架构设计
├── 📄 REFACTORING_PLAN.md        # 项目重构规划
├── 📄 REFACTORING_README.md      # 重构启动指南
└
└── 📄 README.md                  # 本文件
```

## 快速开始

### 环境准备

```bash
# 创建虚拟环境
conda create -n pv_detection python=3.10 -y
conda activate pv_detection

# 安装依赖
pip install -r requirements.txt
```

### 运行检测

```bash
# Streamlit UI 模式
python main.py --run-mode=streamlit

# API 服务模式
python main.py --run-mode=api
```

### 模型训练

```bash
# 检测模型训练
python src/train_interface.py --task Detection --data_name my_dataset --epochs 100

# 分割模型训练
python src/train_interface.py --task Segmentation --data_name my_dataset --epochs 100
```

## 项目重构

本项目正在进行架构重构，目标是实现：

1. **跨平台本地部署**: Windows 桌面应用、移动端应用
2. **远程推理服务**: REST API、gRPC、WebSocket
3. **统一接口规范**: 本地与远程服务接口一致

详细规划请参考：
- [REFACTORING_PLAN.md](REFACTORING_PLAN.md) - 重构总体规划
- [ARCHITECTURE.md](ARCHITECTURE.md) - 系统架构设计
- [docs/DIRECTORY_STRUCTURE.md](docs/DIRECTORY_STRUCTURE.md) - 目录结构详细说明

## 开发指南

### 代码规范

- 遵循 PEP 8 编码规范
- 使用类型注解
- 编写文档字符串
- 单元测试覆盖率 > 85%

### 提交规范

```bash
# 安装开发依赖
pip install -r requirements-dev.txt

# 运行代码检查
flake8 src
mypy src

# 运行测试
pytest tests/ --cov=src
```

## 许可证

本项目采用 MIT 许可证，详见 [LICENSE](LICENSE) 文件。

## 致谢

- 模型训练和检测基于 [Ultralytics YOLO](https://github.com/ultralytics/ultralytics)
- 数据集来源: [EL Crack Dataset](https://pan.baidu.com/s/11_Qj8LsRqgpXz4PLqeiE0w?pwd=d1dj)

## 联系方式

如有问题或建议，请提交 Issue 或联系项目维护者。

---

**最后更新**: 2026-06-01  
**维护者**: 项目团队