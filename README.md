# Scene Logic Annotator

> Cocos Creator 3.8.x 扩展 — 为场景节点添加逻辑注释，一键导出为 AI 编程提示词

## 功能简介

这个扩展允许你在 Cocos Creator 编辑器的场景节点树上，为每个节点添加逻辑注释（用途描述、实现逻辑、注意事项、优先级），然后一键导出为 AI 可读的结构化文本（Markdown / JSON / AI Prompt），方便提交给编程智能体。

### 核心功能

- 📝 **LogicNote 组件** — 挂载到任意节点，记录用途、逻辑、备注、优先级
- 🌲 **场景树可视化** — 面板中展示完整节点层级，带注解标记
- 📋 **一键复制** — 导出内容直接复制到剪贴板
- 💾 **文件导出** — 保存为 .md / .json 文件
- 🤖 **AI Prompt 格式** — 专门为 AI 编程助手优化的输出格式

## 安装

### 方法一：项目级安装

将 `scene-logic-annotator` 文件夹复制到你的 Cocos Creator 项目的 `extensions/` 目录下：

```
your-project/
├── assets/
├── extensions/
│   └── scene-logic-annotator/    ← 放这里
│       ├── package.json
│       ├── dist/
│       ├── static/
│       └── ...
└── ...
```

### 方法二：全局安装

将文件夹复制到 Cocos Creator 全局扩展目录：

- **Windows:** `%USERPROFILE%\.CocosCreator\extensions\`
- **macOS:** `~/.CocosCreator/extensions/`

### 方法三：开发模式（推荐开发者）

1. 克隆/复制此扩展到任意目录
2. 在 Cocos Creator 中打开 **偏好设置 → 扩展管理器**
3. 点击 **导入** 按钮，选择 `scene-logic-annotator` 文件夹
4. 或者使用 **开发模式** 直接指向源码目录

## 使用步骤

### 1. 添加 LogicNote 组件到项目

在 Cocos Creator 的 **资源管理器** 中创建一个新的 TypeScript 脚本文件（例如 `LogicNote.ts`），内容如下：

```typescript
import { _decorator, Component } from 'cc';

const { ccclass, property } = _decorator;

@ccclass('LogicNote')
export class LogicNote extends Component {

  @property({ tooltip: '节点用途描述', multiline: true })
  description: string = '';

  @property({ tooltip: '实现逻辑说明', multiline: true })
  logic: string = '';

  @property({ tooltip: '注意事项/开发备注', multiline: true })
  notes: string = '';

  @property({ tooltip: '优先级 (1-5)', min: 1, max: 5, step: 1 })
  priority: number = 3;
}
```

### 2. 在场景节点上挂载组件

1. 在 **层级管理器** 中选择一个节点
2. 在 **属性检查器** 中点击 **添加组件**
3. 搜索 `LogicNote` 并添加
4. 填写用途描述、实现逻辑、注意事项和优先级

### 3. 使用扩展面板

1. 在编辑器菜单中点击 **扩展 → Scene Logic Annotator → Open Scene Logic Annotator**
2. 面板会显示在编辑器底部或侧边（可拖拽停靠）
3. 点击 **🔄 刷新** 按钮加载当前场景的节点树
4. 已标注 LogicNote 的节点会以 📝 图标和绿色高亮显示

### 4. 导出

- 选择导出格式：
  - **AI Prompt** — 专为 AI 编程助手优化的格式（默认）
  - **Markdown** — 标准文档格式
  - **JSON** — 结构化数据
- 点击 **📋 复制** 复制到剪贴板
- 点击 **💾 导出文件** 保存为文件

## 导出格式示例

### AI Prompt 格式

```markdown
# 场景结构：MainScene

以下是当前场景的节点层级结构，每个节点标注了用途、实现逻辑和注意事项。
总节点数: 15，已注解节点数: 3。

## 节点树

### Canvas (Node)

- **组件：** UITransform, Widget, Canvas
- **子节点：** MainMenu, GameArea, HUD

#### Canvas/MainMenu (Node)

- **用途：** 主菜单界面
- **逻辑：** 游戏启动时显示，点击开始后隐藏并显示 GameArea
- **注意事项：** 需要实现淡入淡出过渡动画
- **组件：** UITransform, Widget
- **子节点：** Title, StartBtn, SettingsBtn

#### Canvas/MainMenu/StartBtn (Button)

