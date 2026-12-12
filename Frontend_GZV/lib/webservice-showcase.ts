// Dữ liệu thật của GZV Web Service (webservice.gzv.one) dùng cho trang chủ và /dich-vu.
// Media do webservice.gzv.one và cdn.gzv.one phục vụ (HTTP 200, CORS *). Không dùng ảnh minh hoạ AI/SVG.

export const WEBSERVICE_URL = "https://webservice.gzv.one"

export type Bilingual = { vi: string; en: string }

export type ShowcaseVideo = {
  key: string
  src: string
  poster: string
  title: Bilingual
  description: Bilingual
  tag: Bilingual
  demoUrl?: string
}

const GN_CDN = "https://cdn.gzv.one/tenant-uploads/545677c0-6104-4f8f-830d-f192903592d6/11925a13-99ea-4569-ae6f-488a81eab654/demo"
const WS_MEDIA = WEBSERVICE_URL + "/media/home"

export const SHOWCASE_VIDEOS: ShowcaseVideo[] = [
  {
    key: "ganhngon-a-z",
    src: GN_CDN + "/ganhngon-demo-a-z-720p.mp4",
    poster: GN_CDN + "/ganhngon-demo-a-z-poster.webp",
    title: { vi: "Demo A→Z · Gánh Ngon Phú Quốc", en: "A→Z demo · Gánh Ngon Phú Quốc" },
    description: { vi: "Toàn bộ website nhà hàng chạy trên GZV Web Service: thực đơn, đặt bàn, CRM.", en: "A full restaurant website on GZV Web Service: menu, booking and CRM." },
    tag: { vi: "F&B · Nhà hàng", en: "F&B · Restaurant" },
    demoUrl: "https://ganhngon.com/",
  },
  {
    key: "ganhngon-marketing",
    src: GN_CDN + "/ganhngon-cut-marketing-booking-720p.mp4",
    poster: GN_CDN + "/ganhngon-cut-marketing-booking-poster.webp",
    title: { vi: "Marketing & đặt bàn trực tiếp", en: "Marketing & direct booking" },
    description: { vi: "Luồng marketing và đặt bàn trực tiếp trên website Gánh Ngon.", en: "Marketing and direct table booking flow on the Gánh Ngon website." },
    tag: { vi: "F&B · Marketing", en: "F&B · Marketing" },
    demoUrl: "https://ganhngon.com/",
  },
  {
    key: "ganhngon-van-hanh",
    src: GN_CDN + "/ganhngon-cut-van-hanh-fnb-720p.mp4",
    poster: GN_CDN + "/ganhngon-cut-van-hanh-fnb-poster.webp",
    title: { vi: "Vận hành F&B: thực đơn số & QR gọi món", en: "F&B operations: digital menu & QR ordering" },
    description: { vi: "Thực đơn số, QR gọi món và vận hành nhà hàng trên cùng hệ thống.", en: "Digital menu, QR ordering and restaurant operations in one system." },
    tag: { vi: "F&B · Vận hành", en: "F&B · Operations" },
    demoUrl: "https://ganhngon.com/",
  },
  {
    key: "ganhngon-cskh",
    src: GN_CDN + "/ganhngon-cut-cskh-720p.mp4",
    poster: GN_CDN + "/ganhngon-cut-cskh-poster.webp",
    title: { vi: "Trợ lý hỏi món & tra cứu eVoucher", en: "Menu assistant & eVoucher lookup" },
    description: { vi: "Chăm sóc khách hàng: trợ lý hỏi món và tra cứu eVoucher.", en: "Customer care: menu assistant and eVoucher lookup." },
    tag: { vi: "F&B · CSKH", en: "F&B · Customer care" },
    demoUrl: "https://ganhngon.com/",
  },
  {
    key: "edu",
    src: WS_MEDIA + "/edu-demo-720p.mp4",
    poster: WS_MEDIA + "/edu-poster.webp",
    title: { vi: "NihongoLife — website trung tâm Nhật ngữ", en: "NihongoLife — Japanese centre website" },
    description: { vi: "Quay màn hình thật trang NihongoLife chạy trên GZV Web Service, kết nối Edu LMS.", en: "Real screen recording of NihongoLife on GZV Web Service with Edu LMS." },
    tag: { vi: "Giáo dục · Edu LMS", en: "Education · Edu LMS" },
    demoUrl: WEBSERVICE_URL + "/store",
  },
  {
    key: "fitness",
    src: WS_MEDIA + "/fitness-demo-720p.mp4",
    poster: WS_MEDIA + "/fitness-poster.webp",
    title: { vi: "FITBOX — website phòng tập", en: "FITBOX — gym website" },
    description: { vi: "Hội viên, gói tập, lớp & HLV trên theme Fitness.", en: "Members, plans, classes & coaches on the Fitness theme." },
    tag: { vi: "Fitness · Gym", en: "Fitness · Gym" },
    demoUrl: WEBSERVICE_URL + "/store",
  },
  {
    key: "events",
    src: WS_MEDIA + "/events-demo-720p.mp4",
    poster: WS_MEDIA + "/events-poster.webp",
    title: { vi: "Sự Kiện Trí Hữu Phú Quốc", en: "Trí Hữu Phú Quốc Events" },
    description: { vi: "Website tổ chức sự kiện với báo giá, gallery và đặt lịch.", en: "Event company website with quotes, gallery and booking." },
    tag: { vi: "Sự kiện", en: "Events" },
    demoUrl: "https://sukientrihuupq.com/",
  },
  {
    key: "portfolio",
    src: WS_MEDIA + "/portfolio-demo-720p.mp4",
    poster: WS_MEDIA + "/portfolio-poster.webp",
    title: { vi: "MC Nguyễn Thảo Vy — portfolio", en: "MC Nguyễn Thảo Vy — portfolio" },
    description: { vi: "Website cá nhân/portfolio cho MC, nghệ sĩ, chuyên gia.", en: "Personal/portfolio website for MCs, artists and experts." },
    tag: { vi: "Portfolio cá nhân", en: "Personal portfolio" },
    demoUrl: WEBSERVICE_URL + "/store",
  },
  {
    key: "enterprise",
    src: WS_MEDIA + "/enterprise-demo-720p.mp4",
    poster: WS_MEDIA + "/enterprise-poster.webp",
    title: { vi: "SHM — website doanh nghiệp", en: "SHM — corporate website" },
    description: { vi: "Website doanh nghiệp shmc.com.vn chạy trên GZV Web Service.", en: "Corporate website shmc.com.vn running on GZV Web Service." },
    tag: { vi: "Doanh nghiệp", en: "Enterprise" },
    demoUrl: "https://shmc.com.vn/",
  },
  {
    key: "fnb-theme",
    src: WS_MEDIA + "/fnb-demo-720p.mp4",
    poster: WS_MEDIA + "/fnb-poster.webp",
    title: { vi: "Theme F&B — tham quan website", en: "F&B theme — website tour" },
    description: { vi: "Theme nhà hàng trong Kho giao diện, sửa trực quan bằng Bộ Chỉnh Sửa.", en: "Restaurant theme from the Theme Store, edited visually with the Theme Editor." },
    tag: { vi: "F&B · Theme", en: "F&B · Theme" },
    demoUrl: WEBSERVICE_URL + "/store",
  },
]

