import { useState } from 'react'
import { Link } from 'react-router-dom'
import DealCard from '../components/DealCard'

// Sample deal data
const sampleDeals = [
    { provider: 'BT', name: 'Superfast Fibre', price: '29.99', features: ['67 Mbps', 'Unlimited data', 'Free router'], contract: '24 months', savings: '156' },
    { provider: 'Sky', name: 'Superfast 80', price: '32.00', features: ['80 Mbps', 'Unlimited data', 'Sky Q Hub'], contract: '18 months', savings: '120' },
    { provider: 'Virgin', name: 'M350 Fibre', price: '35.00', features: ['362 Mbps', 'Unlimited data', 'Hub 5'], contract: '18 months', savings: '200' },
]

const providers = [
    { name: 'BT', color: '#5514B4' },
    { name: 'Sky', color: '#0072C9' },
    { name: 'Virgin Media', color: '#ED1C24' },
    { name: 'Vodafone', color: '#E60000' },
    { name: 'EE', color: '#007B85' },
    { name: 'TalkTalk', color: '#6E1E78' },
    { name: 'Plusnet', color: '#F7A51B' },
    { name: 'NOW', color: '#2DC84D' },
]

const testimonials = [
    { name: 'Sarah Johnson', role: 'Saved £180/year', quote: "Switching was so easy! I was dreading it, but Switch Experts handled everything. I'm now saving over £15 a month on my broadband.", rating: 5 },
    { name: 'James O\'Brien', role: 'Saved £240/year', quote: "The expert who called me back was incredibly helpful. Found me a deal I hadn't even seen on comparison sites. Brilliant service!", rating: 5 },
    { name: 'Priya Patel', role: 'Business customer', quote: "They saved our business over £3,000 a year on telecoms. The whole process took less than a week. Highly recommend for any small business.", rating: 5 },
]

