function Resume() {
    return (
        <div>
            <h1 className="text-3xl font-bold">Resume</h1>
            <p className="mt-2 text-slate-400">Viewot here or download a copy.</p>

            <div className="mt-4 flex flex-wrap gap-3">
                <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium hover:bg-blue-500"
                >
                    Open in new tab
                </a>
                <a
                    href="/resume.pdf"
                    download="Jaren-Resume.pdf"
                    className="rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium hover:bg-slate-800"
                >
                    Download PDF
                </a>
            </div>

            <iframe
                src="/resume.pdf"
                title="Resume"
                className="mt-6 hidden h-[80vh] w-full rounded-xl border border-slate-800 md:block"
            />
        </div>
    )
}

export default Resume