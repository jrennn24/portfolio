import { Link } from 'react-router-dom'
import projects from '../data/projects'
import ProjectCard from './ProjectCard'

function FeaturedProjects() {
    const featured = projects.filter((p) => p.featured)

    return (
        <section>
            <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-semibold">★ Featured Projects</h2>
                <Link to="/projects" className="text-sm text-blue-400 hover:underline">
                    View all →
                </Link>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {featured.map((p) => {
                    <ProjectCard key={p.id} projects={p} />
                })}
            </div>
        </section>
    )
}

export default FeaturedProjects