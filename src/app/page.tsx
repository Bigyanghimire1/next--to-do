export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 flex items-center justify-center px-4">

      <div className="w-full max-w-md text-center">

        {/* Card */}
        <div className="rounded-3xl border border-white/10 bg-white/10 p-8 shadow-2xl backdrop-blur-xl">

          {/* Icon */}
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-3xl text-white shadow-lg shadow-blue-500/30">
            ✓
          </div>

          {/* Heading */}
          <h1 className="text-4xl font-extrabold tracking-tight text-white">
            Welcome
          </h1>

          <p className="mt-3 text-sm leading-6 text-slate-300">
            Manage your tasks easily and stay productive every day.
          </p>

          {/* Button */}
          <a href="/tasks" className="mt-8 block">
            <button className="w-full rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-blue-500/30 transition-all duration-200 hover:-translate-y-1 hover:from-blue-600 hover:to-indigo-700 hover:shadow-xl active:translate-y-0">
              Get Started
              <span className="ml-2">→</span>
            </button>
          </a>

          {/* Small text */}
          <p className="mt-5 text-xs text-slate-400">
            Simple • Fast • Productive
          </p>

        </div>

      </div>

    </div>
  );
}