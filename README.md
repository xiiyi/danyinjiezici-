# 📖 易错音挑战赛

一个有趣的互动小游戏，帮助你掌握汉字中常见的**易错读音**。通过挑战提升你的普通话水平！

## ✨ 功能特性

- 🎯 **50+ 易错字** — 覆盖日常高频易错读音
- 📊 **三级难度** — 初级 / 中级 / 高级，由浅入深
- ⏱️ **倒计时答题** — 每题 10 秒，增加挑战感
- 🔥 **连击系统** — 连续答对有视觉特效加成
- 🔊 **语音朗读** — 基于 Web Speech API，答题后自动朗读正确发音
- 🎵 **音效反馈** — 答对/答错/超时均有即时音效
- 💡 **组词提示** — 每题可查看组词帮助理解语境
- 📝 **错题回顾** — 结束后展示所有答错的字，点击可重听发音
- 📱 **响应式设计** — 完美支持手机、平板、桌面端

## 🛠️ 技术栈

- **React** 19 + **TypeScript**
- **Vite** 构建工具
- **TailwindCSS** 4
- **Framer Motion** 动画
- **Web Speech API** 语音
- **Web Audio API** 音效
- **Lucide Icons** 图标

## 🚀 本地运行

**前置要求:** Node.js 18+

```bash
# 克隆仓库
git clone https://github.com/xiiyi/danyinjiezici-.git
cd danyinjiezici-

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

打开浏览器访问 `http://localhost:3000` 即可体验。

## 📦 构建

```bash
npm run build
```

构建产物位于 `dist/` 目录。

## 📄 License

Apache-2.0
