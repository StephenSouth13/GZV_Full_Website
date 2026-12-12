"use client"

import HeroVideo from "@/components/HeroVideo"
import AboutGzv from "@/components/sections/home/AboutGzv"
import ProjectsGrid from "@/components/sections/home/ProjectsGrid"
import ServicesThree from "@/components/sections/home/ServicesThree"
import PartnersGrid from "@/components/sections/home/PartnersGrid"
import GzversGrid from "@/components/sections/home/GzversGrid"
import NewsGrid from "@/components/sections/home/NewsGrid"
import WebServiceVideos from "@/components/sections/home/WebServiceVideos"
import { combineSectionConfig, pickHomeArticles, type TeamData } from "@/lib/home-data"

const HOME_SECTION_KEYS = new Set([
  "hero",
  "about_gzv",
  "projects",
  "services_three",
  "partners",
  "gzvers",
  "news",
])

// Mọi section nhận dữ liệu tải sẵn từ server (app/page.tsx) nên hiện đúng nội dung ngay lần đầu
export default function HomePageClient({
  sections: initialSections,
  blockProps,
  projects,
  posts,
  gzverData,
  partners: initialPartners,
}: {
  sections: any[]
  blockProps: Record<string, any>
  projects: any[]
  posts: any[]
  // Đội ngũ chỉ hiển thị 1 lần qua khối "gzvers" (GzversGrid); khối about_boxes trùng dữ liệu nên bỏ khỏi trang chủ
  team?: TeamData
  gzverData: { items: any[]; departments: any[] }
  partners: any[]
}) {
  const renderSection = (sec: any) => {
    switch (sec.section_key) {
      case "hero":
        return <HeroVideo key="hero" initialSection={sec} />
      case "about_gzv":
        return <AboutGzv key="about_gzv" initialSection={sec} />
      case "projects":
        return <ProjectsGrid key="projects" initialConfig={combineSectionConfig(sec, blockProps.projects_grid)} initialItems={projects} />
      case "services_three":
        return (
          <>
            <ServicesThree key="services_three" initialConfig={combineSectionConfig(sec, blockProps.services_three)} />
            {/* Dịch vụ Marketing/Sales/Chuyển đổi số/Events/Education trước, nền tảng GZV Web Service xếp ngay bên dưới */}
            <WebServiceVideos key="webservice_videos" />
          </>
        )
      case "partners":
        return <PartnersGrid key="partners" initialPartners={initialPartners} initialSectionConfig={sec} />
      case "gzvers":
        // GzversGrid đọc cấu hình từ site_home_sections qua Supabase Realtime — không cần truyền props cứng
        return <GzversGrid key="gzvers" initialItems={gzverData.items} initialDepartments={gzverData.departments} initialConfig={sec} />
      case "news": {
        const config = combineSectionConfig(sec, blockProps.news_grid)
        return <NewsGrid key="news" initialConfig={config} initialArticles={pickHomeArticles(config, posts)} />
      }
      default:
        return null
    }
  }

  const sectionsToRender = initialSections.filter(
    (sec) => sec?.is_visible !== false && HOME_SECTION_KEYS.has(sec?.section_key)
  )

  return (
    <>
      {sectionsToRender.map((sec, index) => {
        const content = renderSection(sec)
        if (!content) return null
        return (
          <div key={sec.section_key || index}>
            {content}
            <div className="w-full h-px bg-slate-200 dark:bg-slate-800" />
          </div>
        )
      })}
    </>
  )
}
