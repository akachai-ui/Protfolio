export type Locale = "th" | "en" | "zh";

export const BIRTH_DATE = {
  year: 1991,
  month: 12,
  day: 23,
} as const;

export function calculateAge(
  birthYear: number = BIRTH_DATE.year,
  birthMonth: number = BIRTH_DATE.month,
  birthDay: number = BIRTH_DATE.day,
  referenceDate: Date = new Date()
): number {
  let age = referenceDate.getFullYear() - birthYear;
  const monthDiff = referenceDate.getMonth() + 1 - birthMonth;
  if (monthDiff < 0 || (monthDiff === 0 && referenceDate.getDate() < birthDay)) {
    age -= 1;
  }
  return age;
}

export const LOCALE_OPTIONS: {
  code: Locale;
  label: string;
  nativeName: string;
}[] = [
  { code: "th", label: "TH", nativeName: "ภาษาไทย" },
  { code: "en", label: "EN", nativeName: "English" },
  { code: "zh", label: "中文", nativeName: "简体中文" },
];

export interface EducationEntry {
  period: string;
  level: string;
  shortLevel: string;
  institution: string;
  majorLabel?: string;
  major?: string;
  logoSrc: string;
  logoWidth: number;
  logoHeight: number;
  isHighest?: boolean;
  isFoundation?: boolean;
}

export interface TranslationContent {
  htmlLang: string;
  nav: {
    brandName: string;
    brandSubtitle: string;
    personalInfo: string;
    education: string;
    experience: string;
    skills: string;
    analytics: string;
    contactCta: string;
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
  };
  hero: {
    badge: string;
    title: string;
    primaryName: string;
    secondaryName: string;
    roleLine: string;
    summary: string;
    details: {
      fullNameLabel: string;
      fullNameValue: string;
      birthDateLabel: string;
      birthDateValue: string;
      ageLabel: string;
      ageUnit: string;
      maritalStatusLabel: string;
      maritalStatusValue: string;
      childrenLabel: string;
      childrenValue: string;
      focusLabel: string;
      focusValue: string;
    };
    actions: {
      call: string;
      email: string;
      line: string;
      wechat: string;
    };
    wechatModal: {
      title: string;
      subtitle: string;
      idLabel: string;
      copyId: string;
      copied: string;
      longPressHint: string;
      openApp: string;
      download: string;
      close: string;
    };
    metrics: { value: string; label: string }[];
    card: {
      eyebrow: string;
      displayName: string;
      englishName: string;
      subtitle: string;
      focusTags: string[];
    };
  };
  education: {
    eyebrow: string;
    title: string;
    subtitle: string;
    highestBadge: string;
    foundationLabel: string;
    items: EducationEntry[];
  };
}