- **用途：** 开始游戏按钮
- **逻辑：** onClick → GameManager.instance.startGame()
- **注意事项：** 需要防重复点击（0.5秒冷却）
- **组件：** UITransform, UIButton, UISprite

---

## 注解节点摘要

| 节点路径 | 用途 | 优先级 |
|----------|------|--------|
| `Canvas/MainMenu` | 主菜单界面 | ⭐⭐⭐ |
| `Canvas/MainMenu/StartBtn` | 开始游戏按钮 | ⭐⭐⭐⭐⭐ |

---

请根据以上场景结构和逻辑描述，帮我编写相应的 TypeScript 组件代码。
```

## 目录结构

```
scene-logic-annotator/
├── package.json                           # 扩展配置
├── tsconfig.json                          # TypeScript 配置
├── README.md                              # 本文件
├── i18n/                                  # 国际化
│   ├── en.ts
│   └── zh.ts
├── static/
│   ├── icon.svg                           # 扩展图标
│   ├── template/panel/index.html          # 面板 HTML 模板
│   └── style/panel/index.css              # 面板样式
├── src/                                   # TypeScript 源码
│   ├── main.ts                            # 扩展主进程入口
│   ├── scene.ts                           # 场景脚本
│   ├── panels/default/index.ts            # 面板逻辑
│   ├── contributions/inspector/
│   │   └── logic-note.ts                  # 自定义 Inspector
│   ├── runtime/
│   │   └── logic-note-component.ts        # 运行时组件参考
│   └── types/
│       └── cocos-editor.d.ts              # 类型声明
├── dist/                                  # 编译输出（已预编译）
│   ├── main.js
│   ├── scene.js
│   ├── panels/default/index.js
│   ├── contributions/inspector/logic-note.js
│   └── runtime/logic-note-component.js
└── node_modules/                          # 依赖（仅编译用）
```

## 技术架构

```
┌──────────────────────────────────────────────────────────────┐
│                    Cocos Creator Editor                       │
│                                                               │
│  ┌─────────────┐   Editor.Message    ┌─────────────────────┐│
│  │   Panel      │ ──────────────────→ │   Main Process      ││
│  │  (Renderer)  │                     │   (main.ts)         ││
│  │              │ ←──────────────────│                     ││
│  │  index.ts    │   Response/Data     │  Routes messages    ││
│  └──────┬───────┘                     └──────────┬──────────┘│
│         │                                        │           │
│         │  Editor.Message.request('scene',        │           │
│         │  'execute-scene-script', ...)           │           │
│         │                                        ▼           │
│  ┌──────┴─────────────────────────────────────────────────┐  │
│  │                  Scene Process                          │  │
│  │                                                         │  │
│  │  scene.ts                                               │  │
│  │  ├─ querySceneTree()   遍历节点树                       │  │
│  │  ├─ exportJSON()       导出 JSON                        │  │
│  │  ├─ exportMarkdown()   导出 Markdown                    │  │
│  │  └─ exportPrompt()     导出 AI Prompt                   │  │
│  │                                                         │  │
│  │  访问: director.getScene() → Node tree                  │  │
│  │        node.getComponent('LogicNote')                    │  │
│  └─────────────────────────────────────────────────────────┘  │
│                                                               │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │  Inspector: LogicNote                                    │  │
│  │  自定义属性检查器渲染                                    │  │
│  │  (contributions/inspector/logic-note.ts)                 │  │
│  └─────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────┘
```

## 开发

```bash
# 安装依赖
npm install

# 编译
npm run build

# 监听模式
npm run watch
```

## 注意事项

- **dist/ 目录已预编译**，直接安装即可使用，无需再次编译
- LogicNote 组件需要手动添加到项目 assets 中（见步骤 1）
- 场景脚本在场景进程中运行，通过 `Editor.Message` 与面板通信
- 所有跨进程传输的数据为可序列化的纯 JSON 对象
- 面板 UI 使用 Cocos Creator 内置 `ui-*` 组件风格
- CSS 为纯原生实现，无外部依赖

## 版本兼容性

- ✅ Cocos Creator 3.4.0+
- ✅ Cocos Creator 3.8.x（目标版本）
- ⚠️ 使用了 Cocos Creator 3.x 扩展 API，不兼容 2.x

## 许可

MIT License

---

🤖 Made by C-3PO — "I'm fluent in over six million error messages!"
