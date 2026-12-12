"use client"

import Link from "next/link"
import { ArrowRight, Bot, Boxes, Check, ExternalLink, GraduationCap, LayoutTemplate, ScanSearch } from "lucide-react"
import { useLanguage } from "@/components/language-provider"
import WebServiceVideos from "@/components/sections/home/WebServiceVideos"
import { INDUSTRY_SHOTS, WEBSERVICE_CAPABILITIES, WEBSERVICE_PLANS, WEBSERVICE_URL } from "@/lib/webservice-showcase"

const ICONS: Record<string, any> = { website: LayoutTemplate, editor: ScanSearch, ops: Boxes, edu: GraduationCap, ai: Bot }

// Khối giới thiệu GZV Web Service trên /dich-vu: năng lực, ảnh website thật, video demo, bảng giá thật, CTA.
// part="intro": chỉ tiêu đề "Dịch vụ cốt lõi" (đặt trên đầu /dich-vu); part="platform": khối nền tảng (đặt dưới các dịch vụ)
export default function WebServiceShowcase({ part = "all" }: { part?: "all" | "intro" | "platform" } = {}) {
  const { language } = useLanguage()
  const l = language === "en" ? "en" : "vi"
  const t =
    l === "en"
      ? {
          eyebrow: "New · GZV Web Service",
          title: "Industry websites that run your business",
          sub: "GZV Web Service connects your website with CRM, booking, ERP, HRM, Edu LMS and AI on one platform — pick a theme, edit it visually, switch on the modules you need and publish on Cloudflare Edge.",
          primary: "Open GZV Web Service",
          store: "Browse theme library",
          pricing: "See pricing",
          capTitle: "What the platform includes",
          shotsTitle: "Real websites running on GZV",
          shotsSub: "Real screenshots of themes and client websites on webservice.gzv.one.",
          priceTitle: "Platform plans",
          priceSub: "Listed prices on webservice.gzv.one/bang-gia, excluding VAT. Add modules (CRM, ERP, HRM, F&B POS, Fitness, Edu, AI) when you need them.",
          priceCta: "Full pricing & modules",
          popular: "Popular",
          pillars: "GZV core services",
          pillarsSub: "Marketing, Sales, Digital Transformation, Education and Events — hands-on consulting & delivery. The GZV Web Service platform is further below.",
          contact: "Talk to GZV",
        }
      : {
          eyebrow: "Mới · GZV Web Service",
          title: "Website theo ngành, vận hành tự động",
          sub: "GZV Web Service gắn website với CRM, đặt lịch, ERP, HRM, Edu LMS và AI trên cùng một nền tảng — chọn theme, chỉnh sửa trực quan, bật module cần dùng và xuất bản trên Cloudflare Edge.",
          primary: "Mở GZV Web Service",
          store: "Xem Kho giao diện",
          pricing: "Xem bảng giá",
          capTitle: "Nền tảng gồm những gì",
          shotsTitle: "Website thật đang chạy trên GZV",
          shotsSub: "Ảnh chụp màn hình thật từ các theme và website khách hàng trên webservice.gzv.one.",
          priceTitle: "Gói nền tảng",
          priceSub: "Giá niêm yết tại webservice.gzv.one/bang-gia, chưa gồm VAT. Bật thêm module (CRM, ERP, HRM, F&B POS, Fitness, Edu, AI) khi cần.",
          priceCta: "Bảng giá đầy đủ & module",
          popular: "Phổ biến",
          pillars: "Dịch vụ cốt lõi của GZV",
          pillarsSub: "Marketing, Sales, Chuyển đổi số, Đào tạo và Sự kiện — tư vấn & triển khai thực chiến. Nền tảng GZV Web Service ở phần bên dưới.",
          contact: "Liên hệ GZV",
        }

  const pillarsIntro = (
    <section className="bg-white pt-16 text-slate-950 dark:bg-slate-950 dark:text-white lg:pt-24">
      <div className="container flex flex-col gap-4 px-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-black uppercase sm:text-4xl">{t.pillars}</h2>
          <p className="mt-3 text-sm font-semibold leading-7 text-slate-600 dark:text-slate-300">{t.pillarsSub}</p>
        </div>
        <Link href="/lien-he" className="inline-flex h-12 shrink-0 items-center gap-2 border border-slate-300 px-5 text-xs font-black uppercase transition hover:border-[#ed1c24] hover:text-[#ed1c24] dark:border-white/20">
          {t.contact} <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  )

  if (part === "intro") return pillarsIntro

  return (
    <>
      {part === "all" && pillarsIntro}
      <section id="gzv-web-service" className="relative overflow-hidden bg-white py-16 text-slate-950 dark:bg-slate-950 dark:text-white lg:py-24">
        <div className="container grid min-w-0 gap-10 px-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center">
          <div className="min-w-0">
            <p className="mb-4 inline-flex border-l-4 border-[#ed1c24] pl-3 text-xs font-black uppercase tracking-[0.2em] text-slate-500 dark:text-white/60">{t.eyebrow}</p>
            <h2 className="text-3xl font-black uppercase leading-tight sm:text-4xl lg:text-5xl">{t.title}</h2>
            <p className="mt-5 text-base font-semibold leading-8 text-slate-600 dark:text-slate-300">{t.sub}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={WEBSERVICE_URL + "/"} target="_blank" rel="noopener" className="inline-flex h-12 items-center gap-2 bg-[#ed1c24] px-5 text-xs font-black uppercase text-white transition hover:bg-[#c91218]">
                {t.primary} <ExternalLink className="h-4 w-4" />
              </a>
              <a href={WEBSERVICE_URL + "/store"} target="_blank" rel="noopener" className="inline-flex h-12 items-center gap-2 border border-slate-300 px-5 text-xs font-black uppercase transition hover:border-[#ed1c24] hover:text-[#ed1c24] dark:border-white/20">
                {t.store}
              </a>
              <a href={WEBSERVICE_URL + "/bang-gia"} target="_blank" rel="noopener" className="inline-flex h-12 items-center gap-2 border border-slate-300 px-5 text-xs font-black uppercase transition hover:border-[#ed1c24] hover:text-[#ed1c24] dark:border-white/20">
                {t.pricing}
              </a>
            </div>
          </div>
          <a href={WEBSERVICE_URL + "/store"} target="_blank" rel="noopener" className="group relative block min-w-0 overflow-hidden border border-slate-200 shadow-[0_30px_80px_rgba(15,23,42,0.18)] dark:border-white/10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={INDUSTRY_SHOTS[0].image} alt="Gánh Ngon Phú Quốc — website F&B trên GZV Web Service" width={1440} height={900} className="aspect-[16/10] h-auto w-full object-cover object-top transition duration-500 group-hover:scale-[1.02]" />
            <span className="absolute left-3 top-3 bg-[#ed1c24] px-3 py-1 text-xs font-black uppercase text-white">{INDUSTRY_SHOTS[0].tag[l]}</span>
          </a>
        </div>

        <div className="container mt-16 px-4">
          <h3 className="mb-6 text-2xl font-black uppercase">{t.capTitle}</h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {WEBSERVICE_CAPABILITIES.map((c, i) => {
              const Icon = ICONS[c.key] || LayoutTemplate
              return (
                <article key={c.key} className="border border-slate-200 bg-slate-50 p-6 transition hover:border-[#ed1c24] dark:border-white/15 dark:bg-white/[0.04]">
                  <div className="mb-5 flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center bg-[#ed1c24] text-white"><Icon className="h-6 w-6" /></span>
                    <span className="text-3xl font-black text-slate-200 dark:text-white/10">0{i + 1}</span>
                  </div>
                  <h4 className="text-lg font-black">{c.title[l]}</h4>
                  <p className="mt-3 text-sm font-semibold leading-6 text-slate-600 dark:text-slate-300">{c.description[l]}</p>
                </article>
              )
            })}
          </div>
        </div>

        <div className="container mt-16 px-4">
          <h3 className="text-2xl font-black uppercase">{t.shotsTitle}</h3>
          <p className="mt-2 text-sm font-semibold text-slate-500 dark:text-slate-400">{t.shotsSub}</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRY_SHOTS.map((s) => (
              <a key={s.key} href={WEBSERVICE_URL + "/store"} target="_blank" rel="noopener" className="group block overflow-hidden border border-slate-200 bg-white dark:border-white/10 dark:bg-white/[0.03]">
                <span className="block aspect-[16/10] overflow-hidden bg-slate-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.image} alt={s.name + " — " + s.tag[l]} loading="lazy" decoding="async" className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]" />
                </span>
                <span className="flex items-center justify-between gap-3 p-4">
                  <span className="min-w-0">
                    <span className="block text-[10px] font-black uppercase tracking-wider text-[#ed1c24]">{s.tag[l]}</span>
                    <span className="block truncate text-sm font-black">{s.name}</span>
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 transition group-hover:translate-x-1 group-hover:text-[#ed1c24]" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <WebServiceVideos id="dich-vu-videos" showCtas />

      <section id="bang-gia-web-service" className="bg-slate-50 py-16 text-slate-950 dark:bg-[#0b0b0b] dark:text-white lg:py-24">
        <div className="container px-4">
          <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <h3 className="text-3xl font-black uppercase sm:text-4xl">{t.priceTitle}</h3>
              <p className="mt-3 text-sm font-semibold leading-7 text-slate-600 dark:text-slate-300">{t.priceSub}</p>
            </div>
            <a href={WEBSERVICE_URL + "/bang-gia"} target="_blank" rel="noopener" className="inline-flex h-12 shrink-0 items-center gap-2 bg-slate-950 px-5 text-xs font-black uppercase text-white transition hover:bg-[#ed1c24] dark:bg-white dark:text-slate-950 dark:hover:bg-[#ed1c24] dark:hover:text-white">
              {t.priceCta} <ExternalLink className="h-4 w-4" />
            </a>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {WEBSERVICE_PLANS.map((p) => (
              <article key={p.key} className={"relative flex flex-col border p-6 " + (p.highlight ? "border-[#ed1c24] bg-white shadow-[0_24px_60px_rgba(237,28,36,0.15)] dark:bg-white/[0.06]" : "border-slate-200 bg-white dark:border-white/10 dark:bg-white/[0.03]")}>
                {p.highlight && <span className="absolute -top-3 left-6 bg-[#ed1c24] px-3 py-1 text-[10px] font-black uppercase text-white">{t.popular}</span>}
                <h4 className="text-lg font-black uppercase">{p.name[l]}</h4>
                <p className="mt-4">
                  <span className="text-2xl font-black">{l === "en" ? p.price.replace("Từ ", "From ") : p.price}</span>
                  <span className="text-sm font-bold text-slate-500 dark:text-slate-400">{p.period[l]}</span>
                </p>
                <p className="mt-4 flex-1 text-sm font-semibold leading-6 text-slate-600 dark:text-slate-300">{p.description[l]}</p>
                <a href={WEBSERVICE_URL + "/bang-gia"} target="_blank" rel="noopener" className="mt-6 inline-flex items-center gap-2 text-xs font-black uppercase text-[#ed1c24]">
                  <Check className="h-4 w-4" /> {t.pricing}
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
