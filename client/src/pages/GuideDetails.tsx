import { Link, useParams } from 'react-router-dom'
import { GUIDES } from './Guides'

interface GuideStep {
  step: number
  title: string
  description: string
  screenshot?: string
  screenshotAlt?: string
  screenshotPlaceholder?: string
}

interface SetupGuide {
  id: string
  title: string
  description: string
  category: string
  introduction: string
  whyUseful: string
  requirements: string[]
  steps: GuideStep[]
  expectedResult: string
  commonProblems: string[]
  troubleshooting: string[]
  estimatedTime: string
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced'
}

export function GuideDetailsPage() {
  const { id } = useParams<{ id: string }>()
  const guide: SetupGuide | undefined = GUIDES.find(g => g.id === id)

  if (!guide) {
    return (
      <section className="flex-1 bg-background">
        <div className="container mx-auto px-4 py-12">
          <div className="text-center py-16">
            <h1 className="text-3xl font-bold text-foreground">Guide Not Found</h1>
            <p className="text-black mt-4">The requested setup guide could not be found.</p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="flex-1 bg-background">
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <nav className="mb-8">
          <Link to="/guides" className="text-sm text-black hover:text-primary-600 flex items-center gap-1">
            ← Back to Guides
          </Link>
        </nav>

        <article className="rounded-xl border border-border/60 bg-background p-8">
          <div className="mb-6">
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded text-[10px] font-semibold text-primary-600 bg-primary-50 border border-primary-100 mb-2">
              {guide.difficulty}
            </span>
            <span className="ml-2 inline-flex items-center gap-1 px-2 py-1 rounded text-[10px] font-semibold text-black bg-muted border border-border/40">
              {guide.estimatedTime}
            </span>
            <h1 className="text-3xl font-bold text-foreground mt-4">{guide.title}</h1>
            <p className="text-black mt-2">{guide.description}</p>
          </div>

          <section className="mb-8">
            <h2 className="text-xl font-semibold text-foreground mb-2">Introduction</h2>
            <p className="text-black leading-relaxed">{guide.introduction}</p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold text-foreground mb-2">Why This Is Useful</h2>
            <p className="text-black leading-relaxed">{guide.whyUseful}</p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold text-foreground mb-3">Requirements</h2>
            <ul className="list-disc list-inside space-y-1 text-black">
              {guide.requirements.map((req: string, i: number) => (
                <li key={i}>{req}</li>
              ))}
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold text-foreground mb-4">Step-by-Step Instructions</h2>
            <div className="space-y-6">
              {guide.steps.map((step: GuideStep) => (
                <div key={step.step} className="rounded-lg border border-border/60 bg-background p-5">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium flex-shrink-0 mt-1">
                      {step.step}
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{step.title}</h3>
                      <p className="text-black mt-1 leading-relaxed">{step.description}</p>
                      {step.screenshot && (
                        <figure className="mt-4 overflow-hidden rounded-lg border border-border/40 bg-muted/50">
                          <img src={step.screenshot} alt={step.screenshotAlt || `${step.title} illustrative screenshot`} className="h-40 w-full object-cover opacity-90" />
                          <figcaption className="p-3 text-xs text-black">{step.screenshotPlaceholder || 'Privacy-safe illustrative screenshot; no personal information.'}</figcaption>
                        </figure>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold text-foreground mb-2">Expected Result</h2>
            <p className="text-black leading-relaxed">{guide.expectedResult}</p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-semibold text-foreground mb-3">Common Problems</h2>
            <ul className="list-disc list-inside space-y-1 text-black mb-4">
              {guide.commonProblems.map((problem: string, i: number) => (
                <li key={i}>{problem}</li>
              ))}
            </ul>

            <h3 className="font-semibold text-foreground mb-2">Troubleshooting</h3>
            <ul className="list-disc list-inside space-y-1 text-black">
              {guide.troubleshooting.map((tip: string, i: number) => (
                <li key={i}>{tip}</li>
              ))}
            </ul>
          </section>

          <div className="mt-8 pt-8 border-t border-border/40">
            <p className="text-sm text-black">
              This guide is for educational purposes. Interface may vary by device manufacturer and OS version.
            </p>
          </div>
        </article>
      </div>
    </section>
  )
}