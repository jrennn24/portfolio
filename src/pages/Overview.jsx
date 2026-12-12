import FeaturedProjects from '../components/FeaturedProjects'
import TopSkills from '../components/TopSkills'
import { Link } from 'react-router-dom'
import StatCard from '../components/StatCard'
import projects from '../data/projects'
import skills from '../data/skills'

function Overview() {
    const technologies = new Set(projects.flatMap((p) => p.techStack))

    return (
        <div className="space-y-8">
            <section>
                <h1 className="text-3xl font-bold">Hi, I'm Jaren</h1>
                <p className="mt-2 text-slate-400">
                    CS Student / Aspiring Software Engineer
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                    <Link
                        to="/projects"
                        className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium hover:bg-blue-500"
                    >
                        View Projects
                    </Link>
                    <Link
                        to="/resume"
                        className="rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium hover:bg-slate-800"
                    >
                        View Resume
                    </Link>
                </div>
            </section>

            <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <StatCard label="Projects" vlaue={projects.length} />
                <StatCard label="Technologies Used" vlaue={technologies.size} />
                <StatCard label="Skills Listed" vlaue={skills.length} />
                <StatCard label="Status" vlaue="Open to opportunities" />
            </section>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                <div className="lg:col-span-2">
                    <FeaturedProjects />
                </div>
                <TopSkills />
            </div>
        </div>
    )
}

export default Overview