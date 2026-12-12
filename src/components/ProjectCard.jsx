function ProjectCard({ project }) {
    const { title, description, techStack, demoUrl, repoUrl } = project

    return (
        <article className="flex flex-col rounded-xl border border-slate-800 bg-slate-950 p-5">
            <h3 className="text-lg font-semibold">{title}</h3>
            <p className="mt-2 flex-1 text-sm text-slate-400">{description}</p>

            <ul className="mt-4 flex flex-wrap gap-2">
                {techStack.map((tech) => {
                    <li
                        key={tech}
                        className="rounded-full bg-slate-800 px-2.5 py-1 text-xs text-slate-300"
                    >
                        {tech}
                    </li>
                })}
            </ul>

            <div className="mt-4 flex gap-4 text-sm">
                {demoUrl && (
                    <a href={demoUrl} target="_blank" rel="noreferrer" className="text-blue-400 hover:underline">
                        Live Demo
                    </a>
                )}
                {repoUrl && (
                    <a href={repoUrl} target="_blank" rel="noreferrer" className="text-blue-400 hover:underline">
                        Source Code
                    </a>
                )}
            </div>
        </article>
    )
}

export default ProjectCard