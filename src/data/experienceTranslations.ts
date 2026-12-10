import type { Locale } from "@/data/translations";

export interface KeyAccountLogo {
  name: string;
  src: string;
  width: number;
  height: number;
}

export interface ExperienceBanner {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface LocalizedExperienceItem {
  id: string;
  period: string;
  shortYear: string;
  role: string;
  company: string;
  category: string;
  summary: string;
  highlights: { label: string; text: string }[];
  skills: string[];
  focusStats?: { label: string; value: string }[];
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
    caption?: string;
    layout: "landscape" | "portrait" | "square";
  };
  banners?: ExperienceBanner[];
  bannersCaption?: string;
  gallery?: {
    src: string;
    alt: string;
    width: number;
    height: number;
    caption: string;
  }[];
  keyAccounts?: KeyAccountLogo[];
}

export interface ExperienceSectionCopy {
  eyebrow: string;
  title: string;
  subtitle: string;
  rolesCountLabel: string;
  selectHint: string;
  responsibilitiesLabel: string;
  keyAccountsLabel: string;
  skillsLabel: string;
  prevAria: string;
  nextAria: string;
  hrSummaryBadge: string;
  hrSummaryText: string;
  hrSummaryHighlights: string[];
  items: LocalizedExperienceItem[];
}

export interface CompanyLogoAsset {
  src: string;
  width: number;
  height: number;
  fullBleed?: boolean;
  wide?: boolean;
}

export const COMPANY_LOGOS: Record<string, CompanyLogoAsset> = {
  liackseng: {
    src: "/images/logos/liackseng.jpg",
    width: 195,
    height: 135,
  },
  "mr-bur": {
    src: "/images/logos/mrbur.png",
    width: 447,
    height: 447,
    fullBleed: true,
  },
  mahn: {
    src: "/images/logos/mahn.png",
    width: 531,
    height: 376,
  },
  swu: {
    src: "/images/logos/swu.png",
    width: 738,
    height: 255,
    wide: true,
  },
  adon: {
    src: "/images/logos/adon.png",
    width: 512,
    height: 512,
  },
  major: {
    src: "/images/logos/major.png",
    width: 353,
    height: 566,
  },
};

const MODERN_TRADE_LOGOS: KeyAccountLogo[] = [
  { name: "HomePro", src: "/images/homepro.png", width: 331, height: 152 },
  { name: "Mega Home", src: "/images/mega.png", width: 478, height: 210 },
  { name: "DoHome", src: "/images/dohome.png", width: 211, height: 239 },
  { name: "Thai Watsadu", src: "/images/thai.jpg", width: 540, height: 360 },
  { name: "Lotus's", src: "/images/lotus.png", width: 447, height: 447 },
  { name: "Makro", src: "/images/makro.jpg", width: 469, height: 426 },
];

const ADON_BANNERS: ExperienceBanner[] = [
  {
    src: "/images/adon1.jpg",
    alt: "Exhibition Display Project 1",
    width: 2560,
    height: 768,
  },
  {
    src: "/images/adon2.jpg",
    alt: "Exhibition Display Project 2",
    width: 1536,
    height: 461,
  },
  {
    src: "/images/adon3.webp",
    alt: "Exhibition Display Project 3",
    width: 1536,
    height: 461,
  },
];

