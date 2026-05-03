import { createFileRoute } from '@tanstack/react-router'
import { useMutation } from 'convex/react'
import { api } from '../../convex/_generated/api'
import { useState } from 'react'
import type { FormEvent } from 'react'

export const Route = createFileRoute('/contact')({
  component: ContactPage,
})

function ContactPage() {
  const submitQuote = useMutation(api.quotes.submit)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleFormSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    const formData = new FormData(e.currentTarget)
    
    try {
      await submitQuote({
        name: formData.get('name') as string,
        phone: formData.get('phone') as string,
        message: formData.get('message') as string,
      })
      setIsSubmitted(true)
      ;(e.target as HTMLFormElement).reset()
    } catch (error) {
      console.error(error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="bg-[#FDFBF7] py-24 min-h-screen">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <h1 className="mb-8 text-6xl font-black uppercase tracking-tighter md:text-8xl">
              Get in <br /><span className="text-[#D90429]">Touch.</span>
            </h1>
            <p className="mb-12 text-xl text-black/60 leading-relaxed">
              Whether you need a residential alarm or corporate security services, our local team in Goulburn is ready to assist.
            </p>
            
            <div className="space-y-8">
              <div>
                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-[#D90429] mb-2">Phone</h3>
                <p className="text-3xl font-black uppercase italic">(02) 4816 1943</p>
              </div>
              <div>
                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-[#D90429] mb-2">Location</h3>
                <p className="text-3xl font-black uppercase italic">Goulburn, NSW</p>
              </div>
              <div>
                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-[#D90429] mb-2">License</h3>
                <p className="text-xl font-bold text-black/40">Master License #409054700</p>
              </div>
            </div>
          </div>
          
          <div className="rounded-3xl bg-[#1A1A1A] p-8 text-white md:p-12 shadow-2xl">
            {isSubmitted ? (
              <div className="flex h-full flex-col items-center justify-center text-center py-20">
                <div className="mb-6 text-6xl">🛡️</div>
                <h3 className="mb-4 text-3xl font-black uppercase tracking-tighter">Request Received</h3>
                <p className="text-white/60">A local security specialist will be in contact shortly.</p>
                <button onClick={() => setIsSubmitted(false)} className="mt-8 font-black uppercase tracking-widest text-[#D90429] hover:underline">Send Another Message</button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-8">
                <div>
                  <label className="mb-2 block text-xs font-black uppercase tracking-[0.2em] text-white/40">Full Name</label>
                  <input name="name" required type="text" className="w-full border-b border-white/20 bg-transparent py-4 text-xl outline-none focus:border-[#D90429] transition-colors" placeholder="John Citizen" />
                </div>
                <div>
                  <label className="mb-2 block text-xs font-black uppercase tracking-[0.2em] text-white/40">Phone Number</label>
                  <input name="phone" required type="tel" className="w-full border-b border-white/20 bg-transparent py-4 text-xl outline-none focus:border-[#D90429] transition-colors" placeholder="0400 000 000" />
                </div>
                <div>
                  <label className="mb-2 block text-xs font-black uppercase tracking-[0.2em] text-white/40">Message</label>
                  <textarea name="message" required className="h-32 w-full border-b border-white/20 bg-transparent py-4 text-xl outline-none focus:border-[#D90429] transition-colors resize-none" placeholder="Tell us about your security needs..."></textarea>
                </div>
                <button disabled={isSubmitting} className="w-full rounded-full bg-[#D90429] py-5 text-xl font-black uppercase italic hover:bg-[#FF6B35] transition-all disabled:opacity-50">
                  {isSubmitting ? "Dispatching..." : "Send Request"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
