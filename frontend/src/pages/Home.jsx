import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-6xl px-6 py-8">
        <nav className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 font-bold">
              AI
            </div>
            <div>
              <p className="text-lg font-bold">PlacePredict</p>
              <p className="text-xs text-slate-400">AI Placement System</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-200 hover:bg-slate-800"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500"
            >
              Register
            </Link>
          </div>
        </nav>

        <main className="mt-16 grid items-center gap-10 lg:grid-cols-2">
          <section>
            <span className="inline-flex rounded-full border border-indigo-500/40 bg-indigo-500/10 px-3 py-1 text-sm text-indigo-300">
              Smart career prediction
            </span>

            <h1 className="mt-6 text-4xl font-black leading-tight md:text-6xl">
              Predict your placement success with confidence.
            </h1>

            <p className="mt-6 max-w-xl text-lg text-slate-300">
              Use data-driven insights to understand your readiness, track your
              preparation, and improve your chances of landing the right role.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/register"
                className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-500"
              >
                Get Started
              </Link>
              <Link
                to="/login"
                className="rounded-xl border border-slate-700 px-6 py-3 font-semibold text-slate-200 hover:bg-slate-800"
              >
                Login
              </Link>
            </div>
          </section>

          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-2xl shadow-indigo-950/30">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-slate-800 p-5">
                <p className="text-sm text-slate-400">Placement probability</p>
                <p className="mt-3 text-3xl font-bold text-indigo-400">87%</p>
              </div>
              <div className="rounded-2xl bg-slate-800 p-5">
                <p className="text-sm text-slate-400">Readiness score</p>
                <p className="mt-3 text-3xl font-bold text-emerald-400">91</p>
              </div>
              <div className="rounded-2xl bg-slate-800 p-5 sm:col-span-2">
                <p className="text-sm text-slate-400">Top strengths</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {['CGPA', 'Projects', 'Communication', 'Aptitude'].map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-slate-700 bg-slate-950 px-3 py-1 text-sm text-slate-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Home;
