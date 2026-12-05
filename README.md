# 26-Xi-quizbank

思政复习题库：毛泽东思想和中国特色社会主义理论体系概论（毛概）+ 习近平新时代中国特色社会主义思想概论（习概）在线刷题。

界面与功能沿用 [Quizzz](https://github.com/Hatsuyuki017/Quizzz)（Quiz Ledger）的全部设计：账簿式侧栏、课程卡片、本轮设置、题型选项卡、答题卡、Markdown/LaTeX 笔记、错题集、逐题统计、作答记录、正确率趋势图、241 套配色和中英文界面。

![首页：课程卡片与本轮设置](docs/images/home-zh.png)

| 课程 | 题库文件 | 题量 |
|---|---|---|
| 毛概 | `banks/sizheng/mao.json` | 判断 83、单选 78、多选 84，按九个章节组织 |
| 习概 | `banks/sizheng/xi.json` | 单选 72、多选 70 |

## 使用

- **直接双击 `index.html`** 即可使用。题库已打包进 `banks/bundle.js`，不需要本地服务器。
- 也可以起一个服务器：`python3 -m http.server 8000`，打开 <http://localhost:8000>；或者在 GitHub 的 Settings → Pages 里发布。

一轮作答可以同时选两门课；范围可选完整题库、错题集、未做过；可按题型、章节筛选；按章节顺序或乱序；题量可限定为 10、20、50 题。键盘：`1`–`9` 选选项，`T` / `F` 判断，`Enter` 提交或下一题，`←` `→` 翻题。

作答数据保存在浏览器本地，可在「备份与设置」里导出、导入。**旧版 `习思想刷题.html` 导出的 `思政题库备份.json` 也能直接导入**，作答统计、作答记录、每日正确率和笔记都会转到新版。注意：双击打开和用服务器打开属于浏览器眼中的两个不同网站，数据不互通，换打开方式前先导出备份。

## 目录结构

```
index.html
css/  js/  vendor/           Quizzz 的界面代码（见 Quizzz 的 README）
banks/
  catalog.json               课程目录
  sizheng/mao.json, xi.json  题库（由 tools/convert_sizheng.py 生成）
  bundle.js                  打包好的题库，供双击打开时使用（由 tools/bundle.py 生成）
tools/
  convert_sizheng.py         把 questions.json 转成上面两份题库，并重新打包
  bundle.py                  把 catalog.json 和各题库打包成 banks/bundle.js
  build.py                   校验题库（python3 tools/build.py --check）
questions.json               解析后的原始题库（387 题）
mao_questions.json           毛概解析结果
parse_questions.py           习概 PDF 解析脚本
parse_mao.py                 毛概 Markdown 解析脚本
题库提取.txt / 毛泽东思想题库.md / *.pdf   题目原始资料
```

## 修改题目

1. 改 `questions.json`（或重新跑解析脚本生成它）。
2. 运行 `python3 tools/convert_sizheng.py`，重新生成 `banks/sizheng/*.json` 和 `banks/bundle.js`。
3. 运行 `python3 tools/build.py --check` 校验。

题号保持不变，已有的作答数据和笔记就会继续对应原来的题目。直接编辑 `banks/` 下的题库也可以，改完运行 `python3 tools/bundle.py`。题库格式见 [docs/CONTRIBUTING.md](docs/CONTRIBUTING.md)。

## 许可与来源

界面代码来自 Quizzz，以 MIT License 发布，见 [LICENSE](LICENSE)；其中的配色、图标与 KaTeX 的来源见 Quizzz 的 README。
