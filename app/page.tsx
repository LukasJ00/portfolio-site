export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white px-6 pt-32">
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

      <div className="max-w-7xl mx-auto">
        <section id="home" className="min-h-[70vh] flex items-center">
          <div>
            <p className="text-green-500 mb-4 tracking-widest uppercase text-sm">
              Available for freelance
            </p>

            <h1 className="text-6xl md:text-8xl font-bold leading-tight mb-6">
              Lukas <br /> Janfelt
            </h1>

            <p className="text-zinc-400 text-lg md:text-2xl max-w-2xl mb-8">
              Frontend developer focused on modern web design, WordPress, UI/UX
              and digital experiences.
            </p>

            <a
              href="#projects"
              className="border border-zinc-700 px-6 py-3 rounded-full hover:bg-white hover:text-black transition-all duration-300"
            >
              View Projects
            </a>
          </div>
        </section>

        <section id="projects" className="pb-32">
          <h2 className="text-3xl font-bold mb-8">Selected Projects</h2>

          <div className="grid md:grid-cols-2 gap-6">
            <a
              href="/projects/heatio"
              className="border border-zinc-800 rounded-3xl p-6 hover:border-green-500 hover:-translate-y-2 transition-all duration-300 block"
            >
              <h3 className="text-2xl font-semibold mb-2">Heatio</h3>

              <p className="text-zinc-400 mb-4">
                WordPress development, SEO optimization and modern UI design.
              </p>

              <span className="text-green-500 text-sm">
                WordPress / SEO / UI
              </span>
            </a>

            <a
              href="/projects/exam-project"
              className="border border-zinc-800 rounded-3xl p-6 hover:border-green-500 hover:-translate-y-2 transition-all duration-300 block"
            >
              <h3 className="text-2xl font-semibold mb-2">Exam Project</h3>

              <p className="text-zinc-400 mb-4">
                Final school project focused on frontend development and UI/UX.
              </p>

              <span className="text-green-500 text-sm">
                React / Next.js / UI Design
              </span>
            </a>
            <a
              href="/projects/soulscooter"
              className="border border-zinc-800 rounded-3xl p-6 hover:border-green-500 hover:-translate-y-2 transition-all duration-300 block"
            >
              <h2 className="text-2xl font-semibold mb-2">Soulcooter</h2>

              <p className="text-zinc-400 mb-4">
                WordPress security improvements, WooCommerce recovery and
                payment system troubleshooting.
              </p>

              <span className="text-green-500 text-sm">
                Security / WooCommerce / WordPress
              </span>
            </a>
          </div>
        </section>
        <section id="contact" className="pb-32">
          <h2 className="text-3xl font-bold mb-8">Contact</h2>

          <div className="border border-zinc-800 rounded-3xl p-8">
            <p className="text-zinc-400 text-lg mb-6">
              Interested in working together or have a project in mind?
            </p>

            <a
              href="mailto:your@email.com"
              className="inline-block border border-zinc-700 px-6 py-3 rounded-full hover:bg-white hover:text-black transition-all duration-300"
            >
              Get In Touch
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
