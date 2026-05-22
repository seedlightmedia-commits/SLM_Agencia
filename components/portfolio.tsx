"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"

const videoCategories = [
  {
    title: "Videos Comerciales",
    videos: [
      { id: "tWVEf2ZexXg", title: "Comercial 1" },
      { id: "k1AXKYm4Iq0", title: "Comercial 2" },
      { id: "PMu7mnqmx9g", title: "Comercial 3" },
    ],
    service: "Video Comercial",
  },
  {
    title: "Videos Corporativos",
    videos: [
      { id: "x4_jgtd1A74", title: "Corporativo 1" },
      { id: "JlcH6eYKDZw", title: "Corporativo 2" },
    ],
    service: "Video Corporativo",
  },
  {
    title: "Videos para Redes Sociales",
    videos: [
      { id: "LQeIOx8nEmk", title: "Redes 1", isShort: true },
      { id: "vpcwGDIZICM", title: "Redes 2", isShort: true },
      { id: "_2_XvBK0Po8", title: "Redes 3", isShort: true },
    ],
    service: "Redes Sociales",
  },
  {
    title: "Videos Musicales",
    videos: [
      { id: "ms_i1EOx2MA", title: "Musical 1" },
      { id: "t3UZ3E2YSHk", title: "Musical 2" },
    ],
    service: "Video Musical",
  },
  {
    title: "Videos de Bodas",
    videos: [
      { id: "AIAZdZmpHro", title: "Boda 1" },
      { id: "UH5dtrYofII", title: "Boda 2" },
    ],
    service: "Video de Boda",
  },
]

const photoCategories = [
  {
    title: "Fotografia Corporativa",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/FotoCorporativa.jpg-bII9NuXMLVZIEr2gyI0tYNO34p5RLk.jpg",
    pdfLink: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/PortafolioCorporativo.pdf",
    service: "Fotografia Corporativa",
  },
  {
    title: "Fotografia de Producto",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/FotoProducto.jpg-cJ73PlyV6KDburaOZ3k7WVSIq5xBBJ.jpg",
    pdfLink: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/PortafolioProducto.pdf",
    service: "Fotografia de Producto",
  },
  {
    title: "Fotografia de Bodas",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Fotoboda-o5W4vKFSQhIrsQmMNSu9tECKeo1c8o.jpg",
    pdfLink: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/PortafolioBodas.pdf",
    service: "Fotografia de Boda",
  },
]

function VideoCard({ videoId, title, isShort }: { videoId: string; title: string; isShort?: boolean }) {
  const [isPlaying, setIsPlaying] = useState(false)

  return (
    <div className="group relative">
      <div className={`relative ${isShort ? 'aspect-[9/16]' : 'aspect-video'} rounded-xl overflow-hidden bg-secondary`}>
        {isPlaying ? (
          <iframe
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 w-full h-full"
          />
        ) : (
          <>
            <Image
              src={`https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`}
              alt={title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <button
                onClick={() => setIsPlaying(true)}
                className="w-16 h-16 bg-primary rounded-full flex items-center justify-center hover:scale-110 transition-transform"
              >
                <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export function Portfolio() {
  const [isVisible, setIsVisible] = useState(false)
  const [activeTab, setActiveTab] = useState<'video' | 'foto'>('video')
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.05 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="nuestro-trabajo" className="py-20 md:py-32 bg-secondary/20 relative">
      {/* Background */}
      <div className="absolute inset-0 opacity-5">
        <Image
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Comercial2-HFqZlQYmls1dKIer8rZU1BxWXUuZQl.jpg"
          alt=""
          fill
          className="object-cover"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Title with Cotizar Button */}
        <div
          className={`text-center mb-12 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 mb-4">
            <h2 className="text-5xl md:text-7xl font-bold text-white">
              Nuestro <span className="text-primary">Trabajo</span>
            </h2>
            <Link
              href="#contacto"
              className="bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-full font-bold uppercase tracking-wider transition-all animate-pulse-glow"
            >
              Cotizar
            </Link>
          </div>
          <p className="text-white/60 max-w-2xl mx-auto">
            Explora nuestro portafolio completo de producciones audiovisuales
          </p>
        </div>

        {/* Tabs */}
        <div
          className={`flex justify-center gap-4 mb-12 transition-all duration-1000 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <button
            onClick={() => setActiveTab('video')}
            className={`px-8 py-3 rounded-full font-bold uppercase tracking-wider transition-all ${
              activeTab === 'video'
                ? 'bg-primary text-white'
                : 'bg-secondary text-white/70 hover:text-white'
            }`}
          >
            Video
          </button>
          <button
            onClick={() => setActiveTab('foto')}
            className={`px-8 py-3 rounded-full font-bold uppercase tracking-wider transition-all ${
              activeTab === 'foto'
                ? 'bg-primary text-white'
                : 'bg-secondary text-white/70 hover:text-white'
            }`}
          >
            Fotografia
          </button>
        </div>

        {/* Video Content */}
        {activeTab === 'video' && (
          <div className="space-y-16">
            {videoCategories.map((category, catIndex) => (
              <div
                key={category.title}
                className={`transition-all duration-700 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: `${catIndex * 150}ms` }}
              >
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-6 flex items-center gap-3">
                  <span className="w-2 h-8 bg-primary rounded-full" />
                  {category.title}
                </h3>
                <div className={`grid gap-6 ${
                  category.videos[0]?.isShort
                    ? 'grid-cols-2 md:grid-cols-3 lg:grid-cols-6'
                    : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
                }`}>
                  {category.videos.map((video) => (
                    <VideoCard
                      key={video.id}
                      videoId={video.id}
                      title={video.title}
                      isShort={video.isShort}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Photo Content */}
        {activeTab === 'foto' && (
          <div className="grid md:grid-cols-3 gap-8">
            {photoCategories.map((category, index) => (
              <Link
                key={category.title}
                href={category.pdfLink}
                target="_blank"
                rel="noopener noreferrer"
                className={`group block transition-all duration-700 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden mb-4">
                  <Image
                    src={category.image}
                    alt={category.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent group-hover:from-primary/60 group-hover:via-primary/30 transition-all duration-500" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="bg-white/10 backdrop-blur-sm rounded-full p-4">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-xl font-bold text-white">{category.title}</h3>
                    <p className="text-white/70 text-sm mt-1 group-hover:text-white transition-colors">Ver Portafolio PDF</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
