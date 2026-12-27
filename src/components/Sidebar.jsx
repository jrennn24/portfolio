import { NavLink } from 'react-router-dom'

const links = [
    { to: '/', label: 'Overview' },
    { to: '/projects', label: 'Projects' },
    { to: '/skills', label: 'Skills' },
    { to: '/about', label: 'About' },
    { to: '/resume', label: 'Resume' },
    { to: '/contact', label: 'Contact' },
]

function Sidebar ({ isOpen, onNavigate }) {
    return (
        <aside
            id="sidebar" className={`${isOpen ? 'block' : 'hidden'} border-r border-slate-800 bg-slate-950 p-6 md:fixed md:inset-y-0 md:left-0 md:block md:w-64`}
        >
            <h2 className="mb-8 hidden text-xl font-bold md:block">Jaren</h2>
            <nav className="flex flex-col gap-1">
                {links.map((link) => (
                    <NavLink
                        key={link.to}
                        to={link.to}
                        end={link.to === '/'}
                        onClick={onNavigate}
                        className={({ isActive }) =>
                            `rounded-lg px-3 py-2 text-sm font-medium transition ${
                                isActive
                                    ? 'bg-slate-800 text-white'
                                    : 'text-slate-400 hover:bg-slate-800/60 hover:text-white'
                            }`
                        }
                    >
                        {link.label}
                    </NavLink>
                ))}
            </nav>
        </aside>
    )
}

export default Sidebar