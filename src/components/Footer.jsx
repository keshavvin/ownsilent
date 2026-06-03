import Icon from './Icon'

const companyLinks = ['Carbon-Ceramic Rotors', 'Shop', 'About Us', 'Blog', 'News', 'Contact Us', 'Special Pages']
const supportLinks = ['Shipping & Returns', 'Privacy Policy', 'Become a Dealer', 'Full Disclaimer']
const payments = ['PayPal', 'VISA', 'Mastercard', 'Amex', 'Bank Transfer']

const socials = [
  { label: 'Facebook', path: 'M22 12a10 10 0 10-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.2c-1.2 0-1.6.8-1.6 1.6V12h2.7l-.4 2.9h-2.3v7A10 10 0 0022 12z' },
  { label: 'Instagram', path: 'M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.3 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.1.4.3 1 .4 2.2.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.3 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.1-1 .3-2.2.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.3-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.1-.4-.3-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9c.1-1.2.3-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.1 1-.3 2.2-.4C8.4 2.2 8.8 2.2 12 2.2zm0 3.2A6.6 6.6 0 1018.6 12 6.6 6.6 0 0012 5.4zm0 10.9A4.3 4.3 0 1116.3 12 4.3 4.3 0 0112 16.3zm6.8-11.1a1.5 1.5 0 11-1.5-1.5 1.5 1.5 0 011.5 1.5z' },
  { label: 'LinkedIn', path: 'M19 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2zM8.3 18.3H5.7V9.7h2.6v8.6zM7 8.5a1.5 1.5 0 110-3 1.5 1.5 0 010 3zm11.3 9.8h-2.6v-4.2c0-1-.4-1.7-1.3-1.7a1.4 1.4 0 00-1.3 1 1.7 1.7 0 00-.1.6v4.3H10s0-7 0-8.6h2.6v1.2a2.6 2.6 0 012.3-1.3c1.7 0 3 1.1 3 3.5z' },
]

export default function Footer() {
  return (
    <footer id="contact" className="bg-ink text-white/70">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 py-12 sm:py-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
        {/* Brand / address */}
        <div>
          <div className="mb-4">
            <img src="/logo.png" alt="OwnSilent" className="h-9 w-auto brightness-0 invert" />
          </div>
          <p className="text-sm mb-4 font-semibold text-white">Own Silent International Limited</p>
          <p className="text-sm leading-relaxed">
            Unit 3, 7/F, Tower 1, Cheung Sha Wan Plaza, 833 Cheung Sha Wan Road, Cheung Sha Wan, Kowloon, Hong Kong.
          </p>
          <div className="mt-5 space-y-2 text-sm">
            <p className="flex items-center gap-2"><Icon name="mail" className="w-4 h-4 text-brand-400" strokeWidth={2} /> sales@ownsilent.com</p>
            <p className="flex items-center gap-2"><Icon name="phone" className="w-4 h-4 text-brand-400" strokeWidth={2} /> +852 0000 0000</p>
          </div>
        </div>

        {/* Company */}
        <div>
          <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wide">Company</h4>
          <ul className="space-y-2.5 text-sm">
            {companyLinks.map((l) => (
              <li key={l}><a href="#" className="hover:text-white transition">{l}</a></li>
            ))}
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wide">Support</h4>
          <ul className="space-y-2.5 text-sm">
            {supportLinks.map((l) => (
              <li key={l}><a href="#" className="hover:text-white transition">{l}</a></li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wide">Exclusive Launches & Builds</h4>
          <p className="text-sm mb-4">Subscribe for new arrivals, limited drops and build features.</p>
          <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 min-w-0 px-4 py-2.5 rounded-full bg-white/10 border border-white/15 text-white placeholder-white/40 text-sm focus:outline-none focus:border-brand-400"
            />
            <button className="shrink-0 w-11 h-11 rounded-full bg-brand-600 hover:bg-brand-500 grid place-items-center transition" aria-label="Subscribe">
              <Icon name="arrow" className="w-5 h-5 text-white" strokeWidth={2} />
            </button>
          </form>
          <div className="flex gap-3 mt-6">
            {socials.map((s) => (
              <a key={s.label} href="#" aria-label={s.label} className="w-9 h-9 rounded-full bg-white/10 hover:bg-brand-600 grid place-items-center transition">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d={s.path} /></svg>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Payments */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs flex items-center gap-2">
            <Icon name="shieldCheck" className="w-4 h-4 text-brand-400" strokeWidth={2} />
            Secure payments — PayPal, major credit & debit cards, bank transfer
          </p>
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
            {payments.map((p) => (
              <span key={p} className="px-3 py-1.5 rounded-md bg-white/10">{p}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
          <p>© 2026 Own Silent International Limited. All rights reserved.</p>
          <p>Designed & engineered for performance.</p>
        </div>
      </div>
    </footer>
  )
}
