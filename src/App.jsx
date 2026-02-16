import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import StickyContact from './components/StickyContact'
import LandingPage from './pages/LandingPage'
import DealFinderPage from './pages/DealFinderPage'

function App() {
    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1">
                <Routes>
                    <Route path="/" element={<LandingPage />} />
                    <Route path="/deals" element={<DealFinderPage />} />
                </Routes>
            </main>
            <Footer />
            <StickyContact />
        </div>
    )
}

export default App
