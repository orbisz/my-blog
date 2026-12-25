import { defineUserConfig } from "vuepress";
import recoTheme from "vuepress-theme-reco";
import { viteBundler } from '@vuepress/bundler-vite'
import { webpackBundler } from '@vuepress/bundler-webpack'

const excludeProjectPlugin = {
  name: 'exclude-project-plugin',
  onInitialized(app) {
    app.pages = app.pages.filter(
      (page) => !page.filePathRelative?.startsWith('blogs/Project/')
    );
  },
};

export default defineUserConfig({
  title: "orbisz-Blog",
  description: "Carpe diem",
  head: [
    ['link', { rel: 'icon', href: '/favicon1.ico' }]
  ],
  plugins: [excludeProjectPlugin],
  bundler: viteBundler(),
  // bundler: webpackBundler(),
  theme: recoTheme({
    logo: "/logo1.jpg",
    author: "orbisz",
    authorAvatar: "/head.jpg",
    //docsRepo: "https://github.com/orbisz",
    //docsRepo: "https://blog.csdn.net/hywzxy",
    docsBranch: "main",
    docsDir: "example",
    lastUpdatedText: "最近更新",
    navbar: [
      { text: "首页", link: "/", icon: "IconHome" },
      {
        text: "分类",
        children: [
          { text: "AI 概念", link: "/categories/AI-Concept/1.html" },
          { text: "后端开发", link: "/categories/houduankaifa/1.html" },
          { text: "后端学习", link: "/categories/houduanxuexi/1.html" },
          { text: "算法", link: "/categories/suanfa/1.html" },
          { text: "运维", link: "/categories/Operations/1.html" },
          { text: "参考资料", link: "/categories/reference/1.html" },
          { text: "杂谈", link: "/categories/zatan/1.html" },
        ],
      },
      { text: "时间轴", link: "/timeline.html" },
      { text: "旅途志", link: "http://139.224.208.225/travel/" },
      { text: '留言板', link: '/docs/message-board', icon: 'IconChat' },
      { text: '关于', link: '/docs/about' },
      { text: 'CSDN', link: 'https://blog.csdn.net/hywzxy', icon:'IconCSDN' },
      { text: 'Github', link: 'https://github.com/orbisz', icon:'IconGithub' },
      //{
      //  text: "项目体验",
      //  children: [
      //    { text: "幸运营销汇", link: "http://117.72.164.204:3000/?userId=zxy&activityId=100301" },
      //    { text: "Ai-Agent 智能体 ", link: "http://101.43.191.204" },
      //    //{ text: "vuepress-theme-reco", link: "/blogs/other/guide" },
      //  ],
      //},
      //{ text: "分类", link: "/categories/backend", icon: "Category" },
      //{ text: "Home", link: "/" },
      //{ text: "Categories", link: "/categories/reco/1.md.html" },
      //{ text: "Tags", link: "/tags/tag1/1.md.html" },
      //{ text: "标签", link: "/tags/backend/Java", icon: "Tag" },
      //{ text: '时间轴', link: '/timeline', icon: 'Time' },
      //{
      //  text: "Docs",
      //  children: [
      //    { text: "vuepress-reco", link: "/docs/theme-reco/theme" },
      //    { text: "vuepress-theme-reco", link: "/blogs/other/guide" },
      //  ],
      //},
    ],
    commentConfig: {
      type: 'valine',
      options: {
        appId: 'JxNf3dIhbSCfRjjUdxdYxX9i-gzGzoHsz', // your appId
        appKey: '20lD94LhgdhSsNJ4FPYL4Pf8', // your appKey
        // placeholder: '填写邮箱可以收到回复提醒哦！',
        //     // verify: true, // 验证码服务
        //     // notify: true,
        //     // recordIP: true,
        //     // hideComments: true // 隐藏评论
      },
    },
    // commentConfig: {
    //   type: 'valine',
    //   // options 与 1.md.x 的 valineConfig 配置一致
    //   options: {
    //     // appId: 'xxx',
    //     // appKey: 'xxx',
    //     // placeholder: '填写邮箱可以收到回复提醒哦！',
    //     // verify: true, // 验证码服务
    //     // notify: true,
    //     // recordIP: true,
    //     // hideComments: true // 隐藏评论
    //   },
    // },
  }),
  // debug: true,
});
