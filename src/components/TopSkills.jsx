import skills from '../data/skills'

function TopSkills() {
    const topSkills = skills.filter((s) => s.featured)

    return (
        <section className="rounded-xl border border-slate-800 bg-slate-950 p-5">
            <h2 className="text-lg font-semibold">★ Top Skills</h2>
            <ul className="mt-4 space-y-4">
                {topSkills.map((skill) => (
                    <li key={skills.name}>
                        <div className="mb-1 flex justify-between text-sm">
                            <span>{skill.name}</span>
                            <span className="text-slate-400">{skill.level}/5</span>
                        </div>
                        <div className="h-2 rounded-full bg-slate-800">
                            <div
                                className="h-2 rounded-full bg-blue-800"
                                style={{ width: `${skill.level * 20}%` }}
                            />        
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    )
}

export default TopSkills