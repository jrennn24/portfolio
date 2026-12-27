import { Link } from 'react-router-dom'

function NotFound() {
    return (
        <div>
        <h1 className="text-3xl font-bold">Page not found</h1>
        <p className="mt-2 text-slate-400">That page doesn't exist.</p>
        <Link to="/" className="mt-4 inline-block text-blue-400 hover:underline">
            ← Back to Overview
        </Link>
        </div>
    )
}

export default NotFound