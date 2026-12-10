import type { Locale } from "@/data/translations";

export function getResumePdfHref(locale: Locale): string {
  if (locale === "en") return "/docs/Akachai_Habantan_Resume_EN.pdf";
  if (locale === "zh") return "/docs/Akachai_Habantan_Resume_ZH.pdf";
  return "/docs/Akachai_Habantan_Resume_TH.pdf";
}

export function getResumePdfFilename(locale: Locale): string {
  if (locale === "en") return "Akachai_Habantan_Resume_EN.pdf";
  if (locale === "zh") return "Akachai_Habantan_Resume_ZH.pdf";
  return "Akachai_Habantan_Resume_TH.pdf";
}

export interface ResumeExperienceEntry {
  period: string;
  role: string;
  company: string;
  bullets: string[];
}

export interface ResumeCopy {
  toolbarBack: string;
  toolbarDownload: string;
  toolbarPrint: string;
  fullName: string;
  secondaryName: string;
  roleLine: string;
  portfolioUrl: string;
  personalTitle: string;
  birthLabel: string;
  birthValue: string;
  ageLabel: string;
  ageUnit: string;
  maritalLabel: string;
  maritalValue: string;
  childrenLabel: string;
  childrenValue: string;
  educationTitle: string;
  education: { period: string; degree: string; school: string }[];
  skillsTitle: string;
  skills: { name: string; score: number }[];
  toolsTitle: string;
  toolGroups: { label: string; items: string }[];
  softSkillsTitle: string;
  softSkills: string[];
  summaryTitle: string;
  summaryText: string;
  experienceTitle: string;
  experiences: ResumeExperienceEntry[];
  salesEdgeTitle: string;
  salesEdgeText: string;
  downloadButtonLabel: string;
}

