import { useState } from 'react'

export default function StickyContact() {
    const [open, setOpen] = useState(false)

    return (
        <div className="fixed bottom-6 right-6 z-50">
            {/* Expanded Options */}
            {open && (
                <div className="mb-3 space-y-2 animate-slide-up">
                    <a href="tel:08001234567" className="flex items-center gap-3 bg-white rounded-xl shadow-elevated px-4 py-3 hover:bg-surface-50 transition-colors group">
                        <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
                            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                        </div>
                        <div>
                            <p className="text-sm font-semibold text-brand-grey-dark">Call Me Back</p>
                            <p className="text-xs text-brand-grey-light">Free callback in 5 mins</p>
                        </div>
                    </a>
                    <button className="flex items-center gap-3 bg-white rounded-xl shadow-elevated px-4 py-3 hover:bg-surface-50 transition-colors w-full text-left group">
                        <div className="w-10 h-10 rounded-full bg-brand-red flex items-center justify-center flex-shrink-0">
                            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                        </div>
                        <div>
                            <p className="text-sm font-semibold text-brand-grey-dark">Chat with Expert</p>
                            <p className="text-xs text-brand-grey-light">Available now</p>
                        </div>
                    </button>
                </div>
            )}

            {/* Main Button */}
            <button
                onClick={() => setOpen(!open)}
                className={`w-14 h-14 rounded-full shadow-elevated flex items-center justify-center transition-all duration-300 ${open ? 'bg-brand-grey-dark rotate-45' : 'bg-brand-red hover:bg-brand-red-dark animate-pulse-soft'}`}
                aria-label="Contact options"
            >
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {open ? (
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    ) : (
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    )}
                </svg>
            </button>
        </div>
    )
}
