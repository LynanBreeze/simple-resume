export const resumeData = {
  zh: {
    language: "中文",
    name: "吴岷士",
    avatarUrl: "./avatar.jpg",
    avatarLink: "https://vue-color-avatar.vercel.app/",
    currentStatus: "正在看机会",
    expectedJob: "高级前端开发工程师",
    yearsOfExperience: "5 年工作经验",
    introduction:
      "5 年 Web 前端与<b>工程化</b>开发经验，深耕 TypeScript、React 与 Vue 生态，擅长从 0 到 1 搭建企业级设计系统与高复杂 B 端应用。注重<b>性能优化与交互细节</b>，有丰富的跨团队协作与开源项目维护经验。",
    currentCity: "上海",
    expectedCity: "",
    education: [
      {
        name: "京海大学",
        degree: "硕士",
        dateRange: "2018/09 ~ 2020/06",
        major: "计算机科学与技术",
        duration: "2 年",
      },
      {
        name: "京海大学",
        degree: "本科",
        dateRange: "2014/09 ~ 2018/06",
        major: "软件工程",
        duration: "4 年",
      },
    ],
    phoneNumber: "1336666****",
    magicCode: "7777",
    email: "johndoe@example.com",
    skillTags: [
      "TypeScript",
      "React",
      "Vue.js",
      "Next.js",
      "Vite",
      "Node.js",
      "SCSS",
      "Design Systems",
      "Web Performance",
    ],
    workedCompanies: [
      {
        name: "星云数科（NovaCloud）",
        link: "https://example.com/novacloud",
        dateRange: "2022/04 ~ 至今",
        dateRangeYears: "3.5 年",
        jobTitle: "高级前端开发工程师",
        tags: ["TypeScript", "React", "Next.js", "Vite", "Design System"],
        projects: [
          {
            duties: [
              "主导企业级数据分析 SaaS 平台的前端架构演进，将旧版 Webpack 工程迁移至 Vite + pnpm Monorepo，本地冷启动耗时从 38s 降至 2.1s，CI 构建提速 62%",
              "从 0 到 1 设计并落地内部组件库与 Design Tokens 体系，覆盖 45+ 高频业务组件并达成 WCAG AA 无障碍标准，在 6 条产品线中复用率超过 85%",
              "针对十万级行数据的可视化报表与筛选器做专项优化，通过虚拟滚动、请求去重与按需分包，将核心页面 Core Web Vitals 中的 LCP 从 4.1s 压降至 1.4s",
              "推动前端代码规范、Playwright 端到端回归测试与灰度发布流程落地，线上前端 P1 故障率同比下降 70%",
            ],
          },
        ],
      },
      {
        name: "像素工坊（PixelCraft）",
        link: "https://example.com/pixelcraft",
        dateRange: "2020/07 ~ 2022/03",
        dateRangeYears: "1.5 年",
        jobTitle: "前端开发工程师",
        tags: ["Vue.js", "TypeScript", "SCSS", "WebSocket", "Electron"],
        projects: [
          {
            duties: [
              "负责在线协作白板与设计评审系统的核心交互开发，基于 WebSocket 与增量状态同步实现多端实时批注与光标协同，稳定支持单房间 80+ 并发用户",
              "独立封装桌面端 Electron 壳工程与自动更新机制，打通本地字体读取与快捷键系统，客户端日活占比提升至 42%",
              "重构移动端 H5 预览与分享链路，优化图片懒加载与首屏骨架屏体验，移动端跳出率降低 23%",
            ],
          },
        ],
      },
    ],
    projects: [
      {
        title:
          '<a class="content-link" href="https://github.com/example/flow-ui" target="_blank" rel="noreferrer">FlowUI 开源组件库</a>',
        description:
          "面向现代 Web 应用的轻量级无障碍 React 组件库，支持按需加载与暗黑模式。",
        dateRange: "2023/06 ~ 至今",
        duties: [
          "设计无样式原语（Headless Primitives）与主题变量分离架构，gzip 后核心包体积控制在 14KB 以内，支持完整键盘导航与屏幕阅读器语义",
          "搭建自动化文档站、Storybook 视觉回归与 Changesets 发版流，累计获得 1.8k+ GitHub Stars 与 30+ 社区贡献者",
        ],
      },
      {
        title:
          '<a class="content-link" href="https://github.com/example/pulseboard" target="_blank" rel="noreferrer">PulseBoard 性能监控面板</a>',
        description: "轻量级前端 Core Web Vitals 与异常日志实时聚合看板。",
        dateRange: "2022/08 ~ 2023/05",
        duties: [
          "开发小于 3KB 的浏览器端 SDK，无侵入采集 LCP、INP、CLS 及 JS 运行时错误，并通过 sendBeacon 实现页面卸载前的可靠上报",
          "在 Web Worker 中完成大批量时序日志的聚合计算与异常聚类，确保主线程图表交互稳定保持 60fps",
        ],
      },
    ],
    certificates: {
      items: ["大学英语六级（CET-6）", "AWS Certified Cloud Practitioner"],
    },
    languages: {
      items: ["中文（母语）", "英语（可作为工作语言）"],
    },
    links: {
      items: [
        { title: "GitHub", href: "https://github.com/example" },
        { title: "个人主页", href: "https://example.com" },
        { title: "技术博客", href: "https://blog.example.com" },
        { title: "LinkedIn", href: "https://linkedin.com/in/example" },
      ],
    },
    footer: "",
  },
  en: {
    language: "English",
    name: "John Doe",
    avatarUrl: "./avatar.jpg",
    avatarLink: "https://vue-color-avatar.vercel.app/",
    currentStatus: "Open to Work",
    expectedJob: "Senior Frontend Engineer",
    yearsOfExperience: "5+ Years Experience",
    introduction:
      "Frontend engineer with 5+ years of experience building <b>scalable web applications</b> and design systems with TypeScript, React, and Vue. Passionate about <b>web performance, accessibility, and developer tooling</b>, with a track record of shipping high-craft products across distributed teams.",
    currentCity: "Shanghai · Remote",
    expectedCity: "",
    education: [
      {
        name: "Jinghai University",
        degree: "M.S.",
        dateRange: "09/2018 ~ 06/2020",
        major: "Computer Science and Technology",
        duration: "2 Years",
      },
      {
        name: "Jinghai University",
        degree: "B.S.",
        dateRange: "09/2014 ~ 06/2018",
        major: "Software Engineering",
        duration: "4 Years",
      },
    ],
    phoneNumber: "+1-555-019-****",
    magicCode: "4455",
    email: "johndoe@example.com",
    skillTags: [
      "TypeScript",
      "React",
      "Vue.js",
      "Next.js",
      "Vite",
      "Node.js",
      "SCSS",
      "Design Systems",
      "Web Performance",
    ],
    workedCompanies: [
      {
        name: "NovaCloud Technologies",
        type: "Full-time",
        link: "https://example.com/novacloud",
        dateRange: "04/2022 ~ Present",
        dateRangeYears: "3.5 yrs",
        jobTitle: "Senior Frontend Engineer",
        tags: ["TypeScript", "React", "Next.js", "Vite", "Design System"],
        projects: [
          {
            duties: [
              "Led frontend architecture modernization for an enterprise cloud analytics SaaS platform, migrating a legacy Webpack codebase to Vite + pnpm Monorepo; cut local cold starts from 38s to 2.1s and sped up CI builds by 62%.",
              "Architected an internal component library and Design Tokens system from scratch with 45+ accessible components compliant with WCAG AA, achieving 85%+ adoption across 6 product teams.",
              "Optimized data-heavy dashboards handling 100k+ rows using virtualized tables, request deduplication, and route-level code splitting, reducing Core Web Vitals LCP from 4.1s to 1.4s.",
              "Established Playwright end-to-end test suites, strict TypeScript linting, and staged rollouts, cutting production frontend P1 incidents by 70% YoY.",
            ],
          },
        ],
      },
      {
        name: "PixelCraft Studio",
        type: "Full-time",
        link: "https://example.com/pixelcraft",
        dateRange: "07/2020 ~ 03/2022",
        dateRangeYears: "1.5 yrs",
        jobTitle: "Frontend Engineer",
        tags: ["Vue.js", "TypeScript", "SCSS", "WebSocket", "Electron"],
        projects: [
          {
            duties: [
              "Built real-time collaborative whiteboard and design-review workflows powered by WebSocket delta syncing, supporting 80+ concurrent editors per room with sub-100ms presence updates.",
              "Developed and maintained the Electron desktop wrapper with auto-updates, native keyboard shortcuts, and local font access, growing desktop client DAU share to 42%.",
              "Rebuilt mobile web preview and share flows with responsive image pipelines and skeleton loading states, reducing mobile bounce rate by 23%.",
            ],
          },
        ],
      },
    ],
    projects: [
      {
        title:
          '<a class="content-link" href="https://github.com/example/flow-ui" target="_blank" rel="noreferrer">FlowUI Design System</a>',
        description:
          "Lightweight, tree-shakable React component library built on headless accessible primitives with native dark mode.",
        dateRange: "06/2023 ~ Present",
        duties: [
          "Designed a clean separation between unstyled accessible primitives and CSS variable themes, keeping the core bundle under 14KB gzipped with full keyboard navigation.",
          "Maintained interactive documentation, Storybook visual regression checks, and automated Changesets releases, growing the repository to 1.8k+ GitHub stars and 30+ contributors.",
        ],
      },
      {
        title:
          '<a class="content-link" href="https://github.com/example/pulseboard" target="_blank" rel="noreferrer">PulseBoard Telemetry</a>',
        description:
          "Real-time frontend observability dashboard for Core Web Vitals and client-side error tracking.",
        dateRange: "08/2022 ~ 05/2023",
        duties: [
          "Authored a <3KB zero-dependency browser SDK capturing LCP, INP, CLS, and runtime exceptions with reliable sendBeacon delivery on page unload.",
          "Offloaded high-volume time-series aggregation and error grouping to Web Workers, maintaining smooth 60fps chart interactions under heavy load.",
        ],
      },
    ],
    certificates: {
      items: ["AWS Certified Cloud Practitioner", "CET-6"],
    },
    languages: {
      items: ["Chinese (Native)", "English (Professional Working Proficiency)"],
    },
    links: {
      items: [
        { title: "GitHub", href: "https://github.com/example" },
        { title: "Portfolio", href: "https://example.com" },
        { title: "Blog", href: "https://blog.example.com" },
        { title: "LinkedIn", href: "https://linkedin.com/in/example" },
      ],
    },
    footer: "",
  },
};

export const linksMap = {
  "Core Web Vitals": "https://web.dev/articles/vitals",
  "WCAG AA": "https://www.w3.org/WAI/WCAG21/quickref/",
};