export const experienceTranslations: Record<Locale, ExperienceSectionCopy> = {
  th: {
    eyebrow: "Work Experience",
    title: "ประวัติการทำงาน",
    subtitle:
      "ประสบการณ์จริงที่เชื่อมโยงงานขาย B2B, Modern Trade, การบริหารปฏิบัติการ และการพัฒนาระบบ IT เข้าด้วยกัน",
    rolesCountLabel: "6 ตำแหน่ง · พ.ศ. 2555 – 2569",
    selectHint: "เลือกบริษัทเพื่อดูรายละเอียดผลงาน",
    responsibilitiesLabel: "บทบาทความรับผิดชอบและผลงานสำคัญ",
    keyAccountsLabel: "Key Accounts ระดับองค์กรที่ดูแลรับผิดชอบ",
    skillsLabel: "ทักษะสำคัญที่ได้รับ",
    prevAria: "งานก่อนหน้า",
    nextAria: "งานถัดไป",
    hrSummaryBadge: "สรุปประสบการณ์สำหรับ HR (อ่านจบใน 10 วินาที)",
    hrSummaryText:
      "ประสบการณ์ทำงานต่อเนื่อง 6 องค์กร (พ.ศ. 2555 – 2569) ครอบคลุมงานขาย B2B ครบวงจร ทั้งเม็ดพลาสติกอุตสาหกรรม (เลียกเซ้ง เทรดดิ้ง), เครื่องมือแพทย์ (Mr. Bur), อุปกรณ์จัดแสดงสินค้า (Ad On) และ Modern Trade 6 เครือห้างชั้นนำ (Mahn) ผสานประสบการณ์บริหารปฏิบัติการ อาคาร และพัฒนาระบบ IT ใช้งานเอง 6 ปีที่ มศว รวมถึงงานหน้าร้านและคุมสต็อกที่ Major Cineplex — พร้อมนำทักษะการขาย การวิเคราะห์ข้อมูล และเทคโนโลยีมาสนับสนุนทีมได้ทันที",
    hrSummaryHighlights: [
      "B2B Sales & Modern Trade (6 เครือห้างชั้นนำ)",
      "เม็ดพลาสติก · เครื่องมือแพทย์ · Exhibition",
      "บริหารปฏิบัติการ & ระบบ IT (6 ปี มศว)",
      "วิเคราะห์ข้อมูล & ดูแลลูกค้ารายใหญ่ครบวงจร",
    ],
    items: [
      {
        id: "liackseng",
        period: "พ.ศ. 2569",
        shortYear: "2569",
        role: "Sales Executive (B2B Polymer & Resin)",
        company: "บริษัท เลียกเซ้ง เทรดดิ้ง จำกัด (Liackseng Trading Co., Ltd.)",
        category: "B2B Industrial",
        summary:
          "รับผิดชอบงานขายผลิตภัณฑ์กลุ่มเม็ดพลาสติก (Plastic Resin) สำหรับโรงงานอุตสาหกรรม ตั้งแต่การวิเคราะห์หาลูกค้าเป้าหมาย ประสานการทดสอบวัสดุในสายการผลิต จนถึงบริการหลังการขาย",
        highlights: [
          {
            label: "การวิเคราะห์และหาลูกค้าเป้าหมาย (Prospecting)",
            text: "สืบค้นข้อมูล วิเคราะห์ศักยภาพ และวางแผนประเมินกลุ่มลูกค้าเป้าหมาย เพื่อจัดทำรายชื่อลูกค้าสำหรับเข้าพบและนำเสนอผลิตภัณฑ์อย่างมีประสิทธิภาพ",
          },
          {
            label: "การนำเสนอและทดสอบผลิตภัณฑ์ (Sales & Technical Trial)",
            text: "ติดต่อประสานงาน นัดหมายเข้าพบลูกค้าเพื่อนำเสนอผลิตภัณฑ์กลุ่มเม็ดพลาสติก พร้อมประสานการทดสอบสินค้า (Material Trial) ให้ตรงตามสเปกและความต้องการของสายการผลิต",
          },
          {
            label: "การบริหารความสัมพันธ์ลูกค้า (Account Management)",
            text: "วางแผนการเข้าพบและดูแลลูกค้าในบัญชีรายชื่อ (Existing Accounts) อย่างสม่ำเสมอ เพื่อสร้างความสัมพันธ์อันดีและรักษาฐานลูกค้าในระยะยาว",
          },
          {
            label: "บริการหลังการขายและการแก้ไขปัญหา (After-Sales Support)",
            text: "ติดตามผลการใช้งานและให้บริการหลังการขายอย่างรวดเร็วเมื่อเกิดปัญหาหน้างานหรือข้อขัดข้องด้านผลิตภัณฑ์ เพื่อสร้างความพึงพอใจและความเชื่อมั่นแก่ลูกค้า",
          },
        ],
        focusStats: [
          { label: "กลุ่มผลิตภัณฑ์", value: "เม็ดพลาสติก (Plastic Resin)" },
          { label: "กระบวนการเด่น", value: "Material & Technical Trial" },
          { label: "กลุ่มลูกค้า", value: "โรงงานและสายการผลิต B2B" },
        ],
        gallery: [
          {
            src: "/images/liackseng-office.png",
            alt: "สำนักงาน บริษัท เลียกเซ้ง เทรดดิ้ง จำกัด",
            width: 340,
            height: 183,
            caption: "อาคารสำนักงาน บริษัท เลียกเซ้ง เทรดดิ้ง จำกัด",
          },
          {
            src: "/images/plastic-resin.jpg",
            alt: "ผลิตภัณฑ์เม็ดพลาสติกสำหรับอุตสาหกรรม (Plastic Resin)",
            width: 1152,
            height: 864,
            caption: "ผลิตภัณฑ์เม็ดพลาสติกในภาคอุตสาหกรรม (Polymer / Plastic Resin)",
          },
        ],
        skills: [
          "B2B Prospecting",
          "Material Trial Coordination",
          "Account Management",
          "After-Sales Support",
        ],
      },
      {
        id: "mahn",
        period: "1 มิ.ย. 2568 – 31 ธ.ค. 2568",
        shortYear: "2568",
        role: "Sales Executive (Modern Trade)",
        company: "Mahn Co., Ltd.",
        category: "Modern Trade",
        summary:
          "ดูแลและเจรจาธุรกิจกับฝ่ายจัดซื้อห้างสรรพสินค้าค้าปลีกสมัยใหม่ (Modern Trade) ชั้นนำของประเทศ เพื่อขยายช่องทางการจัดจำหน่ายและบริหารลูกค้ารายใหญ่",
        highlights: [
          {
            label: "Modern Trade Pitching",
            text: "ติดต่อเจรจากับฝ่ายจัดซื้อของห้างสรรพสินค้าและค้าปลีกสมัยใหม่ (Modern Trade) เพื่อนำเสนอสินค้าและผลักดันเข้าวางจำหน่ายในพื้นที่ห้าง",
          },
          {
            label: "Business Negotiation & Channel Expansion",
            text: "เข้าใจขั้นตอนการจัดซื้อ เงื่อนไขทางการค้า และการเจรจาต่อรองอย่างเป็นระบบ พร้อมขยายช่องทางการจัดจำหน่าย (Distribution Channel) ให้กับธุรกิจ",
          },
        ],
        image: {
          src: "/images/mahn.jpg",
          alt: "ผลงานด้าน Modern Trade ที่ Mahn Co., Ltd.",
          width: 1024,
          height: 768,
          layout: "landscape",
        },
        keyAccounts: MODERN_TRADE_LOGOS,
        skills: [
          "Modern Trade",
          "Key Account Management",
          "Commercial Negotiation",
          "Distribution Channel",
        ],
      },
      {
        id: "mr-bur",
        period: "1 ม.ค. 2568 – 31 พ.ค. 2568",
        shortYear: "2568",
        role: "Medical Representative (B2B Direct Sales)",
        company: "บริษัท มิสเตอร์ เบอร์ จำกัด (Mr. Bur)",
        category: "B2B Direct Sales",
        summary:
          "รับผิดชอบงานขายตรงกลุ่มเครื่องมือแพทย์ระดับมืออาชีพ เข้าพบแพทย์ในคลินิกและโรงพยาบาลเพื่อนำเสนอผลิตภัณฑ์และผลักดันยอดขายตามเป้าหมายองค์กร",
        highlights: [
          {
            label: "Direct Sales & Target Achievement",
            text: "วางแผนเข้าพบแพทย์ตามคลินิกและโรงพยาบาล (Direct Sales) เพื่อนำเสนอเครื่องมือแพทย์ วิเคราะห์ความต้องการ และผลักดันยอดขายให้บรรลุเป้าหมาย (Sales Target)",
          },
          {
            label: "Professional B2B Relationship",
            text: "สร้างความน่าเชื่อถือและดูแลความสัมพันธ์ระยะยาวกับลูกค้าระดับเชี่ยวชาญเฉพาะทาง (Professional Clients) พร้อมต่อยอดสู่การบริหารลูกค้ารายใหญ่ (Key Accounts)",
          },
        ],
        focusStats: [
          { label: "ช่องทางการขาย", value: "B2B Direct Sales" },
          { label: "กลุ่มลูกค้าเป้าหมาย", value: "แพทย์ / คลินิก / โรงพยาบาล" },
          { label: "ผลิตภัณฑ์", value: "เครื่องมือแพทย์เฉพาะทาง" },
        ],
        skills: [
          "B2B Direct Sales",
          "Medical Presentation",
          "Key Account Relationship",
          "Sales Target Execution",
        ],
      },
      {
        id: "swu",
        period: "พ.ศ. 2561 – 2567",
        shortYear: "2561–67",
        role: "Facility & IT Operations Manager",
        company: "สำนักนวัตกรรมการเรียนรู้ มหาวิทยาลัยศรีนครินทรวิโรฒ (SWU)",
        category: "Operations & IT",
        summary:
          "บริหารจัดการอาคารสถานที่ ทีมปฏิบัติการ และพัฒนาระบบสารสนเทศด้วยตนเองต่อเนื่องกว่า 6 ปี เพื่อยกระดับการทำงานของหน่วยงานสู่ระบบดิจิทัล",
        highlights: [
          {
            label: "Facility & People Management",
            text: "บริหารจัดการพื้นที่อาคารและระบบสาธารณูปโภค เป็นหัวหน้าควบคุมดูแลทีมช่างอาคารและทีมแม่บ้านให้พื้นที่พร้อมใช้งานตามมาตรฐานอย่างสม่ำเสมอ",
          },
          {
            label: "Procurement & Self-Built IT Systems",
            text: "วางแผนจัดซื้ออุปกรณ์ และออกแบบพัฒนาโปรแกรม/ระบบสารสนเทศใช้งานเอง (ระบบ Inventory, ระบบจองห้อง, ระบบลงเวลา) ช่วยลดข้อผิดพลาดและเพิ่มประสิทธิภาพแบบ Digital Transformation",
          },
          {
            label: "Executive Reporting & Design",
            text: "จัดทำรายงานสรุปผลการปฏิบัติงานภาพรวมเสนอผู้บริหารระดับสูง พร้อมดูแลงานออกแบบกราฟิกเพื่อการประชาสัมพันธ์ของหน่วยงาน",
          },
        ],
        image: {
          src: "/images/learningtower.jpg",
          alt: "อาคารสำนักนวัตกรรมการเรียนรู้ มหาวิทยาลัยศรีนครินทรวิโรฒ",
          width: 358,
          height: 558,
          caption: "อาคารสำนักนวัตกรรมการเรียนรู้ มศว ที่รับผิดชอบบริหารจัดการพื้นที่",
          layout: "portrait",
        },
        skills: [
          "People Management",
          "Facility Operations",
          "Self-Built IT Systems",
          "Inventory Control",
          "Executive Reporting",
        ],
      },
      {
        id: "adon",
        period: "พ.ศ. 2559 – 2560",
        shortYear: "2559–60",
        role: "B2B Sales Executive",
        company: "บริษัท แอด ออน จำกัด (Ad On Co., Ltd.)",
        category: "B2B Sales",
        summary:
          "บริหารงานขายโปรเจกต์อุปกรณ์จัดแสดงสินค้า (Exhibition Display) ให้ลูกค้าองค์กร ครอบคลุมตั้งแต่การคำนวณพื้นที่ เสนอราคา จนถึงการส่งมอบงาน",
        highlights: [
          {
            label: "B2B Sales & Project Closing",
            text: "นำเสนอสินค้ากลุ่มอุปกรณ์จัดแสดงสินค้า (Exhibition Display) ให้ลูกค้าองค์กร วิเคราะห์ความต้องการและปิดการขายโปรเจกต์ขนาดใหญ่",
          },
          {
            label: "Space Planning & Material Calculation",
            text: "วางแผนและคำนวณการใช้วัสดุให้พอดีกับขนาดพื้นที่ลูกค้าอย่างแม่นยำ (ประยุกต์ใช้กับการจัดสรรพื้นที่หน้าร้านและคลังสินค้าได้)",
          },
          {
            label: "End-to-End Sales Operations",
            text: "รับผิดชอบกระบวนการขายครบวงจร ตั้งแต่การให้คำปรึกษา ประสานงานทีมผลิต จนถึงส่งมอบงานอย่างตรงเวลา",
          },
        ],
        banners: ADON_BANNERS,
        bannersCaption:
          "ตัวอย่างผลงานอุปกรณ์จัดแสดงสินค้า (Exhibition Display) และการวางแผนพื้นที่",
        skills: [
          "B2B Project Sales",
          "Space Planning",
          "Material Calculation",
          "Client Consultation",
        ],
      },
      {
        id: "major",
        period: "พ.ศ. 2555 – 2558",
        shortYear: "2555–58",
        role: "Senior Staff (Operations, F&B, Box Office)",
        company: "Major Cineplex",
        category: "Retail Operations",
        summary:
          "วางรากฐานงานบริหารปฏิบัติการหน้าร้าน การจัดตารางทีมงาน การควบคุมสต็อกวัตถุดิบ F&B และการทำรายงานสรุปยอดขายรายวันเสนอผู้บริหารสาขา",
        highlights: [
          {
            label: "Store & Team Management",
            text: "จัดตารางเข้างานของทีมงาน บริหารมาตรฐานความสะอาด และดูแลคุณภาพการให้บริการลูกค้าอย่างมืออาชีพ",
          },
          {
            label: "Inventory & Demand Operations",
            text: "วางแผนการผลิตและบริหารจัดการสต็อกวัตถุดิบแผนก F&B ให้สอดคล้องกับปริมาณผู้เข้าชมในแต่ละวัน",
          },
          {
            label: "Upselling & Daily Reporting",
            text: "นำเสนอขายบัตรสมาชิก (Upselling) ให้บรรลุเป้าหมาย (Target) พร้อมจัดทำ Daily Report สรุปยอดขายเสนอผู้บริหาร",
          },
        ],
        image: {
          src: "/images/mg.jpg",
          alt: "Major Cineplex Operations",
          width: 447,
          height: 447,
          layout: "square",
        },
        skills: [
          "Team Scheduling",
          "F&B Inventory",
          "Upselling Target",
          "Daily Sales Reporting",
        ],
      },
    ],
  },

  en: {
    eyebrow: "Work Experience",
    title: "Career History",
    subtitle:
      "Proven cross-functional track record uniting B2B & Modern Trade sales, operations management, and in-house IT development.",
    rolesCountLabel: "6 Organizations · 2012 – 2026",
    selectHint: "Select an organization to explore details",
    responsibilitiesLabel: "Key Responsibilities & Achievements",
    keyAccountsLabel: "Managed Modern Trade Key Accounts",
    skillsLabel: "Key Competencies Applied",
    prevAria: "Previous role",
    nextAria: "Next role",
    hrSummaryBadge: "HR Executive Summary (10-Second Overview)",
    hrSummaryText:
      "Continuous track record across 6 organizations (2012 – 2026) spanning end-to-end B2B sales—industrial polymers (Liackseng Trading), medical devices (Mr. Bur), corporate exhibitions (Ad On), and 6 leading Modern Trade retail chains (Mahn)—combined with 6 years of Facility Operations & in-house IT development at SWU and retail/inventory leadership at Major Cineplex.",
    hrSummaryHighlights: [
      "B2B & Modern Trade (6 Major Chains)",
      "Polymers · Medical · Exhibition Sales",
      "Facility Operations & IT (6 Yrs at SWU)",
      "Data Analytics & Key Account Retention",
    ],
    items: [
      {
        id: "liackseng",
        period: "2026",
        shortYear: "2026",
        role: "Sales Executive (B2B Polymer & Resin)",
        company: "Liackseng Trading Co., Ltd.",
        category: "B2B Industrial",
        summary:
          "Managed B2B industrial plastic resin sales, spanning target account prospecting, production-line material trial coordination, account retention, and technical after-sales support.",
        highlights: [
          {
            label: "Prospecting & Target Analysis",
            text: "Researched market leads, evaluated business potential, and built structured target-client lists for high-impact sales visits and proposals.",
          },
          {
            label: "Sales & Technical Material Trial",
            text: "Scheduled client meetings to pitch plastic resin grades and coordinated production-line material trials to ensure exact specification fit.",
          },
          {
            label: "Account Management",
            text: "Conducted consistent visits and proactive relationship management across existing accounts to sustain long-term client loyalty.",
          },
          {
            label: "After-Sales Support & Troubleshooting",
            text: "Monitored ongoing material performance and delivered rapid on-site troubleshooting whenever product or production issues arose.",
          },
        ],
        focusStats: [
          { label: "Product Line", value: "Plastic Resin / Polymers" },
          { label: "Key Process", value: "Technical Material Trial" },
          { label: "Client Base", value: "Industrial Manufacturers" },
        ],
        gallery: [
          {
            src: "/images/liackseng-office.png",
            alt: "Liackseng Trading Co., Ltd. Headquarters",
            width: 340,
            height: 183,
            caption: "Liackseng Trading Co., Ltd. Office Building",
          },
          {
            src: "/images/plastic-resin.jpg",
            alt: "Industrial Polymer & Plastic Resin Pellets",
            width: 1152,
            height: 864,
            caption: "Industrial Plastic Resin & Polymer Pellets",
          },
        ],
        skills: [
          "B2B Prospecting",
          "Material Trial Coordination",
          "Account Management",
          "After-Sales Support",
        ],
      },
      {
        id: "mahn",
        period: "1 Jun 2025 – 31 Dec 2025",
        shortYear: "2025",
        role: "Sales Executive (Modern Trade)",
        company: "Mahn Co., Ltd.",
        category: "Modern Trade",
        summary:
          "Led commercial negotiations with purchasing teams of Thailand's largest Modern Trade retail chains to expand product listings and distribution.",
        highlights: [
          {
            label: "Modern Trade Pitching",
            text: "Pitched products to Modern Trade buyers and category managers to secure retail shelf placement across major national chains.",
          },
          {
            label: "Business Negotiation & Channel Expansion",
            text: "Navigated enterprise procurement workflows and commercial terms to broaden B2B retail distribution channels.",
          },
        ],
        image: {
          src: "/images/mahn.jpg",
          alt: "Modern Trade Sales at Mahn Co., Ltd.",
          width: 1024,
          height: 768,
          layout: "landscape",
        },
        keyAccounts: MODERN_TRADE_LOGOS,
        skills: [
          "Modern Trade",
          "Key Account Management",
          "Commercial Negotiation",
          "Distribution Growth",
        ],
      },
      {
        id: "mr-bur",
        period: "1 Jan 2025 – 31 May 2025",
        shortYear: "2025",
        role: "Medical Representative (B2B Direct Sales)",
        company: "Mr. Bur Co., Ltd.",
        category: "B2B Direct Sales",
        summary:
          "Managed B2B direct sales for specialized medical devices, engaging doctors across clinics and hospitals to achieve commercial targets.",
        highlights: [
          {
            label: "Direct Sales & Target Achievement",
            text: "Conducted in-person consultations with physicians at clinics and hospitals to present medical equipment and drive consistent sales target attainment.",
          },
          {
            label: "Professional B2B Relationship",
            text: "Built long-term trust with specialist clients, establishing consultative presentation and key account management discipline.",
          },
        ],
        focusStats: [
          { label: "Sales Channel", value: "B2B Direct Sales" },
          { label: "Target Audience", value: "Physicians & Hospitals" },
          { label: "Portfolio", value: "Medical Devices" },
        ],
        skills: [
          "B2B Direct Sales",
          "Medical Presentation",
          "Key Account Care",
          "Target Execution",
        ],
      },
      {
        id: "swu",
        period: "2018 – 2024",
        shortYear: "2018–24",
        role: "Facility & IT Operations Manager",
        company: "Learning Innovation Center, Srinakharinwirot University (SWU)",
        category: "Operations & IT",
        summary:
          "Directed facility operations, led technical & housekeeping teams, and built custom internal IT applications over 6 years to modernize workflows.",
        highlights: [
          {
            label: "Facility & People Management",
            text: "Supervised building infrastructure, maintenance technicians, and housekeeping teams to ensure continuous operational readiness.",
          },
          {
            label: "Procurement & Self-Built IT Systems",
            text: "Planned equipment procurement and independently developed internal IT software (Inventory, Room Booking, Attendance systems) to cut manual errors and drive Digital Transformation.",
          },
          {
            label: "Executive Reporting & Design",
            text: "Prepared operational performance reports for senior leadership while overseeing graphic communications.",
          },
        ],
        image: {
          src: "/images/learningtower.jpg",
          alt: "Learning Innovation Center Building, SWU",
          width: 358,
          height: 558,
          caption: "Learning Innovation Center Building (SWU) under operational oversight",
          layout: "portrait",
        },
        skills: [
          "People Management",
          "Facility Operations",
          "Self-Built IT Systems",
          "Inventory Control",
          "Executive Reporting",
        ],
      },
      {
        id: "adon",
        period: "2016 – 2017",
        shortYear: "2016–17",
        role: "B2B Sales Executive",
        company: "Ad On Co., Ltd.",
        category: "B2B Sales",
        summary:
          "Owned end-to-end B2B corporate exhibition display sales, combining space calculation, technical consulting, and project delivery.",
        highlights: [
          {
            label: "B2B Sales & Project Closing",
            text: "Presented Exhibition Display solutions to corporate clients, diagnosing spatial requirements and closing large-scale display projects.",
          },
          {
            label: "Space Planning & Material Calculation",
            text: "Calculated material quantities accurately to fit client exhibition footprints—directly transferable to retail & warehouse space optimization.",
          },
          {
            label: "End-to-End Sales Operations",
            text: "Managed the entire deal lifecycle from initial consultation and quotation through production coordination and final handover.",
          },
        ],
        banners: ADON_BANNERS,
        bannersCaption:
          "Sample Exhibition Display solutions and client space-planning projects",
        skills: [
          "B2B Project Sales",
          "Space Planning",
          "Material Calculation",
          "End-to-End Delivery",
        ],
      },
      {
        id: "major",
        period: "2012 – 2015",
        shortYear: "2012–15",
        role: "Senior Staff (Operations, F&B, Box Office)",
        company: "Major Cineplex",
        category: "Retail Operations",
        summary:
          "Built a strong foundation in high-volume retail operations, shift scheduling, F&B inventory planning, upselling, and daily executive reporting.",
        highlights: [
          {
            label: "Store & Team Management",
            text: "Coordinated staff shift rosters, maintained strict cleanliness standards, and delivered attentive customer service.",
          },
          {
            label: "Inventory & Demand Operations",
            text: "Forecasted production and controlled F&B raw material inventory in alignment with daily box-office attendance.",
          },
          {
            label: "Upselling & Daily Reporting",
            text: "Consistently achieved membership card upselling targets and compiled daily sales summary reports for management.",
          },
        ],
        image: {
          src: "/images/mg.jpg",
          alt: "Major Cineplex Operations",
          width: 447,
          height: 447,
          layout: "square",
        },
        skills: [
          "Team Scheduling",
          "F&B Inventory",
          "Upselling Targets",
          "Daily Reporting",
        ],
      },
    ],
  },

  zh: {
    eyebrow: "Work Experience · 工作经历",
    title: "职业履历与实战经验",
    subtitle:
      "跨足B2B销售、大型现代零售渠道（Modern Trade）、运营管理及自主IT系统开发的多元实战经验。",
    rolesCountLabel: "6 家机构 · 2012 – 2026",
    selectHint: "点击左侧公司查看详细工作成果",
    responsibilitiesLabel: "核心职责与工作成果",
    keyAccountsLabel: "负责维护的大型现代零售重点客户 (Key Accounts)",
    skillsLabel: "核心能力标签",
    prevAria: "上一份工作",
    nextAria: "下一份工作",
    hrSummaryBadge: "HR 履历速览（10 秒掌握核心背景）",
    hrSummaryText:
      "跨越 6 家机构（2012 – 2026）的连续复合型职业经历，涵盖全流程 B2B 销售——工业塑料粒子（利成贸易）、医疗器械（Mr. Bur）、企业会展项目（Ad On）及 6 大现代零售商超渠道（Mahn）——并融合在 SWU 大学 6 年设施运营与自主 IT 开发及 Major 影城库存管理经验，能够快速为企业销售与运营团队创造实际价值。",
    hrSummaryHighlights: [
      "B2B 销售与 6 大现代零售商超",
      "工业塑料 · 医疗器械 · 企业会展",
      "设施运营与自主 IT 开发（SWU 6 年）",
      "数据分析与重点大客户长期维护",
    ],
    items: [
      {
        id: "liackseng",
        period: "2026",
        shortYear: "2026",
        role: "工业塑料原料销售代表 (Sales Executive)",
        company: "Liackseng Trading Co., Ltd.（利成贸易有限公司）",
        category: "B2B 工业销售",
        summary:
          "负责工业级塑料粒子（Plastic Resin）B2B销售，涵盖潜在客户开发、产线试料协调、现有客户维护及快速售后技术支持。",
        highlights: [
          {
            label: "目标客户分析与开发 (Prospecting)",
            text: "调研市场信息、评估潜在客户实力并制定拜访计划，建立高效的目标客户开发名单。",
          },
          {
            label: "产品推介与产线试料 (Sales & Technical Trial)",
            text: "约访客户推介塑料粒子产品，并协调安排产线试料（Material Trial），确保材料规格精准契合客户生产需求。",
          },
          {
            label: "大客户关系管理 (Account Management)",
            text: "定期回访并维护现有客户（Existing Accounts），建立稳固信任关系以保持长期稳定合作。",
          },
          {
            label: "售后服务与现场问题解决 (After-Sales Support)",
            text: "持续跟踪材料使用反馈，在产线或产品出现问题时迅速响应并妥善解决，提升客户满意度与信赖感。",
          },
        ],
        focusStats: [
          { label: "产品领域", value: "工业塑料粒子 (Resin)" },
          { label: "核心环节", value: "产线技术试料 (Trial)" },
          { label: "服务对象", value: "B2B 制造工厂" },
        ],
        gallery: [
          {
            src: "/images/liackseng-office.png",
            alt: "Liackseng Trading Co., Ltd. 办公总部",
            width: 340,
            height: 183,
            caption: "Liackseng Trading Co., Ltd. 办公总部大楼",
          },
          {
            src: "/images/plastic-resin.jpg",
            alt: "工业级塑料粒子原料产品",
            width: 1152,
            height: 864,
            caption: "工业级塑料粒子产品 (Polymer / Plastic Resin)",
          },
        ],
        skills: [
          "B2B 客户开发",
          "产线试料协调",
          "客户关系管理",
          "售后技术支持",
        ],
      },
      {
        id: "mahn",
        period: "2025年6月1日 – 2025年12月31日",
        shortYear: "2025",
        role: "现代零售渠道销售主任 (Modern Trade)",
        company: "Mahn Co., Ltd.",
        category: "现代零售渠道",
        summary:
          "负责对接泰国头部大型商超及建材家居连锁（Modern Trade）采购部门，谈判推动产品进场并拓展分销渠道。",
        highlights: [
          {
            label: "大型商超采购谈判",
            text: "直接对接大型连锁商超采购团队进行产品提案，成功推动商品进入重点零售卖场上架销售。",
          },
          {
            label: "渠道拓展与商务谈判",
            text: "熟悉现代零售连锁采购流程及商务条款，具备出色的商务谈判能力，助力企业持续扩大分销版图。",
          },
        ],
        image: {
          src: "/images/mahn.jpg",
          alt: "Mahn Co., Ltd. 现代零售渠道业务",
          width: 1024,
          height: 768,
          layout: "landscape",
        },
        keyAccounts: MODERN_TRADE_LOGOS,
        skills: [
          "Modern Trade",
          "重点客户管理",
          "商务谈判",
          "分销渠道拓展",
        ],
      },
      {
        id: "mr-bur",
        period: "2025年1月1日 – 2025年5月31日",
        shortYear: "2025",
        role: "医疗器械销售代表 (B2B Direct Sales)",
        company: "Mr. Bur Co., Ltd.（米斯特伯有限公司）",
        category: "B2B 直销",
        summary:
          "负责医疗器械B2B直销业务，拜访诊所及医院医生进行专业产品推介，推动业绩达成销售目标。",
        highlights: [
          {
            label: "B2B 直销与目标达成",
            text: "定期拜访各大诊所及医院医生，专业演示医疗器械优势，深挖临床需求并高效完成销售指标。",
          },
          {
            label: "专业大客户关系维护",
            text: "与医疗专业客户建立稳固信任关系，具备成熟的大客户（Key Accounts）开发与长期维护能力。",
          },
        ],
        focusStats: [
          { label: "销售模式", value: "B2B 专业直销" },
          { label: "服务对象", value: "医生 / 诊所 / 医院" },
          { label: "产品领域", value: "专业医疗器械" },
        ],
        skills: [
          "B2B 直销",
          "专业产品演示",
          "大客户维护",
          "业绩目标达成",
        ],
      },
      {
        id: "swu",
        period: "2018 – 2024（6年）",
        shortYear: "2018–24",
        role: "设施运营与IT系统主管",
        company: "诗纳卡宁威洛大学 学习创新中心 (SWU)",
        category: "运营与IT系统",
        summary:
          "统筹中心楼宇设施运营及团队管理长达6年，并自主研发多套内部信息化系统，显著降低人工失误并推动数字化升级。",
        highlights: [
          {
            label: "设施管理与团队统筹",
            text: "全面管理教学楼空间及公用设施，带领工程维修与保洁团队确保场地全天候高标准运行。",
          },
          {
            label: "采购规划与自主IT系统研发",
            text: "统筹设备采购并自主开发内部软件系统（库存管理系统、会议室预约系统、考勤系统），减少人工错误并推进数字化转型。",
          },
          {
            label: "管理层汇报与视觉宣传",
            text: "定期编制运营绩效汇总报告呈报高层领导，并负责机构对外宣传平面视觉设计。",
          },
        ],
        image: {
          src: "/images/learningtower.jpg",
          alt: "诗纳卡宁威洛大学学习创新大楼",
          width: 358,
          height: 558,
          caption: "负责统筹空间及系统运营的诗纳卡宁威洛大学学习创新大楼",
          layout: "portrait",
        },
        skills: [
          "团队管理",
          "设施运营",
          "自主IT开发",
          "库存管理",
          "高管数据汇报",
        ],
      },
      {
        id: "adon",
        period: "2016 – 2017",
        shortYear: "2016–17",
        role: "B2B 销售代表",
        company: "Ad On Co., Ltd.（爱德安有限公司）",
        category: "B2B 销售",
        summary:
          "负责企业级商业展示器材（Exhibition Display）项目销售，涵盖空间测算、材料评估到项目交付的全流程管理。",
        highlights: [
          {
            label: "企业大项目销售与成单",
            text: "向企业客户推介展览展示器材方案，精准把握客户展示需求并成功签下多个大型项目。",
          },
          {
            label: "空间规划与材料精算",
            text: "依据客户场地尺寸精准测算材料用量与布局（该逻辑亦可应用于门店陈列与仓储规划）。",
          },
          {
            label: "全流程销售运营",
            text: "全程跟进从方案咨询、报价、生产协调到现场交付的完整项目周期。",
          },
        ],
        banners: ADON_BANNERS,
        bannersCaption: "商业展览展示器材（Exhibition Display）及空间规划案例",
        skills: [
          "B2B 项目销售",
          "空间规划",
          "材料精算",
          "全流程交付",
        ],
      },
      {
        id: "major",
        period: "2012 – 2015",
        shortYear: "2012–15",
        role: "资深运营专员 (Operations, F&B, Box Office)",
        company: "Major Cineplex（美嘉影城）",
        category: "零售运营",
        summary:
          "积累高客流零售门店运营、排班管理、餐饮原料库存调控、会员卡追加销售及日报汇总的扎实经验。",
        highlights: [
          {
            label: "门店与团队排班管理",
            text: "统筹前线团队排班计划，严格把控场馆清洁与专业客户服务标准。",
          },
          {
            label: "餐饮库存与需求预测",
            text: "根据每日观影人次预测制作量并精准管控餐饮部（F&B）原材料库存。",
          },
          {
            label: "追加销售与每日报表",
            text: "达成会员卡推广销售目标，并每日编制营收汇总报表（Daily Report）提交管理层。",
          },
        ],
        image: {
          src: "/images/mg.jpg",
          alt: "Major Cineplex 门店运营",
          width: 447,
          height: 447,
          layout: "square",
        },
        skills: [
          "团队排班",
          "F&B 库存管理",
          "追加销售",
          "每日销售报表",
        ],
      },
    ],
  },
};
