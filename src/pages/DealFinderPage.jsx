import { useState, useMemo } from 'react'
import DealCard from '../components/DealCard'
import LeadCaptureModal from '../components/LeadCaptureModal'

// Full deal data
const allDeals = [
    { id: 1, provider: 'BT', name: 'Superfast Fibre', price: '29.99', speed: 67, features: ['67 Mbps', 'Unlimited data', 'Free router'], contract: '24 months', contractMonths: 24, savings: '156', rating: 4.5, type: 'broadband', label: 'Recommended for you' },
    { id: 2, provider: 'Sky', name: 'Superfast 80', price: '32.00', speed: 80, features: ['80 Mbps', 'Unlimited data', 'Sky Q Hub'], contract: '18 months', contractMonths: 18, savings: '120', rating: 4.3, type: 'broadband', label: 'Popular choice' },
    { id: 3, provider: 'Virgin Media', name: 'M350 Fibre', price: '35.00', speed: 362, features: ['362 Mbps', 'Unlimited data', 'Hub 5'], contract: '18 months', contractMonths: 18, savings: '200', rating: 4.2, type: 'broadband', label: 'Best value' },
    { id: 4, provider: 'Vodafone', name: 'Pro Xtra', price: '27.00', speed: 73, features: ['73 Mbps', 'Unlimited data', 'Xtra router'], contract: '24 months', contractMonths: 24, savings: '180', rating: 4.4, type: 'broadband' },
    { id: 5, provider: 'EE', name: 'Fibre Max 300', price: '39.00', speed: 300, features: ['300 Mbps', 'Unlimited data', 'Smart Hub+'], contract: '24 months', contractMonths: 24, savings: '96', rating: 4.1, type: 'broadband' },
    { id: 6, provider: 'TalkTalk', name: 'Fibre 65', price: '24.95', speed: 65, features: ['65 Mbps', 'Unlimited data', 'Wi‑Fi Hub'], contract: '18 months', contractMonths: 18, savings: '210', rating: 4.0, type: 'broadband', label: 'Low upfront' },
    { id: 7, provider: 'Plusnet', name: 'Unlimited Fibre', price: '26.99', speed: 66, features: ['66 Mbps', 'Unlimited data', 'Hub One'], contract: '18 months', contractMonths: 18, savings: '144', rating: 4.3, type: 'broadband' },
    { id: 8, provider: 'NOW', name: 'Super Fibre', price: '25.00', speed: 63, features: ['63 Mbps', 'Unlimited data', 'NOW Hub 2'], contract: '12 months', contractMonths: 12, savings: '168', rating: 4.0, type: 'broadband' },
    { id: 9, provider: 'Vodafone', name: 'SIM Only 100GB', price: '16.00', speed: 0, features: ['100 GB data', '5G ready', 'EU roaming'], contract: '12 months', contractMonths: 12, savings: '120', rating: 4.5, type: 'mobile' },
    { id: 10, provider: 'EE', name: 'SIM Only Unlimited', price: '24.00', speed: 0, features: ['Unlimited data', '5G', 'EU roaming'], contract: '24 months', contractMonths: 24, savings: '96', rating: 4.2, type: 'mobile' },
    { id: 11, provider: 'BT', name: 'Business Fibre 900', price: '49.99', speed: 900, features: ['900 Mbps', 'Static IP', '24/7 support'], contract: '24 months', contractMonths: 24, savings: '360', rating: 4.6, type: 'business' },
    { id: 12, provider: 'Virgin Media', name: 'Business 350', price: '42.00', speed: 350, features: ['350 Mbps', 'Static IP', 'Priority support'], contract: '24 months', contractMonths: 24, savings: '240', rating: 4.3, type: 'business' },
]

const providerColors = {
    BT: '#5514B4', Sky: '#0072C9', 'Virgin Media': '#ED1C24', Vodafone: '#E60000',
    EE: '#007B85', TalkTalk: '#6E1E78', Plusnet: '#F7A51B', NOW: '#2DC84D',
}

