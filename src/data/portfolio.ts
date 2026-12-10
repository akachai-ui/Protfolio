export interface KeyAccountLogo {
  name: string;
  src: string;
  width: number;
  height: number;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  category: string;
  highlights: { label: string; text: string }[];
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
    caption?: string;
    layout: "landscape" | "portrait" | "square";
  };
  banners?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  }[];
  bannersCaption?: string;
  keyAccounts?: KeyAccountLogo[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  techStack: string[];
  href?: string;
  icon: "pos" | "hr" | "web" | "design";
  links?: { label: string; href: string }[];
}

export const portfolioData = {
  profile: {
    monogram: "AH",
    fullName: "Akachai Habantan",
    nickname: "Max",
    badge: "พร้อมพิจารณาโอกาสงานใหม่ • Hybrid Professional",
    headlinePrefix: "Operations, Sales,",
    headlineGradient: "Data & Management",
    subheadline:
      "ผสานทักษะด้านการปฏิบัติการ การขาย B2B การวิเคราะห์ข้อมูล และการพัฒนาระบบ IT",
    summary:
      "ผู้เชี่ยวชาญที่มีประสบการณ์ทำงานแบบผสมผสาน (Hybrid Skills) ตั้งแต่การวิเคราะห์ข้อมูลยอดขาย การเจรจาธุรกิจ B2B และ Modern Trade ไปจนถึงการออกแบบและพัฒนาระบบสารสนเทศด้วยตนเอง เพื่อช่วยลดข้อผิดพลาด เพิ่มยอดขาย และยกระดับประสิทธิภาพการทำงานให้กับองค์กร",
    phoneDisplay: "092-479-7666",
    phoneHref: "tel:0924797666",
    email: "akachaiha@gmail.com",
    emailHref: "mailto:akachaiha@gmail.com",
    lineHref: "https://line.me/ti/p/htYYhK-o1q",
    wechatId: "wxid_81bmshwhacfq12",
    avatarSrc: "/images/profile.jpeg",
    metrics: [
      { value: "8+ ปี", label: "ประสบการณ์ทำงานหลากหลายสาย" },
      { value: "6 เครือ", label: "Key Accounts ระดับ Modern Trade" },
      { value: "4+ ระบบ", label: "เว็บและแอป IT ที่พัฒนาใช้งานเอง" },
    ],
  },

  skillGroups: [
    {
      title: "Data & Technology",
      subtitle: "วิเคราะห์ข้อมูลและพัฒนาเทคโนโลยี",
      items: [
        "Sales Data Analysis & Insight Reporting",
        "Web Development (HTML, CSS, JS, Next.js)",
        "POS, HR & Order Management Systems",
      ],
    },
    {
      title: "Operations & Process",
      subtitle: "บริหารปฏิบัติการและคลังสินค้า",
      items: [
        "Inventory Control & Space Planning",
        "Process Improvement & Automation",
        "Executive Daily / Weekly Reporting",
      ],
    },
    {
      title: "Sales & Leadership",
      subtitle: "การเจรจาธุรกิจและบริหารทีม",
      items: [
        "B2B & Modern Trade Negotiation",
        "People Management & Team Coordination",
        "Key Account & Professional Client Care",
      ],
    },
  ],

  competencies: [
    {
      number: "01",
      title: "Sales Data Analysis & Reporting",
      thaiTitle: "การวิเคราะห์ข้อมูลยอดขายและการทำรายงานผู้บริหาร",
      description:
        "ดึงข้อมูลดิบมาวิเคราะห์หา Insight และจัดทำรายงานสรุป (Daily/Weekly Report) เพื่อช่วยให้ผู้บริหารมองเห็นแนวโน้มยอดขายและปรับกลยุทธ์ได้อย่างแม่นยำและทันท่วงที",
      icon: "chart" as const,
    },
    {
      number: "02",
      title: "B2B Sales & Key Account Management",
      thaiTitle: "การขายลูกค้าองค์กรและช่องทาง Modern Trade",
      description:
        "เข้าใจกระบวนการจัดซื้อของห้างสรรพสินค้าชั้นนำ (HomePro, Mega Home, DoHome, Thai Watsadu, Lotus's, Makro) พร้อมทักษะการเจรจาต่อรองและขยายช่องทางจัดจำหน่าย",
      icon: "handshake" as const,
    },
    {
      number: "03",
      title: "Process Improvement & IT Solutions",
      thaiTitle: "การพัฒนาระบบสารสนเทศเพื่อเพิ่มประสิทธิภาพงาน",
      description:
        "สามารถออกแบบและเขียนโปรแกรมระบบขึ้นมาใช้งานเองได้จริง (POS, Inventory, HR, ระบบจองห้อง) เพื่อลดข้อผิดพลาดจากงาน Manual และยกระดับองค์กรสู่ Digital Transformation",
      icon: "code" as const,
    },
    {
      number: "04",
      title: "Operations, Space & Inventory Control",
      thaiTitle: "การบริหารปฏิบัติการ พื้นที่ และสต็อกสินค้า",
      description:
        "เชี่ยวชาญการบริหารทีมงาน การวางแผนจัดสรรพื้นที่ (Space Planning) และควบคุมคลังสินค้าอย่างเป็นระบบ พร้อมทำหน้าที่เป็นศูนย์กลางประสานงานทุกแผนกอย่างราบรื่น",
      icon: "layers" as const,
    },
  ],

  experiences: [
    {
      id: "mr-bur",
      role: "Medical Representative (B2B Direct Sales)",
      company: "บริษัท มิสเตอร์ เบอร์ จำกัด (Mr. Bur)",
      period: "ก.ค. 2568 – ธ.ค. 2568",
      category: "B2B Direct Sales",
      highlights: [
        {
          label: "Direct Sales & Target Achievement",
          text: "เข้าพบแพทย์ตามคลินิกและโรงพยาบาลเพื่อนำเสนอเครื่องมือแพทย์ วางแผนการขาย และผลักดันยอดขายให้บรรลุตามเป้าหมาย (Sales Target)",
        },
        {
          label: "Professional B2B Relationship",
          text: "สร้างความเชื่อมั่นและดูแลความสัมพันธ์ระยะยาวกับลูกค้าระดับเชี่ยวชาญเฉพาะทาง (Professional Clients) และลูกค้ารายใหญ่ขององค์กรอย่างมืออาชีพ",
        },
      ],
    },
    {
      id: "mahn",
      role: "Sales Executive (Modern Trade)",
      company: "Mahn Co., Ltd.",
      period: "ม.ค. 2568 – มิ.ย. 2568",
      category: "Modern Trade",
      highlights: [
        {
          label: "Modern Trade Pitching",
          text: "ติดต่อเจรจากับฝ่ายจัดซื้อของห้างสรรพสินค้าและค้าปลีกสมัยใหม่ (Modern Trade) เพื่อนำเสนอและผลักดันสินค้าให้ได้วางจำหน่าย",
        },
        {
          label: "Key Account & Negotiation",
          text: "เข้าใจขั้นตอนการจัดซื้อ เงื่อนไขทางการค้า และการเจรจาต่อรอง เพื่อขยายช่องทางการจัดจำหน่าย (Distribution Channel) ให้กับธุรกิจอย่างต่อเนื่อง",
        },
      ],
      image: {
        src: "/images/mahn.jpg",
        alt: "Mahn Co., Ltd. Modern Trade work showcase",
        width: 1024,
        height: 768,
        layout: "landscape",
      },
      keyAccounts: [
        { name: "HomePro", src: "/images/homepro.png", width: 331, height: 152 },
        { name: "Mega Home", src: "/images/mega.png", width: 478, height: 210 },
        { name: "DoHome", src: "/images/dohome.png", width: 211, height: 239 },
        { name: "Thai Watsadu", src: "/images/thai.jpg", width: 540, height: 360 },
        { name: "Lotus's", src: "/images/lotus.png", width: 447, height: 447 },
        { name: "Makro", src: "/images/makro.jpg", width: 469, height: 426 },
      ],
    },
    {
      id: "swu",
      role: "Facility & IT Operations Manager",
      company: "สำนักนวัตกรรมการเรียนรู้ มหาวิทยาลัยศรีนครินทรวิโรฒ (SWU)",
      period: "2561 – 2567",
      category: "Operations & IT",
      highlights: [
        {
          label: "Facility & People Management",
          text: "บริหารจัดการอาคารสถานที่และระบบสาธารณูปโภค พร้อมควบคุมดูแลทีมช่างอาคารและทีมแม่บ้านให้พื้นที่พร้อมใช้งานตามมาตรฐานตลอดเวลา",
        },
        {
          label: "Procurement & Self-Built IT Systems",
          text: "วางแผนจัดซื้ออุปกรณ์ และออกแบบพัฒนาโปรแกรม/ระบบสารสนเทศใช้งานเองภายในหน่วยงาน (ระบบ Inventory, ระบบจองห้อง, ระบบลงเวลา) ช่วยลดข้อผิดพลาดและเพิ่มความรวดเร็ว",
        },
        {
          label: "Executive Reporting & Communications",
          text: "จัดทำรายงานสรุปผลการปฏิบัติงานภาพรวมเสนอผู้บริหารระดับสูง พร้อมดูแลงานออกแบบสื่อกราฟิกประชาสัมพันธ์",
        },
      ],
      image: {
        src: "/images/learningtower.jpg",
        alt: "อาคารสำนักนวัตกรรมการเรียนรู้ มหาวิทยาลัยศรีนครินทรวิโรฒ",
        width: 358,
        height: 558,
        caption: "อาคารสำนักนวัตกรรมการเรียนรู้ มศว ที่รับผิดชอบบริหารจัดการพื้นที่และระบบ",
        layout: "portrait",
      },
    },
    {
      id: "adon",
      role: "B2B Sales Executive",
      company: "บริษัท แอด ออน จำกัด (Ad On Co., Ltd.)",
      period: "2559 – 2560",
      category: "B2B Sales",
      highlights: [
        {
          label: "B2B Presentation & Project Closing",
          text: "นำเสนอสินค้ากลุ่มอุปกรณ์จัดแสดงสินค้า (Exhibition Display) ให้ลูกค้าองค์กร วิเคราะห์ความต้องการและปิดการขายโปรเจกต์ขนาดใหญ่",
        },
        {
          label: "Space Planning & Calculation",
          text: "วางแผนและคำนวณการใช้วัสดุให้เหมาะสมกับพื้นที่ลูกค้าอย่างแม่นยำ (ประยุกต์ใช้กับการจัดสรรพื้นที่หน้าร้านและคลังสินค้าได้)",
        },
        {
          label: "End-to-End Sales Operations",
          text: "ดูแลกระบวนการขายครบวงจร ตั้งแต่การให้คำปรึกษา เสนอราคา ประสานงานผลิต จนถึงการส่งมอบงาน",
        },
      ],
      banners: [
        { src: "/images/adon1.jpg", alt: "ผลงานอุปกรณ์จัดแสดงสินค้า Exhibition Display 1", width: 2560, height: 768 },
        { src: "/images/adon2.jpg", alt: "ผลงานอุปกรณ์จัดแสดงสินค้า Exhibition Display 2", width: 1536, height: 461 },
        { src: "/images/adon3.webp", alt: "ผลงานอุปกรณ์จัดแสดงสินค้า Exhibition Display 3", width: 1536, height: 461 },
      ],
      bannersCaption: "ตัวอย่างผลงานอุปกรณ์จัดแสดงสินค้า (Exhibition Display) และการวางแผนพื้นที่",
    },
    {
      id: "major",
      role: "Senior Staff (Operations, F&B, Box Office)",
      company: "Major Cineplex",
      period: "2555 – 2558",
      category: "Retail Operations",
      highlights: [
        {
          label: "Store & Team Coordination",
          text: "จัดตารางปฏิบัติงานของทีมงาน ควบคุมมาตรฐานความสะอาด และดูแลคุณภาพการให้บริการลูกค้าอย่างมืออาชีพ",
        },
        {
          label: "Inventory & Demand Planning",
          text: "วางแผนการผลิตและบริหารจัดการสต็อกวัตถุดิบแผนก F&B ให้สอดคล้องกับปริมาณผู้เข้าชมในแต่ละวัน",
        },
        {
          label: "Upselling & Daily Reporting",
          text: "นำเสนอขายบัตรสมาชิกให้บรรลุตามเป้าหมาย พร้อมจัดทำ Daily Report สรุปยอดขายเสนอต่อผู้บริหารสาขา",
        },
      ],
      image: {
        src: "/images/mg.jpg",
        alt: "Major Cineplex Operations",
        width: 447,
        height: 447,
        layout: "square",
      },
    },
  ] as ExperienceItem[],

  projects: [
    {
      id: "pos",
      title: "POS System",
      subtitle: "ระบบจัดการหน้าร้านและขายสินค้า",
      description:
        "ระบบ Point of Sale สำหรับบริหารการขายหน้าเคาน์เตอร์ คำนวณยอดเงิน และจัดเก็บรายการขายอย่างเป็นระบบ",
      techStack: ["HTML", "CSS", "JavaScript", "Firebase"],
      href: "https://vegetaable-11b8f.web.app",
      icon: "pos",
    },
    {
      id: "hr",
      title: "HR Management System",
      subtitle: "ระบบบริหารจัดการบุคลากร",
      description:
        "เว็บแอปพลิเคชันสำหรับจัดเก็บฐานข้อมูลพนักงาน จัดการคำขอลา และตรวจสอบโครงสร้างบุคลากรขององค์กร",
      techStack: ["HTML", "CSS", "JavaScript", "Firebase"],
      href: "https://hrmocup.web.app/",
      icon: "hr",
    },
    {
      id: "corporate-web",
      title: "Corporate Website",
      subtitle: "เว็บไซต์นำเสนอธุรกิจและบริการ",
      description:
        "เว็บไซต์องค์กรสำหรับนำเสนอข้อมูลบริษัท บริการ และวิสัยทัศน์ ด้วยโครงสร้างที่อ่านง่ายและรองรับทุกหน้าจอ",
      techStack: ["HTML", "CSS", "JavaScript", "Bootstrap"],
      href: "https://innovatech-eec80.web.app/",
      icon: "web",
    },
    {
      id: "design",
      title: "Content & Graphic Design",
      subtitle: "ออกแบบสื่อประชาสัมพันธ์และบริหารเพจ",
      description:
        "ดูแลการออกแบบสื่อกราฟิกและการสื่อสารคอนเทนต์บน Facebook Page ให้กับหลากหลายประเภทธุรกิจ",
      techStack: ["Graphic Design", "Content Strategy", "Social Media"],
      icon: "design",
      links: [
        {
          label: "Perfect Air (บริการครบวงจรด้านแอร์)",
          href: "https://www.facebook.com/profile.php?id=61560240474804",
        },
        {
          label: "Innovatech (บริการด้านเทคโนโลยี)",
          href: "https://www.facebook.com/profile.php?id=61586024618442",
        },
        {
          label: "ร้านอาหารปิ้งย่างหม่าล่า",
          href: "https://www.facebook.com/profile.php?id=100080216171968",
        },
        {
          label: "ร้านอาหารเดลิเวอรี่",
          href: "https://www.facebook.com/profile.php?id=100067878427419",
        },
      ],
    },
  ] as ProjectItem[],

  education: [
    {
      degree: "ปริญญาตรี สาขาเทคนิคการตลาด",
      institution: "มหาวิทยาลัยรัตนบัณฑิต",
      year: "สำเร็จการศึกษา พ.ศ. 2558",
    },
    {
      degree: "ปวส. การตลาด / ปวช. การขาย",
      institution: "วิทยาลัยอาชีวศึกษาพณิชยการจำนงค์",
      year: "สายอาชีพด้านการตลาดและการขาย",
    },
  ],

  vision: {
    intro:
      "มุ่งมั่นที่จะผสานทักษะด้าน Operations, B2B Sales, Data Analysis และ Technology เพื่อสร้างคุณค่าและขับเคลื่อนการเติบโตอย่างยั่งยืนให้กับองค์กร",
    goals: [
      {
        stage: "Short-term Goal",
        title: "เรียนรู้ไวและพร้อมส่งมอบงานได้ทันที",
        text: "ศึกษากระบวนการทำงาน ระบบข้อมูล และตัวสินค้าขององค์กรอย่างรวดเร็ว เพื่อเริ่มปฏิบัติงานและช่วยแก้ไขปัญหาหน้างานได้อย่างมีประสิทธิภาพ",
      },
      {
        stage: "Mid-term Goal",
        title: "ยกระดับกระบวนการทำงาน (Process Improvement)",
        text: "ปรับปรุงขั้นตอนปฏิบัติงานและระบบรายงานเพื่อลดข้อผิดพลาด เพิ่มความแม่นยำ และทำให้การสื่อสารระหว่างแผนกคล่องตัวยิ่งขึ้น",
      },
      {
        stage: "Long-term Goal",
        title: "ต่อยอดด้วยเทคโนโลยีและระบบดิจิทัล",
        text: "นำทักษะด้านการพัฒนาซอฟต์แวร์และข้อมูลมาช่วยสร้างโอกาสทางธุรกิจใหม่ๆ เช่น E-commerce, Dashboard วิเคราะห์เชิงลึก หรือระบบหลังบ้านอัตโนมัติ",
      },
    ],
  },
};