export type IndustryShot = { key: string; image: string; name: string; tag: Bilingual }

export const INDUSTRY_SHOTS: IndustryShot[] = [
  { key: "fnb", image: WS_MEDIA + "/fnb.webp", name: "Gánh Ngon Phú Quốc", tag: { vi: "F&B · Nhà hàng", en: "F&B · Restaurant" } },
  { key: "edu", image: WS_MEDIA + "/edu.webp", name: "NihongoLife", tag: { vi: "Giáo dục", en: "Education" } },
  { key: "fitness", image: WS_MEDIA + "/fitness.webp", name: "FITBOX", tag: { vi: "Fitness · Gym", en: "Fitness · Gym" } },
  { key: "events", image: WS_MEDIA + "/events.webp", name: "Sự Kiện Trí Hữu PQ", tag: { vi: "Sự kiện", en: "Events" } },
  { key: "portfolio", image: WS_MEDIA + "/portfolio.webp", name: "MC Nguyễn Thảo Vy", tag: { vi: "Portfolio", en: "Portfolio" } },
  { key: "enterprise", image: WS_MEDIA + "/enterprise.webp", name: "SHM", tag: { vi: "Doanh nghiệp", en: "Enterprise" } },
]

export type ServiceCapability = { key: string; title: Bilingual; description: Bilingual }

