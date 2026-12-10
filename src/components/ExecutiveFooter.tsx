"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowUp,
  Check,
  Copy,
  Download,
  ExternalLink,
  Mail,
  Phone,
  X,
} from "lucide-react";
import { LineIcon } from "@/components/icons/LineIcon";
import { WeChatIcon } from "@/components/icons/WeChatIcon";
import { useLanguage } from "@/context/LanguageContext";
import { portfolioData } from "@/data/portfolio";
import {
  getResumePdfFilename,
  getResumePdfHref,
  resumeTranslations,
} from "@/data/resumeTranslations";
import type { Locale } from "@/data/translations";

const FOOTER_COPY: Record<
  Locale,
  {
    badge: string;
    headline: string;
    subline: string;
    callBtn: string;
    emailBtn: string;
    lineBtn: string;
    wechatBtn: string;
    backToTop: string;
    copyright: string;
  }
> = {
  th: {
    badge: "พร้อมพิจารณาโอกาสงานใหม่และนัดสัมภาษณ์",
    headline: "ยินดีร่วมงานและสนับสนุนเป้าหมายของทีมขายอย่างเต็มความสามารถ",
    subline:
      "พร้อมเรียนรู้ระบบงานขององค์กรอย่างรวดเร็ว และนำทักษะด้านการขาย การวิเคราะห์ข้อมูล และไอทีมาช่วยเสริมการทำงานของทีมครับ",
    callBtn: "092-479-7666",
    emailBtn: "akachaiha@gmail.com",
    lineBtn: "แชทผ่าน LINE",
    wechatBtn: "WeChat QR",
    backToTop: "กลับด้านบน",
    copyright: "เอกชัย หาบ้านแท่น (Akachai Habantan) · Executive Portfolio",
  },
  en: {
    badge: "Open to B2B Sales, Key Account & Operations Opportunities",
    headline: "Ready to Support Your Sales Team & Organizational Goals",
    subline:
      "Eager to learn your company's workflow quickly and contribute with hands-on B2B sales, data analytics, and IT skills.",
    callBtn: "092-479-7666",
    emailBtn: "akachaiha@gmail.com",
    lineBtn: "Chat on LINE",
    wechatBtn: "WeChat QR",
    backToTop: "Back to Top",
    copyright: "Akachai Habantan (Max) · Executive Portfolio",
  },
  zh: {
    badge: "期待 B2B 销售、大客户管理及运营相关面试机会",
    headline: "期待融入贵司团队，全力支持销售与运营目标达成",
    subline:
      "乐于快速学习贵司业务流程，结合 B2B 销售、数据分析与 IT 技能为团队提供务实支持。",
    callBtn: "092-479-7666",
    emailBtn: "akachaiha@gmail.com",
    lineBtn: "LINE 联系",
    wechatBtn: "微信二维码",
    backToTop: "返回顶部",
    copyright: "Akachai Habantan (Max) · 个人作品集",
  },
};