export default function LandingPage() {
    const [activeService, setActiveService] = useState('broadband')

    return (
        <div>
            {/* ===== HERO SECTION ===== */}
            <section className="relative min-h-[90vh] flex items-center overflow-hidden">
                {/* Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-brand-grey-dark via-brand-grey to-brand-grey-dark">
                    <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 25% 50%, rgba(229,57,53,0.3) 0%, transparent 50%), radial-gradient(circle at 75% 50%, rgba(229,57,53,0.2) 0%, transparent 50%)' }} />
                    {/* Animated circles */}
                    <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-brand-red/10 blur-3xl animate-float" />
                    <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-brand-red/5 blur-3xl animate-float" style={{ animationDelay: '1.5s' }} />
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
                    <div className="max-w-3xl">
                        {/* Trust badge */}
                        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6 animate-fade-in">
                            <div className="flex">
                                {[...Array(5)].map((_, i) => (
                                    <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                                ))}
                            </div>
                            <span className="text-white/80 text-sm font-medium">4.8/5 on Trustpilot • 10,000+ reviews</span>
                        </div>

                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6 animate-slide-up">
                            Save Money.<br />
                            <span className="gradient-text">Switching Made Simple.</span>
                        </h1>

                        <p className="text-lg sm:text-xl text-white/70 mb-8 leading-relaxed max-w-2xl animate-slide-up" style={{ animationDelay: '0.1s' }}>
                            Compare broadband, mobile and business deals from the UK's top providers. Our experts find you the best deal and handle the switch — saving you time and hundreds of pounds.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
                            <Link to="/deals" className="btn-primary text-center text-lg !px-10 !py-4">
                                Find My Deal
                                <svg className="w-5 h-5 inline ml-2 -mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                            </Link>
                            <a href="tel:08001234567" className="btn-outline text-center text-lg !px-10 !py-4">
                                <svg className="w-5 h-5 inline mr-2 -mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                                Speak to an Expert
                            </a>
                        </div>

                        {/* Stats */}
                        <div className="flex flex-wrap gap-8 mt-12 animate-fade-in" style={{ animationDelay: '0.4s' }}>
                            {[
                                { value: '£247', label: 'Average savings per year' },
                                { value: '50+', label: 'Providers compared' },
                                { value: '100K+', label: 'Happy customers' },
                            ].map((stat, i) => (
                                <div key={i}>
                                    <p className="text-2xl sm:text-3xl font-extrabold text-white">{stat.value}</p>
                                    <p className="text-sm text-white/50">{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== QUICK START DEAL SEARCH ===== */}
            <section className="relative -mt-16 z-20">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-white rounded-3xl shadow-elevated p-6 sm:p-8">
                        <h2 className="text-center text-xl font-bold text-brand-grey-dark mb-6">What are you looking for?</h2>
                        <div className="flex flex-col sm:flex-row gap-3 mb-6">
                            {['broadband', 'mobile', 'business'].map(service => (
                                <button
                                    key={service}
                                    onClick={() => setActiveService(service)}
                                    className={`flex-1 py-4 px-6 rounded-2xl font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-3 ${activeService === service
                                            ? 'bg-brand-red text-white shadow-lg'
                                            : 'bg-surface-100 text-brand-grey hover:bg-surface-200'
                                        }`}
                                >
                                    <ServiceIcon type={service} active={activeService === service} />
                                    {service.charAt(0).toUpperCase() + service.slice(1)}
                                </button>
                            ))}
                        </div>
                        <div className="flex gap-3">
                            <div className="flex-1 relative">
                                <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-grey-light" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                                <input
                                    type="text"
                                    placeholder={`Enter your postcode to find ${activeService} deals...`}
                                    className="w-full pl-12 pr-4 py-4 rounded-2xl border border-surface-300 focus:border-brand-red focus:ring-2 focus:ring-brand-red/20 outline-none text-sm transition-all"
                                />
                            </div>
                            <Link to="/deals" className="btn-primary !rounded-2xl flex items-center gap-2 whitespace-nowrap">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                                <span className="hidden sm:inline">Search Deals</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== BRAND TRUST STRIP ===== */}
            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <p className="text-center text-sm font-medium text-brand-grey-light mb-8 uppercase tracking-wider">Trusted providers we compare</p>
                    <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
                        {providers.map(p => (
                            <button
                                key={p.name}
                                className="group flex items-center justify-center h-14 px-6 rounded-xl border border-surface-200 hover:border-transparent hover:shadow-card transition-all duration-300"
                                style={{ '--hover-color': p.color }}
                            >
                                <span className="text-sm font-bold text-brand-grey-light group-hover:text-brand-grey-dark transition-colors" style={{ color: undefined }}>
                                    {p.name}
                                </span>
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== HOW IT WORKS ===== */}
            <section id="how-it-works" className="py-20 bg-surface-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="section-title mb-4">How It Works</h2>
                        <p className="section-subtitle">Switching has never been easier. Just three simple steps.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        {[
                            { step: '1', title: 'Enter Your Details', desc: 'Tell us what you need. Answer a few simple questions about your current service and preferences.', icon: 'M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z', color: 'bg-blue-500' },
                            { step: '2', title: 'Compare Deals', desc: "We search across 50+ providers to find you the best deals, tailored to exactly what you need.", icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4', color: 'bg-brand-red' },
                            { step: '3', title: 'We Handle the Rest', desc: "Choose your deal and we take care of everything — from paperwork to activation. It's that simple.", icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z', color: 'bg-green-500' },
                        ].map((item, i) => (
                            <div key={i} className="relative text-center group">
                                {/* Connector line */}
                                {i < 2 && <div className="hidden md:block absolute top-16 left-[60%] w-[80%] h-0.5 bg-surface-300" />}
                                <div className={`w-20 h-20 ${item.color} rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300 relative z-10`}>
                                    <svg className="w-9 h-9 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} /></svg>
                                </div>
                                <div className="text-sm font-bold text-brand-red mb-2">Step {item.step}</div>
                                <h3 className="text-xl font-bold text-brand-grey-dark mb-3">{item.title}</h3>
                                <p className="text-brand-grey-light leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== FEATURE BENEFITS ===== */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="section-title mb-4">Why Choose Switch Experts?</h2>
                        <p className="section-subtitle">We're not just another comparison site. We're your switching partner.</p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { title: 'UK Customer Service', desc: 'Real people, based in the UK. No overseas call centres, no chat bots.', icon: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z', color: 'bg-blue-50 text-blue-600' },
                            { title: 'Expert Advice', desc: 'Our team knows the market inside out. We find deals you won\'t find yourself.', icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z', color: 'bg-amber-50 text-amber-600' },
                            { title: 'Highly Rated', desc: '4.8 stars on Trustpilot from over 10,000 genuine customer reviews.', icon: 'M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z', color: 'bg-yellow-50 text-yellow-600' },
                            { title: 'Business Savings', desc: 'Dedicated business team saving companies thousands every year on telecoms.', icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4', color: 'bg-green-50 text-green-600' },
                        ].map((item, i) => (
                            <div key={i} className="card group hover:-translate-y-1">
                                <div className={`w-14 h-14 rounded-2xl ${item.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                                    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={item.icon} /></svg>
                                </div>
                                <h3 className="text-lg font-bold text-brand-grey-dark mb-2">{item.title}</h3>
                                <p className="text-sm text-brand-grey-light leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== SAVINGS CALCULATOR PREVIEW ===== */}
            <section className="py-20 bg-gradient-to-br from-brand-grey-dark to-brand-grey">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">See How Much You Could Save</h2>
                            <p className="text-lg text-white/70 mb-8">Enter your current details and we'll show you how much you could be saving every month.</p>
                            <div className="flex items-center gap-4 text-white/50 text-sm">
                                <div className="flex items-center gap-2">
                                    <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                                    No obligation
                                </div>
                                <div className="flex items-center gap-2">
                                    <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                                    Takes 30 seconds
                                </div>
                            </div>
                        </div>
                        <div className="bg-white rounded-3xl p-8 shadow-elevated">
                            <div className="space-y-5">
                                <div>
                                    <label className="block text-sm font-medium text-brand-grey-dark mb-2">Current Provider</label>
                                    <select className="w-full px-4 py-3.5 rounded-xl border border-surface-300 text-sm bg-white focus:border-brand-red focus:ring-2 focus:ring-brand-red/20 outline-none">
                                        <option>Select provider</option>
                                        {providers.map(p => <option key={p.name}>{p.name}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-brand-grey-dark mb-2">Monthly Bill (£)</label>
                                    <input type="number" placeholder="e.g. 45" className="w-full px-4 py-3.5 rounded-xl border border-surface-300 text-sm focus:border-brand-red focus:ring-2 focus:ring-brand-red/20 outline-none" />
                                </div>
                                <div className="bg-green-50 rounded-2xl p-5 text-center">
                                    <p className="text-sm text-green-700 font-medium mb-1">Estimated Annual Savings</p>
                                    <p className="text-4xl font-extrabold text-green-700">£247</p>
                                    <p className="text-xs text-green-600 mt-1">Based on average customer savings</p>
                                </div>
                                <Link to="/deals" className="btn-primary w-full text-center block">
                                    View My Deals
                                    <svg className="w-5 h-5 inline ml-2 -mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== DEAL PREVIEW CARDS ===== */}
            <section className="py-20 bg-surface-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="section-title mb-4">Today's Top Deals</h2>
                        <p className="section-subtitle">Here's a taste of what's available right now. Updated daily.</p>
                    </div>
                    <div className="space-y-4 max-w-4xl mx-auto">
                        {sampleDeals.map((deal, i) => (
                            <DealCard key={i} deal={deal} label={i === 0 ? 'Best value' : i === 1 ? 'Popular choice' : null} />
                        ))}
                    </div>
                    <div className="text-center mt-10">
                        <Link to="/deals" className="btn-primary text-lg !px-10">
                            See All Deals
                            <svg className="w-5 h-5 inline ml-2 -mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                        </Link>
                    </div>
                </div>
            </section>

            {/* ===== TESTIMONIALS ===== */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="section-title mb-4">What Our Customers Say</h2>
                        <p className="section-subtitle">Join thousands of happy switchers who saved with Switch Experts.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {testimonials.map((t, i) => (
                            <div key={i} className="card">
                                <div className="flex mb-4">
                                    {[...Array(t.rating)].map((_, j) => (
                                        <svg key={j} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                                    ))}
                                </div>
                                <p className="text-brand-grey leading-relaxed mb-6 italic">"{t.quote}"</p>
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 rounded-full bg-brand-red/10 flex items-center justify-center">
                                        <span className="text-lg font-bold text-brand-red">{t.name[0]}</span>
                                    </div>
                                    <div>
                                        <p className="font-semibold text-brand-grey-dark text-sm">{t.name}</p>
                                        <p className="text-xs text-brand-grey-light">{t.role}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== VIDEO EXPLAINER ===== */}
            <section className="py-20 bg-surface-50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="section-title mb-4">See How Switching Works</h2>
                    <p className="section-subtitle mb-10">Watch our 60-second explainer to see just how easy it is.</p>
                    <div className="relative rounded-3xl overflow-hidden shadow-elevated bg-brand-grey-dark aspect-video group cursor-pointer">
                        <div className="absolute inset-0 bg-gradient-to-t from-brand-grey-dark/60 to-transparent" />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-20 h-20 rounded-full bg-brand-red flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                                <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                            </div>
                        </div>
                        <div className="absolute bottom-6 left-6 text-left">
                            <p className="text-white font-semibold text-lg">How Switching Works</p>
                            <p className="text-white/60 text-sm">60 second explainer</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== FINAL CTA ===== */}
            <section className="py-20 bg-brand-red">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to Start Saving?</h2>
                    <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">Join over 100,000 customers who have switched and saved with Switch Experts. It only takes a minute.</p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link to="/deals" className="bg-white text-brand-red font-bold px-10 py-4 rounded-xl text-lg transition-all hover:bg-surface-50 hover:shadow-lg hover:-translate-y-0.5 text-center">
                            Find My Deal
                        </Link>
                        <a href="tel:08001234567" className="border-2 border-white text-white font-bold px-10 py-4 rounded-xl text-lg transition-all hover:bg-white hover:text-brand-red text-center">
                            Call 0800 123 4567
                        </a>
                    </div>
                </div>
            </section>
        </div>
    )
}

function ServiceIcon({ type, active }) {
    const color = active ? 'text-white' : 'text-brand-grey-light'
    const icons = {
        broadband: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.858 15.355-5.858 21.213 0" />,
        mobile: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />,
        business: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />,
    }
    return <svg className={`w-5 h-5 ${color}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">{icons[type]}</svg>
}
