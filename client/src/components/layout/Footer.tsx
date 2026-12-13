import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-slate-950 text-white">
      <div className="container mx-auto px-4 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-2 text-lg font-bold mb-4">
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-3.5-1-5 0v6c3.42-.43 6-3.42 6-6z" className="h-4 w-4" /></svg>
              </div>
              MindfulTech
            </div>
            <p className="text-sm leading-6 text-slate-400">Student Digital Wellness Resource Hub — helping students develop healthier technology habits.</p>
          </div>
          <div>
            <h3 className="mb-4 text-sm font-semibold text-white">Resources</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link to="/resources">Explore all resources</Link></li>
              <li><Link to="/compare">Compare tools</Link></li>
              <li><Link to="/assessment">Wellness assessment</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-sm font-semibold text-white">Support</h3>
            <ul className="space-y-2 text-sm text-slate-400">

              <li><Link to="/feedback">Student feedback</Link></li>
               <li><Link to="/gallery">Media gallery</Link></li>
               <li><Link to="/testing">Usability testing</Link></li>
               <li><Link to="/survey">Survey results</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-sm font-semibold text-white">About</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link to="/about">About this project</Link></li>
              <li><Link to="/about#verification">Resource verification</Link></li>
              <li className="text-xs text-white">Educational self-assessment only - not a medical diagnosis</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border/40 pt-8">
          <p className="text-xs text-white text-center">
            MindfulTech - Student Digital Wellness Hub. For educational purposes only.
          </p>
        </div>
      </div>
    </footer>
  )
}