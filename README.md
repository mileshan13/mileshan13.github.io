# 韩佳浩（Miles Han）个人履历互动插画书

基于「互动插画书（Interactive Illustrated Book）」设计与个人专属 Q 版水彩 IP（小毛寸一头三皮肤）搭建的纯静态个人履历网站（六页结构，含第 5 页暖纸版「DT 黑胶角」与全黑亲笔手写开场）。

- **在线访问**：https://miles-han.vercel.app
- **GitHub 仓库**：https://github.com/mileshan13/mileshan13.github.io

## 文件结构与日常修改指南

- `data.js`：**改文案与履历内容**（中英双语文字、经历、项目、奖项、专辑卡片文案等均在此编辑）
- `styles.css`：**改样式与排版**（纸面质感、书架、档案袋、黑胶角、封底与电脑/手机双端响应式布局）
- `app.js`：**改交互逻辑**（开场手写动效、滚动/翻页交互、Web Audio 拟物轻音效、双语切换、黑胶抽碟、弹窗与打印简历）
- `index.html`：六页主页面结构骨架
- `hw-strokes.js`：开场亲笔手写 99 笔矢量路径数据
- `assets/`：**视觉素材目录**（个人 IP 立绘、头像、贴纸、开场手写图、黑胶角海报及已选用的 5 张陶喆专辑封面 `assets/albums/dt-01/02/04/06/07.jpg`）

## 本地预览

在 `site/` 目录运行：

```bash
python -m http.server 4173 --bind 127.0.0.1
```

随后在浏览器打开 `http://127.0.0.1:4173/` 即可预览。

## 日常维护：推送 GitHub 与更新线上站点

### 1. 推送修改到 GitHub

> 提示：本地 `assets/albums/` 下保留了 7 张未使用的专辑封面（`dt-03/05/08/09/10/11/12.jpg`）处于未跟踪状态。日常提交请只 `git add` 实际改动的文件，避免执行 `git add -A` 将它们误提交。

```bash
# 查看改动文件
git status

# 仅暂存需要提交的文件（示例：修改了文案与样式）
git add data.js styles.css

# 提交说明
git commit -m "Update portfolio content"

# 推送到 GitHub 官方仓库（已在本仓库单独配置直连 GitHub，不走 gitclone.com 镜像）
git push
```

### 2. 同步更新 Vercel 线上页面

在 `site/` 目录执行：

```bash
vercel --prod
```

部署完成后刷新 `https://miles-han.vercel.app` 即可看到最新版本。

## 隐私说明

公开版本仅展示邮箱 `mileshan13@gmail.com`，未包含个人手机号与微信号；本地 `.vercel` 目录已通过 `.gitignore` 忽略，不会上传至 GitHub。
