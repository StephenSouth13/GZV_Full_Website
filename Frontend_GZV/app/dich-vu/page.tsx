import type { Metadata } from "next"
import PageBanner from "@/components/sections/common/PageBanner"
import BuilderPageGate from "@/components/BuilderPageGate"
import WebServiceShowcase from "@/components/sections/services/WebServiceShowcase"
import { getManagedPageInitialData } from "@/lib/site-content-server"
import { SHOWCASE_VIDEOS, WEBSERVICE_PLANS, WEBSERVICE_URL } from "@/lib/webservice-showcase"

export const dynamic = "force-dynamic"

const description =
  "Dịch vụ GZV: tư vấn & triển khai thực chiến Marketing, Sales, Chuyển đổi số, Đào tạo, Sự kiện — cùng nền tảng GZV Web Service (website theo ngành, CRM/ERP/HRM, Edu LMS, AI)."

export const metadata: Metadata = {
  title: "Dịch vụ | GZV - The Voice of Genzers",
  description,
  alternates: { canonical: "https://www.gzv.one/dich-vu" },
  openGraph: {
    title: "Dịch vụ | GZV - The Voice of Genzers",
    description,
    url: "https://www.gzv.one/dich-vu",
    type: "website",
    images: [{ url: WEBSERVICE_URL + "/media/home/og-webservice.jpg", width: 1200, height: 630, alt: "GZV Web Service" }],
  },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "GZV Web Service",
      provider: { "@type": "Organization", name: "GZV", url: "https://www.gzv.one" },
      url: WEBSERVICE_URL + "/",
      areaServed: "VN",
      serviceType: "Website theo ngành, CRM, ERP, HRM, Edu LMS, AI",
      offers: WEBSERVICE_PLANS.map((p) => ({
        "@type": "Offer",
        name: p.name.vi,
        price: p.price.replace(/[^0-9]/g, ""),
        priceCurrency: "VND",
        url: WEBSERVICE_URL + "/bang-gia",
      })),
    },
    ...SHOWCASE_VIDEOS.map((v) => ({
      "@type": "VideoObject",
      name: v.title.vi,
      description: v.description.vi,
      thumbnailUrl: v.poster,
      contentUrl: v.src,
      uploadDate: "2026-12-11",
    })),
  ],
}

export default async function ServicesPage() {
  const initialData = await getManagedPageInitialData("dich-vu")
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageBanner
        initialPage={initialData.initialPage}
        initialGlobalBanner={initialData.initialGlobalBanner}
        initialSyncAllBanners={initialData.initialSyncAllBanners}
      />
      {/* Marketing & các dịch vụ cốt lõi trước, nền tảng GZV Web Service xếp bên dưới */}
      <WebServiceShowcase part="intro" />
      <BuilderPageGate slug="dich-vu" initialBlocks={initialData.initialBlocks} />
      <WebServiceShowcase part="platform" />
    </>
  )
}
