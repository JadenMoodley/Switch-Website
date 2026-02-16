import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import logo from '../assets/switchExperts_logo.jpeg'

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)
    const location = useLocation()

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20)
        window.addEventListener('scroll', onScroll)
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    useEffect(() => { setMenuOpen(false) }, [location])

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-2' : 'bg-transparent py-4'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2">
                    <img src={logo} alt="Switch Experts" className="h-10 md:h-12 object-contain" />
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    <Link to="/" className={`text-sm font-medium transition-colors ${scrolled ? 'text-brand-grey hover:text-brand-red' : 'text-white/90 hover:text-white'}`}>Home</Link>
                    <Link to="/deals" className={`text-sm font-medium transition-colors ${scrolled ? 'text-brand-grey hover:text-brand-red' : 'text-white/90 hover:text-white'}`}>Find Deals</Link>
                    <a href="#how-it-works" className={`text-sm font-medium transition-colors ${scrolled ? 'text-brand-grey hover:text-brand-red' : 'text-white/90 hover:text-white'}`}>How It Works</a>
                    <a href="#about" className={`text-sm font-medium transition-colors ${scrolled ? 'text-brand-grey hover:text-brand-red' : 'text-white/90 hover:text-white'}`}>About</a>
                </div>

                {/* CTA Buttons */}
                <div className="hidden md:flex items-center gap-3">
                    <a href="tel:08001234567" className={`text-sm font-medium transition-colors flex items-center gap-1.5 ${scrolled ? 'text-brand-grey' : 'text-white/90'}`}>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                        0800 123 4567
                    </a>
                    <Link to="/deals" className="btn-primary text-sm !px-6 !py-2.5">Find My Deal</Link>
                </div>

                {/* Mobile Menu Button */}
                <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2" aria-label="Toggle menu">
                    <svg className={`w-6 h-6 transition-colors ${scrolled ? 'text-brand-grey' : 'text-white'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        {menuOpen ? (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        ) : (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        )}
                    </svg>
                </button>
            </div>

            {/* Mobile Menu */}
            {menuOpen && (
                <div className="md:hidden bg-white shadow-elevated animate-slide-up">
                    <div className="px-4 py-6 space-y-4">
                        <Link to="/" className="block text-brand-grey font-medium hover:text-brand-red">Home</Link>
                        <Link to="/deals" className="block text-brand-grey font-medium hover:text-brand-red">Find Deals</Link>
                        <a href="#how-it-works" className="block text-brand-grey font-medium hover:text-brand-red">How It Works</a>
                        <a href="#about" className="block text-brand-grey font-medium hover:text-brand-red">About</a>
                        <hr className="border-surface-200" />
                        <a href="tel:08001234567" className="flex items-center gap-2 text-brand-grey font-medium">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                            0800 123 4567
                        </a>
                        <Link to="/deals" className="btn-primary block text-center text-sm">Find My Deal</Link>
                    </div>
                </div>
            )}
        </nav>
    )
}
