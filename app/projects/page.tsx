export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-black text-white px-6 py-32">
      <div className="max-w-7xl mx-auto">
        <a
          href="/"
          className="text-zinc-400 hover:text-white transition-colors"
        >
          ← Back Home
        </a>

        <h1 className="text-6xl font-bold mt-8 mb-12">Projects</h1>

        <div className="grid md:grid-cols-2 gap-6">
          <a
            href="/projects/heatio"
            className="border border-zinc-800 rounded-3xl p-6 hover:border-green-500 hover:-translate-y-2 transition-all duration-300 block"
          >
            <h2 className="text-2xl font-semibold mb-2">Heatio</h2>

            <p className="text-zinc-400 mb-4">
              WordPress development, SEO optimization and UI/UX improvements.
            </p>

            <span className="text-green-500 text-sm">WordPress / SEO / UI</span>
          </a>

          <a
            href="/projects/exam-project"
            className="border border-zinc-800 rounded-3xl p-6 hover:border-green-500 hover:-translate-y-2 transition-all duration-300 block"
          >
            <h2 className="text-2xl font-semibold mb-2">Exam Project</h2>

            <p className="text-zinc-400 mb-4">
              Final school project focused on frontend and modern UI design.
            </p>

            <span className="text-green-500 text-sm">React / Next.js</span>
          </a>
          <a
            href="/projects/soulscooter"
            className="border border-zinc-800 rounded-3xl p-6 hover:border-green-500 hover:-translate-y-2 transition-all duration-300 block"
          >
            <h2 className="text-2xl font-semibold mb-2">Soulscooter</h2>

            <p className="text-zinc-400 mb-4">
              WordPress security improvements, WooCommerce recovery and payment
              system troubleshooting.
            </p>

            <span className="text-green-500 text-sm">
              Security / WooCommerce / WordPress
            </span>
          </a>
        </div>
      </div>
    </main>
  );
}
