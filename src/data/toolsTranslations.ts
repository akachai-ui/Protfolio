import type { Locale } from "@/data/translations";
import type { ToolId } from "@/components/icons/ToolLogos";

export type ToolCategory = "office" | "dev" | "media" | "ai";

export interface ToolItem {
  id: ToolId;
  name: string;
  category: ToolCategory;
  row: 1 | 2;
  corporateUse?: boolean;
  usage: Record<Locale, string>;
}

export interface ToolsSectionCopy {
  eyebrow: string;
  title: string;
  subtitle: string;
  countBadge: string;
  hoverHint: string;
  corporateTag: string;
  viewMarquee: string;
  viewAllGrid: string;
  row1Label: string;
  row2Label: string;
  allFilter: string;
  categories: Record<ToolCategory, string>;
}

export const TOOLS_LIST: ToolItem[] = [
  /* ─── Row 1: Office, Data, Corporate ERP & AI Tools (11 items) ─── */
  {
    id: "excel",
    name: "Microsoft Excel",
    category: "office",
    row: 1,
    usage: {
      th: "วิเคราะห์ข้อมูลยอดขาย Actual vs Target, สูตรสรุปข้อมูล และรายงาน Daily / Weekly สำหรับผู้บริหาร",
      en: "Sales data analysis (Actual vs Target), formulas, and Daily/Weekly executive reporting.",
      zh: "销售数据 Actual vs Target 分析、公式汇总及高管日报/周报编制。",
    },
  },
  {
    id: "word",
    name: "Microsoft Word",
    category: "office",
    row: 1,
    usage: {
      th: "จัดทำเอกสารเสนอราคา หนังสือทางการ รายงานวิจัย และคู่มือปฏิบัติงานองค์กร",
      en: "Business proposals, official correspondence, research reports, and operational SOPs.",
      zh: "编制报价单、正式商务公文、研究报告及企业运营手册。",
    },
  },
  {
    id: "powerpoint",
    name: "PowerPoint",
    category: "office",
    row: 1,
    usage: {
      th: "ออกแบบสไลด์นำเสนอขายลูกค้าองค์กร (B2B Pitch) และสรุปผลงานประจำเดือนต่อผู้บริหาร",
      en: "B2B client pitch decks, Modern Trade presentations, and monthly executive reviews.",
      zh: "制作 B2B 客户提案、现代零售商超演示文稿及月度管理层汇报。",
    },
  },
  {
    id: "sheets",
    name: "Google Sheets",
    category: "office",
    row: 1,
    usage: {
      th: "ติดตามข้อมูลยอดขาย สต็อก และตารางงานร่วมกับทีมแบบ Real-time ออนไลน์",
      en: "Real-time collaborative tracking for sales pipelines, inventory sheets, and team schedules.",
      zh: "与团队实时协同追踪销售进度、库存表及排班计划。",
    },
  },
  {
    id: "workspace",
    name: "Google Workspace",
    category: "office",
    row: 1,
    usage: {
      th: "บริหารจัดการเอกสาร Drive, Gmail, Calendar และประสานงานข้ามแผนกอย่างเป็นระบบ",
      en: "Structured cloud file management, Gmail, Calendar, and cross-departmental coordination.",
      zh: "运用云端文档、企业邮箱与日历进行跨部门高效协同管理。",
    },
  },
  {
    id: "sap",
    name: "SAP",
    category: "office",
    row: 1,
    corporateUse: true,
    usage: {
      th: "ใช้งานระบบ SAP ของบริษัทโดยตรงสำหรับตรวจเช็กข้อมูลสินค้า ออเดอร์ และการประสานงานขาย",
      en: "Direct operational use of company SAP workflows for orders, stock inquiry, and sales coordination.",
      zh: "直接操作公司 SAP 企业系统进行订单处理、库存查询与销售协同。",
    },
  },
  {
    id: "express",
    name: "Express",
    category: "office",
    row: 1,
    corporateUse: true,
    usage: {
      th: "ใช้งานโปรแกรมบัญชี Express ของบริษัทโดยตรงสำหรับเอกสารขาย ใบเสนอราคา และตรวจสอบรายการ",
      en: "Direct operational use of company Express Accounting for quotations, sales docs, and billing records.",
      zh: "直接操作公司 Express 财务系统处理报价单、销售单据及账务核对。",
    },
  },
  {
    id: "erpcrm",
    name: "ERP & CRM",
    category: "office",
    row: 1,
    corporateUse: true,
    usage: {
      th: "ใช้งานระบบ ERP และ CRM ขององค์กรโดยตรงในการบันทึกประวัติลูกค้า ติดตามโอกาสขาย และสต็อก",
      en: "Direct operational use of corporate ERP & CRM platforms for customer pipelines and inventory tracking.",
      zh: "直接操作企业 ERP 与 CRM 系统维护客户档案、跟进商机与库存记录。",
    },
  },
  {
    id: "chatgpt",
    name: "ChatGPT",
    category: "ai",
    row: 1,
    usage: {
      th: "ช่วยวิเคราะห์ข้อมูล ร่างเอกสารธุรกิจ 3 ภาษา และเพิ่มประสิทธิภาพงานประจำวัน",
      en: "Business writing, data insight acceleration, trilingual communication, and workflow productivity.",
      zh: "辅助数据分析、三语商务文档撰写及日常办公提效。",
    },
  },
  {
    id: "gemini",
    name: "Google Gemini",
    category: "ai",
    row: 1,
    usage: {
      th: "ค้นคว้าข้อมูลตลาด สรุปเอกสารขนาดใหญ่ และช่วยออกแบบแนวคิดคอนเทนต์การตลาด",
      en: "Market research, long-document synthesis, and marketing content ideation.",
      zh: "市场调研、长文档要点提炼及营销内容创意策划。",
    },
  },
  {
    id: "antigravity",
    name: "Antigravity",
    category: "ai",
    row: 1,
    usage: {
      th: "ใช้ AI Agent พัฒนาระบบซอฟต์แวร์ เว็บไซต์องค์กร และพอร์ตโฟลิโอได้อย่างรวดเร็วและเป็นระบบ",
      en: "AI-assisted full-stack web engineering for internal tools, dashboards, and modern Next.js applications.",
      zh: "借助 AI 智能体高效构建企业内部工具、数据看板与现代化 Next.js 应用。",
    },
  },

  /* ─── Row 2: Programming, Web, Database, Graphic & Marketing (21 items) ─── */
  {
    id: "html",
    name: "HTML5",
    category: "dev",
    row: 2,
    usage: {
      th: "วางโครงสร้างเว็บไซต์และเว็บแอปพลิเคชันให้เป็นมาตรฐาน รองรับ SEO และการเข้าถึง",
      en: "Semantic web structure for responsive corporate websites and internal applications.",
      zh: "构建语义化网页结构，支持响应式布局与良好可访问性。",
    },
  },
  {
    id: "css",
    name: "CSS3",
    category: "dev",
    row: 2,
    usage: {
      th: "ออกแบบเลย์เอาต์ แอนิเมชัน และความสวยงามของหน้าเว็บให้รองรับทุกขนาดหน้าจอ",
      en: "Custom styling, smooth micro-interactions, and responsive cross-device layouts.",
      zh: "定制页面视觉样式、流畅交互动效与多终端响应式排版。",
    },
  },
  {
    id: "javascript",
    name: "JavaScript",
    category: "dev",
    row: 2,
    usage: {
      th: "เขียนลอจิกหน้าเว็บ ระบบคำนวณ POS, HR, Inventory และกราฟ Dashboard แบบ Interactive",
      en: "Interactive frontend logic for POS, HR management, inventory tracking, and sales dashboards.",
      zh: "编写 POS、HR 人事、库存管理及交互式销售看板核心逻辑。",
    },
  },
  {
    id: "typescript",
    name: "TypeScript",
    category: "dev",
    row: 2,
    usage: {
      th: "พัฒนาเว็บแอปพลิเคชันที่มีโครงสร้างข้อมูลปลอดภัย ลดข้อผิดพลาดและดูแลต่อได้ง่าย",
      en: "Type-safe frontend & application architecture for maintainable production web apps.",
      zh: "构建强类型前端应用架构，降低线上错误并提升代码可维护性。",
    },
  },
  {
    id: "react",
    name: "React",
    category: "dev",
    row: 2,
    usage: {
      th: "สร้างส่วนติดต่อผู้ใช้ (UI Components) แบบโต้ตอบได้ลื่นไหลและจัดการ State อย่างเป็นระบบ",
      en: "Component-driven interactive interfaces and state management for modern web apps.",
      zh: "以组件化模式开发流畅的现代交互界面与状态管理。",
    },
  },
  {
    id: "nextjs",
    name: "Next.js",
    category: "dev",
    row: 2,
    usage: {
      th: "พัฒนาเว็บแอปประสิทธิภาพสูง รองรับหลายภาษา และเตรียมพร้อมสำหรับการขยายระบบองค์กร",
      en: "High-performance React framework powering multilingual portfolios and business web platforms.",
      zh: "基于 Next.js 构建高性能、多语言支持的企业级 Web 平台。",
    },
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    category: "dev",
    row: 2,
    usage: {
      th: "ออกแบบ UI ดีไซน์องค์กรที่สะอาดตา สม่ำเสมอ และพัฒนาหน้าจอได้อย่างรวดเร็ว",
      en: "Rapid utility-first UI engineering for crisp, consistent executive interfaces.",
      zh: "高效实现整洁统一、响应迅速的现代商务 UI 界面。",
    },
  },
  {
    id: "bootstrap",
    name: "Bootstrap",
    category: "dev",
    row: 2,
    usage: {
      th: "พัฒนาเว็บไซต์องค์กรและหน้าแดชบอร์ดแบบ Responsive ได้รวดเร็วและเสถียร",
      en: "Fast, reliable responsive grid & component layout for corporate websites.",
      zh: "快速搭建稳定可靠的企业官网与响应式管理页面。",
    },
  },
  {
    id: "firebase",
    name: "Firebase",
    category: "dev",
    row: 2,
    usage: {
      th: "ฐานข้อมูล Real-time, ระบบล็อกอิน และ Hosting ที่ใช้พัฒนาจริงในระบบ POS และ HR",
      en: "Real-time database, authentication, and web hosting powering live POS & HR applications.",
      zh: "为已上线的 POS 与 HR 系统提供实时数据库、身份认证及云托管。",
    },
  },
  {
    id: "supabase",
    name: "Supabase",
    category: "dev",
    row: 2,
    usage: {
      th: "ฐานข้อมูล PostgreSQL แบบคลาวด์และการจัดการหลังบ้านสำหรับเว็บแอปพลิเคชันยุคใหม่",
      en: "Cloud PostgreSQL backend, authentication, and API storage for modern web apps.",
      zh: "使用云端 PostgreSQL 数据库与后端服务支撑现代 Web 应用。",
    },
  },
  {
    id: "github",
    name: "GitHub",
    category: "dev",
    row: 2,
    usage: {
      th: "จัดเก็บและบริหารเวอร์ชันโค้ดอย่างเป็นระบบ พร้อมเชื่อมต่อระบบ Deploy อัตโนมัติ",
      en: "Version control, source code management, and automated deployment pipelines.",
      zh: "规范化代码版本管理并与自动化部署流程无缝衔接。",
    },
  },
  {
    id: "vscode",
    name: "VS Code",
    category: "dev",
    row: 2,
    usage: {
      th: "เครื่องมือหลักสำหรับเขียนโค้ด ตรวจสอบข้อผิดพลาด และบริหารจัดการโปรเจกต์ซอฟต์แวร์",
      en: "Primary IDE for software engineering, debugging, and project maintenance.",
      zh: "日常开发、代码调试与项目工程管理主力编辑器。",
    },
  },
  {
    id: "vercel",
    name: "Vercel",
    category: "dev",
    row: 2,
    usage: {
      th: "นำเว็บแอปพลิเคชัน Next.js ขึ้นระบบคลาวด์พร้อมใช้งานจริงได้รวดเร็วและเสถียร",
      en: "Production cloud deployment and continuous delivery for Next.js web applications.",
      zh: "将 Next.js 应用高速稳定地部署上线至全球云端网络。",
    },
  },
  {
    id: "canva",
    name: "Canva",
    category: "media",
    row: 2,
    usage: {
      th: "ออกแบบแบนเนอร์สื่อโฆษณา โพสต์โซเชียล และสไลด์นำเสนอให้สวยงามรวดเร็ว",
      en: "Fast creation of marketing banners, social posts, brochures, and presentation assets.",
      zh: "高效设计营销海报、社交媒体视觉素材及商务演示模板。",
    },
  },
  {
    id: "photoshop",
    name: "Photoshop",
    category: "media",
    row: 2,
    usage: {
      th: "รีทัชภาพ ตัดต่อภาพสินค้า ปรับแต่งโทนสี และสร้างสรรค์งานกราฟิกประชาสัมพันธ์",
      en: "Product photo retouching, visual compositing, and high-resolution promotional graphics.",
      zh: "产品精修、视觉合成及高规格宣传平面设计。",
    },
  },
  {
    id: "illustrator",
    name: "Illustrator",
    category: "media",
    row: 2,
    usage: {
      th: "ออกแบบสื่อสิ่งพิมพ์ โลโก้ อินโฟกราฟิก และไฟล์เวกเตอร์สำหรับงานผลิตจริง",
      en: "Vector artwork, logos, infographics, and print-ready corporate collateral.",
      zh: "矢量图形、品牌标志、信息图表及印刷级物料设计。",
    },
  },
  {
    id: "capcut",
    name: "CapCut",
    category: "media",
    row: 2,
    usage: {
      th: "ตัดต่อคลิปวิดีโอสั้น ซับไตเติล และคอนเทนต์โปรโมตสำหรับโซเชียลมีเดียได้อย่างฉับไว",
      en: "Agile short-form video editing, captions, and social reels production.",
      zh: "快速剪辑短视频、字幕包装及社交媒体推广内容。",
    },
  },
  {
    id: "meta",
    name: "Meta Business",
    category: "media",
    row: 2,
    usage: {
      th: "บริหารเพจ Facebook หลายธุรกิจ วางแผนโพสต์คอนเทนต์ และดูแลการสื่อสารลูกค้า",
      en: "Managing multi-brand Facebook Pages, content calendars, and audience engagement.",
      zh: "运营多行业 Facebook 品牌主页、内容排期及客户互动管理。",
    },
  },
  {
    id: "lineoa",
    name: "LINE OA",
    category: "media",
    row: 2,
    usage: {
      th: "บริหารช่องทางสื่อสารลูกค้า บรอดแคสต์โปรโมชัน และปิดการขายผ่านแชทอย่างมืออาชีพ",
      en: "Customer relationship messaging, broadcast campaigns, and direct chat sales support.",
      zh: "通过 LINE 官方账号进行客户维系、促销推送与线上成交支持。",
    },
  },
  {
    id: "tiktok",
    name: "TikTok",
    category: "media",
    row: 2,
    usage: {
      th: "สร้างสรรค์วิดีโอสั้นนำเสนอสินค้าและขยายการรับรู้แบรนด์บนแพลตฟอร์มวิดีโอสมัยใหม่",
      en: "Short-form product storytelling and modern brand reach on TikTok.",
      zh: "制作短视频产品种草内容，拓展现代品牌曝光渠道。",
    },
  },
];

