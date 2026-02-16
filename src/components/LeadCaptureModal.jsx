import { useState } from 'react'

export default function LeadCaptureModal({ isOpen, onClose }) {
    const [step, setStep] = useState('choice')
    const [formData, setFormData] = useState({ name: '', phone: '', email: '', time: 'morning' })

    if (!isOpen) return null

    const handleSubmit = (e) => {
        e.preventDefault()
        setStep('success')
    }

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

            {/* Modal */}
            <div className="relative bg-white rounded-3xl shadow-elevated max-w-md w-full animate-slide-up overflow-hidden">
                {/* Close Button */}
                <button onClick={onClose} className="absolute top-4 right-4 w-8 h-8 rounded-full bg-surface-100 flex items-center justify-center hover:bg-surface-200 transition-colors z-10">
                    <svg className="w-4 h-4 text-brand-grey" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>

                {step === 'choice' && (
                    <div className="p-8">
                        <div className="text-center mb-8">
                            <div className="w-16 h-16 bg-brand-red/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-brand-red" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            </div>
                            <h2 className="text-2xl font-bold text-brand-grey-dark mb-2">Great choice!</h2>
                            <p className="text-brand-grey-light">How would you like to proceed?</p>
                        </div>

                        <div className="space-y-3">
                            <button onClick={() => setStep('callback')} className="w-full flex items-center gap-4 p-4 rounded-2xl border-2 border-surface-200 hover:border-brand-red hover:bg-brand-red/5 transition-all group">
                                <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center flex-shrink-0 group-hover:bg-green-200 transition-colors">
                                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                                </div>
                                <div className="text-left">
                                    <p className="font-semibold text-brand-grey-dark">Call me back</p>
                                    <p className="text-sm text-brand-grey-light">Free callback within 5 minutes</p>
                                </div>
                                <svg className="w-5 h-5 text-brand-grey-light ml-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                            </button>

                            <button onClick={() => setStep('online')} className="w-full flex items-center gap-4 p-4 rounded-2xl border-2 border-surface-200 hover:border-brand-red hover:bg-brand-red/5 transition-all group">
                                <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-200 transition-colors">
                                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                                </div>
                                <div className="text-left">
                                    <p className="font-semibold text-brand-grey-dark">Continue online</p>
                                    <p className="text-sm text-brand-grey-light">Switch in just a few clicks</p>
                                </div>
                                <svg className="w-5 h-5 text-brand-grey-light ml-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                            </button>

                            <button className="w-full flex items-center gap-4 p-4 rounded-2xl border-2 border-surface-200 hover:border-brand-red hover:bg-brand-red/5 transition-all group">
                                <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center flex-shrink-0 group-hover:bg-purple-200 transition-colors">
                                    <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                                </div>
                                <div className="text-left">
                                    <p className="font-semibold text-brand-grey-dark">Chat to expert</p>
                                    <p className="text-sm text-brand-grey-light">Instant messaging support</p>
                                </div>
                                <svg className="w-5 h-5 text-brand-grey-light ml-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                            </button>
                        </div>
                    </div>
                )}

                {(step === 'callback' || step === 'online') && (
                    <div className="p-8">
                        <button onClick={() => setStep('choice')} className="flex items-center gap-1 text-sm text-brand-grey-light hover:text-brand-grey mb-4">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                            Back
                        </button>
                        <h2 className="text-xl font-bold text-brand-grey-dark mb-1">
                            {step === 'callback' ? 'Request a callback' : 'Continue online'}
                        </h2>
                        <p className="text-sm text-brand-grey-light mb-6">
                            {step === 'callback' ? "We'll call you back within 5 minutes" : 'Enter your details to switch online'}
                        </p>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-brand-grey-dark mb-1">Full Name</label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full px-4 py-3 rounded-xl border border-surface-300 focus:border-brand-red focus:ring-2 focus:ring-brand-red/20 outline-none transition-all text-sm"
                                    placeholder="John Smith"
                                    required
                                />
                            </div>
                            {step === 'callback' && (
                                <div>
                                    <label className="block text-sm font-medium text-brand-grey-dark mb-1">Phone Number</label>
                                    <input
                                        type="tel"
                                        value={formData.phone}
                                        onChange={e => setFormData({ ...formData, phone: e.target.value })}
                                        className="w-full px-4 py-3 rounded-xl border border-surface-300 focus:border-brand-red focus:ring-2 focus:ring-brand-red/20 outline-none transition-all text-sm"
                                        placeholder="07123 456789"
                                        required
                                    />
                                </div>
                            )}
                            <div>
                                <label className="block text-sm font-medium text-brand-grey-dark mb-1">Email Address</label>
                                <input
                                    type="email"
                                    value={formData.email}
                                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                                    className="w-full px-4 py-3 rounded-xl border border-surface-300 focus:border-brand-red focus:ring-2 focus:ring-brand-red/20 outline-none transition-all text-sm"
                                    placeholder="john@example.com"
                                    required
                                />
                            </div>
                            {step === 'callback' && (
                                <div>
                                    <label className="block text-sm font-medium text-brand-grey-dark mb-1">Best time to call</label>
                                    <select
                                        value={formData.time}
                                        onChange={e => setFormData({ ...formData, time: e.target.value })}
                                        className="w-full px-4 py-3 rounded-xl border border-surface-300 focus:border-brand-red focus:ring-2 focus:ring-brand-red/20 outline-none transition-all text-sm bg-white"
                                    >
                                        <option value="morning">Morning (9am-12pm)</option>
                                        <option value="afternoon">Afternoon (12pm-3pm)</option>
                                        <option value="evening">Evening (3pm-6pm)</option>
                                        <option value="asap">ASAP</option>
                                    </select>
                                </div>
                            )}
                            <button type="submit" className="btn-primary w-full text-center">
                                {step === 'callback' ? 'Request Callback' : 'Continue'}
                            </button>
                            <p className="text-xs text-brand-grey-light text-center">
                                By submitting, you agree to our Terms and Privacy Policy
                            </p>
                        </form>
                    </div>
                )}

                {step === 'success' && (
                    <div className="p-8 text-center">
                        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                            <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                        </div>
                        <h2 className="text-2xl font-bold text-brand-grey-dark mb-2">Thank you!</h2>
                        <p className="text-brand-grey-light mb-6">
                            We'll be in touch shortly. One of our experts will help you get the best deal.
                        </p>
                        <button onClick={onClose} className="btn-primary">Done</button>
                    </div>
                )}
            </div>
        </div>
    )
}
