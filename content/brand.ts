export const brand = {
  name: "SU STUDIO",
  chineseName: "好述設計影像工作室",
  fullName: "SU STUDIO｜好述設計影像工作室",

  location: "台中",
  countryCode: "TW",
  serviceArea: ["台中", "彰化", "南投", "台北", "全台合作"],
  serviceCountry: "台灣",

  identity: [
    "台中影像工作室",
    "影像設計工作室",
    "Image × Sound × Design",
  ],

  expertise: [
    "Podcast",
    "人物訪談",
    "聲音內容",
    "文化藝術專案",
  ],

  signature: [
    "行動式 Podcast",
    "人物故事紀錄",
  ],

  tagline: "Let’s build new ways of seeing.",

  homeSeoTitle: "SU STUDIO 好述設計影像工作室｜台中影像製作",
  homeSeoDescription:
    "SU STUDIO 好述設計影像工作室位於台中，提供影像製作、影片拍攝、人物訪談、品牌故事紀錄、Podcast 與聲音內容製作，以 IMAGE、SOUND、DESIGN 三個面向，留下值得被觀看與聆聽的故事。",

  description:
    "SU STUDIO｜好述設計影像工作室是一間位於台中的影像設計工作室，以人物、場域與聲音為核心，提供影像製作、影片拍攝、人物訪談與品牌故事紀錄，也發展 Podcast、聲音內容與文化藝術專案，透過 Image、Sound、Design 三個面向，留下值得被觀看與聆聽的故事。",

  aboutDescription:
    "SU STUDIO｜好述設計影像工作室位於台灣台中，以影像、聲音與設計為核心，提供人物訪談、品牌故事紀錄、影片拍攝、YouTube 影片剪輯、行動式 Podcast 錄製及後期製作服務，並提供全台跨區域專案合作。",

  servicesByPage: {
    about: [
      { id: "video-production", name: "影片製作服務", description: "提供影片拍攝與後期製作，並提供全台跨區域專案合作。" },
      { id: "youtube-editing", name: "YouTube 影片剪輯", description: "提供 YouTube 影片剪輯與後期製作。" },
      { id: "interviews-brand-stories", name: "人物訪談與品牌故事紀錄", description: "透過人物訪談與影像拍攝，紀錄人物故事及品牌內容。" },
    ],
    podcast: [
      { id: "mobile-recording", name: "行動式 Podcast 錄製", description: "攜帶錄製設備到場，依工作空間、店鋪、展覽或戶外場域安排單人錄製與多人對談收音。" },
      { id: "video-podcast", name: "Video Podcast 製作", description: "提供 Video Podcast 現場拍攝及人物對談紀錄，可依需求延伸為 YouTube 或 Reels 內容。" },
      { id: "podcast-post-production", name: "Podcast 後期製作", description: "提供錄音整理、Podcast 剪輯及 Video Podcast 影像後期製作。" },
    ],
  },

  shortDescription:
    "位於台中的影像設計工作室，專注於影像、聲音與設計的整合。",

  keywords: [
    "SU STUDIO",
    "好述設計影像工作室",
    "台中影像工作室",
    "影像設計工作室",
    "Podcast 製作",
    "人物訪談",
    "聲音內容製作",
    "文化藝術專案",
    "行動式 Podcast",
    "人物故事紀錄",
  ],

  interests: [
    "People",
    "Place",
    "Sound",
    "Story",
  ],

  concepts: {
    image: "How things are seen.",
    sound: "What is not seen.",
    design: "Structure that connects them all.",
  },

  podcastAnywhere: {
    name: "Podcast Anywhere",
    subtitle: "讓 Podcast 不再受限於錄音室。",
    description:
      "Podcast Anywhere 是 SU STUDIO 正在發展的行動式 Podcast 計畫，將錄音帶離室內空間，走進人物、場域與故事發生的地方。",
    keywords: ["Podcast Anywhere", "行動式 Podcast", "人物故事紀錄"],
    status: "Coming Soon",
  },

  contact: {
    email: "sustudio2021@gmail.com",
    telephone: "+886967266126",
    instagram: "https://www.instagram.com/susustudio2021/",
    website: "https://sustudio2021.com",
  },
} as const;

export type Brand = typeof brand;
