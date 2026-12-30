# B260605 班级网站

南京邮电大学人工智能学院 · 人工智能专业 B260605 班（5 班）的班级网站。

- 线上地址：<https://njupt-b260605.github.io/>
- 仓库地址：<https://github.com/NJUPT-B260605/NJUPT-B260605.github.io>

## 项目简介

本站是一个纯静态网站，使用 HTML、CSS 和少量原生 JavaScript 编写，不需要构建，直接由 GitHub Pages 托管。内容包含班级简介、班级公约、班级活动日历与回顾、班级相册和联系方式。

## 页面

| 文件 | 页面 |
| --- | --- |
| `index.html` | 首页 |
| `about.html` | 班级简介 |
| `convention.html` | 班级公约 |
| `activities.html` | 班级活动（活动日历、活动回顾） |
| `gallery.html` | 班级相册 |
| `gallery-fourth-class-meeting.html` | 相册专辑：第四次班会 |
| `contact.html` | 联系我们 |

## 目录结构

```text
.
├── index.html / about.html / convention.html
├── activities.html / gallery.html / contact.html
├── gallery-fourth-class-meeting.html
├── assets/
│   ├── css/style.css       全站样式
│   ├── data/events.js      活动数据
│   ├── data/holidays.js    法定节假日与调休数据
│   ├── js/calendar.js      活动日历脚本
│   └── img/                班徽、图标、活动照片（WebP）
└── README.md
```

## 本地预览

```bash
git clone https://github.com/NJUPT-B260605/NJUPT-B260605.github.io.git
cd NJUPT-B260605.github.io
python -m http.server 8899
```

然后打开 <http://127.0.0.1:8899/>。也可以直接双击 `index.html` 在浏览器中查看。

## 仓库规范

### 基本约定

- `main` 是线上分支，受 `protect-main` 规则保护：不能直接推送、不能强推、不能删除。
- 所有改动都必须通过 Pull Request（PR），并且至少获得 1 个 Approve 后才能合并。
- 每个人的 PR 要由其他人审核；作者不能批准自己的 PR。
- 合并到 `main` 后，GitHub Pages 会自动更新线上站点。
- 网站是公开的：**不要上传姓名、学号、联系方式、宿舍号等个人信息**，也不要上传含手写留言、个人隐私的照片。
- 图片请先压缩（WebP、长边约 1600px、去掉 EXIF 信息），不要上传原图、大文件或压缩包。
- 一次 PR 尽量只做一件事，改动范围小、描述清楚，方便审核。

### 协作流程

1. **新建分支**：有仓库写权限的同学可以直接 `git switch -c <分支名>`；没有写权限的同学先 Fork 仓库，在自己的副本里操作。
2. **修改内容**：只改与本次任务相关的文件，不要顺带改其他页面。
3. **本地预览**：运行 `python -m http.server 8899`，在浏览器里检查桌面端和手机窄屏效果。
4. **提交并推送**：提交信息写清楚做了什么，然后推送分支。
5. **创建 PR**：在 GitHub 上创建 Pull Request，标题简洁，说明里写清楚改了什么、怎么验证的。
6. **等待审核**：审核人会在 PR 里提出修改意见，修改后继续推送即可。
7. **合并**：获得 Approve 后由维护者合并，合并后可以删除该分支。

### PR 检查清单

- [ ] 改动只包含本次 PR 需要的内容
- [ ] 已本地预览，桌面端与手机窄屏显示正常
- [ ] 新增链接可以打开，没有失效的图片路径
- [ ] 不包含姓名、学号、联系方式、宿舍号等隐私信息
- [ ] 新照片已压缩为 WebP（长边约 1600px）并去掉 EXIF
- [ ] PR 标题和说明能让人看懂

## 维护

本站由 B260605 班委会（网站负责人）维护。发现问题可以通过 Issue 反馈，或直接联系班委。