export const toolsTranslations: Record<Locale, ToolsSectionCopy> = {
  th: {
    eyebrow: "Software & Tech Stack",
    title: "โปรแกรมและเครื่องมือที่ใช้งานจริง",
    subtitle:
      "ครอบคลุมตั้งแต่เครื่องมือออฟฟิศ ระบบ ERP องค์กร การเขียนโปรแกรม กราฟิก จนถึง AI ยุคใหม่",
    countBadge: "31 เครื่องมือ · 4 กลุ่มงาน",
    hoverHint: "ชี้เมาส์ที่โลโก้เพื่อหยุดและดูรายละเอียดการใช้งานจริง",
    corporateTag: "ระบบบริษัท",
    viewMarquee: "แบบไหล",
    viewAllGrid: "ดูทั้งหมด",
    row1Label: "Office · Data · ระบบบริษัท (ERP/SAP/Express) · AI Tools",
    row2Label: "Programming · Web & Database · Graphic · Video & Marketing",
    allFilter: "ทั้งหมด (31)",
    categories: {
      office: "Office & ERP (8)",
      dev: "Web & Database (13)",
      media: "Graphic & Social (7)",
      ai: "AI Tools (3)",
    },
  },
  en: {
    eyebrow: "Software & Tech Stack",
    title: "Hands-On Software & Tools",
    subtitle:
      "Spanning Office analytics, corporate ERP systems, full-stack web tools, creative media, and modern AI workflows.",
    countBadge: "31 Tools · 4 Domains",
    hoverHint: "Hover or tap any logo to pause and inspect real-world usage",
    corporateTag: "Corporate Use",
    viewMarquee: "Marquee",
    viewAllGrid: "View All",
    row1Label: "Office · Data · Corporate Systems (ERP / SAP / Express) · AI Tools",
    row2Label: "Programming · Web & Database · Graphic · Video & Digital Marketing",
    allFilter: "All (31)",
    categories: {
      office: "Office & ERP (8)",
      dev: "Web & DB (13)",
      media: "Graphic & Social (7)",
      ai: "AI Tools (3)",
    },
  },
  zh: {
    eyebrow: "Software & Tech Stack · 工具矩阵",
    title: "熟练掌握的软件与技术工具",
    subtitle:
      "全面覆盖办公数据分析、企业 ERP 系统、Web 与数据库开发、视觉剪辑及前沿 AI 提效工具。",
    countBadge: "31 项工具 · 4 大领域",
    hoverHint: "悬停或点击任意图标即可暂停并查看实际业务应用场景",
    corporateTag: "企业系统",
    viewMarquee: "滚动展示",
    viewAllGrid: "全部展开",
    row1Label: "办公数据 · 企业系统 (SAP / Express / ERP / CRM) · AI 工具",
    row2Label: "编程与数据库 · 平面设计 · 视频剪辑 · 数字营销",
    allFilter: "全部 (31)",
    categories: {
      office: "办公与企业系统 (8)",
      dev: "开发与数据库 (13)",
      media: "设计与营销 (7)",
      ai: "AI 工具 (3)",
    },
  },
};
