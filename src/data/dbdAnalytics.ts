import rawData from "@/data/dbdAnalyticsData.json";
import type { Locale } from "@/data/translations";

export type SectorId =
  | "wholesale"
  | "retail"
  | "construction"
  | "manufacturing"
  | "realestate"
  | "hospitality"
  | "professional"
  | "logistics"
  | "healthcare"
  | "tech_other";

export type RegionId =
  | "all"
  | "bkk"
  | "east"
  | "central"
  | "north"
  | "isan"
  | "south";

export type CapitalTierId =
  | "all"
  | "tierA_plus"
  | "enterprise"
  | "midmarket"
  | "growth"
  | "sme"
  | "micro";

export type SpotlightId =
  | "plastic"
  | "medical"
  | "moderntrade"
  | "construction"
  | "food"
  | "logistics";

export interface DbdMeta {
  totalRecords: number;
  activeRecords: number;
  dissolvedRecords: number;
  totalActiveCapitalBillionTHB: number;
  distinctTsic5: number;
  cleanedProvinces: number;
  rawProvinceVariants: number;
  years: number[];
}

// [sector, region, tier, count, capM, y2565, y2566, y2567, y2568, y2569]
export type CubeRow = [
  SectorId,
  string,
  Exclude<CapitalTierId, "all" | "tierA_plus">,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
];

export interface ProvinceRecord {
  th: string;
  en: string;
  zh: string;
  r: Exclude<RegionId, "all">;
  // sector -> [[micro, sme, growth, midmarket, enterprise], totalCapM]
  s: Partial<Record<SectorId, [[number, number, number, number, number], number]>>;
}

export interface TsicEntry {
  c: string;
  s: SectorId;
  l: string;
  n: number;
  cap: number;
  a: number;
  t: [number, number, number, number, number];
  y: [number, number, number, number, number];
  p: [string, number][];
  pm: [number, number][];
}

export interface SpotlightStat {
  n: number;
  cap: number;
  a: number;
  p: [string, number][];
}

export interface DbdDataset {
  meta: DbdMeta;
  cube: CubeRow[];
  provinces: ProvinceRecord[];
  tsic: TsicEntry[];
  spotlights: Record<SpotlightId, SpotlightStat>;
}

export const dbdDataset = rawData as unknown as DbdDataset;

export const SECTOR_ORDER: SectorId[] = [
  "wholesale",
  "retail",
  "construction",
  "manufacturing",
  "realestate",
  "hospitality",
  "professional",
  "logistics",
  "healthcare",
  "tech_other",
];

export const REGION_ORDER: RegionId[] = [
  "all",
  "bkk",
  "east",
  "central",
  "north",
  "isan",
  "south",
];

export const RAW_TIER_ORDER: Exclude<CapitalTierId, "all" | "tierA_plus">[] = [
  "enterprise",
  "midmarket",
  "growth",
  "sme",
  "micro",
];

export const SPOTLIGHT_ORDER: SpotlightId[] = [
  "plastic",
  "medical",
  "moderntrade",
  "construction",
  "food",
  "logistics",
];

export const SPOTLIGHT_KEYWORDS: Record<SpotlightId, string[]> = {
  plastic: ["พลาสติก", "บรรจุภัณฑ์", "เคมี", "ยาง"],
  medical: ["แพทย์", "คลินิก", "ยา", "พยาบาล", "ทันตกรรม"],
  moderntrade: ["ขายส่ง", "ค้าปลีก", "อุปโภค", "ซุปเปอร์มาร์เก็ต"],
  construction: ["ก่อสร้าง", "รับเหมา", "วิศวกรรม", "เหล็ก", "ไฟฟ้า"],
  food: ["อาหาร", "ภัตตาคาร", "เครื่องดื่ม", "โรงแรม"],
  logistics: ["ขนส่ง", "คลังสินค้า", "โลจิสติกส์", "ยานยนต์"],
};