export const translations: Record<Locale, TranslationContent> = {
  th: {
    htmlLang: "th",
    nav: {
      brandName: "เอกชัย หาบ้านแท่น",
      brandSubtitle: "แฟ้มสะสมผลงาน",
      personalInfo: "ข้อมูลส่วนตัว",
      education: "การศึกษา",
      experience: "ประวัติการทำงาน",
      skills: "ทักษะ",
      analytics: "วิเคราะห์ลูกค้าเป้าหมาย",
      contactCta: "แชทผ่าน LINE",
      openMenu: "เปิดเมนู",
      closeMenu: "ปิดเมนู",
      languageLabel: "เลือกภาษา",
    },
    hero: {
      badge: "พร้อมพิจารณาโอกาสงานใหม่ • สายงานผสมผสาน (Hybrid)",
      title: "Portfolio",
      primaryName: "เอกชัย หาบ้านแท่น",
      secondaryName: "Akachai Habantan",
      roleLine:
        "การขาย · ปฏิบัติการ · วิเคราะห์ข้อมูล · บริหารจัดการ · พัฒนาโปรแกรมและ IT",
      summary:
        "ผู้เชี่ยวชาญที่มีประสบการณ์ทำงานแบบผสมผสาน (Hybrid Skills) ตั้งแต่การวิเคราะห์ข้อมูลยอดขาย การเจรจาธุรกิจ B2B และ Modern Trade ไปจนถึงการออกแบบและพัฒนาระบบสารสนเทศด้วยตนเอง เพื่อช่วยลดข้อผิดพลาด เพิ่มยอดขาย และยกระดับประสิทธิภาพการทำงานให้กับองค์กร",
      details: {
        fullNameLabel: "ชื่อ-นามสกุล",
        fullNameValue: "เอกชัย หาบ้านแท่น",
        birthDateLabel: "วัน เดือน ปีเกิด",
        birthDateValue: "23 ธันวาคม 2534",
        ageLabel: "อายุ",
        ageUnit: "ปี",
        maritalStatusLabel: "สถานะ",
        maritalStatusValue: "สมรส",
        childrenLabel: "บุตร",
        childrenValue: "ไม่มี",
        focusLabel: "สายงานที่ถนัด",
        focusValue: "การขาย, ปฏิบัติการ, วิเคราะห์ข้อมูล และพัฒนาโปรแกรม IT",
      },
      actions: {
        call: "โทรติดต่อ",
        email: "ส่งอีเมล",
        line: "แชทผ่าน LINE",
        wechat: "แชทผ่าน WeChat",
      },
      wechatModal: {
        title: "เพิ่มเพื่อนทาง WeChat",
        subtitle: "เปิดแอป WeChat แล้วสแกน QR Code ด้านล่างเพื่อติดต่อโดยตรง",
        idLabel: "WeChat ID",
        copyId: "คัดลอก ID",
        copied: "คัดลอกแล้ว",
        longPressHint: "หากเปิดจากในแอป WeChat สามารถกดค้างที่รูป QR เพื่อสแกนได้ทันที",
        openApp: "เปิดแอป WeChat",
        download: "บันทึกภาพ QR",
        close: "ปิด",
      },
      metrics: [
        { value: "8+ ปี", label: "ประสบการณ์ทำงานหลากหลายสาย" },
        { value: "6 เครือ", label: "ลูกค้าห้าง Modern Trade ที่ดูแล" },
        { value: "4+ ระบบ", label: "เว็บและระบบ IT ที่พัฒนาใช้งานเอง" },
      ],
      card: {
        eyebrow: "โปรไฟล์ผู้สมัคร",
        displayName: "เอกชัย หาบ้านแท่น",
        englishName: "Akachai Habantan",
        subtitle: "ชื่อเล่น แม็กซ์ (Max) • Hybrid Professional",
        focusTags: [
          "วิเคราะห์ข้อมูลยอดขาย",
          "การขาย B2B และ Modern Trade",
          "บริหารปฏิบัติการและระบบ IT",
        ],
      },
    },
    education: {
      eyebrow: "Education Timeline",
      title: "ประวัติการศึกษา",
      subtitle:
        "เส้นทางการศึกษาต่อเนื่องตั้งแต่ระดับพื้นฐานจนถึงปริญญาตรีสายตรงด้านการขายและการตลาด",
      highestBadge: "วุฒิการศึกษาสูงสุด",
      foundationLabel: "การศึกษาขั้นพื้นฐาน",
      items: [
        {
          period: "พ.ศ. 2558",
          level: "ปริญญาตรี",
          shortLevel: "Bachelor's Degree",
          institution: "มหาวิทยาลัยรัตนบัณฑิต",
          majorLabel: "สาขาวิชา",
          major: "เทคนิคทางการตลาด",
          logoSrc: "/images/rbac-logo.png",
          logoWidth: 512,
          logoHeight: 512,
          isHighest: true,
        },
        {
          period: "พ.ศ. 2553 – 2555",
          level: "ประกาศนียบัตรวิชาชีพชั้นสูง (ปวส.)",
          shortLevel: "High Vocational Certificate",
          institution: "วิทยาลัยเทคโนโลยีบริหารธุรกิจจำนงค์",
          majorLabel: "สาขาวิชา",
          major: "การตลาด",
          logoSrc: "/images/chamnong-logo.jpg",
          logoWidth: 441,
          logoHeight: 441,
        },
        {
          period: "พ.ศ. 2550 – 2553",
          level: "ประกาศนียบัตรวิชาชีพ (ปวช.)",
          shortLevel: "Vocational Certificate",
          institution: "วิทยาลัยเทคโนโลยีบริหารธุรกิจจำนงค์",
          majorLabel: "สาขาวิชา",
          major: "การขาย",
          logoSrc: "/images/chamnong-logo.jpg",
          logoWidth: 441,
          logoHeight: 441,
        },
        {
          period: "พ.ศ. 2547 – 2550",
          level: "มัธยมศึกษาตอนต้น (ม.3)",
          shortLevel: "Lower Secondary",
          institution: "โรงเรียนมักกะสันพิทยา",
          logoSrc: "/images/makkasan-logo.png",
          logoWidth: 411,
          logoHeight: 486,
          isFoundation: true,
        },
        {
          period: "พ.ศ. 2541 – 2547",
          level: "ประถมศึกษา",
          shortLevel: "Primary Education",
          institution: "โรงเรียนสวัสดีวิทยา",
          logoSrc: "/images/sawatdee-logo.jpg",
          logoWidth: 447,
          logoHeight: 447,
          isFoundation: true,
        },
      ],
    },
  },

  en: {
    htmlLang: "en",
    nav: {
      brandName: "Akachai Habantan",
      brandSubtitle: "Portfolio",
      personalInfo: "Personal Profile",
      education: "Education",
      experience: "Experience",
      skills: "Skills",
      analytics: "Target Analysis",
      contactCta: "Chat on LINE",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      languageLabel: "Select language",
    },
    hero: {
      badge: "Open to New Opportunities • Hybrid Professional",
      title: "Portfolio",
      primaryName: "Akachai Habantan",
      secondaryName: "เอกชัย หาบ้านแท่น",
      roleLine: "Sales · Operations · Data · Management & IT Programming",
      summary:
        "A multidisciplinary professional combining sales data analytics, B2B and Modern Trade negotiation, operations leadership, and hands-on IT system development—dedicated to driving revenue growth, minimizing operational errors, and modernizing organizational workflows.",
      details: {
        fullNameLabel: "Full Name",
        fullNameValue: "Akachai Habantan",
        birthDateLabel: "Date of Birth",
        birthDateValue: "23 December 1991",
        ageLabel: "Age",
        ageUnit: "Years Old",
        maritalStatusLabel: "Marital Status",
        maritalStatusValue: "Married",
        childrenLabel: "Children",
        childrenValue: "None",
        focusLabel: "Core Focus",
        focusValue: "Sales, Operations, Data & IT Programming",
      },
      actions: {
        call: "Call Now",
        email: "Send Email",
        line: "Chat on LINE",
        wechat: "WeChat QR",
      },
      wechatModal: {
        title: "Connect on WeChat",
        subtitle: "Open WeChat and scan the QR code below to add me directly.",
        idLabel: "WeChat ID",
        copyId: "Copy ID",
        copied: "Copied!",
        longPressHint: "Viewing inside WeChat? Long-press the QR code to add immediately.",
        openApp: "Open WeChat",
        download: "Save QR",
        close: "Close",
      },
      metrics: [
        { value: "8+ Yrs", label: "Cross-Functional Experience" },
        { value: "6 Chains", label: "Modern Trade Key Accounts" },
        { value: "4+ Apps", label: "Self-Built IT & Web Systems" },
      ],
      card: {
        eyebrow: "Executive Profile",
        displayName: "Akachai Habantan",
        englishName: "เอกชัย หาบ้านแท่น",
        subtitle: "Nickname: Max • Hybrid Professional",
        focusTags: [
          "Sales Data Analysis",
          "B2B & Modern Trade",
          "Operations & IT Systems",
        ],
      },
    },
    education: {
      eyebrow: "Education Timeline",
      title: "Academic Background",
      subtitle:
        "A continuous academic progression from foundational schooling through vocational diplomas to a Bachelor's Degree in Sales and Marketing.",
      highestBadge: "Highest Degree",
      foundationLabel: "Foundation Education",
      items: [
        {
          period: "2015",
          level: "Bachelor's Degree",
          shortLevel: "Undergraduate",
          institution: "Rattana Bundit University",
          majorLabel: "Major",
          major: "Marketing Technique",
          logoSrc: "/images/rbac-logo.png",
          logoWidth: 512,
          logoHeight: 512,
          isHighest: true,
        },
        {
          period: "2010 – 2012",
          level: "High Vocational Certificate (Diploma)",
          shortLevel: "Higher Vocational",
          institution: "Chamnong Business Administration Technological College",
          majorLabel: "Major",
          major: "Marketing",
          logoSrc: "/images/chamnong-logo.jpg",
          logoWidth: 441,
          logoHeight: 441,
        },
        {
          period: "2007 – 2010",
          level: "Vocational Certificate",
          shortLevel: "Vocational",
          institution: "Chamnong Business Administration Technological College",
          majorLabel: "Major",
          major: "Sales",
          logoSrc: "/images/chamnong-logo.jpg",
          logoWidth: 441,
          logoHeight: 441,
        },
        {
          period: "2004 – 2007",
          level: "Lower Secondary (Mathayom 3)",
          shortLevel: "Junior High School",
          institution: "Makkasan Pittaya School",
          logoSrc: "/images/makkasan-logo.png",
          logoWidth: 411,
          logoHeight: 486,
          isFoundation: true,
        },
        {
          period: "1998 – 2004",
          level: "Primary Education",
          shortLevel: "Elementary School",
          institution: "Sawaddeewittaya School",
          logoSrc: "/images/sawatdee-logo.jpg",
          logoWidth: 447,
          logoHeight: 447,
          isFoundation: true,
        },
      ],
    },
  },

  zh: {
    htmlLang: "zh-CN",
    nav: {
      brandName: "Akachai Habantan",
      brandSubtitle: "个人作品集",
      personalInfo: "个人资料",
      education: "教育背景",
      experience: "工作经历",
      skills: "专业技能",
      analytics: "目标客户分析",
      contactCta: "LINE 联系",
      openMenu: "打开菜单",
      closeMenu: "关闭菜单",
      languageLabel: "选择语言",
    },
    hero: {
      badge: "欢迎新工作机会 • 复合型专业人才",
      title: "Portfolio",
      primaryName: "Akachai Habantan",
      secondaryName: "เอกชัย หาบ้านแท่น",
      roleLine: "销售 · 运营 · 数据分析 · 综合管理 · IT编程开发",
      summary:
        "拥有跨领域复合背景的专业人才，兼具销售数据分析、B2B及现代零售渠道（Modern Trade）商务谈判、运营管理与自主IT系统开发能力，致力于帮助企业提升业绩、减少人工误差并推进数字化高效运营。",
      details: {
        fullNameLabel: "姓名",
        fullNameValue: "Akachai Habantan",
        birthDateLabel: "出生日期",
        birthDateValue: "1991年12月23日",
        ageLabel: "年龄",
        ageUnit: "岁",
        maritalStatusLabel: "婚姻状况",
        maritalStatusValue: "已婚",
        childrenLabel: "子女情况",
        childrenValue: "无",
        focusLabel: "核心领域",
        focusValue: "销售、运营、数据分析与IT编程开发",
      },
      actions: {
        call: "电话联系",
        email: "发送邮件",
        line: "LINE 联系",
        wechat: "微信联系",
      },
      wechatModal: {
        title: "微信扫码联系",
        subtitle: "请打开微信扫描下方二维码添加好友",
        idLabel: "微信号",
        copyId: "复制微信号",
        copied: "已复制",
        longPressHint: "提示：在微信内打开可直接长按二维码识别添加",
        openApp: "打开微信",
        download: "保存二维码",
        close: "关闭",
      },
      metrics: [
        { value: "8+ 年", label: "跨领域综合工作经验" },
        { value: "6 家大型连锁", label: "现代渠道重点客户管理" },
        { value: "4+ 套系统", label: "自主研发IT与Web应用" },
      ],
      card: {
        eyebrow: "Executive Profile · 个人名片",
        displayName: "Akachai Habantan",
        englishName: "เอกชัย หาบ้านแท่น",
        subtitle: "昵称 Max • 复合型专业人才",
        focusTags: [
          "销售数据分析",
          "B2B 与现代零售渠道",
          "运营管理与IT系统",
        ],
      },
    },
    education: {
      eyebrow: "Education Timeline · 教育背景",
      title: "学历与教育历程",
      subtitle:
        "从基础教育、职业证书到本科学位，持续深耕销售与市场营销专业领域，奠定扎实的商业基础。",
      highestBadge: "最高学历",
      foundationLabel: "基础教育阶段",
      items: [
        {
          period: "2015年",
          level: "学士学位（本科）",
          shortLevel: "Bachelor's Degree",
          institution: "拉塔纳邦迪大学 (Rattana Bundit University)",
          majorLabel: "主修专业",
          major: "市场营销技术 (Marketing Technique)",
          logoSrc: "/images/rbac-logo.png",
          logoWidth: 512,
          logoHeight: 512,
          isHighest: true,
        },
        {
          period: "2010 – 2012",
          level: "高等职业证书（大专）",
          shortLevel: "High Vocational Certificate",
          institution: "Chamnong 商业管理技术学院",
          majorLabel: "主修专业",
          major: "市场营销 (Marketing)",
          logoSrc: "/images/chamnong-logo.jpg",
          logoWidth: 441,
          logoHeight: 441,
        },
        {
          period: "2007 – 2010",
          level: "中等职业证书（中专）",
          shortLevel: "Vocational Certificate",
          institution: "Chamnong 商业管理技术学院",
          majorLabel: "主修专业",
          major: "销售管理 (Sales)",
          logoSrc: "/images/chamnong-logo.jpg",
          logoWidth: 441,
          logoHeight: 441,
        },
        {
          period: "2004 – 2007",
          level: "初中（M.3）",
          shortLevel: "Junior High School",
          institution: "玛卡桑披塔亚学校 (Makkasan Pittaya School)",
          logoSrc: "/images/makkasan-logo.png",
          logoWidth: 411,
          logoHeight: 486,
          isFoundation: true,
        },
        {
          period: "1998 – 2004",
          level: "小学教育",
          shortLevel: "Elementary School",
          institution: "萨瓦迪维塔亚学校 (Sawaddeewittaya School)",
          logoSrc: "/images/sawatdee-logo.jpg",
          logoWidth: 447,
          logoHeight: 447,
          isFoundation: true,
        },
      ],
    },
  },
};