export const resumeTranslations: Record<Locale, ResumeCopy> = {
  th: {
    toolbarBack: "กลับหน้า Portfolio",
    toolbarDownload: "ดาวน์โหลด PDF",
    toolbarPrint: "พิมพ์ / บันทึก PDF",
    fullName: "เอกชัย หาบ้านแท่น (แม็กซ์)",
    secondaryName: "Akachai Habantan (Max)",
    roleLine: "การขาย B2B · Modern Trade · ปฏิบัติการ · วิเคราะห์ข้อมูล & ระบบ IT",
    portfolioUrl: "protfolio-akachai.vercel.app",
    personalTitle: "ข้อมูลส่วนตัว",
    birthLabel: "วันเกิด",
    birthValue: "23 ธันวาคม 2534",
    ageLabel: "อายุ",
    ageUnit: "ปี",
    maritalLabel: "สถานะ",
    maritalValue: "สมรส",
    childrenLabel: "บุตร",
    childrenValue: "ไม่มี",
    educationTitle: "ประวัติการศึกษา",
    education: [
      {
        period: "พ.ศ. 2558",
        degree: "ปริญญาตรี · เทคนิคทางการตลาด",
        school: "มหาวิทยาลัยรัตนบัณฑิต",
      },
      {
        period: "พ.ศ. 2553–2555",
        degree: "ปวส. · สาขาการตลาด",
        school: "วท.บริหารธุรกิจจำนงค์",
      },
      {
        period: "พ.ศ. 2550–2553",
        degree: "ปวช. · สาขาการขาย",
        school: "วท.บริหารธุรกิจจำนงค์",
      },
    ],
    skillsTitle: "ทักษะหลัก 4 ด้าน",
    skills: [
      { name: "การขาย B2B & Modern Trade", score: 94 },
      { name: "บริหารปฏิบัติการ พื้นที่ & สต็อก", score: 92 },
      { name: "วิเคราะห์ข้อมูลยอดขาย & BI", score: 88 },
      { name: "พัฒนาโปรแกรม & ระบบ IT", score: 86 },
    ],
    toolsTitle: "โปรแกรมและเครื่องมือ (31 รายการ)",
    toolGroups: [
      {
        label: "Office & ระบบบริษัท",
        items: "Excel, Word, PowerPoint, Google Sheets/Workspace, SAP, Express, ERP & CRM",
      },
      {
        label: "Web & Database",
        items: "Next.js, React, TypeScript, HTML/CSS/JS, Tailwind, Bootstrap, Firebase, Supabase, GitHub, VS Code, Vercel",
      },
      {
        label: "Graphic & Social",
        items: "Canva, Photoshop, Illustrator, CapCut, Meta Business, LINE OA, TikTok",
      },
      {
        label: "AI Productivity",
        items: "ChatGPT, Google Gemini, Antigravity",
      },
    ],
    softSkillsTitle: "จุดแข็งด้านการทำงานร่วมกับทีม",
    softSkills: [
      "ภาวะผู้นำและบริหารทีม",
      "การเจรจาต่อรองเชิงธุรกิจ",
      "แก้ปัญหาหน้างานเป็นระบบ",
      "ประสานงานข้ามแผนก",
      "ดูแลลูกค้ารายใหญ่ระยะยาว",
      "เรียนรู้เทคโนโลยีใหม่รวดเร็ว",
    ],
    summaryTitle: "สรุปโปรไฟล์และจุดแข็ง (Executive Summary)",
    summaryText:
      "บุคลากรสายงานผสมผสาน (Hybrid Professional) ที่มีประสบการณ์ต่อเนื่อง 6 องค์กร (พ.ศ. 2555 – 2569) ครอบคลุมงานขาย B2B ครบวงจร ทั้งเม็ดพลาสติกอุตสาหกรรม เครื่องมือแพทย์ อุปกรณ์ Exhibition และ Modern Trade 6 เครือห้างชั้นนำ ผสานทักษะบริหารปฏิบัติการอาคารและพัฒนาระบบ IT ใช้งานเอง 6 ปีที่ มศว พร้อมนำความรู้ด้านการขาย การวิเคราะห์ข้อมูล และเทคโนโลยีมาสนับสนุนเป้าหมายองค์กรอย่างเต็มความสามารถ",
    experienceTitle: "ประวัติการทำงาน (6 องค์กร · พ.ศ. 2555 – 2569)",
    experiences: [
      {
        period: "พ.ศ. 2569",
        role: "Sales Executive (B2B Polymer & Resin)",
        company: "บริษัท เลียกเซ้ง เทรดดิ้ง จำกัด",
        bullets: [
          "วิเคราะห์และสืบค้นกลุ่มลูกค้าเป้าหมาย (Prospecting) เพื่อวางแผนเข้าพบและนำเสนอผลิตภัณฑ์เม็ดพลาสติกอุตสาหกรรม",
          "ประสานงานการทดสอบสินค้าจริงในสายการผลิต (Material Trial), ดูแล Existing Accounts และให้บริการหลังการขายอย่างรวดเร็ว",
        ],
      },
      {
        period: "1 มิ.ย. – 31 ธ.ค. 2568",
        role: "Sales Executive (Modern Trade)",
        company: "Mahn Co., Ltd.",
        bullets: [
          "ติดต่อเจรจากับฝ่ายจัดซื้อห้างค้าปลีกชั้นนำ 6 เครือ (HomePro, Mega Home, DoHome, Thai Watsadu, Lotus's, Makro) เพื่อผลักดันสินค้าวางจำหน่าย",
          "บริหารเงื่อนไขทางการค้า (Trading Terms) และขยายช่องทางการจัดจำหน่ายร่วมกับ Key Accounts อย่างต่อเนื่อง",
        ],
      },
      {
        period: "1 ม.ค. – 31 พ.ค. 2568",
        role: "Medical Representative (B2B Direct Sales)",
        company: "บริษัท มิสเตอร์ เบอร์ จำกัด (Mr. Bur)",
        bullets: [
          "เข้าพบแพทย์ตามคลินิกและโรงพยาบาลเพื่อนำเสนอเครื่องมือแพทย์ วางแผนการขาย และผลักดันยอดขายให้บรรลุเป้าหมาย",
          "สร้างความเชื่อมั่นและดูแลความสัมพันธ์ระยะยาวกับลูกค้าระดับผู้เชี่ยวชาญเฉพาะทางและลูกค้ารายใหญ่ขององค์กร",
        ],
      },
      {
        period: "พ.ศ. 2561 – 2567",
        role: "Facility & IT Operations Manager",
        company: "สำนักนวัตกรรมการเรียนรู้ มหาวิทยาลัยศรีนครินทรวิโรฒ (มศว)",
        bullets: [
          "บริหารจัดการอาคารสถานที่และควบคุมดูแลทีมช่างอาคาร–แม่บ้านตลอด 6 ปี พร้อมจัดทำรายงานสรุปผลปฏิบัติงานเสนอผู้บริหารระดับสูง",
          "วางแผนจัดซื้อและพัฒนาโปรแกรมสารสนเทศใช้เองภายในหน่วยงาน (ระบบ Inventory, ระบบจองห้อง, ระบบลงเวลา) ช่วยลดข้อผิดพลาดจากงาน Manual",
        ],
      },
      {
        period: "พ.ศ. 2559 – 2560",
        role: "B2B Sales Executive",
        company: "บริษัท แอด ออน จำกัด (Ad On Co., Ltd.)",
        bullets: [
          "นำเสนออุปกรณ์จัดแสดงสินค้า (Exhibition Display) ให้ลูกค้าองค์กร วิเคราะห์ความต้องการและปิดการขายโปรเจกต์ขนาดใหญ่",
          "คำนวณพื้นที่–วัสดุ (Space Planning) อย่างแม่นยำ พร้อมดูแลกระบวนการขายครบวงจรตั้งแต่เสนอราคาจนส่งมอบงาน",
        ],
      },
      {
        period: "พ.ศ. 2555 – 2558",
        role: "Senior Staff (Operations, F&B, Box Office)",
        company: "Major Cineplex",
        bullets: [
          "จัดตารางงานทีม ควบคุมสต็อกวัตถุดิบ F&B ให้สอดคล้องกับยอดผู้เข้าชม ผลักดันยอดขายบัตรสมาชิก (Upselling) และทำ Daily Report เสนอผู้บริหารสาขา",
        ],
      },
    ],
    salesEdgeTitle: "ทักษะเสริมด้านข้อมูลสำหรับงานขาย (Sales Data Edge)",
    salesEdgeText:
      "สามารถวิเคราะห์ตลาดและคัดกรองกลุ่มลูกค้าองค์กร B2B เชิงรุก (จัดทำระบบวิเคราะห์ฐานข้อมูลนิติบุคคล 390,924 ราย แยกตามกลุ่มอุตสาหกรรม ระดับทุน และแผนที่ 77 จังหวัด เพื่อสนับสนุนการวางแผนเข้าพบลูกค้า — ดู Interactive Portfolio ได้ที่ protfolio-akachai.vercel.app)",
    downloadButtonLabel: "ดาวน์โหลด Resume (PDF)",
  },

  en: {
    toolbarBack: "Back to Portfolio",
    toolbarDownload: "Download PDF",
    toolbarPrint: "Print / Save PDF",
    fullName: "Akachai Habantan (Max)",
    secondaryName: "เอกชัย หาบ้านแท่น",
    roleLine: "B2B Sales · Modern Trade · Operations · Data Analytics & IT",
    portfolioUrl: "protfolio-akachai.vercel.app",
    personalTitle: "Personal Profile",
    birthLabel: "Date of Birth",
    birthValue: "23 December 1991",
    ageLabel: "Age",
    ageUnit: "yrs",
    maritalLabel: "Marital Status",
    maritalValue: "Married",
    childrenLabel: "Children",
    childrenValue: "None",
    educationTitle: "Education",
    education: [
      {
        period: "2015",
        degree: "B.B.A. Marketing Technique",
        school: "Rattana Bundit University",
      },
      {
        period: "2010–2012",
        degree: "High Vocational · Marketing",
        school: "Chamnong Business Tech College",
      },
      {
        period: "2007–2010",
        degree: "Vocational Cert. · Sales",
        school: "Chamnong Business Tech College",
      },
    ],
    skillsTitle: "4 Core Skill Pillars",
    skills: [
      { name: "B2B Sales & Modern Trade", score: 94 },
      { name: "Operations, Space & Stock", score: 92 },
      { name: "Sales Data Analytics & BI", score: 88 },
      { name: "IT Solutions & Web Dev", score: 86 },
    ],
    toolsTitle: "Software & Tools (31)",
    toolGroups: [
      {
        label: "Office & Corporate ERP",
        items: "Excel, Word, PowerPoint, Google Sheets/Workspace, SAP, Express, ERP & CRM",
      },
      {
        label: "Web & Database",
        items: "Next.js, React, TypeScript, HTML/CSS/JS, Tailwind, Bootstrap, Firebase, Supabase, GitHub, VS Code, Vercel",
      },
      {
        label: "Graphic & Social",
        items: "Canva, Photoshop, Illustrator, CapCut, Meta Business, LINE OA, TikTok",
      },
      {
        label: "AI Productivity",
        items: "ChatGPT, Google Gemini, Antigravity",
      },
    ],
    softSkillsTitle: "Interpersonal Strengths",
    softSkills: [
      "Team Leadership & Supervision",
      "Commercial B2B Negotiation",
      "Structured Problem Solving",
      "Cross-Functional Coordination",
      "Long-Term Key Account Care",
      "Rapid Technology Adoption",
    ],
    summaryTitle: "Executive Summary",
    summaryText:
      "Hybrid B2B sales, operations, and technology professional with continuous experience across 6 organizations (2012 – 2026). Combines end-to-end B2B commercial execution (industrial polymers, medical devices, corporate exhibitions, and 6 leading Modern Trade retail chains) with 6 years of facility/team management and self-built IT systems at SWU—ready to drive revenue and operational accuracy.",
    experienceTitle: "Work Experience (6 Organizations · 2012 – 2026)",
    experiences: [
      {
        period: "2026",
        role: "Sales Executive (B2B Polymer & Resin)",
        company: "Liackseng Trading Co., Ltd.",
        bullets: [
          "Researched and qualified B2B industrial prospects, pitched polymer resin solutions, and coordinated factory Material Trials.",
          "Managed existing accounts through regular visits and responsive technical after-sales support to strengthen long-term retention.",
        ],
      },
      {
        period: "1 Jun – 31 Dec 2025",
        role: "Sales Executive (Modern Trade)",
        company: "Mahn Co., Ltd.",
        bullets: [
          "Pitched corporate buyers across 6 major Modern Trade chains (HomePro, Mega Home, DoHome, Thai Watsadu, Lotus's, Makro) to secure retail listings.",
          "Managed trading terms, commercial negotiations, and distribution channel expansion for key retail accounts.",
        ],
      },
      {
        period: "1 Jan – 31 May 2025",
        role: "Medical Representative (B2B Direct Sales)",
        company: "Mr. Bur Co., Ltd.",
        bullets: [
          "Engaged clinicians across hospitals and medical clinics to present medical devices and execute territory plans to meet sales quotas.",
          "Cultivated long-term trust and professional B2B relationships with specialist clients and major accounts.",
        ],
      },
      {
        period: "2018 – 2024",
        role: "Facility & IT Operations Manager",
        company: "Innovation Learning Center, Srinakharinwirot University (SWU)",
        bullets: [
          "Directed facility operations, procurement, and technician/housekeeping teams for 6 years while compiling executive performance reports.",
          "Independently built internal web systems (Inventory, Room Booking, Attendance) to eliminate manual errors and accelerate workflow efficiency.",
        ],
      },
      {
        period: "2016 – 2017",
        role: "B2B Sales Executive",
        company: "Ad On Co., Ltd.",
        bullets: [
          "Presented corporate Exhibition Display solutions, analyzed client needs, and closed large B2B project deals.",
          "Executed accurate Space Planning & material calculations and managed end-to-end delivery from quotation to installation.",
        ],
      },
      {
        period: "2012 – 2015",
        role: "Senior Staff (Operations, F&B, Box Office)",
        company: "Major Cineplex",
        bullets: [
          "Managed staff shift schedules, aligned F&B stock production with daily traffic, achieved membership upselling targets, and submitted Daily Reports.",
        ],
      },
    ],
    salesEdgeTitle: "Sales Data & Prospecting Advantage",
    salesEdgeText:
      "Built an interactive B2B Target Market Intelligence tool analyzing 390,924 companies across 77 Thai provinces, capital tiers, and 1,028 industry codes to support structured prospecting and territory planning (live at protfolio-akachai.vercel.app).",
    downloadButtonLabel: "Download Resume (PDF)",
  },

  zh: {
    toolbarBack: "返回作品集",
    toolbarDownload: "下载 PDF 简历",
    toolbarPrint: "打印 / 保存 PDF",
    fullName: "Akachai Habantan (Max)",
    secondaryName: "เอกชัย หาบ้านแท่น",
    roleLine: "B2B 销售 · 现代商超 · 运营管理 · 数据分析与 IT 开发",
    portfolioUrl: "protfolio-akachai.vercel.app",
    personalTitle: "个人基本信息",
    birthLabel: "出生日期",
    birthValue: "1991年12月23日",
    ageLabel: "年龄",
    ageUnit: "岁",
    maritalLabel: "婚姻状况",
    maritalValue: "已婚",
    childrenLabel: "子女",
    childrenValue: "无",
    educationTitle: "教育背景",
    education: [
      {
        period: "2015",
        degree: "学士 · 市场营销技术",
        school: "拉塔纳邦迪大学 (RBAC)",
      },
      {
        period: "2010–2012",
        degree: "高级职业文凭 · 市场营销",
        school: "Chamnong 商业管理技术学院",
      },
      {
        period: "2007–2010",
        degree: "职业证书 · 销售专业",
        school: "Chamnong 商业管理技术学院",
      },
    ],
    skillsTitle: "四大核心能力",
    skills: [
      { name: "B2B 销售与现代商超", score: 94 },
      { name: "运营、空间与库存管控", score: 92 },
      { name: "销售数据分析与报表", score: 88 },
      { name: "IT 系统与 Web 开发", score: 86 },
    ],
    toolsTitle: "熟练软件与工具 (31项)",
    toolGroups: [
      {
        label: "办公与企业系统",
        items: "Excel, Word, PowerPoint, Google Sheets/Workspace, SAP, Express, ERP & CRM",
      },
      {
        label: "开发与数据库",
        items: "Next.js, React, TypeScript, HTML/CSS/JS, Tailwind, Bootstrap, Firebase, Supabase, GitHub, VS Code, Vercel",
      },
      {
        label: "设计与新媒体",
        items: "Canva, Photoshop, Illustrator, CapCut, Meta Business, LINE OA, TikTok",
      },
      {
        label: "AI 提效工具",
        items: "ChatGPT, Google Gemini, Antigravity",
      },
    ],
    softSkillsTitle: "职业素养与团队能力",
    softSkills: [
      "团队领导与人员统筹",
      "商务谈判与客户沟通",
      "现场问题系统化解决",
      "跨部门高效协作",
      "大客户长期关系维护",
      "快速掌握前沿新技术",
    ],
    summaryTitle: "个人简介 (Executive Summary)",
    summaryText:
      "拥有 6 家机构连续复合型工作经历（2012 – 2026），贯通全流程 B2B 销售（工业塑料粒子、医疗器械、企业会展项目及 6 大现代零售商超渠道）、6 年诗纳卡宁威洛大学设施运营及自主 IT 系统开发，以及门店库存与日报管理经验。能够将销售拓展、数据分析与数字化工具高效结合，全力支持团队达成业绩目标。",
    experienceTitle: "工作经历 (6 家机构 · 2012 – 2026)",
    experiences: [
      {
        period: "2026",
        role: "工业塑料原料销售代表 (Sales Executive)",
        company: "Liackseng Trading Co., Ltd.（利成贸易有限公司）",
        bullets: [
          "分析开发潜在工业客户（Prospecting），推介塑料粒子产品并协调客户产线试料（Material Trial）。",
          "定期拜访维护重点存量客户（Existing Accounts），提供快速专业的售后现场支持。",
        ],
      },
      {
        period: "2025年6月 – 12月",
        role: "现代零售渠道销售代表 (Modern Trade)",
        company: "Mahn Co., Ltd.",
        bullets: [
          "对接泰国 6 大连锁商超采购部门（HomePro、Mega Home、DoHome、Thai Watsadu、Lotus's、Makro）推动商品上架。",
          "熟悉现代渠道商务条款与采购谈判，持续拓展品牌分销网络与重点大客户合作。",
        ],
      },
      {
        period: "2025年1月 – 5月",
        role: "医疗器械销售代表 (B2B Direct Sales)",
        company: "Mr. Bur Co., Ltd.",
        bullets: [
          "拜访医院与诊所专业医师推介医疗器械方案，制定区域销售计划并推动业绩目标达成。",
          "建立并维护专业医生客户及核心大客户的长期信任与稳固合作关系。",
        ],
      },
      {
        period: "2018 – 2024",
        role: "设施与 IT 运营经理",
        company: "诗纳卡宁威洛大学 (SWU) 创新学习中心",
        bullets: [
          "连续 6 年统筹楼宇设施维护、设备采购及工程/保洁团队管理，定期编制高层运营绩效报告。",
          "自主开发内部信息系统（库存管理、会议室预约、考勤系统），大幅减少人工误差并提升运营效率。",
        ],
      },
      {
        period: "2016 – 2017",
        role: "B2B 销售代表",
        company: "Ad On Co., Ltd.（爱德安有限公司）",
        bullets: [
          "向企业客户推介商业展示器材（Exhibition Display），深入分析需求并促成大型项目签单。",
          "负责空间规划与材料用量精算（Space Planning），全程统筹报价、生产协调及项目交付。",
        ],
      },
      {
        period: "2012 – 2015",
        role: "高级营运专员 (Operations, F&B, Box Office)",
        company: "Major Cineplex",
        bullets: [
          "统筹排班、依据客流量管控餐饮原料库存、达成会员卡升级销售指标并向管理层提交每日业绩日报。",
        ],
      },
    ],
    salesEdgeTitle: "数据化销售核心优势",
    salesEdgeText:
      "自主构建泰国 B2B 目标客户分析系统，涵盖 390,924 家企业、77 个府区热力分布与 1,028 个行业分类，可高效支持市场定位与区域拜访规划（在线交互演示：protfolio-akachai.vercel.app）。",
    downloadButtonLabel: "下载简历 (PDF)",
  },
};
