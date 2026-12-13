import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  BellRing,
  BookOpen,
  BarChart3,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Focus,
  ShieldCheck,
  Sparkles,
  TimerReset,
} from 'lucide-react'
import { resourcesData } from '../data/resources'
import { Button } from '../components/ui/button'
import homeBackground from '../assets/home.jpg'

const pathways = [
  { title: 'Find your focus', description: 'Compare blockers, timers and productivity tools for study sessions.', href: '/resources', icon: Focus, tone: 'from-emerald-500/15 to-teal-500/5' },
  { title: 'Understand student habits', description: 'See what students reported and how their feedback shaped this hub.', href: '/survey', icon: BarChart3, tone: 'from-sky-500/15 to-blue-500/5' },
  { title: 'Protect your privacy', description: 'Explore trusted tools that help keep your accounts and browsing safer.', href: '/resources', icon: ShieldCheck, tone: 'from-violet-500/15 to-indigo-500/5' },
]

const steps = [
  { number: '01', title: 'Tell us what you need', description: 'Take a short educational check-in or browse by goal.', href: '/assessment' },
  { number: '02', title: 'Compare your options', description: 'Review platforms, pricing, privacy and limitations side by side.', href: '/compare' },
  { number: '03', title: 'See the student signals', description: 'Review the survey findings behind the hub and its recommendations.', href: '/survey' },
]

