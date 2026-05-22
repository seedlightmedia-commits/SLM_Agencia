"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

const services = [
  {
    title: "Fotografia",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Foto1-mV4mIJRCbb5FJ7Cau3dYkUEQxyOU7Q.jpg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Foto2-XAvi1j0G8E0gAFrptOmalLdtsVt4kc.jpg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Foto3-K5x25tcZlbGQzaeJcnLO9FwOAClEQB.jpg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Foto4-gCaSfPB3D3cxRf16nlmzuupSJygI1D.jpg",
    ],
  },
  {
    title: "Comerciales",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Comercial1-JEMX6IzUGbYLBOldlYbB9om18rmyHw.jpg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Comercial2-HFqZlQYmls1dKIer8rZU1BxWXUuZQl.jpg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Comercial3-aVv6Ye1SIATGzJ4SR9tlVgqh5VWjYP.jpg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Comercial4-KsygOAeh0ChBtLulddeUfOW4jLcD8d.jpg",
    ],
  },
  {
    title: "Streaming",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Streaming1-56uPPWmUqMRY2oTLCipTGfBdRm1eA3.jpg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Streaming2-5COSpah1hnooMZohRMxrUAyMqDwLRT.jpg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Streaming3-YdxhDJCT5Mpbf8VEZmO4ev0Aae1GBU.jpg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Streaming4-1q3YGcaxVjbZURjhX1PwKB15UJ8YCj.jpg",
    ],
  },
  {
    title: "Redes Sociales",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Red1-wcwBD9bgcEzyZLRAW3JiPSU1yDLpvc.jpg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Red2-USFSmQWk8Esqn0a3JSy07GRpy5ZwsA.jpg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Red3-pEfGyPpL8Y7Q5hOaMl6aVQ4Ps1rCCq.jpg",
    ],
  },
  {
    title: "Podcast",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Podcast1-YwyXQyvZp8bydJrnPap8CTdD3uyky2.jpg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Podcast2-j1zaG2ps7NRVcEjD9aopwuEZ9PICsT.jpg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Podcast3-XLTF72dmEmBMpVqWRhdVYyceLY9QAk.jpg",
    ],
  },
]

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const [currentImage, setCurrentImage] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    if (cardRef.current) {
      observer.observe(cardRef.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % service.images.length)
    }, 3000 + index * 500)
    return () => clearInterval(interval)
  }, [service.images.length, index])

  return (
    <div
      ref={cardRef}
      className={`group relative overflow-hidden rounded-2xl aspect-[4/3] cursor-pointer transition-all duration-700 ${
        isVisible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-20"
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {/* Images */}
      {service.images.map((img, imgIndex) => (
        <Image
          key={img}
          src={img}
          alt={service.title}
          fill
          className={`object-cover transition-all duration-1000 ${
            currentImage === imgIndex ? "opacity-100 scale-100" : "opacity-0 scale-110"
          } group-hover:scale-110`}
        />
      ))}

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />

      {/* Border Glow on Hover */}
      <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary/50 rounded-2xl transition-all duration-500" />

      {/* Title */}
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-primary transition-colors">
          {service.title}
        </h3>
        <div className="w-0 group-hover:w-full h-0.5 bg-primary transition-all duration-500 mt-2" />
      </div>

      {/* Image Indicators */}
      <div className="absolute bottom-2 right-4 flex gap-1">
        {service.images.map((_, i) => (
          <div
            key={i}
            className={`w-1.5 h-1.5 rounded-full transition-all ${
              currentImage === i ? "bg-primary w-4" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  )
}

export function Services() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-20 md:py-32 bg-background relative">
      {/* Background Watermark */}
      <div className="absolute inset-0 opacity-5">
        <Image
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Logo1-78AmKrrkwsz2HGguizukelxVauPRfr.png"
          alt=""
          fill
          className="object-contain"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Nuestros <span className="text-primary">Servicios</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            Ofrecemos soluciones audiovisuales completas para llevar tu marca al siguiente nivel
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
