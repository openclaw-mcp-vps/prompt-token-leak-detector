import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Prompt Token Leak Detector — Find prompts wasting tokens on useless output',
  description: 'Analyze AI prompt-response pairs to detect token waste through filler words, repetition, and verbosity. Reduce LLM costs with actionable optimization suggestions.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="94ecc44c-7735-480d-8add-fd8f98861cf0"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