export function HomePage() {
  const featured = resourcesData.filter((resource) => ['1', '3', '8'].includes(resource.id))
  const categoryCount = new Set(resourcesData.map((resource) => resource.category)).size
  const freeCount = resourcesData.filter((resource) => resource.isFree).length

  return (
    <div className="relative overflow-hidden bg-slate-950" style={{ backgroundImage: `linear-gradient(rgba(248,250,252,.35), rgba(248,250,252,.35)), url(${homeBackground})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}>
      <section className="relative bg-slate-950/70 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(16,185,129,.12),transparent_32%),radial-gradient(circle_at_85%_10%,rgba(56,189,248,.1),transparent_28%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 pb-20 pt-16 sm:px-6 lg:grid-cols-[1.1fr_.9fr] lg:items-center lg:px-8 lg:pb-28 lg:pt-24">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55 }}>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-emerald-200"><Sparkles className="h-3.5 w-3.5" /> A calmer way to use technology</div>
            <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">Make technology work <span className="text-emerald-300">for you.</span></h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">Discover practical, verified tools that help you focus on your studies, sleep better and feel more in control of your digital life.</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row"><Button size="lg" asChild className="rounded-full bg-emerald-400 text-slate-950 hover:bg-emerald-300"><Link to="/resources">Explore resources <ArrowRight /></Link></Button><Button size="lg" variant="outline" asChild className="rounded-full border-white/20 bg-white/5 text-white hover:bg-white/10 hover:text-white"><Link to="/assessment">Check my habits</Link></Button></div>
            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm text-slate-300"><span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-300" /> Official sources</span><span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-300" /> Student-friendly</span><span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-300" /> No diagnosis, just guidance</span></div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .6, delay: .12 }} className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-6 rounded-[2.5rem] bg-emerald-400/10 blur-2xl" />
            <div className="relative rounded-[2rem] border border-white/10 bg-white/[.07] p-5 shadow-2xl backdrop-blur-xl"><div className="rounded-2xl bg-slate-900/80 p-5"><div className="flex items-center justify-between"><div><p className="text-xs text-slate-400">Your digital balance</p><p className="mt-1 text-3xl font-semibold">Start small</p></div><div className="rounded-xl bg-emerald-400/15 p-3 text-emerald-300"><TimerReset /></div></div><div className="mt-7 h-3 overflow-hidden rounded-full bg-white/10"><div className="h-full w-[68%] rounded-full bg-gradient-to-r from-emerald-400 to-cyan-300" /></div><div className="mt-3 flex justify-between text-xs text-slate-400"><span>One habit at a time</span><span>68%</span></div><div className="mt-7 grid grid-cols-2 gap-3"><div className="rounded-xl bg-white/5 p-4"><Clock3 className="h-4 w-4 text-cyan-300" /><p className="mt-3 text-sm font-medium">Focus sessions</p><p className="mt-1 text-xs text-slate-400">Build a study rhythm</p></div><div className="rounded-xl bg-white/5 p-4"><BellRing className="h-4 w-4 text-emerald-300" /><p className="mt-3 text-sm font-medium">Fewer interruptions</p><p className="mt-1 text-xs text-slate-400">Protect your attention</p></div></div></div></div>
          </motion.div>
        </div>
      </section>

      <section className="border-b border-border/70 bg-white/55 backdrop-blur-[2px]"><div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-7 sm:grid-cols-4 sm:px-6 lg:px-8"><Stat value={`${resourcesData.length}+`} label="verified tools" /><Stat value={`${categoryCount}`} label="wellness categories" /><Stat value={`${freeCount}`} label="free options" /><Stat value="17" label="student responses" /></div></section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"><div className="max-w-2xl"><p className="text-sm font-semibold uppercase tracking-[.18em] text-emerald-600">Choose your starting point</p><h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">A resource hub built around real student needs.</h2></div><div className="mt-10 grid gap-5 md:grid-cols-3">{pathways.map((pathway, index) => { const Icon = pathway.icon; return <motion.div key={pathway.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .08 }}><Link to={pathway.href} className={`group block h-full rounded-3xl border border-border/70 bg-gradient-to-br ${pathway.tone} p-6 transition hover:-translate-y-1 hover:shadow-xl`}><div className="flex items-start justify-between"><div className="rounded-2xl bg-white p-3 text-slate-900 shadow-sm"><Icon className="h-5 w-5" /></div><ChevronRight className="h-5 w-5 text-slate-400 transition group-hover:translate-x-1 group-hover:text-slate-900" /></div><h3 className="mt-8 text-xl font-semibold text-slate-950">{pathway.title}</h3><p className="mt-2 leading-7 text-slate-600">{pathway.description}</p><span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-900">Explore pathway <ArrowRight className="h-4 w-4" /></span></Link></motion.div>})}</div></section>

      <section className="bg-slate-100/45 backdrop-blur-[2px]"><div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"><div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="text-sm font-semibold uppercase tracking-[.18em] text-emerald-600">Curated picks</p><h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">Start with these essentials.</h2></div><Link to="/resources" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900 hover:text-emerald-700">View all tools <ArrowRight className="h-4 w-4" /></Link></div><div className="mt-9 grid gap-5 lg:grid-cols-3">{featured.map((resource) => <Link to={`/resources/${resource.id}`} key={resource.id} className="group rounded-3xl border border-border/70 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"><div className="flex items-start justify-between"><div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-950 text-lg font-semibold text-white">{resource.name.charAt(0)}</div><span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">{resource.pricing}</span></div><p className="mt-6 text-xs font-semibold uppercase tracking-wide text-slate-400">{resource.category}</p><h3 className="mt-2 text-xl font-semibold text-slate-950">{resource.name}</h3><p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-600">{resource.description}</p><span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-emerald-700">View details <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span></Link>)}</div></div></section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"><div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-center"><div><p className="text-sm font-semibold uppercase tracking-[.18em] text-emerald-600">A simple loop</p><h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">Less scrolling. More intentional choices.</h2><p className="mt-5 max-w-md leading-7 text-slate-600">MindfulTech turns a noisy list of apps into clear next steps. Learn what a tool does, understand its trade-offs, then decide what fits your life.</p><Button asChild className="mt-7 rounded-full"><Link to="/about">How we select tools <ArrowRight /></Link></Button></div><div className="space-y-4">{steps.map((step) => <Link to={step.href} key={step.number} className="group flex gap-5 rounded-2xl border border-border/70 bg-white p-5 transition hover:border-emerald-200 hover:shadow-md"><span className="text-sm font-bold text-emerald-600">{step.number}</span><div className="flex-1"><h3 className="font-semibold text-slate-950">{step.title}</h3><p className="mt-1 text-sm leading-6 text-slate-600">{step.description}</p></div><ArrowRight className="mt-1 h-4 w-4 text-slate-400 transition group-hover:translate-x-1 group-hover:text-emerald-600" /></Link>)}</div></div></section>

      <section className="mx-4 mb-20 rounded-[2rem] bg-emerald-600 px-6 py-12 text-center text-white sm:mx-6 lg:mx-auto lg:max-w-7xl lg:px-12"><BookOpen className="mx-auto h-8 w-8 text-emerald-100" /><h2 className="mt-4 text-3xl font-semibold">Your next better habit can start today.</h2><p className="mx-auto mt-3 max-w-xl text-emerald-50">Take the two-minute check-in and get practical suggestions tailored to your digital routine.</p><Button asChild size="lg" className="mt-7 rounded-full bg-white text-emerald-700 hover:bg-emerald-50"><Link to="/assessment">Take the assessment <ArrowRight /></Link></Button></section>
    </div>
  )
}

function Stat({ value, label }: { value: string; label: string }) { return <div className="text-center sm:text-left"><p className="text-2xl font-semibold tracking-tight text-slate-950">{value}</p><p className="mt-1 text-xs font-medium uppercase tracking-wide text-slate-500">{label}</p></div> }