export function ExecutiveFooter() {
  const { locale, t } = useLanguage();
  const footer = FOOTER_COPY[locale];
  const { profile } = portfolioData;
  const h = t.hero;

  const [wechatOpen, setWechatOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!wechatOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setWechatOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [wechatOpen]);

  const copyWechatId = async () => {
    try {
      await navigator.clipboard.writeText(profile.wechatId);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <>
      <footer className="relative border-t border-slate-200/80 px-4 pt-6 pb-24 sm:px-6 sm:pb-28 lg:px-8">
        <div className="bg-executive-panel relative overflow-hidden rounded-3xl p-6 text-white shadow-xl sm:p-8">
          <div
            aria-hidden="true"
            className="animate-ambient-slow pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl"
          />

          <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-blue-100">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span>{footer.badge}</span>
              </span>
              <h2 className="mt-3 text-xl font-bold tracking-tight text-white sm:text-2xl">
                {footer.headline}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                {footer.subline}
              </p>
            </div>

            {/* Direct Contact Buttons */}
            <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-2.5">
              <a
                href={profile.phoneHref}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-white px-3.5 py-2.5 text-xs font-bold text-slate-900 shadow-sm transition-all active:scale-[0.98] sm:min-h-0 sm:px-4 sm:text-sm hover:-translate-y-0.5 hover:bg-blue-50"
              >
                <Phone className="h-4 w-4 shrink-0 text-blue-900" />
                <span className="truncate">{footer.callBtn}</span>
              </a>

              <a
                href={profile.emailHref}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2.5 text-xs font-semibold text-white transition-all active:scale-[0.98] sm:min-h-0 sm:px-4 sm:text-sm hover:-translate-y-0.5 hover:bg-white/18"
              >
                <Mail className="h-4 w-4 shrink-0 text-sky-300" />
                <span className="truncate">{footer.emailBtn}</span>
              </a>

              <a
                href={profile.lineHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#06C755]/40 bg-[#06C755]/18 px-3.5 py-2.5 text-xs font-semibold text-white transition-all active:scale-[0.98] sm:min-h-0 sm:px-4 sm:text-sm hover:-translate-y-0.5 hover:bg-[#06C755]/28"
              >
                <LineIcon className="h-4 w-4 shrink-0" />
                <span className="truncate">{footer.lineBtn}</span>
              </a>

              <button
                type="button"
                onClick={() => setWechatOpen(true)}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#07C160]/40 bg-[#07C160]/18 px-3.5 py-2.5 text-xs font-semibold text-white transition-all active:scale-[0.98] sm:min-h-0 sm:px-4 sm:text-sm hover:-translate-y-0.5 hover:bg-[#07C160]/28"
              >
                <WeChatIcon className="h-4 w-4 shrink-0" />
                <span className="truncate">{footer.wechatBtn}</span>
              </button>

              <a
                href={getResumePdfHref(locale)}
                download={getResumePdfFilename(locale)}
                className="col-span-2 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-sky-300/40 bg-sky-400/18 px-4 py-2.5 text-xs font-bold text-white transition-all active:scale-[0.98] sm:col-span-1 sm:min-h-0 sm:text-sm hover:-translate-y-0.5 hover:bg-sky-400/28"
              >
                <Download className="h-4 w-4 shrink-0 text-sky-200" />
                <span>{resumeTranslations[locale].downloadButtonLabel}</span>
              </a>
            </div>
          </div>

          <div className="relative z-10 mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/12 pt-4 text-xs text-slate-300">
            <span>{footer.copyright}</span>
            <a
              href="#portfolio"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/8 px-3 py-1.5 text-xs font-semibold text-blue-100 transition-colors hover:bg-white/16 hover:text-white"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>{footer.backToTop}</span>
            </a>
          </div>
        </div>
      </footer>

      {/* WeChat QR Modal */}
      {wechatOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={h.wechatModal.title}
          onClick={() => setWechatOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-pop relative w-full max-w-sm overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
          >
            <div className="bg-executive-gradient h-1.5 w-full" />
            <div className="p-6 text-center">
              <button
                type="button"
                onClick={() => setWechatOpen(false)}
                aria-label={h.wechatModal.close}
                className="absolute top-4 right-4 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="inline-flex items-center justify-center gap-2">
                <WeChatIcon className="h-6 w-6" />
                <h3 className="text-lg font-bold text-slate-900">
                  {h.wechatModal.title}
                </h3>
              </div>
              <p className="mt-1.5 text-xs text-slate-600">
                {h.wechatModal.subtitle}
              </p>

              <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-white p-2">
                <Image
                  src="/images/wechat-qr.jpg"
                  alt="WeChat QR Code - Akachai Habantan (Max)"
                  width={763}
                  height={1024}
                  className="mx-auto max-h-60 w-auto rounded-lg object-contain"
                />
              </div>

              <div className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-left">
                <div className="min-w-0">
                  <span className="block text-[11px] text-slate-500">
                    {h.wechatModal.idLabel}
                  </span>
                  <span className="block truncate font-mono text-xs font-semibold text-slate-900">
                    {profile.wechatId}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={copyWechatId}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-blue-900 hover:bg-blue-50"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      <span className="text-emerald-700">
                        {h.wechatModal.copied}
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>{h.wechatModal.copyId}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                <a
                  href="weixin://"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#07C160] px-4 py-2 text-xs font-semibold text-white"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>{h.wechatModal.openApp}</span>
                </a>
                <a
                  href="/images/wechat-qr.jpg"
                  download="Akachai-WeChat-QR.jpg"
                  className="bg-executive-gradient inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>{h.wechatModal.download}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
