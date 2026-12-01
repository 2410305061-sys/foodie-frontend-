import { Link } from 'react-router-dom'
import { Leaf, Mail, Phone, MapPin, Instagram, Twitter, Youtube, ArrowRight } from 'lucide-react'

const LINKS = {
  Company:  [{ l: 'About Us', h: '/' }, { l: 'Careers', h: '/' }, { l: 'Blog', h: '/' }, { l: 'Press', h: '/' }],
  Support:  [{ l: 'Help Center', h: '/' }, { l: 'Track Order', h: '/dashboard' }, { l: 'Returns', h: '/' }, { l: 'Contact', h: '/' }],
  Legal:    [{ l: 'Privacy Policy', h: '/' }, { l: 'Terms of Use', h: '/' }, { l: 'Cookie Policy', h: '/' }],
}

export default function Footer() {
  return (
    <footer className="bg-forest text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Top strip */}
        <div className="border-b border-white/10 py-14 grid grid-cols-1 lg:grid-cols-5 gap-10">

          {/* Brand col — 2/5 */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-flex items-center gap-2.5 mb-5 group">
              <div className="w-9 h-9 bg-white/15 rounded-xl flex items-center justify-center group-hover:bg-green transition-colors">
                <Leaf size={18} className="text-white" />
              </div>
              <span className="text-lg font-bold tracking-tight">FOODIEHUB</span>
            </Link>
            <p className="text-white/55 text-sm leading-relaxed max-w-xs">
              Bringing the finest local restaurants to your doorstep. Fresh ingredients, real flavours — every single time.
            </p>

            {/* Newsletter */}
            <div className="mt-7">
              <p className="text-xs font-semibold tracking-widest uppercase text-white/40 mb-3">Newsletter</p>
              <form className="flex gap-2" onSubmit={e => e.preventDefault()}>
                <input type="email" placeholder="Your email address"
                  className="flex-1 bg-white/8 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/35
                             focus:outline-none focus:border-white/35 transition-colors" />
                <button type="submit" className="bg-orange hover:bg-[#d4683a] p-2.5 rounded-xl transition-colors flex-shrink-0">
                  <ArrowRight size={18} />
                </button>
              </form>
            </div>

            {/* Social */}
            <div className="flex gap-3 mt-6">
              {[Instagram, Twitter, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-xl bg-white/8 hover:bg-green flex items-center justify-center transition-colors">
                  <Icon size={16} className="text-white/70" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(LINKS).map(([heading, links]) => (
            <div key={heading}>
              <p className="text-xs font-bold tracking-widest uppercase text-white/35 mb-4">{heading}</p>
              <ul className="space-y-2.5">
                {links.map(link => (
                  <li key={link.l}>
                    <Link to={link.h} className="text-sm text-white/55 hover:text-white transition-colors">{link.l}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact + Copyright */}
        <div className="py-7 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex flex-wrap gap-5 text-xs text-white/35">
            <span className="flex items-center gap-1.5"><MapPin size={12} /> Bangalore, Karnataka</span>
            <span className="flex items-center gap-1.5"><Phone size={12} /> +91 98765 43210</span>
            <span className="flex items-center gap-1.5"><Mail size={12} /> hello@foodiehub.in</span>
          </div>
          <p className="text-xs text-white/25">© {new Date().getFullYear()} FoodieHub. Built with MERN Stack.</p>
        </div>
      </div>
    </footer>
  )
}
