# B260605 班级网站

南京邮电大学人工智能学院 · 人工智能专业 B260605 班（5 班）班级网站。

- 线上地址：<https://njupt-b260605.github.io/>
- 仓库地址：<https://github.com/NJUPT-B260605/NJUPT-B260605.github.io>

## 页面

| 文件 | 页面 |
| --- | --- |
| `index.html` | 首页 |
| `about.html` | 班级简介 |
| `convention.html` | 班级公约 |
| `activities.html` | 班级活动（活动日历 + 活动回顾） |
| `gallery.html` | 班级相册 |
| `contact.html` | 联系我们 |

## 目录结构

```text
.
├── index.html / about.html / convention.html
├── activities.html / gallery.html / contact.html
├── assets/
│   ├── css/style.css       全站样式
│   ├── data/events.js      活动数据（日历标红与活动列表共用）
│   ├── data/holidays.js    法定节假日与调休上班数据
│   ├── js/calendar.js      活动日历渲染
│   └── img/                班徽、图标、相册照片（WebP）
└── README.md
```

## 本地预览

在仓库目录执行：

```bash
python -m http.server 8899
```

打开 <http://127.0.0.1:8899/> 即可。

## 如何更新

- **新增活动**：在 `assets/data/events.js` 加一条记录（`date`、`title`、`href`），并在 `activities.html` 的“活动回顾”中加一个对应的 `<article class="event-card" id="...">`，让 `href` 与 `id` 对应。
- **更新节假日**：在 `assets/data/holidays.js` 中按国务院办公厅通知增补；`rest` 为放假日与节日简称，`work` 为调休上班日。
- **新增照片**：压缩为 WebP（长边约 1600px，去除 EXIF），放入 `assets/img/gallery/`，再在 `activities.html` / `gallery.html` 中引用。
- **更新相册**：在 `gallery.html` 中按日期顺序添加 `<figure class="photo">`。

## 参与维护

- 请不要直接向 `main` 推送；请新建分支（或 fork）后提交 Pull Request。
- `main` 分支由 `protect-main` 规则保护，PR 需要 1 个 Approve 才能合并。
- 合并到 `main` 后，GitHub Pages 会自动更新线上站点。
- 本站是公开页面：不上传姓名、学号、联系方式、宿舍号等个人信息；照片须经本人同意，且不标注姓名。
- 照片等大文件请先压缩，仓库不是网盘。
