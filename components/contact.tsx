"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Instagram,
  Youtube,
  Facebook,
  MessageCircle,
} from "lucide-react"

declare global {
  interface Window {
    WidgetCheckout: any
  }
}

export function Contact() {
  const [isVisible, setIsVisible] = useState(false)
  const [loading, setLoading] = useState(false)

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
    adults: "0",
    children: "0",
  })

  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    // VALIDACIÓN
    const adults = Number(formData.adults)
    const children = Number(formData.children)

    if (adults === 0 && children === 0) {
      alert("Debes seleccionar al menos una persona.")
      setLoading(false)
      return
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      const result = await response.json()

      if (!response.ok) {
        alert("Error: " + result.error)
        return
      }

      // VALIDAR QUE WOMPI EXISTE
      if (!window.WidgetCheckout) {
        alert("No se pudo cargar Wompi.")
        return
      }

      // ABRIR CHECKOUT
      const checkout = new window.WidgetCheckout({
        currency: "COP",
        amountInCents: result.totalEnCentavos,
        reference: result.referencia,
        publicKey: process.env.NEXT_PUBLIC_WOMPI_PUBLIC_KEY,

        // CAMBIA LUEGO ESTA URL
        redirectUrl: "https://slm-web-pago.vercel.app/pago-exitoso",
      })

      checkout.open((res: any) => {
        const transaction = res.transaction

        switch (transaction.status) {
          case "APPROVED":
            alert(
              "¡Pago aprobado! El QR llegará a tu correo en unos segundos."
            )

            setFormData({
              name: "",
              email: "",
              phone: "",
              service: "",
              message: "",
              adults: "0",
              children: "0",
            })

            break

          case "DECLINED":
            alert("El pago fue rechazado.")
            break

          case "ERROR":
            alert("Ocurrió un error en la transacción.")
            break

          default:
            alert("La transacción quedó pendiente.")
        }
      })
    } catch (error) {
      console.error("Error:", error)
      alert("Fallo de conexión.")
    } finally {
      setLoading(false)
    }
  }

  const socialLinks = [
    {
      name: "Instagram",
      icon: Instagram,
      href: "https://www.instagram.com/slmagencia",
      color:
        "hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500",
    },
    {
      name: "YouTube",
      icon: Youtube,
      href: "https://www.youtube.com/@seedlightmedia",
      color: "hover:bg-red-600",
    },
    {
      name: "Facebook",
      icon: Facebook,
      href: "https://www.facebook.com/SeedLightMedia",
      color: "hover:bg-blue-600",
    },
    {
      name: "WhatsApp",
      icon: MessageCircle,
      href: "https://wa.me/573192146693",
      color: "hover:bg-green-500",
    },
  ]

  return (
    <section
      ref={sectionRef}
      id="contacto"
      className="py-20 md:py-32 bg-background relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-5">
        <Image
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Fondo3-ciFreEcjtRhdPLzJirIYwarCdru5Uj.jpg"
          alt=""
          fill
          className="object-cover"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">
            <span className="text-primary">Contáctanos</span>
          </h2>

          <p className="text-white/60 max-w-2xl mx-auto">
            Estamos listos para hacer realidad tu proyecto audiovisual
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* FORMULARIO */}
          <div
            className={`transition-all duration-1000 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-20"
            }`}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* NOMBRE Y EMAIL */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white/80 text-sm mb-2">
                    Nombre
                  </label>

                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        name: e.target.value,
                      })
                    }
                    className="w-full bg-secondary/50 border border-border rounded-lg px-4 py-3 text-white outline-none focus:border-primary"
                    placeholder="Tu nombre"
                  />
                </div>

                <div>
                  <label className="block text-white/80 text-sm mb-2">
                    Email
                  </label>

                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        email: e.target.value,
                      })
                    }
                    className="w-full bg-secondary/50 border border-border rounded-lg px-4 py-3 text-white outline-none focus:border-primary"
                    placeholder="tu@email.com"
                  />
                </div>
              </div>

              {/* ADULTOS Y NIÑOS */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white/80 text-sm mb-2">
                    Adultos ($250.000 c/u)
                  </label>

                  <input
                    type="number"
                    min="0"
                    required
                    value={formData.adults}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        adults: e.target.value,
                      })
                    }
                    className="w-full bg-secondary/50 border border-border rounded-lg px-4 py-3 text-white outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label className="block text-white/80 text-sm mb-2">
                    Niños ($150.000 c/u)
                  </label>

                  <input
                    type="number"
                    min="0"
                    required
                    value={formData.children}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        children: e.target.value,
                      })
                    }
                    className="w-full bg-secondary/50 border border-border rounded-lg px-4 py-3 text-white outline-none focus:border-primary"
                  />
                </div>
              </div>

              {/* TELÉFONO Y SERVICIO */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white/80 text-sm mb-2">
                    Teléfono
                  </label>

                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        phone: e.target.value,
                      })
                    }
                    className="w-full bg-secondary/50 border border-border rounded-lg px-4 py-3 text-white outline-none focus:border-primary"
                    placeholder="+57 XXX XXX XXXX"
                  />
                </div>

                <div>
                  <label className="block text-white/80 text-sm mb-2">
                    Servicio
                  </label>

                  <select
                    required
                    value={formData.service}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        service: e.target.value,
                      })
                    }
                    className="w-full bg-secondary/50 border border-border rounded-lg px-4 py-3 text-white outline-none focus:border-primary"
                  >
                    <option value="">Selecciona un servicio</option>
                    <option value="Video Comercial">
                      Video Comercial
                    </option>
                    <option value="Fotografía">Fotografía</option>
                    <option value="Bodas">
                      Video/Foto de Bodas
                    </option>
                    <option value="Podcast">Podcast</option>
                    <option value="Otro">Otro</option>
                  </select>
                </div>
              </div>

              {/* MENSAJE */}
              <div>
                <label className="block text-white/80 text-sm mb-2">
                  Mensaje
                </label>

                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      message: e.target.value,
                    })
                  }
                  className="w-full bg-secondary/50 border border-border rounded-lg px-4 py-3 text-white outline-none focus:border-primary resize-none"
                  placeholder="Cuéntanos sobre tu proyecto..."
                />
              </div>

              {/* BOTÓN */}
              <button
                type="submit"
                disabled={loading}
                className={`w-full bg-primary text-white py-4 rounded-full font-bold uppercase flex items-center justify-center gap-2 transition-all ${
                  loading
                    ? "opacity-50 cursor-not-allowed"
                    : "hover:bg-primary/90"
                }`}
              >
                <Send size={20} />

                {loading
                  ? "Calculando..."
                  : "Proceder al Pago"}
              </button>
            </form>
          </div>

          {/* INFORMACIÓN CONTACTO */}
          <div
            className={`space-y-8 transition-all duration-1000 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-20"
            }`}
          >
            <div className="bg-secondary/30 rounded-2xl p-8 border border-border">
              <h3 className="text-2xl font-bold text-white mb-8">
                Información de Contacto
              </h3>

              <div className="space-y-6">
                <div className="flex items-center gap-4 text-white/80">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                    <Mail size={24} />
                  </div>

                  <div>
                    <p className="text-sm text-white/40">Email</p>
                    <p className="font-medium text-white">
                      SeedLightMedia@gmail.com
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-white/80">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                    <Phone size={24} />
                  </div>

                  <div>
                    <p className="text-sm text-white/40">Teléfono</p>
                    <p className="font-medium text-white">
                      +57 319 214 6693
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-white/80">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                    <MapPin size={24} />
                  </div>

                  <div>
                    <p className="text-sm text-white/40">Ubicación</p>
                    <p className="font-medium text-white">
                      Bogotá, Colombia
                    </p>
                  </div>
                </div>
              </div>

              {/* REDES */}
              <div className="mt-12 pt-12 border-t border-border">
                <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">
                  Síguenos
                </h4>

                <div className="flex gap-4">
                  {socialLinks.map((social) => (
                    <Link
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      className={`w-12 h-12 bg-background border border-border rounded-full flex items-center justify-center text-white transition-all duration-300 ${social.color}`}
                    >
                      <social.icon size={20} />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}