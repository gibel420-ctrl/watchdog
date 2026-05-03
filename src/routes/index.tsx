import { createFileRoute, Link } from "@tanstack/react-router";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useState } from "react";
import type { FormEvent } from "react";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  const submitQuote = useMutation(api.quotes.submit);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleFormSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(e.currentTarget);
    
    try {
      await submitQuote({
        name: formData.get("name") as string,
        phone: formData.get("phone") as string,
        message: formData.get("message") as string,
      });
      setIsSubmitted(true);
      (e.target as HTMLFormElement).reset();
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-[#FDFBF7] text-[#1A1A1A] selection:bg-[#FF6B35] selection:text-white">
      {/* Hero */}
      <section className="relative overflow-hidden px-6 pt-20 pb-32 md:pt-32 md:pb-48">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-4xl">
            <h1 className="mb-8 text-6xl font-black leading-[0.9] tracking-tighter uppercase md:text-9xl">
              Locals <br /> Protecting <br /><span className="text-[#D90429]">Locals.</span>
            </h1>
            <p className="mb-12 max-w-xl text-xl font-medium text-black/60 md:text-2xl">
              Goulburn's premier security force. For 15 years, we've set the standard for local protection and rapid response.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Link to="/contact" className="inline-block rounded-full bg-[#D90429] px-10 py-5 text-center text-lg font-black uppercase text-white hover:bg-black transition-colors shadow-2xl shadow-red-500/30">
                Secure Your Space
              </Link>
              <Link to="/services" className="inline-block rounded-full border-2 border-black px-10 py-5 text-center text-lg font-black uppercase hover:bg-black hover:text-white transition-all">
                Our Capabilities
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="services" className="bg-[#1A1A1A] py-32 text-[#FDFBF7]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-20">
            <h2 className="text-4xl font-black uppercase tracking-tighter md:text-6xl">Our Capabilities</h2>
            <div className="mt-4 h-2 w-32 bg-[#D90429]" />
          </div>
          
          <div className="grid gap-12 md:grid-cols-3">
            {[
              { title: "24/7 Monitoring", desc: "State-of-the-art surveillance and rapid response systems monitored around the clock." },
              { title: "Local Patrols", desc: "Visible, local patrol units providing a constant presence and deterrent in your neighborhood." },
              { title: "Alarm Systems", desc: "Custom alarm installations designed specifically for the unique needs of local homes." }
            ].map((s, i) => (
              <div key={i} className="group border-t border-white/10 pt-8">
                <span className="mb-4 block text-xs font-black uppercase tracking-[0.3em] text-[#FF6B35]">0{i+1}</span>
                <h3 className="mb-4 text-2xl font-black uppercase italic tracking-tight group-hover:text-[#D90429] transition-colors">{s.title}</h3>
                <p className="text-lg text-white/50 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Form */}
      <section id="contact" className="py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-16 lg:grid-cols-2">
            <div>
              <h2 className="mb-8 text-5xl font-black uppercase tracking-tighter md:text-7xl">Ready for <br /> elite <span className="text-[#D90429]">security?</span></h2>
              <p className="mb-12 text-xl text-black/60">Contact the Southern Tablelands' most trusted security team today for a confidential consultation.</p>
              <div className="space-y-4 text-2xl font-black uppercase italic">
                <p className="flex items-center gap-4"><span className="text-[#D90429]">PH:</span> (02) 4816 1943</p>
                <p className="flex items-center gap-4"><span className="text-[#D90429]">LOC:</span> Goulburn, NSW</p>
              </div>
            </div>
            
            <div className="rounded-3xl bg-[#1A1A1A] p-8 text-white md:p-12">
              {isSubmitted ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <h3 className="mb-4 text-3xl font-black uppercase tracking-tighter">Message Received</h3>
                  <p className="text-white/60">A local security specialist will contact you shortly.</p>
                  <button onClick={() => setIsSubmitted(false)} className="mt-8 font-black uppercase tracking-widest text-[#D90429] hover:underline">Send Another</button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-6">
                  <div>
                    <label className="mb-2 block text-xs font-black uppercase tracking-[0.2em] text-white/40">Full Name</label>
                    <input name="name" required type="text" className="w-full border-b border-white/20 bg-transparent py-4 text-xl outline-none focus:border-[#D90429] transition-colors" placeholder="John Citizen" />
                  </div>
                  <div>
                    <label className="mb-2 block text-xs font-black uppercase tracking-[0.2em] text-white/40">Phone Number</label>
                    <input name="phone" required type="tel" className="w-full border-b border-white/20 bg-transparent py-4 text-xl outline-none focus:border-[#D90429] transition-colors" placeholder="(02) 4816 1943" />
                  </div>
                  <div>
                    <label className="mb-2 block text-xs font-black uppercase tracking-[0.2em] text-white/40">Message</label>
                    <textarea name="message" required className="h-32 w-full border-b border-white/20 bg-transparent py-4 text-xl outline-none focus:border-[#D90429] transition-colors resize-none" placeholder="How can we help?"></textarea>
                  </div>
                  <button disabled={isSubmitting} className="w-full rounded-full bg-[#D90429] py-5 text-xl font-black uppercase italic hover:bg-[#FF6B35] transition-all disabled:opacity-50">
                    {isSubmitting ? "Dispatching..." : "Send Request"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
