import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Check, ExternalLink, ShieldCheck } from 'lucide-react'
import { resourcesData } from '../data/resources'
import { Button } from '../components/ui/button'

export function ResourceDetailsPage() {
  const { id } = useParams<{ id: string }>()
  const resource = resourcesData.find((item) => item.id === id)

  if (!resource) {
    return <section className="container mx-auto px-4 py-20 text-center"><h1 className="text-3xl font-bold">Resource not found</h1><p className="mt-3 text-black">This tool is not in the current resource library.</p><Button asChild className="mt-6"><Link to="/resources">Back to resources</Link></Button></section>
  }

  return <section className="container mx-auto max-w-5xl px-4 py-10 text-black">
    <Link to="/resources" className="inline-flex items-center gap-2 text-sm text-black hover:text-primary"><ArrowLeft className="h-4 w-4" /> Back to explorer</Link>
    <div className="mt-6 grid gap-8 lg:grid-cols-[1.4fr_0.8fr]">
      <article className="rounded-3xl border border-border/70 bg-card p-7 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4"><div><span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">{resource.category}</span><h1 style={{ color: '#000000', opacity: 1 }} className="mt-4 text-4xl font-bold tracking-tight !text-black">{resource.name}</h1></div><span className="rounded-full border border-border px-3 py-1 text-sm">{resource.pricing}</span></div>
        <p className="mt-5 text-lg leading-8 text-black">{resource.description}</p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2"><Info title="Main purpose" value={resource.purpose} /><Info title="Platforms" value={resource.platforms.join(', ')} /><Info title="Pricing details" value={resource.pricingDetails} /><Info title="Privacy requirements" value={resource.privacyRequirements} /><Info title="Accessibility" value={resource.accessibility} /><Info title="Last verified" value={`${resource.verificationDate} · ${resource.verificationStatus}`} /></div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2"><List title="Advantages" items={resource.advantages} /><List title="Limitations" items={resource.limitations} /></div>
        <div className="mt-8 flex flex-wrap gap-3"><Button asChild><a href={resource.officialUrl} target="_blank" rel="noreferrer">Visit official site <ExternalLink /></a></Button><Button variant="outline" asChild><Link to={`/feedback?resource=${resource.id}`}>Share feedback</Link></Button></div>
      </article>
      <aside className="h-fit rounded-3xl border border-slate-200 bg-white p-7 text-black shadow-sm"><ShieldCheck className="h-8 w-8 text-emerald-600" /><h2 className="mt-5 text-xl font-semibold text-black">Verification note</h2><p className="mt-3 text-sm leading-6 text-black">Claims on this page are based on the official product source linked below. Pricing and features can change; check the source before making a decision.</p><a href={resource.sourceUrl} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 hover:text-black">Open verification source <ExternalLink className="h-4 w-4" /></a></aside>
    </div>
  </section>
}

function Info({ title, value }: { title: string; value: string }) { return <div><h2 style={{ color: '#000000', opacity: 1 }} className="text-xs font-semibold uppercase tracking-wide !text-black">{title}</h2><p style={{ color: '#000000', opacity: 1 }} className="mt-1 leading-6 !text-black">{value}</p></div> }
function List({ title, items }: { title: string; items: string[] }) { return <div><h2 className="font-semibold">{title}</h2><ul className="mt-3 space-y-2 text-sm text-black">{items.map((item) => <li key={item} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />{item}</li>)}</ul></div> }
