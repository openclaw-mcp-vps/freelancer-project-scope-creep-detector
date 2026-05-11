import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ScopeGuard – Detect Scope Creep in Client Communications',
  description: 'AI-powered scope creep detector for freelancers and consultants. Analyze client emails and messages, get real-time alerts, and suggested boundary-setting responses.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="cd223581-e55e-4194-b66f-94198c77bc7d"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  )
}
