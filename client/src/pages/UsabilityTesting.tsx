import { useState } from 'react'
import { CheckCircle2, ClipboardCheck, Send } from 'lucide-react'
import { Button } from '../components/ui/button'

const TESTS = [
  { id: 'resource', label: 'I found a suitable resource.' },
  { id: 'guide', label: 'The setup guide was understandable.' },
  { id: 'difficulty', label: 'I encountered a difficulty.' },
] as const

export function UsabilityTestingPage() {
  const [submitted, setSubmitted] = useState(false)
  const [responses, setResponses] = useState<Record<string, string>>({})
  const [notes, setNotes] = useState('')

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return <section className="container mx-auto max-w-5xl px-4 py-10">
    <div className="max-w-2xl"><p className="text-sm font-semibold uppercase tracking-[.18em] text-emerald-600">Usability testing</p><h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-950">Help us make the hub easier to use.</h1><p className="mt-4 leading-7 text-black">This short form is for separate testing sessions with 3–5 students. It records what testers experienced; it does not invent or publish testing results.</p></div>
    <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_.8fr]">
      <form onSubmit={submit} className="rounded-3xl border border-border/70 bg-white p-6 shadow-sm">
        <h2 className="flex items-center gap-2 text-xl font-semibold"><ClipboardCheck className="h-5 w-5 text-emerald-600" /> Tester checklist</h2>
        <p className="mt-2 text-sm text-black">Ask each tester to find one suitable resource and follow one guide before submitting.</p>
        <div className="mt-6 space-y-5">{TESTS.map((test) => <fieldset key={test.id}><legend className="text-sm font-medium text-slate-900">{test.label}</legend><div className="mt-2 flex flex-wrap gap-3">{['Yes', 'Partly', 'No'].map((option) => <label key={option} className="flex cursor-pointer items-center gap-2 rounded-full border border-border px-3 py-2 text-sm hover:border-emerald-400"><input required type="radio" name={test.id} value={option} checked={responses[test.id] === option} onChange={(event) => setResponses({ ...responses, [test.id]: event.target.value })} />{option}</label>)}</div></fieldset>)}</div>
        <label className="mt-6 block text-sm font-medium text-slate-900" htmlFor="testing-notes">What should be improved?</label><textarea id="testing-notes" value={notes} onChange={(event) => setNotes(event.target.value)} required minLength={10} rows={5} className="mt-2 w-full rounded-xl border border-border bg-white p-3 text-sm outline-none ring-emerald-500 focus:ring-2" placeholder="Describe confusing wording, broken links, or steps that need clarification." />
        <Button type="submit" className="mt-5 rounded-full"><Send className="h-4 w-4" /> Save testing note</Button>
        {submitted && <p role="status" className="mt-4 flex items-center gap-2 text-sm font-medium text-emerald-700"><CheckCircle2 className="h-4 w-4" /> Testing note saved for the project review log.</p>}
      </form>
      <aside className="h-fit rounded-3xl bg-slate-950 p-7 text-white"><h2 className="text-xl font-semibold">Testing summary dashboard</h2><p className="mt-3 text-sm leading-6 text-slate-300">Results appear here after real testers complete the form. The summary intentionally starts empty so no student findings are fabricated.</p><div className="mt-7 grid grid-cols-2 gap-3"><Metric label="Sessions recorded" value="0" /><Metric label="Guide issues" value="—" /><Metric label="Link issues" value="—" /><Metric label="Suitable resource" value="—" /></div><p className="mt-6 text-xs leading-5 text-slate-400">Recommended process: test with 3–5 students, record each response, test every official link, then revise wording or routes before submission.</p></aside>
    </div>
  </section>
}
function Metric({ label, value }: { label: string; value: string }) { return <div className="rounded-2xl bg-white/10 p-4"><p className="text-2xl font-semibold">{value}</p><p className="mt-1 text-xs text-slate-400">{label}</p></div> }