export default function DealFinderPage() {
    const [modalOpen, setModalOpen] = useState(false)
    const [filtersOpen, setFiltersOpen] = useState(false)
    const [sortBy, setSortBy] = useState('recommended')

    // User Preference Input
    const [serviceType, setServiceType] = useState('broadband')
    const [budget, setBudget] = useState('any')
    const [speed, setSpeed] = useState('any')
    const [contractLen, setContractLen] = useState('any')

    // Filter panel
    const [filterProvider, setFilterProvider] = useState([])
    const [filterMaxPrice, setFilterMaxPrice] = useState(100)
    const [filterMinRating, setFilterMinRating] = useState(0)

    const toggleProvider = (p) => {
        setFilterProvider(prev =>
            prev.includes(p) ? prev.filter(x => x !== p) : [...prev, p]
        )
    }

    // Filter and sort deals
    const filteredDeals = useMemo(() => {
        let deals = allDeals.filter(d => d.type === serviceType)

        // Budget filter
        if (budget !== 'any') {
            const max = parseInt(budget)
            deals = deals.filter(d => parseFloat(d.price) <= max)
        }
        // Speed filter
        if (speed !== 'any') {
            const min = parseInt(speed)
            deals = deals.filter(d => d.speed >= min)
        }
        // Contract filter
        if (contractLen !== 'any') {
            const months = parseInt(contractLen)
            deals = deals.filter(d => d.contractMonths <= months)
        }
        // Provider filter
        if (filterProvider.length > 0) {
            deals = deals.filter(d => filterProvider.includes(d.provider))
        }
        // Price filter
        deals = deals.filter(d => parseFloat(d.price) <= filterMaxPrice)
        // Rating filter
        if (filterMinRating > 0) {
            deals = deals.filter(d => d.rating >= filterMinRating)
        }

        // Sort
        switch (sortBy) {
            case 'cheapest': deals.sort((a, b) => parseFloat(a.price) - parseFloat(b.price)); break
            case 'fastest': deals.sort((a, b) => b.speed - a.speed); break
            case 'rated': deals.sort((a, b) => b.rating - a.rating); break
            default: break // recommended keeps original order
        }

        return deals
    }, [serviceType, budget, speed, contractLen, filterProvider, filterMaxPrice, filterMinRating, sortBy])

    const recommendedDeal = filteredDeals[0]

    const uniqueProviders = [...new Set(allDeals.filter(d => d.type === serviceType).map(d => d.provider))]

    return (
        <div className="bg-surface-50 min-h-screen pt-20">
            {/* Hero Bar */}
            <div className="bg-gradient-to-r from-brand-grey-dark to-brand-grey py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-2xl md:text-3xl font-bold text-white mb-1">Find Your Perfect Deal</h1>
                    <p className="text-white/60">Compare the best deals from top UK providers.</p>
                </div>
            </div>

            {/* ===== USER PREFERENCE INPUT ===== */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 mb-8 relative z-10">
                <div className="bg-white rounded-2xl shadow-card p-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div>
                            <label className="block text-xs font-semibold text-brand-grey-light uppercase tracking-wider mb-2">Service Type</label>
                            <div className="flex rounded-xl overflow-hidden border border-surface-300">
                                {['broadband', 'mobile', 'business'].map(s => (
                                    <button key={s} onClick={() => setServiceType(s)} className={`flex-1 py-2.5 text-xs font-semibold transition-all ${serviceType === s ? 'bg-brand-red text-white' : 'bg-white text-brand-grey hover:bg-surface-50'}`}>
                                        {s.charAt(0).toUpperCase() + s.slice(1)}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-brand-grey-light uppercase tracking-wider mb-2">Budget</label>
                            <select value={budget} onChange={e => setBudget(e.target.value)} className="w-full px-3 py-2.5 rounded-xl border border-surface-300 text-sm bg-white focus:border-brand-red outline-none">
                                <option value="any">Any budget</option>
                                <option value="25">Under £25/mo</option>
                                <option value="35">Under £35/mo</option>
                                <option value="50">Under £50/mo</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-brand-grey-light uppercase tracking-wider mb-2">Speed / Usage</label>
                            <select value={speed} onChange={e => setSpeed(e.target.value)} className="w-full px-3 py-2.5 rounded-xl border border-surface-300 text-sm bg-white focus:border-brand-red outline-none">
                                <option value="any">Any speed</option>
                                <option value="50">50+ Mbps</option>
                                <option value="100">100+ Mbps</option>
                                <option value="300">300+ Mbps</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-brand-grey-light uppercase tracking-wider mb-2">Contract Length</label>
                            <select value={contractLen} onChange={e => setContractLen(e.target.value)} className="w-full px-3 py-2.5 rounded-xl border border-surface-300 text-sm bg-white focus:border-brand-red outline-none">
                                <option value="any">Any length</option>
                                <option value="12">12 months or less</option>
                                <option value="18">18 months or less</option>
                                <option value="24">24 months or less</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            {/* ===== MAIN LAYOUT: Sidebar + Results ===== */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
                <div className="flex gap-8">
                    {/* FILTER SIDEBAR — Desktop */}
                    <aside className="hidden lg:block w-72 flex-shrink-0">
                        <div className="bg-white rounded-2xl shadow-card p-6 sticky top-24">
                            <h3 className="font-bold text-brand-grey-dark mb-6 flex items-center gap-2">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" /></svg>
                                Filters
                            </h3>

                            {/* Price Range */}
                            <div className="mb-6">
                                <label className="text-xs font-semibold text-brand-grey-light uppercase tracking-wider mb-3 block">Max Price: £{filterMaxPrice}/mo</label>
                                <input type="range" min="10" max="100" value={filterMaxPrice} onChange={e => setFilterMaxPrice(parseInt(e.target.value))} className="w-full accent-brand-red" />
                                <div className="flex justify-between text-xs text-brand-grey-light mt-1">
                                    <span>£10</span><span>£100</span>
                                </div>
                            </div>

                            {/* Provider */}
                            <div className="mb-6">
                                <label className="text-xs font-semibold text-brand-grey-light uppercase tracking-wider mb-3 block">Provider</label>
                                <div className="space-y-2">
                                    {uniqueProviders.map(p => (
                                        <label key={p} className="flex items-center gap-3 cursor-pointer group">
                                            <input type="checkbox" checked={filterProvider.includes(p)} onChange={() => toggleProvider(p)} className="w-4 h-4 accent-brand-red rounded" />
                                            <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: providerColors[p] }} />
                                            <span className="text-sm text-brand-grey group-hover:text-brand-grey-dark">{p}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* Rating */}
                            <div className="mb-6">
                                <label className="text-xs font-semibold text-brand-grey-light uppercase tracking-wider mb-3 block">Min Rating</label>
                                <div className="flex gap-2">
                                    {[0, 3, 3.5, 4, 4.5].map(r => (
                                        <button key={r} onClick={() => setFilterMinRating(r)} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${filterMinRating === r ? 'bg-brand-red text-white' : 'bg-surface-100 text-brand-grey hover:bg-surface-200'}`}>
                                            {r === 0 ? 'Any' : `${r}+`}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Clear */}
                            <button onClick={() => { setFilterProvider([]); setFilterMaxPrice(100); setFilterMinRating(0) }} className="text-sm text-brand-red hover:text-brand-red-dark font-medium transition-colors">
                                Clear all filters
                            </button>
                        </div>
                    </aside>

                    {/* RESULTS PANEL */}
                    <div className="flex-1 min-w-0">
                        {/* Sort Bar + Mobile Filter Toggle */}
                        <div className="flex items-center justify-between mb-6">
                            <p className="text-sm text-brand-grey-light">
                                <span className="font-semibold text-brand-grey-dark">{filteredDeals.length}</span> deals found
                            </p>
                            <div className="flex items-center gap-3">
                                {/* Mobile filter button */}
                                <button onClick={() => setFiltersOpen(true)} className="lg:hidden flex items-center gap-2 px-4 py-2 rounded-xl border border-surface-300 text-sm font-medium text-brand-grey hover:bg-surface-50 transition-colors">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" /></svg>
                                    Filters
                                </button>
                                <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="px-4 py-2 rounded-xl border border-surface-300 text-sm bg-white focus:border-brand-red outline-none">
                                    <option value="recommended">Recommended</option>
                                    <option value="cheapest">Cheapest first</option>
                                    <option value="fastest">Fastest first</option>
                                    <option value="rated">Best rated</option>
                                </select>
                            </div>
                        </div>

                        {/* ===== RECOMMENDED DEAL BLOCK ===== */}
                        {recommendedDeal && (
                            <div className="mb-6">
                                <div className="bg-gradient-to-r from-brand-red to-brand-red-dark rounded-2xl p-6 sm:p-8 text-white relative overflow-hidden">
                                    <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
                                    <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
                                    <div className="relative">
                                        <div className="flex items-center gap-2 mb-4">
                                            <svg className="w-5 h-5 text-yellow-300" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                                            <span className="text-sm font-bold uppercase tracking-wider">Best Deal For You</span>
                                        </div>
                                        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                                            <div className="w-20 h-14 bg-white rounded-xl flex items-center justify-center flex-shrink-0">
                                                <span className="text-sm font-bold text-brand-grey">{recommendedDeal.provider}</span>
                                            </div>
                                            <div className="flex-1">
                                                <h3 className="text-xl font-bold mb-1">{recommendedDeal.name}</h3>
                                                <div className="flex flex-wrap gap-2">
                                                    {recommendedDeal.features.map((f, i) => (
                                                        <span key={i} className="text-xs bg-white/20 px-2.5 py-1 rounded-full">{f}</span>
                                                    ))}
                                                </div>
                                                <p className="text-white/70 text-sm mt-1">{recommendedDeal.contract} contract</p>
                                            </div>
                                            <div className="flex flex-col items-start sm:items-end gap-2 flex-shrink-0">
                                                <div>
                                                    <span className="text-4xl font-extrabold">£{recommendedDeal.price}</span>
                                                    <span className="text-white/70">/mo</span>
                                                </div>
                                                {recommendedDeal.savings && (
                                                    <span className="text-sm font-semibold bg-white/20 px-3 py-1 rounded-full">
                                                        Save £{recommendedDeal.savings}/yr
                                                    </span>
                                                )}
                                                <button onClick={() => setModalOpen(true)} className="bg-white text-brand-red font-bold px-8 py-3 rounded-xl hover:bg-surface-50 transition-all mt-2">
                                                    Get This Deal
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* ===== DEAL CARDS LIST ===== */}
                        <div className="space-y-4">
                            {filteredDeals.slice(1).map(deal => (
                                <div key={deal.id} onClick={() => setModalOpen(true)} className="cursor-pointer">
                                    <DealCard deal={deal} label={deal.label || null} />
                                </div>
                            ))}
                        </div>

                        {filteredDeals.length === 0 && (
                            <div className="text-center py-16">
                                <div className="w-20 h-20 bg-surface-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <svg className="w-10 h-10 text-brand-grey-light" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                </div>
                                <h3 className="text-xl font-bold text-brand-grey-dark mb-2">No deals found</h3>
                                <p className="text-brand-grey-light mb-6">Try adjusting your filters to see more results.</p>
                                <button onClick={() => { setFilterProvider([]); setFilterMaxPrice(100); setFilterMinRating(0); setBudget('any'); setSpeed('any'); setContractLen('any') }} className="btn-primary">
                                    Reset All Filters
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* ===== MOBILE FILTER DRAWER ===== */}
            {filtersOpen && (
                <div className="fixed inset-0 z-50 lg:hidden">
                    <div className="absolute inset-0 bg-black/50" onClick={() => setFiltersOpen(false)} />
                    <div className="absolute right-0 top-0 bottom-0 w-80 bg-white shadow-elevated overflow-y-auto animate-slide-up">
                        <div className="p-6">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="font-bold text-brand-grey-dark text-lg">Filters</h3>
                                <button onClick={() => setFiltersOpen(false)} className="p-2 rounded-full hover:bg-surface-100">
                                    <svg className="w-5 h-5 text-brand-grey" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                                </button>
                            </div>

                            {/* Price Range */}
                            <div className="mb-6">
                                <label className="text-xs font-semibold text-brand-grey-light uppercase tracking-wider mb-3 block">Max Price: £{filterMaxPrice}/mo</label>
                                <input type="range" min="10" max="100" value={filterMaxPrice} onChange={e => setFilterMaxPrice(parseInt(e.target.value))} className="w-full accent-brand-red" />
                            </div>

                            {/* Provider */}
                            <div className="mb-6">
                                <label className="text-xs font-semibold text-brand-grey-light uppercase tracking-wider mb-3 block">Provider</label>
                                <div className="space-y-2">
                                    {uniqueProviders.map(p => (
                                        <label key={p} className="flex items-center gap-3 cursor-pointer">
                                            <input type="checkbox" checked={filterProvider.includes(p)} onChange={() => toggleProvider(p)} className="w-4 h-4 accent-brand-red rounded" />
                                            <span className="text-sm text-brand-grey">{p}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* Rating */}
                            <div className="mb-8">
                                <label className="text-xs font-semibold text-brand-grey-light uppercase tracking-wider mb-3 block">Min Rating</label>
                                <div className="flex flex-wrap gap-2">
                                    {[0, 3, 3.5, 4, 4.5].map(r => (
                                        <button key={r} onClick={() => setFilterMinRating(r)} className={`px-3 py-1.5 rounded-lg text-xs font-medium ${filterMinRating === r ? 'bg-brand-red text-white' : 'bg-surface-100 text-brand-grey'}`}>
                                            {r === 0 ? 'Any' : `${r}+`}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-3">
                                <button onClick={() => setFiltersOpen(false)} className="btn-primary w-full text-center">Apply Filters</button>
                                <button onClick={() => { setFilterProvider([]); setFilterMaxPrice(100); setFilterMinRating(0) }} className="btn-secondary w-full text-center">Clear All</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* ===== STICKY MOBILE CTA ===== */}
            <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-surface-200 p-4 z-40 lg:hidden">
                <button onClick={() => setModalOpen(true)} className="btn-primary w-full text-center flex items-center justify-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                    Get the Best Deal — Speak to an Expert
                </button>
            </div>

            {/* Lead Capture Modal */}
            <LeadCaptureModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
        </div>
    )
}
