import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from '../components/Sidebar'

function DashboardLayout() {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <div className="min-h-screen bg-slate-900 text-white">
            {/* Top bar: phones only */}
            <header className="flex items-center justify-between border-b border-slate-800 p-4 md:hidden">
                <span className="font-bold">Jaren</span>
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    arial-label="Toggle menu"
                    className="rounded p-2 hover:bg-slate-800"
                    aria-expanded={isOpen}
                    aria-controls="sidebar"
                >
                    {isOpen ? '✕' : '☰'}
                </button>
            </header>

            <Sidebar isOpen={isOpen} onNavigate={() => setIsOpen(false)} />

            <main className="p-6  md:ml-64 md:p-8">
                <Outlet />
            </main>
        </div>
    )
}

export default DashboardLayout