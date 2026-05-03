import type { Memo } from '../-types/Memo';

export const mockMemoList: Memo[] = [
  {
    id: 1,
    title: 'learn react compiler',
    isComplete: false,
    content:
      'React Compiler is a new build-time tool that automatically optimizes your React app. It works with plain JavaScript, and understands the Rules of React, so you don’t need to rewrite any code to use it. React Compiler automatically optimizes your React application at build time. React is often fast enough without optimization, but sometimes you need to manually memoize components and values to keep your app responsive. This manual memoization is tedious, easy to get wrong, and adds extra code to maintain. React Compiler does this optimization automatically for you, freeing you from this mental burden so you can focus on building features.',
  },
  {
    id: 2,
    title: 'learn vue 3.6 vapor mode',
    isComplete: true,
    content:
      'Evan You started his talk by highlighting significant updates and improvements in Vue.js 3.6 aimed at enhancing developer experience and performance. The introduction of new features like Vapor Mode is set to revolutionize how developers interact with the framework, offering more flexibility and efficiency. Vue Vapor is a variant of Vue that offers rendering without the Virtual DOM, and its creators are Evan you and Kevin Dang, while the most active contributors are: Rizumu Ayaka (also a speaker at Vue.js Nation 2025), Ubugeeei and Doctor Wu.',
  },
  {
    id: 3,
    title: 'learn react native',
    isComplete: false,
    content:
      'React Native allows developers who know React to create native apps. At the same time, native developers can use React Native to gain parity between native platforms by writing common features once.\nWe believe that the best way to experience React Native is through a Framework, a toolbox with all the necessary APIs to let you build production ready apps. \nYou can also use React Native without a Framework, however we’ve found that most developers benefit from using a React Native Framework like Expo. Expo provides features like file-based routing, high-quality universal libraries, and the ability to write plugins that modify native code without having to manage native files.',
  },
  {
    id: 4,
    title: 'learn oxfmt',
    isComplete: true,
    content:
      'Oxfmt (/oʊ-ɛks-fɔːr-mæt/) is a high-performance formatter for the JavaScript ecosystem. Support includes JavaScript, JSX, TypeScript, TSX, JSON, JSONC, JSON5, YAML, TOML, HTML, Angular, Vue, CSS, SCSS, Less, Markdown, MDX, GraphQL, Ember, Handlebars, and more.',
  },
  {
    id: 5,
    title: 'learn nodejs',
    isComplete: false,
    content:
      'Run JavaScript Everywhere \nNode.js® is a free, open-source, cross-platform JavaScript runtime environment that lets developers create servers, web apps, command line tools and scripts.',
  },
  {
    id: 6,
    title: 'learn electorn',
    isComplete: false,
    content:
      'https://www.electronjs.org/docs/latest/ \nElectron is a framework for building desktop applications using JavaScript, HTML, and CSS. By embedding Chromium and Node.js into its binary, Electron allows you to maintain one JavaScript codebase and create cross-platform apps that work on Windows, macOS, and Linux — no native development experience required.',
  },
  {
    id: 7,
    title: 'project music player (react native)',
    isComplete: false,
    content:
      'https://www.youtube.com/watch?v=9CElrkFwiBU \nhttps://github.com/CodeWithGionatha-Labs/music-player \nIn this project, we are going to build a native music player application (inspired by Apple Music design) with many core functionalities such as playing, pausing, seeking, and skipping tracks, along with managing playlists and queues of songs and even a search functionality. We will use React Native, Expo, Typescript, Zustand, and many more technologies.',
  },
];
