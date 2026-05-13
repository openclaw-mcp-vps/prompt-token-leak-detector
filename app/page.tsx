export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold uppercase tracking-widest">
          AI Cost Optimization
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Find Prompts Wasting{" "}
          <span className="text-[#58a6ff]">Tokens on Useless Output</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Paste any AI prompt and response. Get an instant breakdown of filler words, repetition, and verbosity — with concrete rewrites to slash your LLM bill.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block px-8 py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-bold text-base hover:bg-[#79b8ff] transition-colors"
        >
          Start Saving Tokens — $39/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">Cancel anytime. Instant access.</p>

        {/* Feature pills */}
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {["Filler word detection","Repetition scoring","Verbosity index","Rewrite suggestions","Token diff view","Cost savings estimate"].map((f) => (
            <span key={f} className="px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-sm text-[#c9d1d9]">{f}</span>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="rounded-2xl border border-[#30363d] bg-[#161b22] p-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#58a6ff] mb-2">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$39<span className="text-xl font-normal text-[#8b949e]">/mo</span></p>
          <p className="text-sm text-[#6e7681] mb-6">Everything you need to stop burning tokens</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited prompt analyses",
              "Filler & repetition detection",
              "Verbosity scoring per section",
              "AI-generated rewrite suggestions",
              "Token & cost savings estimate",
              "Export reports as PDF/CSV"
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] mt-0.5">✓</span>{item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-bold text-base hover:bg-[#79b8ff] transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-6">
          <div className="border border-[#30363d] rounded-xl p-6 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-2">How does the token waste analysis work?</h3>
            <p className="text-sm text-[#8b949e]">You paste your prompt and the AI response. Our engine scans for filler phrases, redundant sentences, and inflated phrasing, then scores each section and shows you exactly which tokens add zero value.</p>
          </div>
          <div className="border border-[#30363d] rounded-xl p-6 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-2">Which AI models and APIs are supported?</h3>
            <p className="text-sm text-[#8b949e]">Any text-based model — GPT-4, Claude, Gemini, Mistral, Llama, and more. If you can paste the output, we can analyze it. No API keys required from your side.</p>
          </div>
          <div className="border border-[#30363d] rounded-xl p-6 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-2">How much can I realistically save on LLM costs?</h3>
            <p className="text-sm text-[#8b949e]">Most prompts have 20–40% token waste from verbosity alone. At scale, trimming that waste directly cuts your API bill. Teams running thousands of calls per day typically recover the subscription cost within the first week.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#21262d] py-8 text-center text-xs text-[#6e7681]">
        © {new Date().getFullYear()} Prompt Token Leak Detector. All rights reserved.
      </footer>
    </main>
  )
}