export interface DbdCopy {
  eyebrow: string;
  title: string;
  subtitle: string;
  pdpaBadge: string;
  presentBtn: string;
  closeModal: string;
  resetBtn: string;
  searchPlaceholder: string;
  presetLabel: string;
  allSectors: string;
  sectorLabel: string;
  regionLabel: string;
  tierLabel: string;
  targetAccountsLabel: string;
  activeOfTotal: string;
  totalCapitalLabel: string;
  tierALabel: string;
  marketShareLabel: string;
  capitalBreakdownTitle: string;
  yearlyTrendTitle: string;
  ytdTag: string;
  topProvincesTitle: string;
  provincesSub: string;
  mapTab: string;
  rankTab: string;
  legendLow: string;
  legendHigh: string;
  mapClickHint: string;
  cleaningProof: string;
  tsicPanelTitle: string;
  tsicPanelHint: string;
  tsicMatchesSuffix: string;
  tsicEmpty: string;
  tsicTierABadge: string;
  tsicSelectedBadge: string;
  tsicActiveNotice: string;
  governanceFooter: string;
  spotlightActiveNotice: string;
  unitCompanies: string;
  unitMillion: string;
  unitBillion: string;
  unitTrillion: string;
  sectors: Record<SectorId, string>;
  regions: Record<RegionId, string>;
  tiers: Record<CapitalTierId, string>;
  tierShort: Record<Exclude<CapitalTierId, "all" | "tierA_plus">, string>;
  spotlights: Record<SpotlightId, { label: string; desc: string }>;
}

