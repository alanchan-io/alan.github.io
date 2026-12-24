/* 数据文件 —— 内容由管理页生成，可直接修改 */
const USER = "alanchan-io";
const G = "https://github.com/" + USER;
const DL = (repo, tag, file) => G + "/" + repo + "/releases/download/" + tag + "/" + file;
const ZIP = (repo, branch) => G + "/" + repo + "/archive/refs/heads/" + (branch || "main") + ".zip";
const LANGS = [
  {
    "code": "zh-CN",
    "label": "简体中文"
  },
  {
    "code": "zh-TW",
    "label": "繁體中文"
  },
  {
    "code": "ja",
    "label": "日本語"
  },
  {
    "code": "en",
    "label": "English"
  },
  {
    "code": "ko",
    "label": "한국어"
  },
  {
    "code": "es",
    "label": "Español"
  }
];
const UI = {
  "zh-CN": {
    "home": "首页",
    "scrollHint": "向下滑动查看",
    "marquee": "欢迎来到作品集 · 自动化工厂 · 本地工具 · 开源项目 · ",
    "statProjects": "项目",
    "statLangs": "语言",
    "statRepos": "GitHub 仓库",
    "projects": "项目",
    "articles": "文章",
    "about": "关于",
    "hello": "欢迎来到",
    "sectionProjects": "项目",
    "projectsNote": "开源项目。点击「查看详情」可以看到完整介绍与下载方式。",
    "sectionArticles": "文章",
    "articlesNote": "发布的文章与笔记，点击标题查看完整内容。",
    "sectionAbout": "关于",
    "viewDetail": "查看详情",
    "download": "下载",
    "githubView": "在 GitHub 查看",
    "backHome": "返回首页",
    "backProjects": "← 返回项目列表",
    "backArticles": "← 返回文章列表",
    "notFoundProject": "找不到这个项目",
    "notFoundProjectDesc": "请从首页项目列表重新进入。",
    "notFoundArticle": "找不到这篇文章",
    "copyright": "版权所有",
    "repoLabel": "GitHub 仓库：",
    "versionLabel": "版本：",
    "fileLabel": "文件：",
    "downloadLabel": "下载地址：",
    "noRelease": "该项目没有发布安装包，下载为源码压缩包。",
    "searchPlaceholder": "搜索文章关键字…",
    "filterAll": "全部",
    "filterTopic": "主题",
    "filterTime": "时间",
    "sortNewest": "最新优先",
    "sortOldest": "最早优先",
    "noResult": "没有找到符合条件的文章",
    "catNotes": "随笔",
    "catTutorial": "教程",
    "entryProjectsDesc": "浏览开源项目与下载",
    "entryArticlesDesc": "阅读文章与笔记",
    "entryAboutDesc": "了解这个网站与作者"
  },
  "zh-TW": {
    "home": "首頁",
    "scrollHint": "向下滑動查看",
    "marquee": "歡迎來到作品集 · 自動化工廠 · 本機工具 · 開源專案 · ",
    "statProjects": "專案",
    "statLangs": "語言",
    "statRepos": "GitHub 儲存庫",
    "projects": "專案",
    "articles": "文章",
    "about": "關於",
    "hello": "歡迎來到",
    "sectionProjects": "專案",
    "projectsNote": "開源專案。點擊「查看詳情」可以看到完整介紹與下載方式。",
    "sectionArticles": "文章",
    "articlesNote": "發表的文章與筆記，點擊標題查看完整內容。",
    "sectionAbout": "關於",
    "viewDetail": "查看詳情",
    "download": "下載",
    "githubView": "在 GitHub 查看",
    "backHome": "返回首頁",
    "backProjects": "← 返回專案列表",
    "backArticles": "← 返回文章列表",
    "notFoundProject": "找不到這個專案",
    "notFoundProjectDesc": "請從首頁專案列表重新進入。",
    "notFoundArticle": "找不到這篇文章",
    "copyright": "版權所有",
    "repoLabel": "GitHub 儲存庫：",
    "versionLabel": "版本：",
    "fileLabel": "檔案：",
    "downloadLabel": "下載位址：",
    "noRelease": "該專案沒有發布安裝包，下載為原始碼壓縮檔。",
    "searchPlaceholder": "搜尋文章關鍵字…",
    "filterAll": "全部",
    "filterTopic": "主題",
    "filterTime": "時間",
    "sortNewest": "最新優先",
    "sortOldest": "最早優先",
    "noResult": "找不到符合條件的文章",
    "catNotes": "隨筆",
    "catTutorial": "教學",
    "entryProjectsDesc": "瀏覽開源專案與下載",
    "entryArticlesDesc": "閱讀文章與筆記",
    "entryAboutDesc": "瞭解這個網站與作者"
  },
  "ja": {
    "home": "ホーム",
    "scrollHint": "スクロールして見る",
    "marquee": "ポートフォリオへようこそ · 自動化工場 · ローカルツール · オープンソース · ",
    "statProjects": "プロジェクト",
    "statLangs": "言語",
    "statRepos": "GitHub リポジトリ",
    "projects": "プロジェクト",
    "articles": "記事",
    "about": "概要",
    "hello": "ようこそ",
    "sectionProjects": "プロジェクト",
    "projectsNote": "オープンソースプロジェクトです。「詳細を見る」をクリックすると、完全な紹介とダウンロード方法が表示されます。",
    "sectionArticles": "記事",
    "articlesNote": "書いた記事とメモです。タイトルをクリックすると全文が読めます。",
    "sectionAbout": "紹介",
    "viewDetail": "詳細を見る",
    "download": "ダウンロード",
    "githubView": "GitHub で見る",
    "backHome": "ホームに戻る",
    "backProjects": "← プロジェクト一覧に戻る",
    "backArticles": "← 記事一覧に戻る",
    "notFoundProject": "プロジェクトが見つかりません",
    "notFoundProjectDesc": "ホームのプロジェクト一覧から再度お進みください。",
    "notFoundArticle": "記事が見つかりません",
    "copyright": "無断転載を禁じます",
    "repoLabel": "GitHub リポジトリ：",
    "versionLabel": "バージョン：",
    "fileLabel": "ファイル：",
    "downloadLabel": "ダウンロード URL：",
    "noRelease": "インストーラーは公開されていないため、ダウンロードはソースの ZIP です。",
    "searchPlaceholder": "記事をキーワードで検索…",
    "filterAll": "すべて",
    "filterTopic": "テーマ",
    "filterTime": "日付",
    "sortNewest": "新しい順",
    "sortOldest": "古い順",
    "noResult": "条件に一致する記事がありません",
    "catNotes": "メモ",
    "catTutorial": "チュートリアル",
    "entryProjectsDesc": "オープンソースとダウンロード",
    "entryArticlesDesc": "記事とメモを読む",
    "entryAboutDesc": "サイトと作者について"
  },
  "en": {
    "home": "Home",
    "scrollHint": "Scroll to explore",
    "marquee": "WELCOME TO THE PORTFOLIO · AUTOMATION · LOCAL TOOLS · OPEN SOURCE · ",
    "statProjects": "Projects",
    "statLangs": "Languages",
    "statRepos": "GitHub repos",
    "projects": "Projects",
    "articles": "Articles",
    "about": "About",
    "hello": "Welcome to",
    "sectionProjects": "Projects",
    "projectsNote": "My open-source projects. Click \"View details\" for the full description and download options.",
    "sectionArticles": "Articles",
    "articlesNote": "Published articles and notes. Click a title to read the full text.",
    "sectionAbout": "About",
    "viewDetail": "View details",
    "download": "Download",
    "githubView": "View on GitHub",
    "backHome": "Back to home",
    "backProjects": "← Back to projects",
    "backArticles": "← Back to articles",
    "notFoundProject": "Project not found",
    "notFoundProjectDesc": "Please go back to the project list on the home page.",
    "notFoundArticle": "Article not found",
    "copyright": "All rights reserved",
    "repoLabel": "GitHub repository:",
    "versionLabel": "Version:",
    "fileLabel": "File:",
    "downloadLabel": "Download URL:",
    "noRelease": "No installer is published; the download is a source ZIP.",
    "searchPlaceholder": "Search articles by keyword…",
    "filterAll": "All",
    "filterTopic": "Topic",
    "filterTime": "Time",
    "sortNewest": "Newest first",
    "sortOldest": "Oldest first",
    "noResult": "No articles match your filters",
    "catNotes": "Notes",
    "catTutorial": "Tutorial",
    "entryProjectsDesc": "Browse open-source projects",
    "entryArticlesDesc": "Read articles and notes",
    "entryAboutDesc": "Learn about the site"
  },
  "ko": {
    "home": "홈",
    "scrollHint": "스크롤하여 보기",
    "marquee": "포트폴리오에 오신 것을 환영합니다 · 자동화 공장 · 로컬 도구 · 오픈 소스 · ",
    "statProjects": "프로젝트",
    "statLangs": "언어",
    "statRepos": "GitHub 저장소",
    "projects": "프로젝트",
    "articles": "글",
    "about": "소개",
    "hello": "환영합니다",
    "sectionProjects": "프로젝트",
    "projectsNote": "오픈 소스 프로젝트입니다. '자세히 보기'를 클릭하면 전체 소개와 다운로드 방법을 볼 수 있습니다.",
    "sectionArticles": "글",
    "articlesNote": "작성한 글과 메모입니다. 제목을 클릭하면 전체 내용을 읽을 수 있습니다.",
    "sectionAbout": "저에 대해",
    "viewDetail": "자세히 보기",
    "download": "다운로드",
    "githubView": "GitHub에서 보기",
    "backHome": "홈으로",
    "backProjects": "← 프로젝트 목록으로",
    "backArticles": "← 글 목록으로",
    "notFoundProject": "프로젝트를 찾을 수 없습니다",
    "notFoundProjectDesc": "홈의 프로젝트 목록에서 다시 들어주세요.",
    "notFoundArticle": "글을 찾을 수 없습니다",
    "copyright": "판권 소유",
    "repoLabel": "GitHub 저장소:",
    "versionLabel": "버전:",
    "fileLabel": "파일:",
    "downloadLabel": "다운로드 주소:",
    "noRelease": "설치 프로그램이 없어 소스 ZIP을 다운로드합니다.",
    "searchPlaceholder": "글 제목·내용 검색…",
    "filterAll": "전체",
    "filterTopic": "주제",
    "filterTime": "날짜",
    "sortNewest": "최신순",
    "sortOldest": "오래된순",
    "noResult": "조건에 맞는 글이 없습니다",
    "catNotes": "노트",
    "catTutorial": "튜토리얼",
    "entryProjectsDesc": "오픈 소스 프로젝트 보기",
    "entryArticlesDesc": "글과 메모 읽기",
    "entryAboutDesc": "사이트와 작성자 소개"
  },
  "es": {
    "home": "Inicio",
    "scrollHint": "Desliza para explorar",
    "marquee": "BIENVENIDO AL PORTAFOLIO · AUTOMATIZACIÓN · HERRAMIENTAS LOCALES · CÓDIGO ABIERTO · ",
    "statProjects": "Proyectos",
    "statLangs": "Idiomas",
    "statRepos": "Repositorios de GitHub",
    "projects": "Proyectos",
    "articles": "Artículos",
    "about": "Acerca de",
    "hello": "Bienvenido a",
    "sectionProjects": "Proyectos",
    "projectsNote": "Mis proyectos de código abierto. Haz clic en «Ver detalles» para ver la descripción completa y las opciones de descarga.",
    "sectionArticles": "Artículos",
    "articlesNote": "Artículos y notas publicados. Haz clic en un título para leer el texto completo.",
    "sectionAbout": "Acerca de",
    "viewDetail": "Ver detalles",
    "download": "Descargar",
    "githubView": "Ver en GitHub",
    "backHome": "Volver al inicio",
    "backProjects": "← Volver a proyectos",
    "backArticles": "← Volver a artículos",
    "notFoundProject": "Proyecto no encontrado",
    "notFoundProjectDesc": "Vuelve a la lista de proyectos en el inicio.",
    "notFoundArticle": "Artículo no encontrado",
    "copyright": "Todos los derechos reservados",
    "repoLabel": "Repositorio de GitHub:",
    "versionLabel": "Versión:",
    "fileLabel": "Archivo:",
    "downloadLabel": "URL de descarga:",
    "noRelease": "No hay instalador publicado; la descarga es un ZIP con el código fuente.",
    "searchPlaceholder": "Buscar artículos por palabra clave…",
    "filterAll": "Todos",
    "filterTopic": "Tema",
    "filterTime": "Fecha",
    "sortNewest": "Más recientes",
    "sortOldest": "Más antiguos",
    "noResult": "No hay artículos que coincidan",
    "catNotes": "Notas",
    "catTutorial": "Tutorial",
    "entryProjectsDesc": "Explora proyectos de código abierto",
    "entryArticlesDesc": "Lee artículos y notas",
    "entryAboutDesc": "Conoce el sitio"
  }
};
const SITE = {
  "siteName": {
    "zh-CN": "作品集",
    "zh-TW": "作品集",
    "ja": "ポートフォリオ",
    "en": "Portfolio",
    "ko": "포트폴리오",
    "es": "Portafolio"
  },
  "heroBio": {
    "zh-CN": "欢迎来到个人网站。这里展示项目，也记录学到的东西。",
    "zh-TW": "歡迎來到個人網站。這裡展示專案，也記錄學到的東西。",
    "ja": "個人サイトへようこそ。プロジェクトを作り、学んだことを書いています。",
    "en": "Welcome to this personal site. Projects and notes about what has been learned.",
    "ko": "개인 웹사이트에 오신 것을 환영합니다. 프로젝트를 만들고 배운 것을 글로 씁니다.",
    "es": "Bienvenido al sitio personal. Proyectos y notas sobre lo que se aprende."
  },
  "about": {
    "zh-CN": "喜欢做实用项目、并通过写作分享知识的开发者。所有项目开源在 GitHub 上。",
    "zh-TW": "喜歡做實用專案、並透過寫作分享知識的開發者。所有專案開源在 GitHub 上。",
    "ja": "実用的なプロジェクトを作り、執筆を通じて知識を共有するのが好きな開発者です。すべてのプロジェクトは GitHub で公開しています。",
    "en": "A developer who enjoys building useful projects and sharing knowledge through writing. All projects are open source on GitHub.",
    "ko": "실용적인 프로젝트를 만들고 글을 통해 지식을 공유하는 것을 좋아하는 개발자입니다. 모든 프로젝트는 GitHub에 오픈 소스로 공개되어 있습니다.",
    "es": "Un desarrollador al que le encanta crear proyectos útiles y compartir conocimientos escribiendo. Todos los proyectos son de código abierto en GitHub."
  }
};
const DATA = {
  "heroName": "Alan",
  "socials": [
    {
      "label": "GitHub",
      "url": "https://github.com/alanchan-io"
    }
  ],
  "projects": [
    {
      "repo": "alanchan-io.github.io",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "alanchan-io.github.io",
          "desc": "Alan Chan (@alanchan-io) — Axima: AI agents, verifiable context compression and zero-dependency WebGPU (PrismRT)",
          "tags": [
            "JavaScript"
          ]
        },
        "zh-TW": {
          "title": "alanchan-io.github.io",
          "desc": "Alan Chan (@alanchan-io) — Axima: AI agents, verifiable context compression and zero-dependency WebGPU (PrismRT)",
          "tags": [
            "JavaScript"
          ]
        },
        "ja": {
          "title": "alanchan-io.github.io",
          "desc": "Alan Chan (@alanchan-io) — Axima: AI agents, verifiable context compression and zero-dependency WebGPU (PrismRT)",
          "tags": [
            "JavaScript"
          ]
        },
        "en": {
          "title": "alanchan-io.github.io",
          "desc": "Alan Chan (@alanchan-io) — Axima: AI agents, verifiable context compression and zero-dependency WebGPU (PrismRT)",
          "tags": [
            "JavaScript"
          ]
        },
        "ko": {
          "title": "alanchan-io.github.io",
          "desc": "Alan Chan (@alanchan-io) — Axima: AI agents, verifiable context compression and zero-dependency WebGPU (PrismRT)",
          "tags": [
            "JavaScript"
          ]
        },
        "es": {
          "title": "alanchan-io.github.io",
          "desc": "Alan Chan (@alanchan-io) — Axima: AI agents, verifiable context compression and zero-dependency WebGPU (PrismRT)",
          "tags": [
            "JavaScript"
          ]
        }
      }
    },
    {
      "repo": "LogLens",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "LogLens",
          "desc": "程序员日志分析工作台（GUI + CLI，繁中/简中/英文/日文，纯标准库独立软件）",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "LogLens",
          "desc": "程序员日志分析工作台（GUI + CLI，繁中/简中/英文/日文，纯标准库独立软件）",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "LogLens",
          "desc": "程序员日志分析工作台（GUI + CLI，繁中/简中/英文/日文，纯标准库独立软件）",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "LogLens",
          "desc": "程序员日志分析工作台（GUI + CLI，繁中/简中/英文/日文，纯标准库独立软件）",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "LogLens",
          "desc": "程序员日志分析工作台（GUI + CLI，繁中/简中/英文/日文，纯标准库独立软件）",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "LogLens",
          "desc": "程序员日志分析工作台（GUI + CLI，繁中/简中/英文/日文，纯标准库独立软件）",
          "tags": [
            "Python"
          ]
        }
      }
    },
    {
      "repo": "phone-mic-cam-share",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "phone-mic-cam-share",
          "desc": "phone-mic-cam-share",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "phone-mic-cam-share",
          "desc": "phone-mic-cam-share",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "phone-mic-cam-share",
          "desc": "phone-mic-cam-share",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "phone-mic-cam-share",
          "desc": "phone-mic-cam-share",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "phone-mic-cam-share",
          "desc": "phone-mic-cam-share",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "phone-mic-cam-share",
          "desc": "phone-mic-cam-share",
          "tags": [
            "Python"
          ]
        }
      }
    },
    {
      "repo": "easy-tools",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "easy-tools",
          "desc": "新手向本地小工具：一鍵整理 & 交檔小幫手，四語（繁中・簡中・日文・英文），單檔 EXE",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "easy-tools",
          "desc": "新手向本地小工具：一鍵整理 & 交檔小幫手，四語（繁中・簡中・日文・英文），單檔 EXE",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "easy-tools",
          "desc": "新手向本地小工具：一鍵整理 & 交檔小幫手，四語（繁中・簡中・日文・英文），單檔 EXE",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "easy-tools",
          "desc": "新手向本地小工具：一鍵整理 & 交檔小幫手，四語（繁中・簡中・日文・英文），單檔 EXE",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "easy-tools",
          "desc": "新手向本地小工具：一鍵整理 & 交檔小幫手，四語（繁中・簡中・日文・英文），單檔 EXE",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "easy-tools",
          "desc": "新手向本地小工具：一鍵整理 & 交檔小幫手，四語（繁中・簡中・日文・英文），單檔 EXE",
          "tags": [
            "Python"
          ]
        }
      }
    },
    {
      "repo": "bitstudy",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "bitstudy",
          "desc": "位元书房 BitStudy — 开放的信息技术电子书库：Python 入门／进阶，四语（繁中・简中・英文・日文），L1–L4。",
          "tags": [
            "Astro"
          ]
        },
        "zh-TW": {
          "title": "bitstudy",
          "desc": "位元書房 BitStudy — 開放的資訊科技電子書庫：Python 入門／進階，四語（繁中・簡中・英文・日文），L1–L4。",
          "tags": [
            "Astro"
          ]
        },
        "ja": {
          "title": "bitstudy",
          "desc": "位元書房 BitStudy — 公開の情報技術電子書庫：Python 入門／進階，四言語（繁体中国語・簡体中国語・英語・日本語），L1–L4。",
          "tags": [
            "Astro"
          ]
        },
        "en": {
          "title": "bitstudy",
          "desc": "BitStudy — An open information technology e-book library: Python: Introduction / Advanced, four languages (Traditional Chinese, Simplified Chinese, English, Japanese), L1–L4.",
          "tags": [
            "Astro"
          ]
        },
        "ko": {
          "title": "bitstudy",
          "desc": "BitStudy — An open information technology e-book library: Python: Introduction / Advanced, four languages (Traditional Chinese, Simplified Chinese, English, Japanese), L1–L4.",
          "tags": [
            "Astro"
          ]
        },
        "es": {
          "title": "bitstudy",
          "desc": "BitStudy — An open information technology e-book library: Python: Introduction / Advanced, four languages (Traditional Chinese, Simplified Chinese, English, Japanese), L1–L4.",
          "tags": [
            "Astro"
          ]
        }
      }
    },
    {
      "repo": "nanotimer",
      "tag": "v1.1.8",
      "file": "nanotimer-1.1.8-portable.exe",
      "i18n": {
        "zh-CN": {
          "title": "nanotimer",
          "desc": "无边框透明悬浮倒计时、秒表与番茄钟，四种显示模式与语言，支持应用内更新。",
          "tags": [
            "JavaScript",
            "Electron",
            "计时器"
          ]
        },
        "zh-TW": {
          "title": "nanotimer",
          "desc": "無邊框透明懸浮倒數計時、碼表與番茄鐘，四種顯示模式與語言，支援應用程式內更新。",
          "tags": [
            "JavaScript",
            "Electron",
            "計時器"
          ]
        },
        "ja": {
          "title": "nanotimer",
          "desc": "枠なし透明のフローティングタイマー、ストップウォッチ、ポモドーロタイマー。4 つの表示モードと言語に対応し、アプリ内アップデートも可能。",
          "tags": [
            "JavaScript",
            "Electron",
            "タイマー"
          ]
        },
        "en": {
          "title": "nanotimer",
          "desc": "A frameless, transparent floating countdown, stopwatch and Pomodoro timer with four display modes and languages, plus in-app updates.",
          "tags": [
            "JavaScript",
            "Electron",
            "Timer"
          ]
        },
        "ko": {
          "title": "nanotimer",
          "desc": "테두리 없는 투명 플로팅 카운트다운·스톱워치·포모도로 타이머. 네 가지 표시 모드와 언어를 지원하며 앱 내 업데이트가 가능합니다.",
          "tags": [
            "JavaScript",
            "Electron",
            "타이머"
          ]
        },
        "es": {
          "title": "nanotimer",
          "desc": "Un temporizador flotante transparente sin marco: cuenta atrás, cronómetro y Pomodoro. Cuatro modos de visualización e idiomas, con actualizaciones dentro de la app.",
          "tags": [
            "JavaScript",
            "Electron",
            "Temporizador"
          ]
        }
      },
      "github": "https://github.com/alanchan-io/nanotimer",
      "detail": "detail.html?id=nanotimer",
      "download": "https://github.com/alanchan-io/nanotimer/releases/download/v1.1.8/nanotimer-1.1.8-portable.exe"
    },
    {
      "repo": "kotoba-dojo",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "kotoba-dojo",
          "desc": "日语单词练习器：汉字标假名、四选一、间隔重复、单词簿，含可离线使用的手机版网页",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "kotoba-dojo",
          "desc": "日語單字練習器：漢字標假名、四選一、間隔重複、單字簿，含可離線使用的手機版網頁",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "kotoba-dojo",
          "desc": "日本語単語練習器：漢字標仮名、四選一、間隔重複、単字帳、含むオフライン利用可能なモバイル版ウェブページ",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "kotoba-dojo",
          "desc": "Japanese Kanji Practice Tool: Kanji with Reading, Multiple Choice (4 options), Interval Repetition, Vocabulary List, includes a mobile web version for offline use",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "kotoba-dojo",
          "desc": "Japanese Kanji Practice Tool: Kanji with Reading, Multiple Choice (4 options), Interval Repetition, Vocabulary List, includes a mobile web version for offline use",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "kotoba-dojo",
          "desc": "Japanese Kanji Practice Tool: Kanji with Reading, Multiple Choice (4 options), Interval Repetition, Vocabulary List, includes a mobile web version for offline use",
          "tags": [
            "Python"
          ]
        }
      }
    },
    {
      "repo": "corpus-canvas",
      "tag": "v1.5.8",
      "file": "CorpusCanvas-Portable-1.5.8.exe",
      "i18n": {
        "zh-CN": {
          "title": "Corpus Canvas",
          "desc": "一份资料，多种画法。以资料为唯一来源的本地优先思维导图工具。支持把同一份资料用不同视角画出来，数据保存在本地。",
          "tags": [
            "JavaScript",
            "思维导图",
            "本地优先"
          ]
        },
        "zh-TW": {
          "title": "Corpus Canvas",
          "desc": "一份資料，多種畫法。以資料為唯一來源的本機優先心智圖工具。支援把同一份資料用不同視角畫出來，資料保存在本機。",
          "tags": [
            "JavaScript",
            "心智圖",
            "本機優先"
          ]
        },
        "ja": {
          "title": "Corpus Canvas",
          "desc": "一つのデータを、複数の描き方で。データを唯一の情報源とするローカルファーストのマインドマップツール。同じデータを異なる視点で描けます。データはローカルに保存されます。",
          "tags": [
            "JavaScript",
            "マインドマップ",
            "ローカルファースト"
          ]
        },
        "en": {
          "title": "Corpus Canvas",
          "desc": "One corpus, many views. A local-first mind mapping tool that treats your corpus as the single source of truth. Draw the same material from different angles; data stays on your device.",
          "tags": [
            "JavaScript",
            "Mind map",
            "Local-first"
          ]
        },
        "ko": {
          "title": "Corpus Canvas",
          "desc": "하나의 데이터, 다양한 시각. 데이터를 유일한 원천으로 삼는 로컬 우선 마인드맵 도구. 같은 자료를 여러 관점으로 그릴 수 있고, 데이터는 기기에 저장됩니다.",
          "tags": [
            "JavaScript",
            "마인드맵",
            "로컬 우선"
          ]
        },
        "es": {
          "title": "Corpus Canvas",
          "desc": "Un corpus, muchas vistas. Una herramienta de mapas mentales local-first que trata tu corpus como única fuente de verdad. Dibuja el mismo material desde distintos ángulos; los datos se quedan en tu dispositivo.",
          "tags": [
            "JavaScript",
            "Mapa mental",
            "Local-first"
          ]
        }
      },
      "github": "https://github.com/alanchan-io/corpus-canvas",
      "detail": "detail.html?id=corpus-canvas",
      "download": "https://github.com/alanchan-io/corpus-canvas/releases/download/v1.5.8/CorpusCanvas-Portable-1.5.8.exe"
    },
    {
      "repo": "claude-notify",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "claude-notify",
          "desc": "claude-notify",
          "tags": [
            "PowerShell"
          ]
        },
        "zh-TW": {
          "title": "claude-notify",
          "desc": "claude-notify",
          "tags": [
            "PowerShell"
          ]
        },
        "ja": {
          "title": "claude-notify",
          "desc": "claude-notify",
          "tags": [
            "PowerShell"
          ]
        },
        "en": {
          "title": "claude-notify",
          "desc": "claude-notify",
          "tags": [
            "PowerShell"
          ]
        },
        "ko": {
          "title": "claude-notify",
          "desc": "claude-notify",
          "tags": [
            "PowerShell"
          ]
        },
        "es": {
          "title": "claude-notify",
          "desc": "claude-notify",
          "tags": [
            "PowerShell"
          ]
        }
      }
    },
    {
      "repo": "Toolbox",
      "tag": "exe",
      "file": "Toolbox-Setup-1.0.6.exe",
      "i18n": {
        "zh-CN": {
          "title": "Toolbox",
          "desc": "一个多功能的实用工具箱集合，把常用小工具集中在一个地方，方便随时取用。",
          "tags": [
            "JavaScript",
            "工具箱"
          ]
        },
        "zh-TW": {
          "title": "Toolbox",
          "desc": "一個多功能的實用工具箱集合，把常用小工具集中在一個地方，方便隨時取用。",
          "tags": [
            "JavaScript",
            "工具箱"
          ]
        },
        "ja": {
          "title": "Toolbox",
          "desc": "便利なツールをまとめたマルチユーティリティボックス。よく使う小物を一か所に集めて、いつでもすぐに使えます。",
          "tags": [
            "JavaScript",
            "ツールボックス"
          ]
        },
        "en": {
          "title": "Toolbox",
          "desc": "A versatile toolbox that gathers everyday utilities in one place so they're always at hand.",
          "tags": [
            "JavaScript",
            "Toolbox"
          ]
        },
        "ko": {
          "title": "Toolbox",
          "desc": "다양한 유틸리티를 모아둔 실용적인 도구 상자. 자주 쓰는 도구를 한곳에 모아 언제든 꺼내 쓸 수 있습니다.",
          "tags": [
            "JavaScript",
            "도구 상자"
          ]
        },
        "es": {
          "title": "Toolbox",
          "desc": "Una caja de herramientas versátil que reúne utilidades cotidianas en un solo lugar para tenerlas siempre a mano.",
          "tags": [
            "JavaScript",
            "Caja de herramientas"
          ]
        }
      },
      "github": "https://github.com/alanchan-io/Toolbox",
      "detail": "detail.html?id=Toolbox",
      "download": "https://github.com/alanchan-io/Toolbox/releases/download/exe/Toolbox-Setup-1.0.6.exe"
    },
    {
      "repo": "PixelPet",
      "tag": "v1.0.0",
      "file": "PixelPet-zh-CN.exe",
      "i18n": {
        "zh-CN": {
          "title": "PixelPet",
          "desc": "像素风宠物养成模拟器，支持 HTML/CSS/JS 与 C# WebView2 两种版本，提供中文、英文、日文界面。",
          "tags": [
            "JavaScript",
            "C#",
            "游戏"
          ]
        },
        "zh-TW": {
          "title": "PixelPet",
          "desc": "像素風寵物養成模擬器，支援 HTML/CSS/JS 與 C# WebView2 兩種版本，提供中文、英文、日文介面。",
          "tags": [
            "JavaScript",
            "C#",
            "遊戲"
          ]
        },
        "ja": {
          "title": "PixelPet",
          "desc": "ピクセルアートのペット育成シミュレーター。HTML/CSS/JS 版と C# WebView2 版を提供し、日本語・英語・中国語のインターフェースに対応。",
          "tags": [
            "JavaScript",
            "C#",
            "ゲーム"
          ]
        },
        "en": {
          "title": "PixelPet",
          "desc": "A pixel-art pet raising simulator with HTML/CSS/JS and C# WebView2 versions, available in Chinese, English and Japanese.",
          "tags": [
            "JavaScript",
            "C#",
            "Game"
          ]
        },
        "ko": {
          "title": "PixelPet",
          "desc": "픽셀 아트 펫 육성 시뮬레이터. HTML/CSS/JS와 C# WebView2 두 버전을 제공하며 한국어·영어·일본어·중국어 인터페이스를 지원합니다.",
          "tags": [
            "JavaScript",
            "C#",
            "게임"
          ]
        },
        "es": {
          "title": "PixelPet",
          "desc": "Un simulador de crianza de mascotas en pixel art con versiones HTML/CSS/JS y C# WebView2, disponible en chino, inglés, japonés y coreano.",
          "tags": [
            "JavaScript",
            "C#",
            "Juego"
          ]
        }
      },
      "github": "https://github.com/alanchan-io/PixelPet",
      "detail": "detail.html?id=PixelPet",
      "download": "https://github.com/alanchan-io/PixelPet/releases/download/v1.0.0/PixelPet-zh-CN.exe"
    },
    {
      "repo": "Password-Generator",
      "tag": "windows",
      "file": "Secure-Password-Generator-Portable-ZH.exe",
      "i18n": {
        "zh-CN": {
          "title": "密码生成器 Password Generator",
          "desc": "纯本地运行的密码生成器、强度分析器与本地密码库，中英文界面一键切换，数据完全不上传，提供便携版与安装版。",
          "tags": [
            "TypeScript",
            "密码",
            "离线"
          ]
        },
        "zh-TW": {
          "title": "密碼產生器 Password Generator",
          "desc": "純本機執行的密碼產生器、強度分析器與本機密碼庫，中英文介面一鍵切換，資料完全不上傳，提供可攜版與安裝版。",
          "tags": [
            "TypeScript",
            "密碼",
            "離線"
          ]
        },
        "ja": {
          "title": "パスワードジェネレーター",
          "desc": "完全ローカルで動作するパスワードジェネレーター、強度分析ツール、ローカル保管庫。日英中のインターフェースを切り替え可能で、データは一切アップロードされません。ポータブル版とインストール版を用意。",
          "tags": [
            "TypeScript",
            "パスワード",
            "オフライン"
          ]
        },
        "en": {
          "title": "Password Generator",
          "desc": "A fully offline password generator, strength analyzer and local vault. Switch between Chinese, English and Japanese interfaces. Nothing is uploaded. Portable and installer builds available.",
          "tags": [
            "TypeScript",
            "Password",
            "Offline"
          ]
        },
        "ko": {
          "title": "비밀번호 생성기",
          "desc": "완전히 로컬에서 실행되는 비밀번호 생성기·강도 분석기·로컬 금고. 한국어·영어·중국어 인터페이스를 전환할 수 있고, 데이터는 전혀 업로드되지 않습니다. 포터블 버전과 설치 버전을 제공합니다.",
          "tags": [
            "TypeScript",
            "비밀번호",
            "오프라인"
          ]
        },
        "es": {
          "title": "Generador de contraseñas",
          "desc": "Un generador de contraseñas, analizador de fuerza y bóveda local que funciona completamente sin conexión. Cambia entre chino, inglés, japonés, coreano y español. Nada se sube. Incluye versión portable e instalador.",
          "tags": [
            "TypeScript",
            "Contraseña",
            "Sin conexión"
          ]
        }
      },
      "github": "https://github.com/alanchan-io/Password-Generator",
      "detail": "detail.html?id=Password-Generator",
      "download": "https://github.com/alanchan-io/Password-Generator/releases/download/windows/Secure-Password-Generator-Portable-ZH.exe"
    },
    {
      "repo": "Note-app",
      "tag": "Windows",
      "file": "NoteApp-V1.0.0.exe",
      "i18n": {
        "zh-CN": {
          "title": "Note App",
          "desc": "极简的本地优先桌面笔记应用，支持标准化文件命名、内置回收站，并提供可携带的 Windows 版本。",
          "tags": [
            "JavaScript",
            "Electron",
            "笔记"
          ]
        },
        "zh-TW": {
          "title": "Note App",
          "desc": "極簡的本地優先桌面筆記應用程式，支援標準化檔案命名、內建回收桶，並提供可攜式 Windows 版本。",
          "tags": [
            "JavaScript",
            "Electron",
            "筆記"
          ]
        },
        "ja": {
          "title": "Note App",
          "desc": "ミニマルなローカルファーストのデスクトップメモアプリ。ファイル名の標準化、ゴミ箱機能を内蔵し、ポータブル版の Windows ビルドも提供。",
          "tags": [
            "JavaScript",
            "Electron",
            "メモ"
          ]
        },
        "en": {
          "title": "Note App",
          "desc": "A minimalist local-first desktop note app with standardized file naming and a built-in trash bin. A portable Windows build is available.",
          "tags": [
            "JavaScript",
            "Electron",
            "Notes"
          ]
        },
        "ko": {
          "title": "Note App",
          "desc": "미니멀한 로컬 우선 데스크톱 메모 앱. 파일 이름 표준화, 휴지통 기능을 내장하고 포터블 Windows 버전을 제공합니다.",
          "tags": [
            "JavaScript",
            "Electron",
            "메모"
          ]
        },
        "es": {
          "title": "Note App",
          "desc": "Una aplicación de notas de escritorio minimalista y local-first con nombres de archivo estandarizados y papelera integrada. Hay una versión portable para Windows.",
          "tags": [
            "JavaScript",
            "Electron",
            "Notas"
          ]
        }
      },
      "github": "https://github.com/alanchan-io/Note-app",
      "detail": "detail.html?id=Note-app",
      "download": "https://github.com/alanchan-io/Note-app/releases/download/Windows/NoteApp-V1.0.0.exe"
    },
    {
      "repo": "ModelWorkbench",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "ModelWorkbench",
          "desc": "用精炼的图形用户界面从头训练一个小字符级GPT。",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "ModelWorkbench",
          "desc": "從頭開始訓練一個字元層級的小GPT，搭配精煉的GUI。",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "ModelWorkbench",
          "desc": "小さな文字レベルのGPTをきれいなGUIでゼロから訓練する",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "ModelWorkbench",
          "desc": "Train a small character-level GPT from scratch with a polished GUI.",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "ModelWorkbench",
          "desc": "Train a small character-level GPT from scratch with a polished GUI.",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "ModelWorkbench",
          "desc": "Train a small character-level GPT from scratch with a polished GUI.",
          "tags": [
            "Python"
          ]
        }
      }
    },
    {
      "repo": "LocalMetaClean",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "LocalMetaClean",
          "desc": "Local-only metadata inspector and cleaner for JPG, PNG, WebP and PDF files. Python CLI + Tkinter GUI; no network access, no telemetry.",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "LocalMetaClean",
          "desc": "Local-only metadata inspector and cleaner for JPG, PNG, WebP and PDF files. Python CLI + Tkinter GUI; no network access, no telemetry.",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "LocalMetaClean",
          "desc": "Local-only metadata inspector and cleaner for JPG, PNG, WebP and PDF files. Python CLI + Tkinter GUI; no network access, no telemetry.",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "LocalMetaClean",
          "desc": "Local-only metadata inspector and cleaner for JPG, PNG, WebP and PDF files. Python CLI + Tkinter GUI; no network access, no telemetry.",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "LocalMetaClean",
          "desc": "Local-only metadata inspector and cleaner for JPG, PNG, WebP and PDF files. Python CLI + Tkinter GUI; no network access, no telemetry.",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "LocalMetaClean",
          "desc": "Local-only metadata inspector and cleaner for JPG, PNG, WebP and PDF files. Python CLI + Tkinter GUI; no network access, no telemetry.",
          "tags": [
            "Python"
          ]
        }
      }
    },
    {
      "repo": "GhostNote",
      "tag": "v1.1.0",
      "file": "GhostNote-zh-cn-v1.1.0-win-x64.exe",
      "i18n": {
        "zh-CN": {
          "title": "GhostNote",
          "desc": "把一句话刻在桌面上，永远置顶、鼠标穿透的 Windows 小工具。",
          "tags": [
            "C#",
            "WPF",
            "桌面小工具"
          ]
        },
        "zh-TW": {
          "title": "GhostNote",
          "desc": "把一句話刻在桌面上，永遠置頂、滑鼠穿透的 Windows 小工具。",
          "tags": [
            "C#",
            "WPF",
            "桌面小工具"
          ]
        },
        "ja": {
          "title": "GhostNote",
          "desc": "一文をデスクトップに刻み込む、常に最前面でマウスを透過する Windows ユーティリティ。",
          "tags": [
            "C#",
            "WPF",
            "デスクトップガジェット"
          ]
        },
        "en": {
          "title": "GhostNote",
          "desc": "A Windows utility that pins a note onto your desktop — always on top, with mouse clicks passing through.",
          "tags": [
            "C#",
            "WPF",
            "Desktop widget"
          ]
        },
        "ko": {
          "title": "GhostNote",
          "desc": "한 문장을 바탕화면에 새겨 항상 맨 위에 띄우고 마우스는 통과시키는 Windows 유틸리티.",
          "tags": [
            "C#",
            "WPF",
            "데스크톱 위젯"
          ]
        },
        "es": {
          "title": "GhostNote",
          "desc": "Una utilidad de Windows que fija una nota en el escritorio, siempre encima y dejando pasar el ratón a través de ella.",
          "tags": [
            "C#",
            "WPF",
            "Widget de escritorio"
          ]
        }
      },
      "github": "https://github.com/alanchan-io/GhostNote",
      "detail": "detail.html?id=GhostNote",
      "download": "https://github.com/alanchan-io/GhostNote/releases/download/v1.1.0/GhostNote-zh-cn-v1.1.0-win-x64.exe"
    },
    {
      "repo": "GestureOS",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "GestureOS",
          "desc": "GestureOS - 本地手势控制，使用自定义模型",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "GestureOS",
          "desc": "GestureOS - 本地手勢控制搭配自訂模型",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "GestureOS",
          "desc": "GestureOS - カスタムモデルを用いたローカルなジェスチャー制御",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "GestureOS",
          "desc": "GestureOS - local gesture control with custom models",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "GestureOS",
          "desc": "GestureOS - local gesture control with custom models",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "GestureOS",
          "desc": "GestureOS - local gesture control with custom models",
          "tags": [
            "Python"
          ]
        }
      }
    },
    {
      "repo": "FileBox",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "FileBox",
          "desc": "FileBox",
          "tags": [
            "C#"
          ]
        },
        "zh-TW": {
          "title": "FileBox",
          "desc": "FileBox",
          "tags": [
            "C#"
          ]
        },
        "ja": {
          "title": "FileBox",
          "desc": "FileBox",
          "tags": [
            "C#"
          ]
        },
        "en": {
          "title": "FileBox",
          "desc": "FileBox",
          "tags": [
            "C#"
          ]
        },
        "ko": {
          "title": "FileBox",
          "desc": "FileBox",
          "tags": [
            "C#"
          ]
        },
        "es": {
          "title": "FileBox",
          "desc": "FileBox",
          "tags": [
            "C#"
          ]
        }
      }
    },
    {
      "repo": "File-Transfer",
      "tag": "windows",
      "file": "LANQuickShare-ZH-Portable.exe",
      "i18n": {
        "zh-CN": {
          "title": "区网快传 File Transfer",
          "desc": "同一 Wi-Fi 下电脑间传文字与任意文件，免登录、免云端。手机浏览器打开网址即可上传和接收，内置 UDP 搜索、手动 IP、拖放传档与记录。",
          "tags": [
            "Python",
            "局域网",
            "文件传输"
          ]
        },
        "zh-TW": {
          "title": "區網快傳 File Transfer",
          "desc": "同一 Wi-Fi 下電腦間傳文字與任意檔案，免登入、免雲端。手機瀏覽器開啟網址即可上傳和接收，內建 UDP 搜尋、手動 IP、拖放傳檔與記錄。",
          "tags": [
            "Python",
            "區域網路",
            "檔案傳輸"
          ]
        },
        "ja": {
          "title": "LAN Quick Share",
          "desc": "同じ Wi-Fi 内で PC 間がテキストや任意のファイルを送受信できるツール。ログインもクラウドも不要。スマホのブラウザで URL を開くだけでアップロード・受信が可能。UDP 検索、手動 IP、ドラッグ＆ドロップ転送、履歴を内蔵。",
          "tags": [
            "Python",
            "ローカルネットワーク",
            "ファイル転送"
          ]
        },
        "en": {
          "title": "LAN Quick Share",
          "desc": "Send text and any files between PCs on the same Wi-Fi — no login, no cloud. Open the URL in a phone browser to upload or receive. Includes UDP discovery, manual IP, drag-and-drop transfers and history.",
          "tags": [
            "Python",
            "LAN",
            "File transfer"
          ]
        },
        "ko": {
          "title": "区网快传 File Transfer",
          "desc": "같은 Wi-Fi에서 PC 간에 글자와 파일을 주고받습니다. 로그인도 클라우드도 필요 없습니다. 모바일 브라우저로 주소를 열어 업로드·수신할 수 있고, UDP 검색·수동 IP·드래그 앤 드롭·기록 기능을 갖췄습니다.",
          "tags": [
            "Python",
            "근거리 통신망",
            "파일 전송"
          ]
        },
        "es": {
          "title": "LAN Quick Share",
          "desc": "Envía texto y archivos entre PCs en la misma Wi-Fi, sin inicio de sesión ni nube. Abre la URL en el móvil para subir o recibir. Incluye descubrimiento UDP, IP manual, arrastrar y soltar e historial.",
          "tags": [
            "Python",
            "LAN",
            "Transferencia de archivos"
          ]
        }
      },
      "github": "https://github.com/alanchan-io/File-Transfer",
      "detail": "detail.html?id=File-Transfer",
      "download": "https://github.com/alanchan-io/File-Transfer/releases/download/windows/LANQuickShare-ZH-Portable.exe"
    },
    {
      "repo": "CustomTrigger",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "CustomTrigger",
          "desc": "构建本地自动化规则以替代重复操作；完全在设备上运行且无需网络访问。",
          "tags": [
            "C#"
          ]
        },
        "zh-TW": {
          "title": "CustomTrigger",
          "desc": "建立本地自動化規則以取代重複動作；完全在設備上運行，無網路存取。",
          "tags": [
            "C#"
          ]
        },
        "ja": {
          "title": "CustomTrigger",
          "desc": "ローカルの自動化ルールを構築して、繰り返しの操作を置き換え；完全にデバイス上で動作し、ネットワークアクセスなしで。",
          "tags": [
            "C#"
          ]
        },
        "en": {
          "title": "CustomTrigger",
          "desc": "Build local automation rules to replace repetitive actions; runs entirely on-device with no network access.",
          "tags": [
            "C#"
          ]
        },
        "ko": {
          "title": "CustomTrigger",
          "desc": "Build local automation rules to replace repetitive actions; runs entirely on-device with no network access.",
          "tags": [
            "C#"
          ]
        },
        "es": {
          "title": "CustomTrigger",
          "desc": "Build local automation rules to replace repetitive actions; runs entirely on-device with no network access.",
          "tags": [
            "C#"
          ]
        }
      }
    },
    {
      "repo": "ClipHist",
      "tag": "v1.0.0",
      "file": "ClipHist-zh-CN.exe",
      "i18n": {
        "zh-CN": {
          "title": "ClipHist",
          "desc": "轻量 Windows 剪贴板历史工具，纯 Win32，单文件便携版，总体积约 600KB，支持四种界面语言。",
          "tags": [
            "C",
            "剪贴板",
            "Windows"
          ]
        },
        "zh-TW": {
          "title": "ClipHist",
          "desc": "輕量 Windows 剪貼簿歷史工具，純 Win32，單檔可攜版，總體積約 600KB，支援四種介面語言。",
          "tags": [
            "C",
            "剪貼簿",
            "Windows"
          ]
        },
        "ja": {
          "title": "ClipHist",
          "desc": "軽量な Windows クリップボード履歴ツール。純粋な Win32 で、単一ファイルのポータブル版、合計約 600KB、4 言語のインターフェースに対応。",
          "tags": [
            "C",
            "クリップボード",
            "Windows"
          ]
        },
        "en": {
          "title": "ClipHist",
          "desc": "A lightweight Windows clipboard history tool built with pure Win32. Single-file portable build, about 600KB total, with four UI languages.",
          "tags": [
            "C",
            "Clipboard",
            "Windows"
          ]
        },
        "ko": {
          "title": "ClipHist",
          "desc": "가벼운 Windows 클립보드 기록 도구. 순수 Win32, 단일 파일 포터블 버전, 전체 크기 약 600KB, 네 가지 언어 인터페이스를 지원합니다.",
          "tags": [
            "C",
            "클립보드",
            "Windows"
          ]
        },
        "es": {
          "title": "ClipHist",
          "desc": "Una herramienta ligera de historial del portapapeles para Windows hecha con Win32 puro. Ejecutable portable de un solo archivo, unos 600 KB en total, con cuatro idiomas.",
          "tags": [
            "C",
            "Portapapeles",
            "Windows"
          ]
        }
      },
      "github": "https://github.com/alanchan-io/ClipHist",
      "detail": "detail.html?id=ClipHist",
      "download": "https://github.com/alanchan-io/ClipHist/releases/download/v1.0.0/ClipHist-zh-CN.exe"
    },
    {
      "repo": "Chinese-English-bilingual-translation",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "中英双向翻译网页",
          "desc": "极简的单档案中英双向翻译网页，支持中英界面自由切换、一键复制与快捷清空。该项目没有发布安装包，下载按钮提供源码压缩包。",
          "tags": [
            "HTML",
            "翻译",
            "单文件"
          ]
        },
        "zh-TW": {
          "title": "中英雙向翻譯網頁",
          "desc": "極簡的單檔案中英雙向翻譯網頁，支援中英介面自由切換、一鍵複製與快捷清空。該專案沒有發布安裝包，下載按鈕提供原始碼壓縮檔。",
          "tags": [
            "HTML",
            "翻譯",
            "單檔案"
          ]
        },
        "ja": {
          "title": "中英双方向翻訳ページ",
          "desc": "ミニマルな単一ファイルの日中英双方向翻訳ページ。インターフェースの切り替え、ワンクリックコピー、ワンタッチクリアに対応。インストーラーはないため、ダウンロードはソースの ZIP です。",
          "tags": [
            "HTML",
            "翻訳",
            "単一ファイル"
          ]
        },
        "en": {
          "title": "Chinese-English Translation",
          "desc": "A minimalist single-file Chinese-English translation page with switchable interfaces, one-click copy and quick clear. No installer is published; the download is a source ZIP.",
          "tags": [
            "HTML",
            "Translation",
            "Single file"
          ]
        },
        "ko": {
          "title": "한영 번역 웹페이지",
          "desc": "极简 단일 파일 한영·중영 양방향 번역 웹페이지. 인터페이스 전환, 원클릭 복사, 빠른 지우기를 지원합니다. 이 프로젝트는 설치 프로그램이 없어 소스 압축 파일을 다운로드합니다.",
          "tags": [
            "HTML",
            "번역",
            "단일 파일"
          ]
        },
        "es": {
          "title": "Traductor chino-inglés",
          "desc": "Una página web de traducción bidireccional chino-inglés en un solo archivo, con cambio de interfaz, copia con un clic y borrado rápido. No hay instalador; la descarga es un ZIP con el código fuente.",
          "tags": [
            "HTML",
            "Traducción",
            "Archivo único"
          ]
        }
      },
      "github": "https://github.com/alanchan-io/Chinese-English-bilingual-translation",
      "detail": "detail.html?id=Chinese-English-bilingual-translation",
      "download": "https://github.com/alanchan-io/Chinese-English-bilingual-translation/archive/refs/heads/main.zip"
    },
    {
      "repo": "downloads-organizer",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "downloads-organizer",
          "desc": "Safe Windows Downloads folder organizer with Typer CLI and PySide6 GUI",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "downloads-organizer",
          "desc": "Safe Windows Downloads folder organizer with Typer CLI and PySide6 GUI",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "downloads-organizer",
          "desc": "Safe Windows Downloads folder organizer with Typer CLI and PySide6 GUI",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "downloads-organizer",
          "desc": "Safe Windows Downloads folder organizer with Typer CLI and PySide6 GUI",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "downloads-organizer",
          "desc": "Safe Windows Downloads folder organizer with Typer CLI and PySide6 GUI",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "downloads-organizer",
          "desc": "Safe Windows Downloads folder organizer with Typer CLI and PySide6 GUI",
          "tags": [
            "Python"
          ]
        }
      }
    },
    {
      "repo": "KeyVault",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "KeyVault",
          "desc": "KeyVault",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "KeyVault",
          "desc": "KeyVault",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "KeyVault",
          "desc": "KeyVault",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "KeyVault",
          "desc": "KeyVault",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "KeyVault",
          "desc": "KeyVault",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "KeyVault",
          "desc": "KeyVault",
          "tags": [
            "Python"
          ]
        }
      }
    },
    {
      "repo": "LocalPicPress",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "LocalPicPress",
          "desc": "LocalPicPress",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "LocalPicPress",
          "desc": "LocalPicPress",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "LocalPicPress",
          "desc": "LocalPicPress",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "LocalPicPress",
          "desc": "LocalPicPress",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "LocalPicPress",
          "desc": "LocalPicPress",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "LocalPicPress",
          "desc": "LocalPicPress",
          "tags": [
            "Python"
          ]
        }
      }
    },
    {
      "repo": "CoreFactory",
      "tag": "v0.4.0",
      "file": "CoreFactory2D.exe",
      "i18n": {
        "zh-CN": {
          "title": "星核工厂：无尽深空",
          "desc": "2D 俯视角异星自动化工厂 × 虫潮生存游戏。采矿、传送带物流、熔炼组装、电力网与逻辑电路，建造自动运转的工厂；定时虫潮来袭时用炮塔防守，向五颗星球与无尽深空扩张。",
          "tags": [
            "C#",
            "自动化",
            "生存"
          ]
        },
        "zh-TW": {
          "title": "星核工廠：無盡深空",
          "desc": "2D 俯視角異星自動化工廠 × 蟲潮生存遊戲。採礦、輸送帶物流、冶煉組裝、電力網與邏輯電路，建造自動運轉的工廠；定時蟲潮來襲時用砲塔防守，向五顆星球與無盡深空擴張。",
          "tags": [
            "C#",
            "自動化",
            "生存"
          ]
        },
        "ja": {
          "title": "コアファクトリー：無限の深宇宙",
          "desc": "2D 見下ろし型の異星自動化ファクトリー × 虫潮サバイバルゲーム。採掘、ベルト輸送、製錬・組み立て、電力網と論理回路で自動工場を築き、定期的な虫の襲来はタレットで防ぎながら五つの惑星へ拡大する。",
          "tags": [
            "C#",
            "自動化",
            "サバイバル"
          ]
        },
        "en": {
          "title": "Core Factory: Infinite Horizon",
          "desc": "A top-down 2D alien automation factory × bug-swarm survival game. Mine ore, build conveyor logistics, smelting and assembly lines, power grids and logic circuits, then defend your empire against timed bug waves across five planets.",
          "tags": [
            "C#",
            "Automation",
            "Survival"
          ]
        },
        "ko": {
          "title": "Core Factory: 무한 심우주",
          "desc": "2D 탑다운 외계 자동화 공장 × 벌레 떼 생존 게임. 채굴, 컨베이어 물류, 제련·조립, 전력망과 논리 회로로 자동 공장을 만들고, 주기적인 벌레 습격을 포탑으로 방어하며 다섯 행성과 무한 심우주로 확장합니다.",
          "tags": [
            "C#",
            "자동화",
            "생존"
          ]
        },
        "es": {
          "title": "Core Factory: Infinite Horizon",
          "desc": "Una fábrica alienígena automatizada × supervivencia de enjambres, en vista cenital 2D. Mina mineral, construye cintas transportadoras, fundición y ensamblaje, redes eléctricas y circuitos lógicos, y defiende tu imperio de oleadas de insectos en cinco planetas.",
          "tags": [
            "C#",
            "Automatización",
            "Supervivencia"
          ]
        }
      },
      "github": "https://github.com/alanchan-io/CoreFactory",
      "detail": "detail.html?id=CoreFactory",
      "download": "https://github.com/alanchan-io/CoreFactory/releases/download/v0.4.0/CoreFactory2D.exe"
    },
    {
      "repo": "TopMostPin",
      "tag": "window",
      "file": "TopMostPin.exe",
      "i18n": {
        "zh-CN": {
          "title": "TopMostPin",
          "desc": "Windows 托盘小工具：Ctrl+Alt+L 一键把指定窗口锁定置顶，并带高亮边框。",
          "tags": [
            "C#",
            "Windows",
            "效率"
          ]
        },
        "zh-TW": {
          "title": "TopMostPin",
          "desc": "Windows 托盤小工具：Ctrl+Alt+L 一鍵把指定視窗鎖定置頂，並帶高亮框線。",
          "tags": [
            "C#",
            "Windows",
            "效率"
          ]
        },
        "ja": {
          "title": "TopMostPin",
          "desc": "Windows トレイユーティリティ。Ctrl+Alt+L で指定ウィンドウを最前面に固定し、ハイライト枠を表示します。",
          "tags": [
            "C#",
            "Windows",
            "生産性"
          ]
        },
        "en": {
          "title": "TopMostPin",
          "desc": "A Windows tray utility: press Ctrl+Alt+L to pin a chosen window on top, with a highlighted border.",
          "tags": [
            "C#",
            "Windows",
            "Productivity"
          ]
        },
        "ko": {
          "title": "TopMostPin",
          "desc": "Windows 트레이 유틸리티: Ctrl+Alt+L로 지정한 창을 한 번에 맨 위에 고정하고 강조 테두리를 표시합니다.",
          "tags": [
            "C#",
            "Windows",
            "생산성"
          ]
        },
        "es": {
          "title": "TopMostPin",
          "desc": "Una utilidad de bandeja para Windows: pulsa Ctrl+Alt+L para fijar una ventana elegida en primer plano, con un borde resaltado.",
          "tags": [
            "C#",
            "Windows",
            "Productividad"
          ]
        }
      },
      "github": "https://github.com/alanchan-io/TopMostPin",
      "detail": "detail.html?id=TopMostPin",
      "download": "https://github.com/alanchan-io/TopMostPin/releases/download/window/TopMostPin.exe"
    },
    {
      "repo": "Axima",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "Axima",
          "desc": "Axima 系列综合入口 — 可验证上下文压缩技术栈与 Agent 生态 / Umbrella repo for the Axima verifiable compression stack",
          "tags": [
            "Tool"
          ]
        },
        "zh-TW": {
          "title": "Axima",
          "desc": "Axima 系列综合入口 — 可验证上下文压缩技术栈与 Agent 生态 / Umbrella repo for the Axima verifiable compression stack",
          "tags": [
            "Tool"
          ]
        },
        "ja": {
          "title": "Axima",
          "desc": "Axima 系列综合入口 — 可验证上下文压缩技术栈与 Agent 生态 / Umbrella repo for the Axima verifiable compression stack",
          "tags": [
            "Tool"
          ]
        },
        "en": {
          "title": "Axima",
          "desc": "Axima 系列综合入口 — 可验证上下文压缩技术栈与 Agent 生态 / Umbrella repo for the Axima verifiable compression stack",
          "tags": [
            "Tool"
          ]
        },
        "ko": {
          "title": "Axima",
          "desc": "Axima 系列综合入口 — 可验证上下文压缩技术栈与 Agent 生态 / Umbrella repo for the Axima verifiable compression stack",
          "tags": [
            "Tool"
          ]
        },
        "es": {
          "title": "Axima",
          "desc": "Axima 系列综合入口 — 可验证上下文压缩技术栈与 Agent 生态 / Umbrella repo for the Axima verifiable compression stack",
          "tags": [
            "Tool"
          ]
        }
      }
    },
    {
      "repo": "Axima-RT",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "Axima-RT",
          "desc": "PrismRT — zero-dependency WebGPU hybrid raster + path tracing 3D rendering library",
          "tags": [
            "JavaScript"
          ]
        },
        "zh-TW": {
          "title": "Axima-RT",
          "desc": "PrismRT — zero-dependency WebGPU hybrid raster + path tracing 3D rendering library",
          "tags": [
            "JavaScript"
          ]
        },
        "ja": {
          "title": "Axima-RT",
          "desc": "PrismRT — zero-dependency WebGPU hybrid raster + path tracing 3D rendering library",
          "tags": [
            "JavaScript"
          ]
        },
        "en": {
          "title": "Axima-RT",
          "desc": "PrismRT — zero-dependency WebGPU hybrid raster + path tracing 3D rendering library",
          "tags": [
            "JavaScript"
          ]
        },
        "ko": {
          "title": "Axima-RT",
          "desc": "PrismRT — zero-dependency WebGPU hybrid raster + path tracing 3D rendering library",
          "tags": [
            "JavaScript"
          ]
        },
        "es": {
          "title": "Axima-RT",
          "desc": "PrismRT — zero-dependency WebGPU hybrid raster + path tracing 3D rendering library",
          "tags": [
            "JavaScript"
          ]
        }
      }
    },
    {
      "repo": "Axima-DOCS",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "Axima-DOCS",
          "desc": "Axima 项目文档 / Documentation for the Axima open-source project series",
          "tags": [
            "HTML"
          ]
        },
        "zh-TW": {
          "title": "Axima-DOCS",
          "desc": "Axima 项目文档 / Documentation for the Axima open-source project series",
          "tags": [
            "HTML"
          ]
        },
        "ja": {
          "title": "Axima-DOCS",
          "desc": "Axima 项目文档 / Documentation for the Axima open-source project series",
          "tags": [
            "HTML"
          ]
        },
        "en": {
          "title": "Axima-DOCS",
          "desc": "Axima 项目文档 / Documentation for the Axima open-source project series",
          "tags": [
            "HTML"
          ]
        },
        "ko": {
          "title": "Axima-DOCS",
          "desc": "Axima 项目文档 / Documentation for the Axima open-source project series",
          "tags": [
            "HTML"
          ]
        },
        "es": {
          "title": "Axima-DOCS",
          "desc": "Axima 项目文档 / Documentation for the Axima open-source project series",
          "tags": [
            "HTML"
          ]
        }
      }
    },
    {
      "repo": "axima-agent-flux",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-agent-flux",
          "desc": "可验证的零模型上下文压缩 — Compact-Bench 官方数据默认配置下实测 63.1% 细节保留（5888/9330，可复现）",
          "tags": [
            "HTML"
          ]
        },
        "zh-TW": {
          "title": "axima-agent-flux",
          "desc": "可驗證的零模型脈絡壓縮 — Compact-Bench 官方數據默認配置下實測 63.1% 細節保留（5888/9330，可復現）",
          "tags": [
            "HTML"
          ]
        },
        "ja": {
          "title": "axima-agent-flux",
          "desc": "検証可能なゼロモデル・コンテキスト圧縮 — Compact-Bench 公式データのデフォルト設定で実測 63.1% の詳細を保持（5888/9330、再現可能）",
          "tags": [
            "HTML"
          ]
        },
        "en": {
          "title": "axima-agent-flux",
          "desc": "Verifiable zero-model context compression — 63.1% detail retention on Compact-Bench under default config (measured 5888/9330, reproducible)",
          "tags": [
            "HTML"
          ]
        },
        "ko": {
          "title": "axima-agent-flux",
          "desc": "Verifiable zero-model context compression — 63.1% detail retention on Compact-Bench under default config (measured 5888/9330, reproducible)",
          "tags": [
            "HTML"
          ]
        },
        "es": {
          "title": "axima-agent-flux",
          "desc": "Verifiable zero-model context compression — 63.1% detail retention on Compact-Bench under default config (measured 5888/9330, reproducible)",
          "tags": [
            "HTML"
          ]
        }
      }
    },
    {
      "repo": "Axima-Agent",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "Axima-Agent",
          "desc": "Axima-Agent",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "Axima-Agent",
          "desc": "Axima-Agent",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "Axima-Agent",
          "desc": "Axima-Agent",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "Axima-Agent",
          "desc": "Axima-Agent",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "Axima-Agent",
          "desc": "Axima-Agent",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "Axima-Agent",
          "desc": "Axima-Agent",
          "tags": [
            "Python"
          ]
        }
      }
    },
    {
      "repo": "axima-rt-texture-atlas",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-rt-texture-atlas",
          "desc": "RGBA8 shelf-packing texture atlas with CPU mip chain + manual 4-tap bilinear WGSL sampling (zero-dep JS + WGSL).",
          "tags": [
            "JavaScript"
          ]
        },
        "zh-TW": {
          "title": "axima-rt-texture-atlas",
          "desc": "RGBA8 shelf-packing texture atlas with CPU mip chain + manual 4-tap bilinear WGSL sampling (zero-dep JS + WGSL).",
          "tags": [
            "JavaScript"
          ]
        },
        "ja": {
          "title": "axima-rt-texture-atlas",
          "desc": "RGBA8 shelf-packing texture atlas with CPU mip chain + manual 4-tap bilinear WGSL sampling (zero-dep JS + WGSL).",
          "tags": [
            "JavaScript"
          ]
        },
        "en": {
          "title": "axima-rt-texture-atlas",
          "desc": "RGBA8 shelf-packing texture atlas with CPU mip chain + manual 4-tap bilinear WGSL sampling (zero-dep JS + WGSL).",
          "tags": [
            "JavaScript"
          ]
        },
        "ko": {
          "title": "axima-rt-texture-atlas",
          "desc": "RGBA8 shelf-packing texture atlas with CPU mip chain + manual 4-tap bilinear WGSL sampling (zero-dep JS + WGSL).",
          "tags": [
            "JavaScript"
          ]
        },
        "es": {
          "title": "axima-rt-texture-atlas",
          "desc": "RGBA8 shelf-packing texture atlas with CPU mip chain + manual 4-tap bilinear WGSL sampling (zero-dep JS + WGSL).",
          "tags": [
            "JavaScript"
          ]
        }
      }
    },
    {
      "repo": "axima-rt-temporal-reprojection",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-rt-temporal-reprojection",
          "desc": "PrismRT M18: temporal reprojection for progressive path tracing (history UBO, world-pos reprojection, depth rejection, heuristic blend, WGSL + JS).",
          "tags": [
            "JavaScript"
          ]
        },
        "zh-TW": {
          "title": "axima-rt-temporal-reprojection",
          "desc": "PrismRT M18: temporal reprojection for progressive path tracing (history UBO, world-pos reprojection, depth rejection, heuristic blend, WGSL + JS).",
          "tags": [
            "JavaScript"
          ]
        },
        "ja": {
          "title": "axima-rt-temporal-reprojection",
          "desc": "PrismRT M18: temporal reprojection for progressive path tracing (history UBO, world-pos reprojection, depth rejection, heuristic blend, WGSL + JS).",
          "tags": [
            "JavaScript"
          ]
        },
        "en": {
          "title": "axima-rt-temporal-reprojection",
          "desc": "PrismRT M18: temporal reprojection for progressive path tracing (history UBO, world-pos reprojection, depth rejection, heuristic blend, WGSL + JS).",
          "tags": [
            "JavaScript"
          ]
        },
        "ko": {
          "title": "axima-rt-temporal-reprojection",
          "desc": "PrismRT M18: temporal reprojection for progressive path tracing (history UBO, world-pos reprojection, depth rejection, heuristic blend, WGSL + JS).",
          "tags": [
            "JavaScript"
          ]
        },
        "es": {
          "title": "axima-rt-temporal-reprojection",
          "desc": "PrismRT M18: temporal reprojection for progressive path tracing (history UBO, world-pos reprojection, depth rejection, heuristic blend, WGSL + JS).",
          "tags": [
            "JavaScript"
          ]
        }
      }
    },
    {
      "repo": "axima-rt-single-file-bundler",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-rt-single-file-bundler",
          "desc": "Zero-dependency single-file bundler for WebGPU ES module apps: import graph topo sort, WGSL inlining, standalone HTML, --html general packing.",
          "tags": [
            "JavaScript"
          ]
        },
        "zh-TW": {
          "title": "axima-rt-single-file-bundler",
          "desc": "Zero-dependency single-file bundler for WebGPU ES module apps: import graph topo sort, WGSL inlining, standalone HTML, --html general packing.",
          "tags": [
            "JavaScript"
          ]
        },
        "ja": {
          "title": "axima-rt-single-file-bundler",
          "desc": "Zero-dependency single-file bundler for WebGPU ES module apps: import graph topo sort, WGSL inlining, standalone HTML, --html general packing.",
          "tags": [
            "JavaScript"
          ]
        },
        "en": {
          "title": "axima-rt-single-file-bundler",
          "desc": "Zero-dependency single-file bundler for WebGPU ES module apps: import graph topo sort, WGSL inlining, standalone HTML, --html general packing.",
          "tags": [
            "JavaScript"
          ]
        },
        "ko": {
          "title": "axima-rt-single-file-bundler",
          "desc": "Zero-dependency single-file bundler for WebGPU ES module apps: import graph topo sort, WGSL inlining, standalone HTML, --html general packing.",
          "tags": [
            "JavaScript"
          ]
        },
        "es": {
          "title": "axima-rt-single-file-bundler",
          "desc": "Zero-dependency single-file bundler for WebGPU ES module apps: import graph topo sort, WGSL inlining, standalone HTML, --html general packing.",
          "tags": [
            "JavaScript"
          ]
        }
      }
    },
    {
      "repo": "axima-rt-scene-tools",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-rt-scene-tools",
          "desc": "Scene graph toolkit: raycaster (BVH cache), frustum culling, collision (AABB/sphere/capsule + sweep/resolve), distance LOD and OrbitControls (zero-dep JS).",
          "tags": [
            "JavaScript"
          ]
        },
        "zh-TW": {
          "title": "axima-rt-scene-tools",
          "desc": "Scene graph toolkit: raycaster (BVH cache), frustum culling, collision (AABB/sphere/capsule + sweep/resolve), distance LOD and OrbitControls (zero-dep JS).",
          "tags": [
            "JavaScript"
          ]
        },
        "ja": {
          "title": "axima-rt-scene-tools",
          "desc": "Scene graph toolkit: raycaster (BVH cache), frustum culling, collision (AABB/sphere/capsule + sweep/resolve), distance LOD and OrbitControls (zero-dep JS).",
          "tags": [
            "JavaScript"
          ]
        },
        "en": {
          "title": "axima-rt-scene-tools",
          "desc": "Scene graph toolkit: raycaster (BVH cache), frustum culling, collision (AABB/sphere/capsule + sweep/resolve), distance LOD and OrbitControls (zero-dep JS).",
          "tags": [
            "JavaScript"
          ]
        },
        "ko": {
          "title": "axima-rt-scene-tools",
          "desc": "Scene graph toolkit: raycaster (BVH cache), frustum culling, collision (AABB/sphere/capsule + sweep/resolve), distance LOD and OrbitControls (zero-dep JS).",
          "tags": [
            "JavaScript"
          ]
        },
        "es": {
          "title": "axima-rt-scene-tools",
          "desc": "Scene graph toolkit: raycaster (BVH cache), frustum culling, collision (AABB/sphere/capsule + sweep/resolve), distance LOD and OrbitControls (zero-dep JS).",
          "tags": [
            "JavaScript"
          ]
        }
      }
    },
    {
      "repo": "axima-rt-procedural-materials",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-rt-procedural-materials",
          "desc": "Uber PBR material system + 13 procedural micro-texture WGSL shaders + 3D noise volume + weathering params (zero-dep JS + WGSL).",
          "tags": [
            "JavaScript"
          ]
        },
        "zh-TW": {
          "title": "axima-rt-procedural-materials",
          "desc": "Uber PBR material system + 13 procedural micro-texture WGSL shaders + 3D noise volume + weathering params (zero-dep JS + WGSL).",
          "tags": [
            "JavaScript"
          ]
        },
        "ja": {
          "title": "axima-rt-procedural-materials",
          "desc": "Uber PBR material system + 13 procedural micro-texture WGSL shaders + 3D noise volume + weathering params (zero-dep JS + WGSL).",
          "tags": [
            "JavaScript"
          ]
        },
        "en": {
          "title": "axima-rt-procedural-materials",
          "desc": "Uber PBR material system + 13 procedural micro-texture WGSL shaders + 3D noise volume + weathering params (zero-dep JS + WGSL).",
          "tags": [
            "JavaScript"
          ]
        },
        "ko": {
          "title": "axima-rt-procedural-materials",
          "desc": "Uber PBR material system + 13 procedural micro-texture WGSL shaders + 3D noise volume + weathering params (zero-dep JS + WGSL).",
          "tags": [
            "JavaScript"
          ]
        },
        "es": {
          "title": "axima-rt-procedural-materials",
          "desc": "Uber PBR material system + 13 procedural micro-texture WGSL shaders + 3D noise volume + weathering params (zero-dep JS + WGSL).",
          "tags": [
            "JavaScript"
          ]
        }
      }
    },
    {
      "repo": "axima-rt-procedural-geometry",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-rt-procedural-geometry",
          "desc": "Parametric geometry generators for WebGPU scenes: beveled box, lathe, sweep/tube, beveled extrude with holes, terrain, curvature & tangent helpers (zero-dep JS).",
          "tags": [
            "JavaScript"
          ]
        },
        "zh-TW": {
          "title": "axima-rt-procedural-geometry",
          "desc": "Parametric geometry generators for WebGPU scenes: beveled box, lathe, sweep/tube, beveled extrude with holes, terrain, curvature & tangent helpers (zero-dep JS).",
          "tags": [
            "JavaScript"
          ]
        },
        "ja": {
          "title": "axima-rt-procedural-geometry",
          "desc": "Parametric geometry generators for WebGPU scenes: beveled box, lathe, sweep/tube, beveled extrude with holes, terrain, curvature & tangent helpers (zero-dep JS).",
          "tags": [
            "JavaScript"
          ]
        },
        "en": {
          "title": "axima-rt-procedural-geometry",
          "desc": "Parametric geometry generators for WebGPU scenes: beveled box, lathe, sweep/tube, beveled extrude with holes, terrain, curvature & tangent helpers (zero-dep JS).",
          "tags": [
            "JavaScript"
          ]
        },
        "ko": {
          "title": "axima-rt-procedural-geometry",
          "desc": "Parametric geometry generators for WebGPU scenes: beveled box, lathe, sweep/tube, beveled extrude with holes, terrain, curvature & tangent helpers (zero-dep JS).",
          "tags": [
            "JavaScript"
          ]
        },
        "es": {
          "title": "axima-rt-procedural-geometry",
          "desc": "Parametric geometry generators for WebGPU scenes: beveled box, lathe, sweep/tube, beveled extrude with holes, terrain, curvature & tangent helpers (zero-dep JS).",
          "tags": [
            "JavaScript"
          ]
        }
      }
    },
    {
      "repo": "axima-rt-procedural-builders",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-rt-procedural-builders",
          "desc": "Procedural scene builders: architecture pavilion/staircase/window/wall, botany trees/sakura/leaves, East-Asian pagoda/torii/bridge, city towers/buildings/lamps, landscape mountain (zero-dep JS).",
          "tags": [
            "JavaScript"
          ]
        },
        "zh-TW": {
          "title": "axima-rt-procedural-builders",
          "desc": "Procedural scene builders: architecture pavilion/staircase/window/wall, botany trees/sakura/leaves, East-Asian pagoda/torii/bridge, city towers/buildings/lamps, landscape mountain (zero-dep JS).",
          "tags": [
            "JavaScript"
          ]
        },
        "ja": {
          "title": "axima-rt-procedural-builders",
          "desc": "Procedural scene builders: architecture pavilion/staircase/window/wall, botany trees/sakura/leaves, East-Asian pagoda/torii/bridge, city towers/buildings/lamps, landscape mountain (zero-dep JS).",
          "tags": [
            "JavaScript"
          ]
        },
        "en": {
          "title": "axima-rt-procedural-builders",
          "desc": "Procedural scene builders: architecture pavilion/staircase/window/wall, botany trees/sakura/leaves, East-Asian pagoda/torii/bridge, city towers/buildings/lamps, landscape mountain (zero-dep JS).",
          "tags": [
            "JavaScript"
          ]
        },
        "ko": {
          "title": "axima-rt-procedural-builders",
          "desc": "Procedural scene builders: architecture pavilion/staircase/window/wall, botany trees/sakura/leaves, East-Asian pagoda/torii/bridge, city towers/buildings/lamps, landscape mountain (zero-dep JS).",
          "tags": [
            "JavaScript"
          ]
        },
        "es": {
          "title": "axima-rt-procedural-builders",
          "desc": "Procedural scene builders: architecture pavilion/staircase/window/wall, botany trees/sakura/leaves, East-Asian pagoda/torii/bridge, city towers/buildings/lamps, landscape mountain (zero-dep JS).",
          "tags": [
            "JavaScript"
          ]
        }
      }
    },
    {
      "repo": "axima-rt-postfx",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-rt-postfx",
          "desc": "Unified post-processing WGSL: AgX / Khronos PBR Neutral tone mapping + sRGB, soft-knee bloom (separable Gaussian), screen-space lens flare.",
          "tags": [
            "WGSL"
          ]
        },
        "zh-TW": {
          "title": "axima-rt-postfx",
          "desc": "Unified post-processing WGSL: AgX / Khronos PBR Neutral tone mapping + sRGB, soft-knee bloom (separable Gaussian), screen-space lens flare.",
          "tags": [
            "WGSL"
          ]
        },
        "ja": {
          "title": "axima-rt-postfx",
          "desc": "Unified post-processing WGSL: AgX / Khronos PBR Neutral tone mapping + sRGB, soft-knee bloom (separable Gaussian), screen-space lens flare.",
          "tags": [
            "WGSL"
          ]
        },
        "en": {
          "title": "axima-rt-postfx",
          "desc": "Unified post-processing WGSL: AgX / Khronos PBR Neutral tone mapping + sRGB, soft-knee bloom (separable Gaussian), screen-space lens flare.",
          "tags": [
            "WGSL"
          ]
        },
        "ko": {
          "title": "axima-rt-postfx",
          "desc": "Unified post-processing WGSL: AgX / Khronos PBR Neutral tone mapping + sRGB, soft-knee bloom (separable Gaussian), screen-space lens flare.",
          "tags": [
            "WGSL"
          ]
        },
        "es": {
          "title": "axima-rt-postfx",
          "desc": "Unified post-processing WGSL: AgX / Khronos PBR Neutral tone mapping + sRGB, soft-knee bloom (separable Gaussian), screen-space lens flare.",
          "tags": [
            "WGSL"
          ]
        }
      }
    },
    {
      "repo": "axima-rt-pathtracer",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-rt-pathtracer",
          "desc": "Progressive WebGPU compute path tracer: Uber BSDF (GGX/aniso/clearcoat/sheen/transmission/dispersion/SSS), NEE+MIS, analytic sky + sun disc, thin-lens DOF (WGSL + zero-dep JS).",
          "tags": [
            "WGSL"
          ]
        },
        "zh-TW": {
          "title": "axima-rt-pathtracer",
          "desc": "Progressive WebGPU compute path tracer: Uber BSDF (GGX/aniso/clearcoat/sheen/transmission/dispersion/SSS), NEE+MIS, analytic sky + sun disc, thin-lens DOF (WGSL + zero-dep JS).",
          "tags": [
            "WGSL"
          ]
        },
        "ja": {
          "title": "axima-rt-pathtracer",
          "desc": "Progressive WebGPU compute path tracer: Uber BSDF (GGX/aniso/clearcoat/sheen/transmission/dispersion/SSS), NEE+MIS, analytic sky + sun disc, thin-lens DOF (WGSL + zero-dep JS).",
          "tags": [
            "WGSL"
          ]
        },
        "en": {
          "title": "axima-rt-pathtracer",
          "desc": "Progressive WebGPU compute path tracer: Uber BSDF (GGX/aniso/clearcoat/sheen/transmission/dispersion/SSS), NEE+MIS, analytic sky + sun disc, thin-lens DOF (WGSL + zero-dep JS).",
          "tags": [
            "WGSL"
          ]
        },
        "ko": {
          "title": "axima-rt-pathtracer",
          "desc": "Progressive WebGPU compute path tracer: Uber BSDF (GGX/aniso/clearcoat/sheen/transmission/dispersion/SSS), NEE+MIS, analytic sky + sun disc, thin-lens DOF (WGSL + zero-dep JS).",
          "tags": [
            "WGSL"
          ]
        },
        "es": {
          "title": "axima-rt-pathtracer",
          "desc": "Progressive WebGPU compute path tracer: Uber BSDF (GGX/aniso/clearcoat/sheen/transmission/dispersion/SSS), NEE+MIS, analytic sky + sun disc, thin-lens DOF (WGSL + zero-dep JS).",
          "tags": [
            "WGSL"
          ]
        }
      }
    },
    {
      "repo": "axima-rt-light-cdf",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-rt-light-cdf",
          "desc": "PrismRT M21: power-weighted Light CDF with O(log n) binary search selection for up to 256 analytic lights (WGSL + JS).",
          "tags": [
            "JavaScript"
          ]
        },
        "zh-TW": {
          "title": "axima-rt-light-cdf",
          "desc": "PrismRT M21: power-weighted Light CDF with O(log n) binary search selection for up to 256 analytic lights (WGSL + JS).",
          "tags": [
            "JavaScript"
          ]
        },
        "ja": {
          "title": "axima-rt-light-cdf",
          "desc": "PrismRT M21: power-weighted Light CDF with O(log n) binary search selection for up to 256 analytic lights (WGSL + JS).",
          "tags": [
            "JavaScript"
          ]
        },
        "en": {
          "title": "axima-rt-light-cdf",
          "desc": "PrismRT M21: power-weighted Light CDF with O(log n) binary search selection for up to 256 analytic lights (WGSL + JS).",
          "tags": [
            "JavaScript"
          ]
        },
        "ko": {
          "title": "axima-rt-light-cdf",
          "desc": "PrismRT M21: power-weighted Light CDF with O(log n) binary search selection for up to 256 analytic lights (WGSL + JS).",
          "tags": [
            "JavaScript"
          ]
        },
        "es": {
          "title": "axima-rt-light-cdf",
          "desc": "PrismRT M21: power-weighted Light CDF with O(log n) binary search selection for up to 256 analytic lights (WGSL + JS).",
          "tags": [
            "JavaScript"
          ]
        }
      }
    },
    {
      "repo": "axima-rt-ibl-prefilter",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-rt-ibl-prefilter",
          "desc": "Equirectangular GGX specular prefilter (multi-mip) + cosine irradiance from analytic sky (WGSL compute, zero-dep).",
          "tags": [
            "WGSL"
          ]
        },
        "zh-TW": {
          "title": "axima-rt-ibl-prefilter",
          "desc": "Equirectangular GGX specular prefilter (multi-mip) + cosine irradiance from analytic sky (WGSL compute, zero-dep).",
          "tags": [
            "WGSL"
          ]
        },
        "ja": {
          "title": "axima-rt-ibl-prefilter",
          "desc": "Equirectangular GGX specular prefilter (multi-mip) + cosine irradiance from analytic sky (WGSL compute, zero-dep).",
          "tags": [
            "WGSL"
          ]
        },
        "en": {
          "title": "axima-rt-ibl-prefilter",
          "desc": "Equirectangular GGX specular prefilter (multi-mip) + cosine irradiance from analytic sky (WGSL compute, zero-dep).",
          "tags": [
            "WGSL"
          ]
        },
        "ko": {
          "title": "axima-rt-ibl-prefilter",
          "desc": "Equirectangular GGX specular prefilter (multi-mip) + cosine irradiance from analytic sky (WGSL compute, zero-dep).",
          "tags": [
            "WGSL"
          ]
        },
        "es": {
          "title": "axima-rt-ibl-prefilter",
          "desc": "Equirectangular GGX specular prefilter (multi-mip) + cosine irradiance from analytic sky (WGSL compute, zero-dep).",
          "tags": [
            "WGSL"
          ]
        }
      }
    },
    {
      "repo": "axima-rt-hybrid-renderer",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-rt-hybrid-renderer",
          "desc": "GPU-instanced forward WebGPU renderer: shadow maps (PCF), spot perspective shadows, SSAO, frustum culling, MSAA HDR, shared Uber BSDF.",
          "tags": [
            "WGSL"
          ]
        },
        "zh-TW": {
          "title": "axima-rt-hybrid-renderer",
          "desc": "GPU-instanced forward WebGPU renderer: shadow maps (PCF), spot perspective shadows, SSAO, frustum culling, MSAA HDR, shared Uber BSDF.",
          "tags": [
            "WGSL"
          ]
        },
        "ja": {
          "title": "axima-rt-hybrid-renderer",
          "desc": "GPU-instanced forward WebGPU renderer: shadow maps (PCF), spot perspective shadows, SSAO, frustum culling, MSAA HDR, shared Uber BSDF.",
          "tags": [
            "WGSL"
          ]
        },
        "en": {
          "title": "axima-rt-hybrid-renderer",
          "desc": "GPU-instanced forward WebGPU renderer: shadow maps (PCF), spot perspective shadows, SSAO, frustum culling, MSAA HDR, shared Uber BSDF.",
          "tags": [
            "WGSL"
          ]
        },
        "ko": {
          "title": "axima-rt-hybrid-renderer",
          "desc": "GPU-instanced forward WebGPU renderer: shadow maps (PCF), spot perspective shadows, SSAO, frustum culling, MSAA HDR, shared Uber BSDF.",
          "tags": [
            "WGSL"
          ]
        },
        "es": {
          "title": "axima-rt-hybrid-renderer",
          "desc": "GPU-instanced forward WebGPU renderer: shadow maps (PCF), spot perspective shadows, SSAO, frustum culling, MSAA HDR, shared Uber BSDF.",
          "tags": [
            "WGSL"
          ]
        }
      }
    },
    {
      "repo": "axima-rt-heterogeneous-fog",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-rt-heterogeneous-fog",
          "desc": "PrismRT M17: noise-modulated heterogeneous fog for path tracing (3D-noise density, numeric transmittance & free-flight inversion, WGSL).",
          "tags": [
            "WGSL"
          ]
        },
        "zh-TW": {
          "title": "axima-rt-heterogeneous-fog",
          "desc": "PrismRT M17: noise-modulated heterogeneous fog for path tracing (3D-noise density, numeric transmittance & free-flight inversion, WGSL).",
          "tags": [
            "WGSL"
          ]
        },
        "ja": {
          "title": "axima-rt-heterogeneous-fog",
          "desc": "PrismRT M17: noise-modulated heterogeneous fog for path tracing (3D-noise density, numeric transmittance & free-flight inversion, WGSL).",
          "tags": [
            "WGSL"
          ]
        },
        "en": {
          "title": "axima-rt-heterogeneous-fog",
          "desc": "PrismRT M17: noise-modulated heterogeneous fog for path tracing (3D-noise density, numeric transmittance & free-flight inversion, WGSL).",
          "tags": [
            "WGSL"
          ]
        },
        "ko": {
          "title": "axima-rt-heterogeneous-fog",
          "desc": "PrismRT M17: noise-modulated heterogeneous fog for path tracing (3D-noise density, numeric transmittance & free-flight inversion, WGSL).",
          "tags": [
            "WGSL"
          ]
        },
        "es": {
          "title": "axima-rt-heterogeneous-fog",
          "desc": "PrismRT M17: noise-modulated heterogeneous fog for path tracing (3D-noise density, numeric transmittance & free-flight inversion, WGSL).",
          "tags": [
            "WGSL"
          ]
        }
      }
    },
    {
      "repo": "axima-rt-hdri-environment",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-rt-hdri-environment",
          "desc": "PrismRT M16: Radiance .hdr (RGBE) decoder + half-float conversion for WebGPU HDRI sky/IBL (zero-dep ESM).",
          "tags": [
            "JavaScript"
          ]
        },
        "zh-TW": {
          "title": "axima-rt-hdri-environment",
          "desc": "PrismRT M16: Radiance .hdr (RGBE) decoder + half-float conversion for WebGPU HDRI sky/IBL (zero-dep ESM).",
          "tags": [
            "JavaScript"
          ]
        },
        "ja": {
          "title": "axima-rt-hdri-environment",
          "desc": "PrismRT M16: Radiance .hdr (RGBE) decoder + half-float conversion for WebGPU HDRI sky/IBL (zero-dep ESM).",
          "tags": [
            "JavaScript"
          ]
        },
        "en": {
          "title": "axima-rt-hdri-environment",
          "desc": "PrismRT M16: Radiance .hdr (RGBE) decoder + half-float conversion for WebGPU HDRI sky/IBL (zero-dep ESM).",
          "tags": [
            "JavaScript"
          ]
        },
        "ko": {
          "title": "axima-rt-hdri-environment",
          "desc": "PrismRT M16: Radiance .hdr (RGBE) decoder + half-float conversion for WebGPU HDRI sky/IBL (zero-dep ESM).",
          "tags": [
            "JavaScript"
          ]
        },
        "es": {
          "title": "axima-rt-hdri-environment",
          "desc": "PrismRT M16: Radiance .hdr (RGBE) decoder + half-float conversion for WebGPU HDRI sky/IBL (zero-dep ESM).",
          "tags": [
            "JavaScript"
          ]
        }
      }
    },
    {
      "repo": "axima-rt-gpu-contract",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-rt-gpu-contract",
          "desc": "PrismRT GPU memory-layout contract: byte-exact CPU/WGSL struct strides, offsets, BufferWriter & buffer registry (zero-dep ESM).",
          "tags": [
            "JavaScript"
          ]
        },
        "zh-TW": {
          "title": "axima-rt-gpu-contract",
          "desc": "PrismRT GPU memory-layout contract: byte-exact CPU/WGSL struct strides, offsets, BufferWriter & buffer registry (zero-dep ESM).",
          "tags": [
            "JavaScript"
          ]
        },
        "ja": {
          "title": "axima-rt-gpu-contract",
          "desc": "PrismRT GPU memory-layout contract: byte-exact CPU/WGSL struct strides, offsets, BufferWriter & buffer registry (zero-dep ESM).",
          "tags": [
            "JavaScript"
          ]
        },
        "en": {
          "title": "axima-rt-gpu-contract",
          "desc": "PrismRT GPU memory-layout contract: byte-exact CPU/WGSL struct strides, offsets, BufferWriter & buffer registry (zero-dep ESM).",
          "tags": [
            "JavaScript"
          ]
        },
        "ko": {
          "title": "axima-rt-gpu-contract",
          "desc": "PrismRT GPU memory-layout contract: byte-exact CPU/WGSL struct strides, offsets, BufferWriter & buffer registry (zero-dep ESM).",
          "tags": [
            "JavaScript"
          ]
        },
        "es": {
          "title": "axima-rt-gpu-contract",
          "desc": "PrismRT GPU memory-layout contract: byte-exact CPU/WGSL struct strides, offsets, BufferWriter & buffer registry (zero-dep ESM).",
          "tags": [
            "JavaScript"
          ]
        }
      }
    },
    {
      "repo": "axima-rt-fft-ocean",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-rt-fft-ocean",
          "desc": "PrismRT M24: FFT ocean wave height field (Phillips spectrum + radix-2 2D inverse FFT, pure CPU, zero-dep ESM).",
          "tags": [
            "JavaScript"
          ]
        },
        "zh-TW": {
          "title": "axima-rt-fft-ocean",
          "desc": "PrismRT M24: FFT ocean wave height field (Phillips spectrum + radix-2 2D inverse FFT, pure CPU, zero-dep ESM).",
          "tags": [
            "JavaScript"
          ]
        },
        "ja": {
          "title": "axima-rt-fft-ocean",
          "desc": "PrismRT M24: FFT ocean wave height field (Phillips spectrum + radix-2 2D inverse FFT, pure CPU, zero-dep ESM).",
          "tags": [
            "JavaScript"
          ]
        },
        "en": {
          "title": "axima-rt-fft-ocean",
          "desc": "PrismRT M24: FFT ocean wave height field (Phillips spectrum + radix-2 2D inverse FFT, pure CPU, zero-dep ESM).",
          "tags": [
            "JavaScript"
          ]
        },
        "ko": {
          "title": "axima-rt-fft-ocean",
          "desc": "PrismRT M24: FFT ocean wave height field (Phillips spectrum + radix-2 2D inverse FFT, pure CPU, zero-dep ESM).",
          "tags": [
            "JavaScript"
          ]
        },
        "es": {
          "title": "axima-rt-fft-ocean",
          "desc": "PrismRT M24: FFT ocean wave height field (Phillips spectrum + radix-2 2D inverse FFT, pure CPU, zero-dep ESM).",
          "tags": [
            "JavaScript"
          ]
        }
      }
    },
    {
      "repo": "axima-rt-dual-mode-textures",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-rt-dual-mode-textures",
          "desc": "PrismRT M20: dual-mode texture loading — same scene loads external images in dev and inlined data: URIs in single-file builds (ESM).",
          "tags": [
            "JavaScript"
          ]
        },
        "zh-TW": {
          "title": "axima-rt-dual-mode-textures",
          "desc": "PrismRT M20: dual-mode texture loading — same scene loads external images in dev and inlined data: URIs in single-file builds (ESM).",
          "tags": [
            "JavaScript"
          ]
        },
        "ja": {
          "title": "axima-rt-dual-mode-textures",
          "desc": "PrismRT M20: dual-mode texture loading — same scene loads external images in dev and inlined data: URIs in single-file builds (ESM).",
          "tags": [
            "JavaScript"
          ]
        },
        "en": {
          "title": "axima-rt-dual-mode-textures",
          "desc": "PrismRT M20: dual-mode texture loading — same scene loads external images in dev and inlined data: URIs in single-file builds (ESM).",
          "tags": [
            "JavaScript"
          ]
        },
        "ko": {
          "title": "axima-rt-dual-mode-textures",
          "desc": "PrismRT M20: dual-mode texture loading — same scene loads external images in dev and inlined data: URIs in single-file builds (ESM).",
          "tags": [
            "JavaScript"
          ]
        },
        "es": {
          "title": "axima-rt-dual-mode-textures",
          "desc": "PrismRT M20: dual-mode texture loading — same scene loads external images in dev and inlined data: URIs in single-file builds (ESM).",
          "tags": [
            "JavaScript"
          ]
        }
      }
    },
    {
      "repo": "axima-rt-catmull-clark",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-rt-catmull-clark",
          "desc": "PrismRT M22: Catmull-Clark subdivision surface for triangle meshes (pure CPU, zero-dep ESM).",
          "tags": [
            "JavaScript"
          ]
        },
        "zh-TW": {
          "title": "axima-rt-catmull-clark",
          "desc": "PrismRT M22: Catmull-Clark subdivision surface for triangle meshes (pure CPU, zero-dep ESM).",
          "tags": [
            "JavaScript"
          ]
        },
        "ja": {
          "title": "axima-rt-catmull-clark",
          "desc": "PrismRT M22: Catmull-Clark subdivision surface for triangle meshes (pure CPU, zero-dep ESM).",
          "tags": [
            "JavaScript"
          ]
        },
        "en": {
          "title": "axima-rt-catmull-clark",
          "desc": "PrismRT M22: Catmull-Clark subdivision surface for triangle meshes (pure CPU, zero-dep ESM).",
          "tags": [
            "JavaScript"
          ]
        },
        "ko": {
          "title": "axima-rt-catmull-clark",
          "desc": "PrismRT M22: Catmull-Clark subdivision surface for triangle meshes (pure CPU, zero-dep ESM).",
          "tags": [
            "JavaScript"
          ]
        },
        "es": {
          "title": "axima-rt-catmull-clark",
          "desc": "PrismRT M22: Catmull-Clark subdivision surface for triangle meshes (pure CPU, zero-dep ESM).",
          "tags": [
            "JavaScript"
          ]
        }
      }
    },
    {
      "repo": "axima-rt-bvh",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-rt-bvh",
          "desc": "CPU binned-SAH BVH + TLAS with GPU-identical node layout and WGSL stack traversal (zero-dep JS + WGSL).",
          "tags": [
            "JavaScript"
          ]
        },
        "zh-TW": {
          "title": "axima-rt-bvh",
          "desc": "CPU binned-SAH BVH + TLAS with GPU-identical node layout and WGSL stack traversal (zero-dep JS + WGSL).",
          "tags": [
            "JavaScript"
          ]
        },
        "ja": {
          "title": "axima-rt-bvh",
          "desc": "CPU binned-SAH BVH + TLAS with GPU-identical node layout and WGSL stack traversal (zero-dep JS + WGSL).",
          "tags": [
            "JavaScript"
          ]
        },
        "en": {
          "title": "axima-rt-bvh",
          "desc": "CPU binned-SAH BVH + TLAS with GPU-identical node layout and WGSL stack traversal (zero-dep JS + WGSL).",
          "tags": [
            "JavaScript"
          ]
        },
        "ko": {
          "title": "axima-rt-bvh",
          "desc": "CPU binned-SAH BVH + TLAS with GPU-identical node layout and WGSL stack traversal (zero-dep JS + WGSL).",
          "tags": [
            "JavaScript"
          ]
        },
        "es": {
          "title": "axima-rt-bvh",
          "desc": "CPU binned-SAH BVH + TLAS with GPU-identical node layout and WGSL stack traversal (zero-dep JS + WGSL).",
          "tags": [
            "JavaScript"
          ]
        }
      }
    },
    {
      "repo": "axima-rt-blue-noise",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-rt-blue-noise",
          "desc": "PrismRT M23: tileable blue-noise dither tiles via Ulichney void-and-cluster (pure CPU, zero-dep ESM).",
          "tags": [
            "JavaScript"
          ]
        },
        "zh-TW": {
          "title": "axima-rt-blue-noise",
          "desc": "PrismRT M23: tileable blue-noise dither tiles via Ulichney void-and-cluster (pure CPU, zero-dep ESM).",
          "tags": [
            "JavaScript"
          ]
        },
        "ja": {
          "title": "axima-rt-blue-noise",
          "desc": "PrismRT M23: tileable blue-noise dither tiles via Ulichney void-and-cluster (pure CPU, zero-dep ESM).",
          "tags": [
            "JavaScript"
          ]
        },
        "en": {
          "title": "axima-rt-blue-noise",
          "desc": "PrismRT M23: tileable blue-noise dither tiles via Ulichney void-and-cluster (pure CPU, zero-dep ESM).",
          "tags": [
            "JavaScript"
          ]
        },
        "ko": {
          "title": "axima-rt-blue-noise",
          "desc": "PrismRT M23: tileable blue-noise dither tiles via Ulichney void-and-cluster (pure CPU, zero-dep ESM).",
          "tags": [
            "JavaScript"
          ]
        },
        "es": {
          "title": "axima-rt-blue-noise",
          "desc": "PrismRT M23: tileable blue-noise dither tiles via Ulichney void-and-cluster (pure CPU, zero-dep ESM).",
          "tags": [
            "JavaScript"
          ]
        }
      }
    },
    {
      "repo": "axima-rt-atrous-denoiser",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-rt-atrous-denoiser",
          "desc": "Edge-stopping À-Trous wavelet denoiser for path-traced images (WGSL compute; world normal + linear depth + albedo + variance guided).",
          "tags": [
            "WGSL"
          ]
        },
        "zh-TW": {
          "title": "axima-rt-atrous-denoiser",
          "desc": "Edge-stopping À-Trous wavelet denoiser for path-traced images (WGSL compute; world normal + linear depth + albedo + variance guided).",
          "tags": [
            "WGSL"
          ]
        },
        "ja": {
          "title": "axima-rt-atrous-denoiser",
          "desc": "Edge-stopping À-Trous wavelet denoiser for path-traced images (WGSL compute; world normal + linear depth + albedo + variance guided).",
          "tags": [
            "WGSL"
          ]
        },
        "en": {
          "title": "axima-rt-atrous-denoiser",
          "desc": "Edge-stopping À-Trous wavelet denoiser for path-traced images (WGSL compute; world normal + linear depth + albedo + variance guided).",
          "tags": [
            "WGSL"
          ]
        },
        "ko": {
          "title": "axima-rt-atrous-denoiser",
          "desc": "Edge-stopping À-Trous wavelet denoiser for path-traced images (WGSL compute; world normal + linear depth + albedo + variance guided).",
          "tags": [
            "WGSL"
          ]
        },
        "es": {
          "title": "axima-rt-atrous-denoiser",
          "desc": "Edge-stopping À-Trous wavelet denoiser for path-traced images (WGSL compute; world normal + linear depth + albedo + variance guided).",
          "tags": [
            "WGSL"
          ]
        }
      }
    },
    {
      "repo": "axima-rt-asset-io",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-rt-asset-io",
          "desc": "glTF 2.0 GLB parser/writer + OBJ/MTL loader with textures, animations, skinning, morph targets and KHR_* material/light extensions (zero-dep JS).",
          "tags": [
            "JavaScript"
          ]
        },
        "zh-TW": {
          "title": "axima-rt-asset-io",
          "desc": "glTF 2.0 GLB parser/writer + OBJ/MTL loader with textures, animations, skinning, morph targets and KHR_* material/light extensions (zero-dep JS).",
          "tags": [
            "JavaScript"
          ]
        },
        "ja": {
          "title": "axima-rt-asset-io",
          "desc": "glTF 2.0 GLB parser/writer + OBJ/MTL loader with textures, animations, skinning, morph targets and KHR_* material/light extensions (zero-dep JS).",
          "tags": [
            "JavaScript"
          ]
        },
        "en": {
          "title": "axima-rt-asset-io",
          "desc": "glTF 2.0 GLB parser/writer + OBJ/MTL loader with textures, animations, skinning, morph targets and KHR_* material/light extensions (zero-dep JS).",
          "tags": [
            "JavaScript"
          ]
        },
        "ko": {
          "title": "axima-rt-asset-io",
          "desc": "glTF 2.0 GLB parser/writer + OBJ/MTL loader with textures, animations, skinning, morph targets and KHR_* material/light extensions (zero-dep JS).",
          "tags": [
            "JavaScript"
          ]
        },
        "es": {
          "title": "axima-rt-asset-io",
          "desc": "glTF 2.0 GLB parser/writer + OBJ/MTL loader with textures, animations, skinning, morph targets and KHR_* material/light extensions (zero-dep JS).",
          "tags": [
            "JavaScript"
          ]
        }
      }
    },
    {
      "repo": "axima-agent-spec",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-agent-spec",
          "desc": "跨语言规格书 — 纯文档零代码，定义 Axima 系列的行为契约",
          "tags": [
            "Tool"
          ]
        },
        "zh-TW": {
          "title": "axima-agent-spec",
          "desc": "跨語言規格書 — 純文件零程式碼，定義 Axima 系列的行為契約",
          "tags": [
            "Tool"
          ]
        },
        "ja": {
          "title": "axima-agent-spec",
          "desc": "クロス言語仕様書 — ドキュメントのみ・コードなし、Axima シリーズの動作契約を定義",
          "tags": [
            "Tool"
          ]
        },
        "en": {
          "title": "axima-agent-spec",
          "desc": "Cross-language specification — docs only, zero code, defining the behavioral contract of the Axima series",
          "tags": [
            "Tool"
          ]
        },
        "ko": {
          "title": "axima-agent-spec",
          "desc": "Cross-language specification — docs only, zero code, defining the behavioral contract of the Axima series",
          "tags": [
            "Tool"
          ]
        },
        "es": {
          "title": "axima-agent-spec",
          "desc": "Cross-language specification — docs only, zero code, defining the behavioral contract of the Axima series",
          "tags": [
            "Tool"
          ]
        }
      }
    },
    {
      "repo": "axima-agent-bench",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-agent-bench",
          "desc": "可重放轨迹评测 — Token/正确率基准，证明压缩真的有效",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "axima-agent-bench",
          "desc": "可重放轨迹评测 — Token/正确率基准，证明压缩真的有效",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "axima-agent-bench",
          "desc": "可重放轨迹评测 — Token/正确率基准，证明压缩真的有效",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "axima-agent-bench",
          "desc": "可重放轨迹评测 — Token/正确率基准，证明压缩真的有效",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "axima-agent-bench",
          "desc": "可重放轨迹评测 — Token/正确率基准，证明压缩真的有效",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "axima-agent-bench",
          "desc": "可重放轨迹评测 — Token/正确率基准，证明压缩真的有效",
          "tags": [
            "Python"
          ]
        }
      }
    },
    {
      "repo": "axima-agent-guard",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-agent-guard",
          "desc": "隔离、安全与容错层 — 路径沙箱、命令黑名单、权限确认、白名单",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "axima-agent-guard",
          "desc": "隔离、安全与容错层 — 路径沙箱、命令黑名单、权限确认、白名单",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "axima-agent-guard",
          "desc": "隔离、安全与容错层 — 路径沙箱、命令黑名单、权限确认、白名单",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "axima-agent-guard",
          "desc": "隔离、安全与容错层 — 路径沙箱、命令黑名单、权限确认、白名单",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "axima-agent-guard",
          "desc": "隔离、安全与容错层 — 路径沙箱、命令黑名单、权限确认、白名单",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "axima-agent-guard",
          "desc": "隔离、安全与容错层 — 路径沙箱、命令黑名单、权限确认、白名单",
          "tags": [
            "Python"
          ]
        }
      }
    },
    {
      "repo": "axima-agent-map",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-agent-map",
          "desc": "代码理解层 — 让 Agent 看懂代码结构与依赖关系",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "axima-agent-map",
          "desc": "代码理解层 — 让 Agent 看懂代码结构与依赖关系",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "axima-agent-map",
          "desc": "代码理解层 — 让 Agent 看懂代码结构与依赖关系",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "axima-agent-map",
          "desc": "代码理解层 — 让 Agent 看懂代码结构与依赖关系",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "axima-agent-map",
          "desc": "代码理解层 — 让 Agent 看懂代码结构与依赖关系",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "axima-agent-map",
          "desc": "代码理解层 — 让 Agent 看懂代码结构与依赖关系",
          "tags": [
            "Python"
          ]
        }
      }
    },
    {
      "repo": "axima-agent-evolve",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-agent-evolve",
          "desc": "AI 自动进化与 Skill 自创建 — 从成功轨迹沉淀可复用技能",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "axima-agent-evolve",
          "desc": "AI 自动进化与 Skill 自创建 — 从成功轨迹沉淀可复用技能",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "axima-agent-evolve",
          "desc": "AI 自动进化与 Skill 自创建 — 从成功轨迹沉淀可复用技能",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "axima-agent-evolve",
          "desc": "AI 自动进化与 Skill 自创建 — 从成功轨迹沉淀可复用技能",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "axima-agent-evolve",
          "desc": "AI 自动进化与 Skill 自创建 — 从成功轨迹沉淀可复用技能",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "axima-agent-evolve",
          "desc": "AI 自动进化与 Skill 自创建 — 从成功轨迹沉淀可复用技能",
          "tags": [
            "Python"
          ]
        }
      }
    },
    {
      "repo": "axima-agent-kit",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-agent-kit",
          "desc": "通用工具与 MCP 插槽 — 工具注册表、SSRF 防护、并发调度",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "axima-agent-kit",
          "desc": "通用工具与 MCP 插槽 — 工具注册表、SSRF 防护、并发调度",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "axima-agent-kit",
          "desc": "通用工具与 MCP 插槽 — 工具注册表、SSRF 防护、并发调度",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "axima-agent-kit",
          "desc": "通用工具与 MCP 插槽 — 工具注册表、SSRF 防护、并发调度",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "axima-agent-kit",
          "desc": "通用工具与 MCP 插槽 — 工具注册表、SSRF 防护、并发调度",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "axima-agent-kit",
          "desc": "通用工具与 MCP 插槽 — 工具注册表、SSRF 防护、并发调度",
          "tags": [
            "Python"
          ]
        }
      }
    },
    {
      "repo": "axima-agent-mem",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-agent-mem",
          "desc": "跨项目长期记忆库 — 语义搜索、分层记忆、持久化为 JSON",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "axima-agent-mem",
          "desc": "跨项目长期记忆库 — 语义搜索、分层记忆、持久化为 JSON",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "axima-agent-mem",
          "desc": "跨项目长期记忆库 — 语义搜索、分层记忆、持久化为 JSON",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "axima-agent-mem",
          "desc": "跨项目长期记忆库 — 语义搜索、分层记忆、持久化为 JSON",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "axima-agent-mem",
          "desc": "跨项目长期记忆库 — 语义搜索、分层记忆、持久化为 JSON",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "axima-agent-mem",
          "desc": "跨项目长期记忆库 — 语义搜索、分层记忆、持久化为 JSON",
          "tags": [
            "Python"
          ]
        }
      }
    },
    {
      "repo": "axima-agent-wire",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "axima-agent-wire",
          "desc": "模型 API 统一封装 — 格式差异、串流解析、超时重试、速率限制",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "axima-agent-wire",
          "desc": "模型 API 统一封装 — 格式差异、串流解析、超时重试、速率限制",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "axima-agent-wire",
          "desc": "模型 API 统一封装 — 格式差异、串流解析、超时重试、速率限制",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "axima-agent-wire",
          "desc": "模型 API 统一封装 — 格式差异、串流解析、超时重试、速率限制",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "axima-agent-wire",
          "desc": "模型 API 统一封装 — 格式差异、串流解析、超时重试、速率限制",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "axima-agent-wire",
          "desc": "模型 API 统一封装 — 格式差异、串流解析、超时重试、速率限制",
          "tags": [
            "Python"
          ]
        }
      }
    },
    {
      "repo": "Axima-Flux",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "Axima-Flux",
          "desc": "可验证的零模型上下文压缩，用于AI代理。在Compact-Bench官方数据（9330原子）上，细节保留率为81.6%。",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "Axima-Flux",
          "desc": "可验证零模型情境壓縮對AI代理。在Compact-Bench官方數據上保留81.6%細節 (9330原子)。",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "Axima-Flux",
          "desc": "検証可能なゼロモデルコンテキスト圧縮AIエージェント向け。Compact-Benchの公式データで81.6%の詳細保持率 (9330 atoms)",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "Axima-Flux",
          "desc": "Verifiable zero-model context compression for AI agents. 81.6% detail retention on Compact-Bench official data (9330 atoms).",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "Axima-Flux",
          "desc": "Verifiable zero-model context compression for AI agents. 81.6% detail retention on Compact-Bench official data (9330 atoms).",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "Axima-Flux",
          "desc": "Verifiable zero-model context compression for AI agents. 81.6% detail retention on Compact-Bench official data (9330 atoms).",
          "tags": [
            "Python"
          ]
        }
      }
    },
    {
      "repo": "Axima-KIT",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "Axima-KIT",
          "desc": "Axima-KIT",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "Axima-KIT",
          "desc": "Axima-KIT",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "Axima-KIT",
          "desc": "Axima-KIT",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "Axima-KIT",
          "desc": "Axima-KIT",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "Axima-KIT",
          "desc": "Axima-KIT",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "Axima-KIT",
          "desc": "Axima-KIT",
          "tags": [
            "Python"
          ]
        }
      }
    },
    {
      "repo": "Axima-SPEC",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "Axima-SPEC",
          "desc": "Axima-SPEC",
          "tags": [
            "Tool"
          ]
        },
        "zh-TW": {
          "title": "Axima-SPEC",
          "desc": "Axima-SPEC",
          "tags": [
            "Tool"
          ]
        },
        "ja": {
          "title": "Axima-SPEC",
          "desc": "Axima-SPEC",
          "tags": [
            "Tool"
          ]
        },
        "en": {
          "title": "Axima-SPEC",
          "desc": "Axima-SPEC",
          "tags": [
            "Tool"
          ]
        },
        "ko": {
          "title": "Axima-SPEC",
          "desc": "Axima-SPEC",
          "tags": [
            "Tool"
          ]
        },
        "es": {
          "title": "Axima-SPEC",
          "desc": "Axima-SPEC",
          "tags": [
            "Tool"
          ]
        }
      }
    },
    {
      "repo": "Axima-EVOLVE",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "Axima-EVOLVE",
          "desc": "Axima-EVOLVE",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "Axima-EVOLVE",
          "desc": "Axima-EVOLVE",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "Axima-EVOLVE",
          "desc": "Axima-EVOLVE",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "Axima-EVOLVE",
          "desc": "Axima-EVOLVE",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "Axima-EVOLVE",
          "desc": "Axima-EVOLVE",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "Axima-EVOLVE",
          "desc": "Axima-EVOLVE",
          "tags": [
            "Python"
          ]
        }
      }
    },
    {
      "repo": "Axima-MEM",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "Axima-MEM",
          "desc": "Axima-MEM",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "Axima-MEM",
          "desc": "Axima-MEM",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "Axima-MEM",
          "desc": "Axima-MEM",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "Axima-MEM",
          "desc": "Axima-MEM",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "Axima-MEM",
          "desc": "Axima-MEM",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "Axima-MEM",
          "desc": "Axima-MEM",
          "tags": [
            "Python"
          ]
        }
      }
    },
    {
      "repo": "Axima-WIRE",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "Axima-WIRE",
          "desc": "Axima-WIRE",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "Axima-WIRE",
          "desc": "Axima-WIRE",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "Axima-WIRE",
          "desc": "Axima-WIRE",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "Axima-WIRE",
          "desc": "Axima-WIRE",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "Axima-WIRE",
          "desc": "Axima-WIRE",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "Axima-WIRE",
          "desc": "Axima-WIRE",
          "tags": [
            "Python"
          ]
        }
      }
    },
    {
      "repo": "Axima-BENCH",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "Axima-BENCH",
          "desc": "Axima-BENCH",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "Axima-BENCH",
          "desc": "Axima-BENCH",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "Axima-BENCH",
          "desc": "Axima-BENCH",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "Axima-BENCH",
          "desc": "Axima-BENCH",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "Axima-BENCH",
          "desc": "Axima-BENCH",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "Axima-BENCH",
          "desc": "Axima-BENCH",
          "tags": [
            "Python"
          ]
        }
      }
    },
    {
      "repo": "Axima-GUARD",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "Axima-GUARD",
          "desc": "Axima-GUARD",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "Axima-GUARD",
          "desc": "Axima-GUARD",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "Axima-GUARD",
          "desc": "Axima-GUARD",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "Axima-GUARD",
          "desc": "Axima-GUARD",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "Axima-GUARD",
          "desc": "Axima-GUARD",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "Axima-GUARD",
          "desc": "Axima-GUARD",
          "tags": [
            "Python"
          ]
        }
      }
    },
    {
      "repo": "Axima-MAP",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "Axima-MAP",
          "desc": "Axima-MAP",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "Axima-MAP",
          "desc": "Axima-MAP",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "Axima-MAP",
          "desc": "Axima-MAP",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "Axima-MAP",
          "desc": "Axima-MAP",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "Axima-MAP",
          "desc": "Axima-MAP",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "Axima-MAP",
          "desc": "Axima-MAP",
          "tags": [
            "Python"
          ]
        }
      }
    },
    {
      "repo": "context-compress",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "context-compress",
          "desc": "为AI代理验证的零模型上下文压缩。在Compact-Bench官方数据上保留81.6%的细节（9330个原子）。",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "context-compress",
          "desc": "可验证的零模型情境壓縮對AI代理。Compact-Bench官方數據上81.6%細節保留 (9330原子)。",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "context-compress",
          "desc": "AIエージェント向けの検証可能なゼロモデルによるコンテキスト圧縮。Compact-Benchの公式データ上で81.6%の詳細保持率 (9330 atoms)",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "context-compress",
          "desc": "Verifiable zero-model context compression for AI agents. 81.6% detail retention on Compact-Bench official data (9330 atoms).",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "context-compress",
          "desc": "Verifiable zero-model context compression for AI agents. 81.6% detail retention on Compact-Bench official data (9330 atoms).",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "context-compress",
          "desc": "Verifiable zero-model context compression for AI agents. 81.6% detail retention on Compact-Bench official data (9330 atoms).",
          "tags": [
            "Python"
          ]
        }
      }
    },
    {
      "repo": "PrismRT",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "PrismRT",
          "desc": "PrismRT — 零依赖 WebGPU 混合光栅+路径追踪 3D渲染库",
          "tags": [
            "JavaScript"
          ]
        },
        "zh-TW": {
          "title": "PrismRT",
          "desc": "PrismRT — 零依賴性 WebGPU 混合光栅 + 路徑追蹤 3D繪圖庫",
          "tags": [
            "JavaScript"
          ]
        },
        "ja": {
          "title": "PrismRT",
          "desc": "PrismRT — ゼロ依存性WebGPUハイブリッドレイジング + パストラッシング3Dレンダリングライブラリ",
          "tags": [
            "JavaScript"
          ]
        },
        "en": {
          "title": "PrismRT",
          "desc": "PrismRT — zero-dependency WebGPU hybrid raster + path tracing 3D rendering library",
          "tags": [
            "JavaScript"
          ]
        },
        "ko": {
          "title": "PrismRT",
          "desc": "PrismRT — zero-dependency WebGPU hybrid raster + path tracing 3D rendering library",
          "tags": [
            "JavaScript"
          ]
        },
        "es": {
          "title": "PrismRT",
          "desc": "PrismRT — zero-dependency WebGPU hybrid raster + path tracing 3D rendering library",
          "tags": [
            "JavaScript"
          ]
        }
      }
    },
    {
      "repo": "alanchan20121201-prog",
      "tag": "",
      "file": "",
      "i18n": {
        "zh-CN": {
          "title": "alanchan20121201-prog",
          "desc": "我的專案合集：所有開源專案索引，由 GitHub Actions 自動同步",
          "tags": [
            "Python"
          ]
        },
        "zh-TW": {
          "title": "alanchan20121201-prog",
          "desc": "我的專案合集：所有開源專案索引，由 GitHub Actions 自動同步",
          "tags": [
            "Python"
          ]
        },
        "ja": {
          "title": "alanchan20121201-prog",
          "desc": "我的專案合集：所有開源專案索引，由 GitHub Actions 自動同步",
          "tags": [
            "Python"
          ]
        },
        "en": {
          "title": "alanchan20121201-prog",
          "desc": "我的專案合集：所有開源專案索引，由 GitHub Actions 自動同步",
          "tags": [
            "Python"
          ]
        },
        "ko": {
          "title": "alanchan20121201-prog",
          "desc": "我的專案合集：所有開源專案索引，由 GitHub Actions 自動同步",
          "tags": [
            "Python"
          ]
        },
        "es": {
          "title": "alanchan20121201-prog",
          "desc": "我的專案合集：所有開源專案索引，由 GitHub Actions 自動同步",
          "tags": [
            "Python"
          ]
        }
      }
    }
  ],
  "articles": []
};
DATA.projects.forEach(p => {
  p.github = G + "/" + p.repo;
  p.detail = "detail.html?id=" + encodeURIComponent(p.repo);
  p.download = p.tag ? DL(p.repo, p.tag, p.file) : ZIP(p.repo);
});
DATA.articles.forEach((a, i) => { a.detail = "article.html?i=" + i; });
