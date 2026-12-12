"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ArrowRight, ChevronLeft, ChevronRight, ExternalLink, Pause, Play, Volume2, VolumeX } from "lucide-react"
import { useLanguage } from "@/components/language-provider"
import { SHOWCASE_VIDEOS, WEBSERVICE_URL } from "@/lib/webservice-showcase"

type Props = {
  id?: string
  showIntro?: boolean
  showCtas?: boolean
}

// Carousel video demo thật của GZV Web Service: lazy (preload none + poster), play/pause/mute, thẻ ngành, CTA.
export default function WebServiceVideos({ id = "webservice-videos", showIntro = true, showCtas = true }: Props) {
  const { language } = useLanguage()
  const l = language === "en" ? "en" : "vi"
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(true)
  const [inView, setInView] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const railRef = useRef<HTMLDivElement>(null)
  const total = SHOWCASE_VIDEOS.length
  const current = SHOWCASE_VIDEOS[index]

  useEffect(() => {
    const el = sectionRef.current
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true)
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting)
        if (!entry.isIntersecting) videoRef.current?.pause()
      },
      { rootMargin: "200px 0px" },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const thumb = railRef.current?.querySelector<HTMLElement>('[data-index="' + index + '"]')
    const rail = railRef.current
    if (thumb && rail) {
      rail.scrollTo({ left: thumb.offsetLeft - rail.clientWidth / 2 + thumb.clientWidth / 2, behavior: "smooth" })
    }
  }, [index])

  const go = useCallback(
    (next: number, autoplay = playing) => {
      const target = (next + total) % total
      setIndex(target)
      setPlaying(false)
      if (autoplay) {
        requestAnimationFrame(() => {
          const v = videoRef.current
          if (!v) return
          v.play().then(() => setPlaying(true)).catch(() => setPlaying(false))
        })
      }
    },
    [playing, total],
  )

  const togglePlay = () => {
    const v = videoRef.current
    if (!v) return
    if (v.paused) {
      v.play().then(() => setPlaying(true)).catch(() => setPlaying(false))
    } else {
      v.pause()
      setPlaying(false)
    }
  }

  const toggleMute = () => {
    const v = videoRef.current
    const next = !muted
    setMuted(next)
    if (v) v.muted = next
  }

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault()
      go(index + 1)
    } else if (e.key === "ArrowLeft") {
      e.preventDefault()
      go(index - 1)
    }
  }

  const t = {
    eyebrow: l === "en" ? "GZV Web Service · Live demos" : "GZV Web Service · Demo thật",
    title: l === "en" ? "See the platform in action" : "Xem nền tảng hoạt động",
    sub:
      l === "en"
        ? "Real screen recordings from websites running on GZV Web Service — F&B, Education, Fitness, Events, Portfolio and Enterprise."
        : "Quay màn hình thật từ các website đang chạy trên GZV Web Service — F&B, Giáo dục, Fitness, Sự kiện, Portfolio và Doanh nghiệp.",
    play: l === "en" ? "Play video" : "Phát video",
    pause: l === "en" ? "Pause video" : "Tạm dừng video",
    mute: l === "en" ? "Mute" : "Tắt tiếng",
    unmute: l === "en" ? "Unmute" : "Bật tiếng",
    prev: l === "en" ? "Previous video" : "Video trước",
    next: l === "en" ? "Next video" : "Video tiếp theo",
    demo: l === "en" ? "Open live site" : "Xem website thật",
    cta1: l === "en" ? "Explore GZV Web Service" : "Khám phá GZV Web Service",
    cta2: l === "en" ? "All GZV services" : "Xem dịch vụ GZV",
  }

  return (
    <section
      id={id}
      ref={sectionRef}
      aria-roledescription="carousel"
      aria-label={t.title}
      className="relative overflow-hidden bg-[#050505] py-16 text-white lg:py-24"
    >
      <div className="container px-4">
        {showIntro && (
          <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="mb-3 inline-flex border-l-4 border-[#ed1c24] pl-3 text-xs font-black uppercase tracking-[0.2em] text-white/70">{t.eyebrow}</p>
              <h2 className="text-3xl font-black uppercase leading-tight sm:text-4xl lg:text-5xl">{t.title}</h2>
              <p className="mt-4 text-sm font-semibold leading-7 text-white/70 sm:text-base">{t.sub}</p>
            </div>
            {showCtas && (
              <div className="flex flex-wrap gap-3">
                <a href={WEBSERVICE_URL + "/"} target="_blank" rel="noopener" className="inline-flex h-12 items-center gap-2 bg-[#ed1c24] px-5 text-xs font-black uppercase text-white transition hover:bg-[#c91218]">
                  {t.cta1} <ExternalLink className="h-4 w-4" />
                </a>
                <Link href="/dich-vu" className="inline-flex h-12 items-center gap-2 border border-white/20 px-5 text-xs font-black uppercase text-white transition hover:border-[#ed1c24] hover:text-[#ed1c24]">
                  {t.cta2} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            )}
          </div>
        )}

        <div className="grid min-w-0 gap-6 lg:grid-cols-[minmax(0,1fr)_340px]" onKeyDown={onKey}>
          <div className="min-w-0">
            <div className="group relative aspect-video w-full overflow-hidden border border-white/10 bg-black">
              <video
                key={current.key}
                ref={videoRef}
                className="h-full w-full object-cover"
                src={inView ? current.src : undefined}
                poster={current.poster}
                preload="none"
                muted={muted}
                playsInline
                controls={false}
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                onEnded={() => go(index + 1, true)}
                aria-label={current.title[l]}
              />
              {!playing && (
                <button
                  type="button"
                  onClick={togglePlay}
                  className="absolute inset-0 flex items-center justify-center bg-black/25 transition hover:bg-black/10"
                  aria-label={t.play}
                >
                  <span className="flex h-16 w-16 items-center justify-center bg-[#ed1c24] text-white shadow-2xl sm:h-20 sm:w-20">
                    <Play className="ml-1 h-8 w-8" />
                  </span>
                </button>
              )}
              <span className="pointer-events-none absolute left-3 top-3 bg-[#ed1c24] px-3 py-1 text-[10px] font-black uppercase tracking-wider text-white sm:text-xs">
                {current.tag[l]}
              </span>
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-black/85 to-transparent p-3">
                <div className="flex items-center gap-2">
                  <button type="button" onClick={togglePlay} className="flex h-10 w-10 items-center justify-center bg-white/10 text-white backdrop-blur transition hover:bg-[#ed1c24]" aria-label={playing ? t.pause : t.play}>
                    {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  </button>
                  <button type="button" onClick={toggleMute} className="flex h-10 w-10 items-center justify-center bg-white/10 text-white backdrop-blur transition hover:bg-[#ed1c24]" aria-label={muted ? t.unmute : t.mute} aria-pressed={!muted}>
                    {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                  </button>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-black tabular-nums text-white/80" aria-live="polite">
                    {index + 1}/{total}
                  </span>
                  <button type="button" onClick={() => go(index - 1)} className="flex h-10 w-10 items-center justify-center bg-white/10 text-white backdrop-blur transition hover:bg-[#ed1c24]" aria-label={t.prev}>
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button type="button" onClick={() => go(index + 1)} className="flex h-10 w-10 items-center justify-center bg-white/10 text-white backdrop-blur transition hover:bg-[#ed1c24]" aria-label={t.next}>
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0">
                <h3 className="text-xl font-black leading-snug sm:text-2xl">{current.title[l]}</h3>
                <p className="mt-2 text-sm font-semibold leading-6 text-white/65">{current.description[l]}</p>
              </div>
              {current.demoUrl && (
                <a href={current.demoUrl} target="_blank" rel="noopener" className="inline-flex shrink-0 items-center gap-2 border border-white/20 px-4 py-2 text-xs font-black uppercase text-white transition hover:border-[#ed1c24] hover:text-[#ed1c24]">
                  {t.demo} <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>

          <div
            ref={railRef}
            className="flex min-w-0 snap-x gap-3 overflow-x-auto pb-2 lg:max-h-[560px] lg:flex-col lg:overflow-y-auto lg:overflow-x-hidden lg:pb-0 lg:pr-1"
            role="tablist"
            aria-label={t.title}
          >
            {SHOWCASE_VIDEOS.map((v, i) => (
              <button
                key={v.key}
                type="button"
                role="tab"
                data-index={i}
                aria-selected={i === index}
                onClick={() => go(i)}
                className={"group flex w-60 shrink-0 snap-start items-center gap-3 border p-2 text-left transition lg:w-full " + (i === index ? "border-[#ed1c24] bg-[#ed1c24]/10" : "border-white/10 bg-white/[0.03] hover:border-white/30")}
              >
                <span className="relative aspect-video w-24 shrink-0 overflow-hidden bg-black">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={v.poster} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[10px] font-black uppercase tracking-wider text-[#ff5a60]">{v.tag[l]}</span>
                  <span className="mt-1 line-clamp-2 block text-xs font-bold leading-5 text-white/90">{v.title[l]}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
