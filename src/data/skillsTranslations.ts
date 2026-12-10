import type { Locale } from "@/data/translations";

export type SkillCategoryId = "sales" | "ops" | "data" | "tech";

export interface SkillPillar {
  id: SkillCategoryId;
  shortLabel: string;
  title: string;
  level: string;
  score: number;
  description: string;
  proof: string;
  tools: string[];
}

export interface SkillsSectionCopy {
  eyebrow: string;
  title: string;
  subtitle: string;
  radarEyebrow: string;
  radarTitle: string;
  radarHint: string;
  proofLabel: string;
  softSkillsTitle: string;
  softSkills: string[];
  pillars: SkillPillar[];
}

export const skillsTranslations: Record<Locale, SkillsSectionCopy> = {
  th: {
    eyebrow: "Skills & Competencies",
    title: "ทักษะและความเชี่ยวชาญ",
    subtitle:
      "ผสานจุดแข็ง 4 มิติแบบ Hybrid (การขาย · ปฏิบัติการ · ข้อมูล · เทคโนโลยี) เพื่อสร้างผลลัพธ์จริงให้องค์กร",
    radarEyebrow: "Hybrid Skill DNA",
    radarTitle: "สมดุลความเชี่ยวชาญ 4 ด้าน",
    radarHint: "เลื่อนเมาส์หรือคลิกที่จุดกราฟและการ์ดเพื่อดูความเชื่อมโยง",
    proofLabel: "การนำไปใช้จริง",
    softSkillsTitle: "ทักษะการทำงานร่วมกับทีมและจุดแข็งด้านบุคคล (Soft Skills)",
    softSkills: [
      "ภาวะผู้นำและการบริหารทีม",
      "การเจรจาต่อรองเชิงธุรกิจ",
      "การแก้ปัญหาหน้างานอย่างเป็นระบบ",
      "การประสานงานข้ามแผนก",
      "จิตบริการและดูแลลูกค้าองค์กร",
      "เรียนรู้เทคโนโลยีใหม่ได้รวดเร็ว",
    ],
    pillars: [
      {
        id: "sales",
        shortLabel: "Sales",
        title: "การขาย B2B และ Modern Trade",
        level: "เชี่ยวชาญมาก (Expert)",
        score: 94,
        description:
          "วิเคราะห์หาลูกค้าเป้าหมาย เจรจาฝ่ายจัดซื้อห้างชั้นนำ ประสานการทดสอบผลิตภัณฑ์ (Material Trial) และบริหารลูกค้ารายใหญ่ครบวงจร",
        proof: "ดูแล 6 เครือ Modern Trade (HomePro, Lotus's, Makro), เม็ดพลาสติกอุตสาหกรรม และเครื่องมือแพทย์",
        tools: [
          "Modern Trade",
          "Key Accounts",
          "B2B Prospecting",
          "Material Trial",
          "Negotiation",
          "After-Sales",
        ],
      },
      {
        id: "ops",
        shortLabel: "Operations",
        title: "บริหารปฏิบัติการ พื้นที่ และสต็อก",
        level: "เชี่ยวชาญมาก (Expert)",
        score: 92,
        description:
          "วางแผนจัดการพื้นที่อาคารและหน้าร้าน ควบคุมทีมปฏิบัติการ จัดตารางงาน ควบคุมคลังสินค้า และปรับปรุงกระบวนการลดข้อผิดพลาด",
        proof: "บริหารอาคารและทีมช่าง-แม่บ้าน 6 ปีที่ มศว, Space Planning ที่ Ad On และคุมสต็อก F&B ที่ Major",
        tools: [
          "People Management",
          "Facility Operations",
          "Inventory Control",
          "Space Planning",
          "Process Improvement",
        ],
      },
      {
        id: "data",
        shortLabel: "Data & BI",
        title: "วิเคราะห์ข้อมูลยอดขายและทำรายงาน",
        level: "ชำนาญสูง (Advanced)",
        score: 88,
        description:
          "ดึงข้อมูลดิบมาวิเคราะห์หา Insight เปรียบเทียบยอดขายจริงกับเป้าหมาย และจัดทำรายงานสรุป Daily/Weekly เพื่อสนับสนุนการตัดสินใจผู้บริหาร",
        proof: "จัดทำรายงานสรุปผลผู้บริหารระดับสูง และสร้างระบบ Sales Performance Dashboard แบบ Interactive",
        tools: [
          "Sales Analytics",
          "KPI Dashboard",
          "Executive Reporting",
          "Excel / Spreadsheets",
          "Actual vs Target",
        ],
      },
      {
        id: "tech",
        shortLabel: "IT & Code",
        title: "พัฒนาโปรแกรม เว็บไซต์ และระบบ IT",
        level: "ชำนาญสูง (Advanced)",
        score: 86,
        description:
          "ออกแบบและพัฒนาเว็บแอปพลิเคชันรวมถึงระบบงานภายในขึ้นใช้เองได้จริง เพื่อลดงานซ้ำซ้อนและขับเคลื่อน Digital Transformation",
        proof: "พัฒนาระบบ POS, HR Management, Inventory, ระบบจองห้อง และเว็บไซต์องค์กรด้วยตนเอง",
        tools: [
          "Next.js / React",
          "TypeScript",
          "HTML / CSS / JS",
          "Firebase",
          "POS & HR Systems",
          "Graphic Design",
        ],
      },
    ],
  },

  en: {
    eyebrow: "Skills & Competencies",
    title: "Core Skills & Capabilities",
    subtitle:
      "Uniting four complementary domains—Sales, Operations, Data Analytics, and IT Programming—to deliver measurable business impact.",
    radarEyebrow: "Hybrid Skill DNA",
    radarTitle: "4-Dimension Capability Profile",
    radarHint: "Hover or click radar points and cards to inspect each domain",
    proofLabel: "Applied Impact",
    softSkillsTitle: "Leadership & Interpersonal Strengths (Soft Skills)",
    softSkills: [
      "Team Leadership & Supervision",
      "Executive Commercial Negotiation",
      "Structured Problem Solving",
      "Cross-Functional Coordination",
      "Client-Centric Service Mindset",
      "Agile Technology Adoption",
    ],
    pillars: [
      {
        id: "sales",
        shortLabel: "Sales",
        title: "B2B Sales & Modern Trade",
        level: "Expert",
        score: 94,
        description:
          "Strategic prospecting, enterprise retail buyer pitching, industrial material trial coordination, and long-term key account retention.",
        proof: "Managed 6 major Modern Trade chains (HomePro, Lotus's, Makro), industrial resin, and medical B2B accounts.",
        tools: [
          "Modern Trade",
          "Key Accounts",
          "B2B Prospecting",
          "Material Trial",
          "Negotiation",
          "After-Sales",
        ],
      },
      {
        id: "ops",
        shortLabel: "Operations",
        title: "Operations, Space & Inventory",
        level: "Expert",
        score: 92,
        description:
          "Facility & team leadership, workforce scheduling, space & material calculation, inventory accuracy, and continuous process improvement.",
        proof: "Led facility teams for 6 years at SWU, corporate space planning at Ad On, and F&B stock control at Major.",
        tools: [
          "People Management",
          "Facility Operations",
          "Inventory Control",
          "Space Planning",
          "Process Improvement",
        ],
      },
      {
        id: "data",
        shortLabel: "Data & BI",
        title: "Sales Data Analysis & Reporting",
        level: "Advanced",
        score: 88,
        description:
          "Transforming raw sales records into actionable executive insights, tracking Actual vs Target KPIs, and building clear management reports.",
        proof: "Produced leadership operational reports and built interactive Sales Performance Dashboards.",
        tools: [
          "Sales Analytics",
          "KPI Dashboard",
          "Executive Reporting",
          "Excel / Spreadsheets",
          "Actual vs Target",
        ],
      },
      {
        id: "tech",
        shortLabel: "IT & Code",
        title: "IT Solutions & Web Programming",
        level: "Advanced",
        score: 86,
        description:
          "Hands-on design and development of custom internal tools and web systems to automate workflows and accelerate Digital Transformation.",
        proof: "Independently built POS, HR Management, Inventory, Room Booking systems, and corporate websites.",
        tools: [
          "Next.js / React",
          "TypeScript",
          "HTML / CSS / JS",
          "Firebase",
          "POS & HR Systems",
          "Graphic Design",
        ],
      },
    ],
  },

  zh: {
    eyebrow: "Skills & Competencies · 专业技能",
    title: "核心能力与技能矩阵",
    subtitle:
      "融合销售、运营、数据分析与IT编程四大复合能力，助力企业降本增效并实现业绩增长。",
    radarEyebrow: "Hybrid Skill DNA · 能力雷达",
    radarTitle: "四维复合能力模型",
    radarHint: "悬停或点击雷达图节点与右侧卡片查看对应能力详情",
    proofLabel: "实战落地",
    softSkillsTitle: "团队领导力与通用职业素养 (Soft Skills)",
    softSkills: [
      "团队领导与人员统筹",
      "商务谈判与客户沟通",
      "现场问题系统化解决",
      "跨部门高效协作",
      "专业大客户服务意识",
      "快速掌握新技术与AI工具",
    ],
    pillars: [
      {
        id: "sales",
        shortLabel: "销售",
        title: "B2B 销售与现代零售渠道",
        level: "精通 (Expert)",
        score: 94,
        description:
          "擅长潜在客户分析开发、大型商超采购提案、工业产线试料协调（Material Trial）及大客户长期维护。",
        proof: "服务6家大型连锁商超（HomePro、Lotus's、Makro）及工业塑料粒子、医疗器械B2B客户。",
        tools: [
          "Modern Trade",
          "重点客户管理",
          "B2B 客户开发",
          "产线试料",
          "商务谈判",
          "售后服务",
        ],
      },
      {
        id: "ops",
        shortLabel: "运营",
        title: "运营管理、空间规划与库存控制",
        level: "精通 (Expert)",
        score: 92,
        description:
          "精通设施与前线团队统筹管理、排班规划、空间与物料精算、库存管控以及业务流程持续优化。",
        proof: "在SWU大学统筹楼宇及团队运营6年，具备Ad On空间规划与Major影城库存管理经验。",
        tools: [
          "团队管理",
          "设施运营",
          "库存管控",
          "空间规划",
          "流程优化",
        ],
      },
      {
        id: "data",
        shortLabel: "数据",
        title: "销售数据分析与管理报表",
        level: "熟练 (Advanced)",
        score: 88,
        description:
          "从原始业务数据中提炼洞察，追踪实际业绩与目标达成率（Actual vs Target），编制高管日报与周报。",
        proof: "定期向高层呈报运营总结，并自主开发交互式销售绩效看板（Sales Dashboard）。",
        tools: [
          "销售数据分析",
          "KPI 仪表盘",
          "管理层报表",
          "Excel / 表格建模",
          "业绩目标追踪",
        ],
      },
      {
        id: "tech",
        shortLabel: "IT开发",
        title: "IT 系统与 Web 编程开发",
        level: "熟练 (Advanced)",
        score: 86,
        description:
          "具备独立设计与开发Web应用及企业内部系统的实战能力，减少人工失误并推动企业数字化转型。",
        proof: "自主研发POS收银、HR人事、库存管理、会议室预约系统及企业官网。",
        tools: [
          "Next.js / React",
          "TypeScript",
          "HTML / CSS / JS",
          "Firebase",
          "POS 与 HR 系统",
          "平面视觉设计",
        ],
      },
    ],
  },
};
