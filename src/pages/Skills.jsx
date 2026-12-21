import skills from '../data/skills'

function levelLabel(level) {
    if (level <= 2) return 'Learning'
    if (level === 3) return 'Comfortable'
    return 'Strong'
}

function Skills() {
    const categories = [...new Set(skills.map((s) => s.category))]

    return (
        <div>
            <h1 className="text-3xl font-bold">Skills</h1>
            <p className="mt-2 text-slate-400">
                Technologies and tools I work with.
            </p>

            <div className="mt-6 space-y-8">
                {categories.map((category) => (
                    <section key={category}>
                        <h2 className="mb-3 text-lg font-semibold">{category}</h2>
                        <div className="flex flex-wrap gap-3">
                            {skills
                                .filter((s) => s.category === category)
                                .map((skill) => (
                                    <div 
                                        key={skill.name}
                                        className="rounded-lg border border-slate-800 bg-slate-950 px-4 py-3"
                                    >
                                        <p className="font-medium">{skill.name}</p>
                                        <p className="text-xs text-slate-400">
                                            {levelLabel(skill.level)}
                                        </p>
                                    </div>
                                ))}
                        </div>
                    </section>
                ))}
            </div>
        </div>
    )
}

export default Skills