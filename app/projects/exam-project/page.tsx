export default function ExamProject() {
  return (
    <>
      <header className="fixed top-0 left-0 w-full border-b border-zinc-900 bg-black/70 backdrop-blur-xl z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="font-bold text-lg">Lukas Janfelt</h1>

          <nav className="flex gap-6 text-zinc-400">
            <a href="/" className="hover:text-white transition-colors">
              Home
            </a>

            <a href="/projects" className="hover:text-white transition-colors">
              Projects
            </a>

            <a href="/contact" className="hover:text-white transition-colors">
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main className="min-h-screen bg-black text-white px-6 py-32">
        <div className="max-w-4xl mx-auto">
          <div className="mt-12">
            <p className="text-green-500 uppercase tracking-widest text-sm mb-4">
              Final School Project
            </p>

            <h1 className="text-5xl md:text-7xl font-bold mb-8">
              Exam Project
            </h1>

            <p className="text-zinc-400 text-xl leading-relaxed mb-12">
              A frontend-focused school project built using modern web
              technologies with a strong focus on responsive design and user
              experience.
            </p>

            <div className="grid md:grid-cols-3 gap-4 mb-16">
              <div className="border border-zinc-800 rounded-2xl p-4">
                <p className="text-zinc-500 text-sm mb-2">Focus</p>

                <p className="font-semibold">Frontend Development</p>
              </div>

              <div className="border border-zinc-800 rounded-2xl p-4">
                <p className="text-zinc-500 text-sm mb-2">Stack</p>

                <p className="font-semibold">React / Next.js</p>
              </div>

              <div className="border border-zinc-800 rounded-2xl p-4">
                <p className="text-zinc-500 text-sm mb-2">Design</p>

                <p className="font-semibold">UI/UX & Responsive Layout</p>
              </div>
            </div>

            <div className="space-y-8 text-zinc-300 leading-relaxed text-lg">
              <p>
                The project focused on building a modern and responsive web
                application using React and Next.js.
              </p>

              <p>
                I worked with component-based development, responsive layouts
                and modern UI principles.
              </p>

              <p>
                A major focus of the project was creating a clean, user-friendly
                interface while improving frontend structure and performance.
              </p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