export const WEBSERVICE_CAPABILITIES: ServiceCapability[] = [
  { key: "website", title: { vi: "Website theo ngành", en: "Industry websites" }, description: { vi: "Kho giao diện cho F&B, Edu, Fitness, Sự kiện, Portfolio, Doanh nghiệp — tên miền riêng, SSL tự động, chạy trên Cloudflare Edge.", en: "Themes for F&B, Edu, Fitness, Events, Portfolio and Enterprise — custom domain, automatic SSL, served on Cloudflare Edge." } },
  { key: "editor", title: { vi: "Bộ Quét & Bộ Chỉnh Sửa", en: "Theme Scanner & Editor" }, description: { vi: "Quét website/ZIP sẵn có để nhận diện trang, ảnh, video, liên kết; sửa chữ, ảnh, menu, popup, SEO trực quan, có bản nháp.", en: "Scan an existing site or ZIP to detect pages, images, videos and links; edit text, images, menus, popups and SEO visually with drafts." } },
  { key: "ops", title: { vi: "CRM · ERP · HRM", en: "CRM · ERP · HRM" }, description: { vi: "Khách từ website vào thẳng CRM; kho, mua hàng, công nợ (ERP); chấm công, lương thưởng (HRM).", en: "Website leads flow into CRM; inventory, purchasing, payables (ERP); attendance and payroll (HRM)." } },
  { key: "edu", title: { vi: "Edu LMS", en: "Edu LMS" }, description: { vi: "Học viên, giáo viên, lớp, bài học, đề thi, chấm điểm, điểm danh và chứng chỉ cho trung tâm.", en: "Students, teachers, classes, lessons, exams, grading, attendance and certificates for centres." } },
  { key: "ai", title: { vi: "GZV AI Local v2", en: "GZV AI Local v2" }, description: { vi: "Chatbot & đa tác nhân AI chạy trên máy của bạn hoặc node riêng, chăm sóc khách bằng dữ liệu CRM thật.", en: "Chatbot and multi-agent AI on your own machine or a dedicated node, serving customers with real CRM data." } },
]

export type PricingPlan = { key: string; name: Bilingual; price: string; period: Bilingual; description: Bilingual; highlight?: boolean }

// Giá niêm yết tại https://webservice.gzv.one/bang-gia (chưa gồm VAT)
export const WEBSERVICE_PLANS: PricingPlan[] = [
  { key: "start", name: { vi: "Khởi Đầu", en: "Starter" }, price: "499.000đ", period: { vi: "/tháng", en: "/month" }, description: { vi: "1 website + CRM cơ bản + đặt lịch cho cửa hàng, cá nhân, quán nhỏ.", en: "1 website + basic CRM + booking for shops, individuals and small venues." } },
  { key: "growth", name: { vi: "Tăng Trưởng", en: "Growth" }, price: "1.490.000đ", period: { vi: "/tháng", en: "/month" }, description: { vi: "3 website, bán hàng online, VietQR, thành viên & chiến dịch marketing.", en: "3 websites, online sales, VietQR, membership & marketing campaigns." }, highlight: true },
  { key: "business", name: { vi: "Doanh Nghiệp", en: "Business" }, price: "3.990.000đ", period: { vi: "/tháng", en: "/month" }, description: { vi: "Trọn bộ CRM + ERP + HRM, Theme Editor Pro, báo cáo nâng cao và API.", en: "Full CRM + ERP + HRM, Theme Editor Pro, advanced reports and API." } },
  { key: "group", name: { vi: "Tập Đoàn", en: "Enterprise group" }, price: "Từ 9.990.000đ", period: { vi: "/tháng", en: "/month" }, description: { vi: "Không giới hạn, white-label, máy chủ/AI node riêng, SLA theo hợp đồng.", en: "Unlimited, white-label, dedicated server/AI node, contractual SLA." } },
]

export type ServiceNavLink = { href: string; label_vi: string; label_en: string }

// Mục con mặc định của "Dịch vụ" trên header (gộp với cấu hình trong /admin, không trùng href)
export const WEBSERVICE_NAV_CHILDREN: ServiceNavLink[] = [
  { href: WEBSERVICE_URL + "/", label_vi: "GZV Web Service", label_en: "GZV Web Service" },
  { href: WEBSERVICE_URL + "/store", label_vi: "Kho giao diện", label_en: "Theme library" },
  { href: WEBSERVICE_URL + "/bang-gia", label_vi: "Bảng giá Web Service", label_en: "Web Service pricing" },
  { href: "/dich-vu", label_vi: "Tất cả dịch vụ GZV", label_en: "All GZV services" },
]
