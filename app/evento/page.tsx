import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import Image from "next/image"

export default function EventoPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <Navbar />

      {/* SECCIÓN HERO CON VIDEO (Estilo G12) */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        {/* Video de Fondo con Overlay Oscuro */}
        <div className="absolute inset-0 z-0">
          <iframe
            className="w-full h-[120%] -mt-[5%] pointer-events-none object-cover opacity-40"
            src="https://youtube.com"
            allow="autoplay; encrypted-media"
          ></iframe>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0a0a0a]"></div>
        </div>

        <div className="relative z-10 text-center px-4">
          <h2 className="text-sm uppercase tracking-[0.3em] mb-4 text-primary">Próximo Evento</h2>
          <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tighter">
            MASTERCLASS <span className="text-primary">2024</span>
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto text-gray-300 mb-8">
            Transforma tu presencia digital con la metodología de Seed Light Media.
          </p>
          <a href="#pagos" className="bg-white text-black px-10 py-4 rounded-full font-bold hover:scale-105 transition-transform">
            ASEGURAR MI CUPO
          </a>
        </div>
      </section>

      {/* SECCIÓN DETALLES (Llamando a tu imagen 'evento') */}
      <section className="py-24 px-6 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="relative h-[500px] rounded-2xl overflow-hidden border border-white/10">
          <Image 
            src="/evento.jpg" 
            alt="Detalles del evento" 
            fill 
            className="object-cover"
          />
        </div>
        
        <div>
          <h3 className="text-4xl font-bold mb-6">Sobre el Evento</h3>
          <p className="text-gray-400 mb-6 leading-relaxed">
            Un espacio diseñado para creadores y empresarios que buscan escalar su marca al siguiente nivel. 
            Contaremos con expertos en producción audiovisual y estrategia digital.
          </p>
          <ul className="space-y-4 mb-8">
            <li className="flex items-center gap-3">✅ Certificación de asistencia</li>
            <li className="flex items-center gap-3">✅ Networking presencial</li>
            <li className="flex items-center gap-3">✅ Material de trabajo exclusivo</li>
          </ul>
        </div>
      </section>

      {/* SECCIÓN DE PAGO (Llamada a la acción) */}
      <section id="pagos" className="py-20 bg-primary/10 border-y border-primary/20">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-4xl font-bold mb-10">Elige tu experiencia</h2>
          <div className="bg-[#141414] p-10 rounded-3xl border border-white/5 shadow-2xl">
            <h3 className="text-2xl font-semibold mb-2">Entrada VIP</h3>
            <div className="text-5xl font-black my-6">$150.000 <span className="text-sm font-light">COP</span></div>
            
            {/* BOTÓN DE PAGO */}
            <a 
              href="https://slm-web-pago.vercel.app/contacto" 
              className="block w-full bg-primary py-5 rounded-xl font-bold text-xl hover:bg-opacity-90 transition-all shadow-[0_0_20px_rgba(var(--primary),0.3)]"
            >
              Comprar Ahora
            </a>
            <p className="mt-6 text-sm text-gray-500 italic">Pagos seguros procesados por Mercado Pago / ePayco</p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
