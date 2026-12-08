# 韩佳浩（Miles Han）个人履历互动插画书

基于「互动插画书（Interactive Personal Book）」美术方案与个人专属 Q 版水彩 IP（小毛寸一头三皮肤）搭建的纯静态个人履历网站。

## 目录结构
- `index.html`：五页互动书本主页面
- `styles.css`：实体书双开纸面、立体书架、档案袋、画廊、深酒红封底与双端响应式样式
- `data.js`：中英双语履历结构化数据（所有文字、经历、项目均可在此直接编辑）
- `app.js`：翻页动效、键盘翻页、Web Audio API 拟物轻音效、双语切换、弹窗与可打印简历逻辑
- `assets/`：个人 IP 超清透明立绘、圆形头像与贴纸表情包

## 本地预览
双击 `index.html` 或运行：
```bash
python -m http.server 4173 --bind 127.0.0.1
```
访问 `http://127.0.0.1:4173/`。

## 隐私说明
公开版本仅展示邮箱 `mileshan13@gmail.com`，未包含个人手机号与微信号。
