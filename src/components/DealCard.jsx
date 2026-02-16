export default function DealCard({ deal, recommended = false, label = null }) {
    return (
        <div className={`card relative overflow-hidden ${recommended ? 'ring-2 ring-brand-red shadow-elevated' : ''}`}>
            {/* Label */}
            {label && (
                <div className={`absolute top-0 left-0 right-0 py-1.5 px-4 text-xs font-bold text-center text-white ${label === 'Recommended for you' ? 'bg-brand-red' :
                        label === 'Popular choice' ? 'bg-orange-500' :
                            label === 'Best value' ? 'bg-green-600' :
                                'bg-blue-600'
                    }`}>
                    {label}
                </div>
            )}

            <div className={`${label ? 'pt-8' : ''}`}>
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                    {/* Provider Logo */}
                    <div className="w-24 h-16 bg-surface-100 rounded-xl flex items-center justify-center flex-shrink-0 p-2">
                        <span className="text-sm font-bold text-brand-grey">{deal.provider}</span>
                    </div>

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-brand-grey-dark text-lg">{deal.name}</h3>
                        <div className="flex flex-wrap gap-3 mt-1">
                            {deal.features?.map((f, i) => (
                                <span key={i} className="text-xs bg-surface-100 text-brand-grey px-2.5 py-1 rounded-full">{f}</span>
                            ))}
                        </div>
                        {deal.contract && (
                            <p className="text-xs text-brand-grey-light mt-2">{deal.contract} contract</p>
                        )}
                    </div>

                    {/* Price & CTA */}
                    <div className="flex flex-col items-end gap-2 flex-shrink-0 sm:text-right w-full sm:w-auto">
                        <div>
                            <span className="text-3xl font-extrabold text-brand-grey-dark">£{deal.price}</span>
                            <span className="text-sm text-brand-grey-light">/mo</span>
                        </div>
                        {deal.savings && (
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-green-700 bg-green-50 px-3 py-1 rounded-full">
                                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                                Save £{deal.savings}/yr
                            </span>
                        )}
                        <button className="btn-primary text-sm !px-6 !py-2.5 w-full sm:w-auto mt-1">
                            Get This Deal
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