export const dbdTranslations: Record<Locale, DbdCopy> = {
  th: {
    eyebrow: "Sales Intelligence & Prospecting · 390,924 นิติบุคคล",
    title: "การวิเคราะห์กลุ่มลูกค้าเป้าหมาย",
    subtitle:
      "การวิเคราะห์ตลาดและวางแผนกลยุทธ์งานขายเชิงรุก ผ่านการคัดกรองกลุ่มลูกค้าเป้าหมาย",
    pdpaBadge: "คลีน 164 → 77 จังหวัด · PDPA Safe",
    presentBtn: "โหมดพรีเซนต์เต็มจอ",
    closeModal: "ปิดโหมดเต็มจอ",
    resetBtn: "รีเซ็ตตัวกรอง",
    searchPlaceholder: "ค้นหาคีย์เวิร์ดธุรกิจ / TSIC (เช่น พลาสติก, แพทย์, ก่อสร้าง, อาหาร...)",
    presetLabel: "จำลองกลุ่มเป้าหมายด่วน:",
    allSectors: "ทุกกลุ่มอุตสาหกรรม (10 กลุ่ม)",
    sectorLabel: "กลุ่มอุตสาหกรรม",
    regionLabel: "ภูมิภาค / โซนขาย",
    tierLabel: "ระดับทุนจดทะเบียน",
    targetAccountsLabel: "กลุ่มลูกค้าเป้าหมายที่คัดกรองได้ (Active)",
    activeOfTotal: "จากฐาน 390,924 ราย (ตัดเลิกกิจการ 1,760 รายออกแล้ว)",
    totalCapitalLabel: "ทุนจดทะเบียนรวม",
    tierALabel: "กลุ่ม Tier A (ทุน ≥5M)",
    marketShareLabel: "สัดส่วนตลาด",
    capitalBreakdownTitle: "สัดส่วนตามขนาดทุน (คลิกเพื่อกรอง)",
    yearlyTrendTitle: "แนวโน้มจดทะเบียนใหม่ 5 ปี (พ.ศ. 2565–2569)",
    ytdTag: "YTD",
    topProvincesTitle: "แผนที่เป้าหมาย 77 จังหวัด",
    provincesSub: "ชี้ดูรายจังหวัดหรือคลิกเพื่อกรองโซนวางแผน Sales Route",
    mapTab: "แผนที่",
    rankTab: "อันดับ",
    legendLow: "น้อย",
    legendHigh: "หนาแน่นสูง",
    mapClickHint: "ชี้จังหวัดบนแผนที่เพื่อดูยอด · คลิกเพื่อกรองโซนภูมิภาค",
    cleaningProof:
      "Data Cleaning: รวมชื่อจังหวัดซ้ำซ้อน 164 รูปแบบ (เช่น จ.ชลบุรี / ชลบุรี) เป็น 77 จังหวัดมาตรฐาน",
    tsicPanelTitle: "เลือกธุรกิจของฉัน",
    tsicPanelHint: "คลิกเลือกประเภทธุรกิจของบริษัทที่กำลังสัมภาษณ์ เพื่อคัดกรองกลุ่มเป้าหมายทันที",
    tsicMatchesSuffix: "อุตสาหกรรมให้เลือก",
    tsicEmpty: "ไม่พบประเภทธุรกิจที่ตรงกับคำค้น ลองใช้คำสั้นลง เช่น พลาสติก, แพทย์, ก่อสร้าง, ขนส่ง",
    tsicTierABadge: "Tier A",
    tsicSelectedBadge: "กำลังคัดกรองกลุ่มนี้",
    tsicActiveNotice: "กำลังแสดงกลุ่มลูกค้าเป้าหมายสำหรับธุรกิจที่คุณเลือก (คลิกซ้ำเพื่อล้าง)",
    governanceFooter:
      "แสดงผลเฉพาะสถิติสรุปจากฐานข้อมูลธุรกิจที่จัดทำและคลีนข้อมูลเอง ไม่เปิดเผยรายชื่อหรือข้อมูลส่วนบุคคลสู่สาธารณะ (PDPA Compliant)",
    spotlightActiveNotice: "กำลังแสดงยอดเจาะจงตามคีย์เวิร์ดอุตสาหกรรมจากฐานข้อมูลเต็ม 389,164 บริษัท",
    unitCompanies: "บริษัท",
    unitMillion: "ลบ.",
    unitBillion: "พัน ลบ.",
    unitTrillion: "ล้าน ลบ.",
    sectors: {
      wholesale: "ค้าส่ง & นำเข้า–ส่งออก (B2B)",
      retail: "ค้าปลีก & Modern Trade",
      construction: "ก่อสร้าง & วิศวกรรม",
      manufacturing: "อุตสาหกรรมการผลิต & โรงงาน",
      realestate: "อสังหาริมทรัพย์ & โครงการ",
      hospitality: "อาหาร โรงแรม & ท่องเที่ยว",
      professional: "ที่ปรึกษา การตลาด & การเงิน",
      logistics: "ขนส่ง โลจิสติกส์ & ยานยนต์",
      healthcare: "การแพทย์ คลินิก & สุขภาพ",
      tech_other: "IT ดิจิทัล เกษตร & บริการอื่น",
    },
    regions: {
      all: "ทั่วประเทศไทย (77 จังหวัด)",
      bkk: "กรุงเทพฯ และปริมณฑล",
      east: "ภาคตะวันออก (EEC+)",
      central: "ภาคกลางและตะวันตก",
      north: "ภาคเหนือ",
      isan: "ภาคตะวันออกเฉียงเหนือ",
      south: "ภาคใต้",
    },
    tiers: {
      all: "ทุกระดับทุนจดทะเบียน",
      tierA_plus: "เฉพาะ Tier A+ (ทุน ≥ 5 ล้านบาท)",
      enterprise: "Enterprise (≥ 100 ลบ.)",
      midmarket: "Mid-Market (20–100 ลบ.)",
      growth: "Growth SME (5–20 ลบ.)",
      sme: "Standard SME (1–5 ลบ.)",
      micro: "Micro / Startup (< 1 ลบ.)",
    },
    tierShort: {
      enterprise: "Enterprise ≥100M",
      midmarket: "Mid-Market 20–100M",
      growth: "Growth SME 5–20M",
      sme: "SME 1–5M",
      micro: "Micro <1M",
    },
    spotlights: {
      plastic: {
        label: "พลาสติก & บรรจุภัณฑ์",
        desc: "โรงงานผลิตพลาสติก เม็ดพลาสติก โพลิเมอร์ และบรรจุภัณฑ์",
      },
      medical: {
        label: "การแพทย์ & คลินิก",
        desc: "คลินิก โรงพยาบาล ค้าส่งยาและเครื่องมือแพทย์",
      },
      moderntrade: {
        label: "ค้าส่ง–ปลีก & Modern Trade",
        desc: "ผู้ประกอบการค้าส่ง ค้าปลีก และช่องทางจัดจำหน่าย",
      },
      construction: {
        label: "ก่อสร้าง & วิศวกรรม",
        desc: "ผู้รับเหมาก่อสร้าง วิศวกรรม และวัสดุก่อสร้าง",
      },
      food: {
        label: "อาหาร & โรงแรม",
        desc: "ผู้ผลิตอาหาร เครื่องดื่ม ภัตตาคาร และธุรกิจบริการ",
      },
      logistics: {
        label: "ขนส่ง & โลจิสติกส์",
        desc: "บริษัทขนส่ง คลังสินค้า และซัพพลายเชน",
      },
    },
  },

  en: {
    eyebrow: "Sales Intelligence & Prospecting · 390,924 Companies",
    title: "Target Customer Analysis",
    subtitle:
      "Strategic Sales Planning & Data-Driven Target Account Segmentation",
    pdpaBadge: "Cleaned 164 → 77 Provinces · PDPA Safe",
    presentBtn: "Fullscreen Pitch Mode",
    closeModal: "Exit Fullscreen",
    resetBtn: "Reset Filters",
    searchPlaceholder: "Search Thai TSIC keyword or code (e.g. พลาสติก, แพทย์, 46441, 222)...",
    presetLabel: "Quick Industry Presets:",
    allSectors: "All Business Sectors (10)",
    sectorLabel: "Industry Sector",
    regionLabel: "Sales Territory / Region",
    tierLabel: "Registered Capital Tier",
    targetAccountsLabel: "Addressable Target Accounts (Active)",
    activeOfTotal: "From 390,924 records (1,760 dissolved excluded)",
    totalCapitalLabel: "Total Registered Capital",
    tierALabel: "Tier A Accounts (≥5M THB)",
    marketShareLabel: "Market Share",
    capitalBreakdownTitle: "Capital Tier Breakdown (Click to filter)",
    yearlyTrendTitle: "5-Year New Company Trend (BE 2565–2569)",
    ytdTag: "YTD",
    topProvincesTitle: "Thailand 77-Province Heatmap",
    provincesSub: "Hover any province or click to filter territory for Sales Route planning",
    mapTab: "Map",
    rankTab: "Top 8",
    legendLow: "Low",
    legendHigh: "High Density",
    mapClickHint: "Hover any province to inspect · Click to filter region",
    cleaningProof:
      "Data Cleaning: Normalized 164 inconsistent raw province strings into 77 official Thai provinces",
    tsicPanelTitle: "Select My Business",
    tsicPanelHint: "Click the industry you are interviewing for to filter target accounts instantly",
    tsicMatchesSuffix: "industries available",
    tsicEmpty: "No matching business types found. Try a shorter code (e.g. 46, 22, 86) or Thai keyword.",
    tsicTierABadge: "Tier A",
    tsicSelectedBadge: "Active Target",
    tsicActiveNotice: "Filtering addressable market for your selected business type (click again to clear)",
    governanceFooter:
      "Displays aggregated statistical intelligence from a proprietary cleaned business database only — zero individual records or personal data exposed (PDPA Compliant).",
    spotlightActiveNotice: "Showing exact cross-sector keyword match across all 389,164 active companies",
    unitCompanies: "companies",
    unitMillion: "M THB",
    unitBillion: "B THB",
    unitTrillion: "T THB",
    sectors: {
      wholesale: "Wholesale & B2B Trade",
      retail: "Retail & Modern Trade",
      construction: "Construction & Engineering",
      manufacturing: "Manufacturing & Factories",
      realestate: "Real Estate & Development",
      hospitality: "Food, Hotel & Tourism",
      professional: "Consulting, Marketing & Finance",
      logistics: "Logistics, Transport & Auto",
      healthcare: "Healthcare, Clinics & Med",
      tech_other: "IT, Digital, Agri & Other",
    },
    regions: {
      all: "All Thailand (77 Provinces)",
      bkk: "Bangkok & Vicinity",
      east: "Eastern Corridor (EEC+)",
      central: "Central & West",
      north: "Northern Region",
      isan: "Northeast (Isan)",
      south: "Southern Region",
    },
    tiers: {
      all: "All Capital Tiers",
      tierA_plus: "Tier A+ Priority (≥ 5M THB)",
      enterprise: "Enterprise (≥ 100M)",
      midmarket: "Mid-Market (20–100M)",
      growth: "Growth SME (5–20M)",
      sme: "Standard SME (1–5M)",
      micro: "Micro / Startup (< 1M)",
    },
    tierShort: {
      enterprise: "Enterprise ≥100M",
      midmarket: "Mid-Market 20–100M",
      growth: "Growth SME 5–20M",
      sme: "SME 1–5M",
      micro: "Micro <1M",
    },
    spotlights: {
      plastic: {
        label: "Plastics & Packaging",
        desc: "Plastic resin, polymer processing & packaging manufacturers",
      },
      medical: {
        label: "Medical & Clinics",
        desc: "Clinics, healthcare centers & medical device distributors",
      },
      moderntrade: {
        label: "Wholesale & Modern Trade",
        desc: "B2B wholesale, retail chains & distribution channels",
      },
      construction: {
        label: "Construction & Eng.",
        desc: "Contractors, civil engineering & building materials",
      },
      food: {
        label: "Food & Hospitality",
        desc: "Food processing, beverages, restaurants & hotels",
      },
      logistics: {
        label: "Logistics & Supply Chain",
        desc: "Freight transport, warehousing & distribution fleets",
      },
    },
  },

  zh: {
    eyebrow: "B2B 销售分析与客户开发 · 390,924 家企业",
    title: "目标客户群分析",
    subtitle:
      "基于目标客户精准分层的销售分析与市场拓展规划",
    pdpaBadge: "已清洗 164 → 77 府 · 符合 PDPA",
    presentBtn: "面试全屏演示",
    closeModal: "退出全屏",
    resetBtn: "重置筛选",
    searchPlaceholder: "搜索行业代码 TSIC 或泰语关键词（如 พลาสติก, แพทย์, 46441）...",
    presetLabel: "一键行业场景演示:",
    allSectors: "全部行业类别 (10 大类)",
    sectorLabel: "行业分类",
    regionLabel: "销售区域 / 府区",
    tierLabel: "注册资本等级",
    targetAccountsLabel: "筛选出的活跃目标企业 (Active)",
    activeOfTotal: "源自 390,924 条记录（已剔除 1,760 家注销企业）",
    totalCapitalLabel: "累计注册资本",
    tierALabel: "A 级重点客户 (≥500万泰铢)",
    marketShareLabel: "市场占比",
    capitalBreakdownTitle: "注册资本分层（点击即可筛选）",
    yearlyTrendTitle: "近 5 年新设企业趋势（佛历 2565–2569）",
    ytdTag: "当年累计",
    topProvincesTitle: "泰国 77 府交互式热力地图",
    provincesSub: "悬停查看各府企业数，点击即可按销售大区精准筛选",
    mapTab: "地图",
    rankTab: "排名",
    legendLow: "低",
    legendHigh: "高密度",
    mapClickHint: "悬停任意府查看数据 · 点击按所属大区筛选",
    cleaningProof:
      "数据清洗实绩：将原始 164 种杂乱府名统一规范为泰国 77 个标准府区",
    tsicPanelTitle: "选择我的目标行业",
    tsicPanelHint: "点击当前面试企业所属细分行业，即刻精准筛选目标客户与热力地图",
    tsicMatchesSuffix: "个细分行业可选",
    tsicEmpty: "未找到匹配的行业类别，请尝试更短代码（如 46、22、86）。",
    tsicTierABadge: "A级",
    tsicSelectedBadge: "正在筛选该行业",
    tsicActiveNotice: "当前已锁定您所选面试行业的目标客户群（再次点击可取消）",
    governanceFooter:
      "仅展示基于自建清洗企业数据库的聚合统计洞察，严守 PDPA 法规，不公开个体企业明细与个人隐私信息。",
    spotlightActiveNotice: "当前展示全库 389,164 家活跃企业中精确匹配该行业场景的统计数据",
    unitCompanies: "家企业",
    unitMillion: "百万泰铢",
    unitBillion: "十亿泰铢",
    unitTrillion: "万亿泰铢",
    sectors: {
      wholesale: "B2B 批发与进出口贸易",
      retail: "零售与现代商超渠道",
      construction: "建筑工程与建材",
      manufacturing: "工业制造与工厂",
      realestate: "房地产与园区开发",
      hospitality: "餐饮酒店与旅游",
      professional: "咨询、营销与金融服务",
      logistics: "物流运输仓储与汽车",
      healthcare: "医疗诊所与健康产业",
      tech_other: "IT 科技、农业及其他服务",
    },
    regions: {
      all: "泰国全境 (77 府)",
      bkk: "曼谷及周边都会区",
      east: "东部经济走廊 (EEC+)",
      central: "中部与西部地区",
      north: "北部地区",
      isan: "东北部地区",
      south: "南部地区",
    },
    tiers: {
      all: "全部注册资本等级",
      tierA_plus: "仅看 A 级重点 (≥ 500万泰铢)",
      enterprise: "大型企业 (≥ 1亿)",
      midmarket: "中型企业 (2000万–1亿)",
      growth: "成长型 SME (500万–2000万)",
      sme: "标准 SME (100万–500万)",
      micro: "初创小微 (< 100万)",
    },
    tierShort: {
      enterprise: "大型 ≥100M",
      midmarket: "中型 20–100M",
      growth: "成长 5–20M",
      sme: "SME 1–5M",
      micro: "小微 <1M",
    },
    spotlights: {
      plastic: {
        label: "塑料与包装制造",
        desc: "塑料粒子、高分子加工与工业包装企业",
      },
      medical: {
        label: "医疗与诊所",
        desc: "诊所、医疗机构及医疗器械批发商",
      },
      moderntrade: {
        label: "批发与现代商超",
        desc: "B2B 批发贸易、商超零售及分销渠道",
      },
      construction: {
        label: "建筑与工程",
        desc: "工程承包商、基建及建材供应商",
      },
      food: {
        label: "食品与酒店",
        desc: "食品加工、饮品、连锁餐饮与酒店业",
      },
      logistics: {
        label: "物流与供应链",
        desc: "货运、仓储配送及供应链企业",
      },
    },
  },
};

export function formatCapital(capMillionTHB: number, copy: DbdCopy): string {
  if (capMillionTHB >= 1_000_000) {
    return `${(capMillionTHB / 1_000_000).toFixed(2)} ${copy.unitTrillion}`;
  }
  if (capMillionTHB >= 1_000) {
    return `${(capMillionTHB / 1_000).toFixed(1)} ${copy.unitBillion}`;
  }
  return `${Math.round(capMillionTHB).toLocaleString()} ${copy.unitMillion}`;
}
