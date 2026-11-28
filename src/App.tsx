function App() {
  return(
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <main className="mx-auto min-h-screen max-w-2xl flex-col justify-center px-6 py-16">
        <p className="text-sm font-medium text-teal-600">Unload</p>

        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
          What's on yout mind?
        </h1>

        <p className="mt-4 text-lg leading-8 text-stone-500">
          Get it out of your head and onto the pafe. No sorting, no pressure.
          We'll sort it together in a moment.
        </p>

        <textarea
          rows={4}
          placeholder="Type whatever is swirling around..."
          className="mt-10 w-full resize-none rounded-3xl bg-white p-6 text-lg shadow-sm ring-1 ring-black/5 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-teal-400"
        />

        <button className="mt-4 self-start rounded-full bg-stone-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg--stone-700">
          Unload
        </button>
      </main>
    </div>
  )
}

export default App