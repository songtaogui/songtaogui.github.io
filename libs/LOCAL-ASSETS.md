# 本地字体与交互渲染依赖

## 已消除的外部请求

- 博客Google Fonts CSS / gstatic字体：`fonts/site-fonts.css` 与同目录字体。保存原字体样式，中文仍使用系统字体回退。
- Reveal主题（含SDAU）的Google Fonts import：统一指向上述本地CSS。
- Font Awesome 4.7.0 / 5.15.1：本地CSS与完整字体文件。原 `/css/font-awesome.css` 相对字体目录不完整，布局已改用本地完整发行文件。
- Reveal公式：`katex/reveal-local.js` 使用仓库既有KaTeX和fonts；不再调用RevealMath默认的 `katex@latest` CDN。普通博客的 `head_katex/foot_katex` 原本已是本地资源。
- Vega 5.30.0 / Vega-Lite 5.20.1 / Vega-Embed 6.26.0 / SVG.js 3.0.16：固定版本，`vega/` 本地加载，发行许可同目录。
- 401课件专用样式、图表初始化与动画设置：`courses/401-popgen/`。数据目录只保存charts、figures和references。

## 仍需网络的非核心功能

博客普通页仍有Fancybox、Leaflet、jQuery、imagesloaded、isotope、lazysizes、访问统计、Swiftype搜索及音频播放器外链。这些不属于字体/公式渲染；它们在断网时可能不可用。外嵌视频、远程图片及文献链接也仍需网络。本次没有把全站改为完全离线站点。

## 维护

课件封面沿用 `courses/Bioinfo_slides/401_PopGen.md` 第一页的现行模板：白底、上下横线、大号蓝色标题、作者及Blog链接、邮箱、二维码；通过已有Franklin宏排版。后续新建或调整课件时以该页为标准，不用正文SDAU页眉代替封面。

通过本地HTTP服务预览，不要直接以file://打开课件；Vega JSON和动画SVG需要fetch/XHR。部署时同步发布 `/libs/` 的CSS、JS与字体文件，并清除旧站点缓存。升级库时成套替换同版本JS/CSS/fonts并重新验证，不要仅替换主JS。

下载来源：Google Fonts CSS API及fonts.gstatic.com；cdnjs官方发行镜像的Font Awesome 4.7.0/5.15.1；jsDelivr的固定版本npm发行包。Font Awesome采用SIL OFL/MIT等发行许可，见各发行CSS文件头；Vega与SVG.js许可保留在vega目录。

## 验证记录（2026-12-10）

在隔离的Franklin预览站点中，浏览器拦截全部外部网络请求：401课件100页、17个Vega图表、35个交互控件、8处公式正常渲染；3组动画逐步显示，无图片缺失、内容越界、脚本错误或HTTP失败。普通博客测试页的行内和独立公式也正常，字体及公式无外部请求。其他普通博客功能仍有11次被拦截的非核心外部请求，因此不宣称全站完全离线可用。

资源清理前备份保存在本机临时目录 `401-cleanup-backup-20261210-134923`；测试报告和截图保存在临时目录 `401-validation`。未覆盖正式站点 `__site`。
