import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/services')({
  component: ServicesPage,
})

function ServicesPage() {
  const services = [
    {
      title: "Mobile Patrols",
      description: "Our marked patrol vehicles provide a high-visibility deterrent and rapid response across the Goulburn region.",
      icon: "🚗"
    },
    {
      title: "Static Guarding",
      description: "Professional, licensed guards for construction sites, retail spaces, and private events.",
      icon: "🛡️"
    },
    {
      title: "Alarm Response",
      description: "Immediate response to alarm activations, with detailed reporting and site securing.",
      icon: "🚨"
    },
    {
      title: "CCTV Systems",
      description: "Custom design and installation of high-definition surveillance systems with remote access.",
      icon: "📹"
    },
    {
      title: "Event Security",
      description: "Crowd control and entry management for festivals, sports events, and corporate functions.",
      icon: "👥"
    },
    {
      title: "Cash in Transit",
      description: "Secure transport and collection services for local businesses.",
      icon: "💰"
    }
  ]

  return (
    <div className="bg-[#FDFBF7] py-24">
      <div className="mx-auto max-w-7xl px-6">
        <h1 className="mb-16 text-6xl font-black uppercase tracking-tighter md:text-8xl text-center">
          Our <span className="text-[#D90429]">Services</span>
        </h1>
        
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <div key={i} className="group rounded-3xl border border-black/5 bg-white p-8 shadow-sm hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="mb-6 text-4xl">{service.icon}</div>
              <h3 className="mb-4 text-2xl font-black uppercase italic tracking-tight group-hover:text-[#D90429] transition-colors">
                {service.title}
              </h3>
              <p className="text-lg text-black/60 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
