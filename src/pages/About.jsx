import education from '../data/education'

function About() {
    return (
        <div className="max-w-3xl">
            <h1 className="text-3xl fonr-bold">About Me</h1>

            <div className="mt-4 space-y-4 text-slate-300">
                <p>
                    I'm a Computer Science student passionate about software development and building practical solutions through technology. I enjoy exploring how things work, learning new technologies, and turning ideas into functional applications. I'm particularly interested in web development and software engineering, where I can combine problem-solving, creativity, and technical skills to build useful and meaningful projects. I'm continuously strengthening my programming fundamentals while gaining hands-on experience through personal projects. I'm currently looking for opportunities to grow as a developer, collaborate with others, and gain real-world experience through projects, internships, and other learning opportunities.
                </p>
            </div>

            <h2 className="mt-10 text-xl font-semibold">Education</h2>
            <ol className="mt-4 space-y-6 border-l border-slate-800 pl-6">
                {education.map((item) => (
                    <li key={item.id} className="relative">
                        <span className="absolute -left-[30px] top-1.5 h-2.5 w-2.5 rounded-full bg-blue-500" />
                        <p className="font-medium">{item.program}</p>
                        <p className="text-sm text-slate-400">
                            {item.school} · {item.period}
                        </p>
                        <p className="mt-1 text-sm text-slate-300">{item.details}</p>
                    </li>
                ))}
            </ol>
        </div>
    )
}

export default About