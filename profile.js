// profile.js — 左栏 + 简介数据源（唯一数据源，可直接增删/填写占位）
const PROFILE = {
  name_zh:"郭澄澄", name_en:"Eliora Guo",
  title_zh:"中央美术学院 · 艺术与科技 · 2027届",
  title_en:"Art & Technology @ CAFA · Class of 2027",
  phone:"+86 15802581286",
  emails:["elioraguo@gmail.com","2198325925@qq.com"],
  socials:[
    {label:"作品集 / Portfolio", href:"YOUR_PORTFOLIO_URL"},
    {label:"GitHub", href:"YOUR_GITHUB"},
    {label:"Behance / 小红书", href:"YOUR_SOCIAL"},
    {label:"Email", href:"mailto:elioraguo@gmail.com"}
  ],
  bio_zh:"你好，我是郭澄澄（Eliora），中央美术学院艺术与科技专业本科生，2027 届。我把自己定义为一个「能落地的概念创作者」——从一个概念出发，穿过 AIGC 影像、三维建模与 3D 打印、实体制作与物理交互，一直做到能展出、能跑起来、能上线的成品。《回声腔》《Paradox》等作品围绕参与式文化与数据叙事展开；与理想汽车 × 央美合作的实体装置《浮白》已公开展出。",
  bio_en:"Hi, I'm Eliora Guo, an undergraduate in Art & Technology at the Central Academy of Fine Arts (CAFA), Class of 2027. I think of myself as a conceptual creator who actually ships — starting from an idea and carrying it through AIGC moving image, 3D modeling and printing, physical fabrication and interaction, all the way to something exhibited, running, or live. Works like Echo Chamber and Paradox explore participatory culture and data narrative; and Fú Bái, a physical installation made with Li Auto × CAFA, has been publicly exhibited.",
  callout_zh:"🔥 求职中 · 暑期实习开放：体验/交互设计 · AIGC/视觉 · 用户研究。北京（首选）/ 上海 / 深圳。",
  callout_en:"🔥 Open to summer internships: Experience/Interaction · AIGC/Visual · UX Research. Beijing (primary) / Shanghai / Shenzhen.",
  updates:[
    {date:"2025", zh:"中国金币杯设计赛 · 全国前 30", en:"China Gold Coin Cup Design Competition · national top 30"},
    {date:"—", zh:"《浮白》理想汽车 × 央美 · 已展出", en:"Fú Bái (Li Auto × CAFA) · exhibited"},
    {date:"—", zh:"班长 · 在校学生工作", en:"Class monitor · student leadership"},
    {date:"走访", zh:"Art Basel · White Cube · Art Central · 北京21世纪航天科技 实地实践", en:"On-site practice: Art Basel · White Cube · Art Central · Beijing 21C Aerospace"}
  ],
  skills:[
    {head_zh:"AIGC · 影像（首要）", head_en:"AIGC · Image (primary)",
     items:["生成影像（图像/视频） / Generative image & video","Vibe-coded 网页交互 / Vibe-coded web","Claude Code · Codex · Midjourney · Kling · veo3 · DALL·E · Gemini"]},
    {head_zh:"交互 · 物理计算", head_en:"Interaction · Physical Computing",
     items:["TouchDesigner · MediaPipe · Arduino","Unreal Engine","原生 HTML/CSS/JS / Native HTML/CSS/JS"]},
    {head_zh:"视觉 · 造型 · 制造", head_en:"Visual · Form · Fabrication",
     items:["Procreate 绘制 / illustration","Blender 建模造型 / modeling","3D 打印全流程与材料工艺 / full 3D-print pipeline & craft"]}
  ],
  experience:[
    {when_zh:"寒假实习", when_en:"Winter intern",
     title_zh:"历史正剧影视项目 · 历史人物角色概念设计（导演团队）",
     title_en:"Period-drama film · historical-figure character concept design (director's team)",
     desc_zh:"参与一部历史题材影视作品的历史人物角色概念设计，随导演团队做视觉开发。（项目未公开，通用描述。）",
     desc_en:"Historical-figure character concept design for a period film, visual development with the director's team. (Not yet public — generic description.)"},
    {when_zh:"实习", when_en:"Intern",
     title_zh:"广告代理 · 智能造型互动项目（唯品会 / 聚美优品）",
     title_en:"Advertising agency · smart-styling interactive campaigns (Vipshop / Jumei)",
     desc_zh:"负责互动与视觉设计相关工作。", desc_en:"Interactive and visual design."},
    {when_zh:"实习", when_en:"Intern",
     title_zh:"趣觅智能（日资机器人公司）· 人机交互",
     title_en:"Qumi Robotics (Japanese robotics co.) · human-robot interaction",
     desc_zh:"参与人机交互方向的产品与视觉设计。", desc_en:"Product and visual design for human-robot interaction."}
  ]
};
