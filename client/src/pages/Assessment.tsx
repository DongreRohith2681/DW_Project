import { useState } from 'react'
import { FileDown } from 'lucide-react'
import { Button } from '../components/ui/button'
import assessmentBackground from '../assets/assessmentbg.jpg'

const answerOptions = (labels: string[]) => labels.map((label, index) => ({ value: index + 1, label: `${String.fromCharCode(65 + index)}. ${label}` }))

const ASSESSMENT_QUESTIONS = [
  { id: '1', question: 'How many hours do you spend on your digital devices daily?', type: 'multiple-choice', options: answerOptions(['Less than 2 hours', '2–4 hours', '4–6 hours', '6–8 hours', 'More than 8 hours']), description: 'Include study, work, entertainment and social use.' },
  { id: '2', question: 'How frequently do you check your phone without any specific purpose?', type: 'multiple-choice', options: answerOptions(['Rarely', '1–5 times a day', '6–10 times a day', '11–20 times a day', 'More than 20 times a day']), description: 'Think about habitual checking rather than intentional use.' },
  { id: '3', question: 'How often do social media notifications interrupt your work or studies?', type: 'multiple-choice', options: answerOptions(['Never', 'Rarely', 'Sometimes', 'Often', 'Very frequently']), description: 'Consider notifications on all of your devices.' },
  { id: '4', question: 'How much time do you spend on social media platforms daily?', type: 'multiple-choice', options: answerOptions(['Less than 30 minutes', '30 minutes–1 hour', '1–2 hours', '2–4 hours', 'More than 4 hours']), description: 'Use your device screen-time report if you are unsure.' },
  { id: '5', question: 'Do you use your smartphone or other digital devices before going to sleep?', type: 'multiple-choice', options: answerOptions(['Never', 'Rarely', 'Sometimes', 'Often', 'Every night']), description: 'Think about the 30 minutes before you try to sleep.' },
  { id: '6', question: 'How often do you feel distracted by your phone while studying or working?', type: 'multiple-choice', options: answerOptions(['Never', 'Rarely', 'Sometimes', 'Often', 'Almost always']), description: 'Include urges to check, messages and unplanned browsing.' },
  { id: '7', question: 'How frequently do you experience eye strain, headaches, or physical discomfort after using digital devices?', type: 'multiple-choice', options: answerOptions(['Never', 'Rarely', 'Sometimes', 'Often', 'Very frequently']), description: 'This is a self-reflection prompt, not a medical assessment.' },
  { id: '8', question: 'How often do you take breaks during long screen-time sessions?', type: 'multiple-choice', options: answerOptions(['Every 20–30 minutes', 'Every 30–60 minutes', 'Every 1–2 hours', 'Only when I feel tired', 'I rarely take breaks']), description: 'Choose the option closest to your usual routine.' },
  { id: '9', question: 'How well can you control your screen time and avoid unnecessary device usage?', type: 'multiple-choice', options: answerOptions(['Very well', 'Well', 'Moderately', 'Poorly', 'I struggle to control it']), description: 'Choose how confident you feel about setting boundaries.' },
  { id: '10', question: 'Do you use any digital wellness tools to manage your digital habits?', type: 'multiple-choice', options: answerOptions(['Yes, regularly', 'Yes, occasionally', 'Tried them but stopped', 'Know about them but never used them', 'I am not aware of such tools']), description: 'There are no right or wrong answers.' },
]

type ResultCategory = 'excellent' | 'good' | 'fair' | 'needs-improvement'

function getCategoryFromScore(score: number): ResultCategory {
  if (score >= 40) return 'excellent'
  if (score >= 30) return 'good'
  if (score >= 20) return 'fair'
  return 'needs-improvement'
}

function getRecommendations(_score: number, problemAreas: string[]): string[] {
  const recommendations: string[] = []
  if (problemAreas.includes('distractions') || problemAreas.includes('notifications')) {
    recommendations.push('Use website blockers, focus sessions and notification schedules to protect study time')
  }
  if (problemAreas.includes('screen time') || problemAreas.includes('screen control')) {
    recommendations.push('Use screen-time tracking and app limits to make daily device use more intentional')
  }
  if (problemAreas.includes('sleep')) {
    recommendations.push('Set a bedtime routine and move devices away from your bed before sleep')
  }
  if (problemAreas.includes('physical comfort') || problemAreas.includes('breaks')) {
    recommendations.push('Schedule regular screen breaks and adjust your posture, brightness and viewing distance')
  }
  if (problemAreas.includes('tool awareness')) {
    recommendations.push('Explore the resource library to find a digital wellness tool that fits your needs')
  }
  if (recommendations.length === 0) {
    recommendations.push('Continue maintaining healthy digital habits and revisit this assessment periodically')
  }
  return recommendations
}

function renderMultipleChoiceQuestion(question: (typeof ASSESSMENT_QUESTIONS)[0], answers: Record<string, number | string>, setAnswers: React.Dispatch<React.SetStateAction<Record<string, number | string>>>) {
  const answer = answers[question.id]
  if (!question.options) return null

  return (
    <div className="space-y-2">
      {question.options.map((option) => (
        <label key={option.value} className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-800 transition hover:border-emerald-400 hover:bg-emerald-50">
          <input
            type="radio"
            name={`question-${question.id}`}
            value={option.value}
            checked={answer === option.value}
            onChange={(e) => setAnswers(prev => ({ ...prev, [question.id]: Number(e.target.value) }))}
            className="mt-0.5 h-4 w-4 accent-emerald-600"
          />
          <span>{option.label}</span>
        </label>
      ))}
    </div>
  )
}

export function AssessmentPage() {
  const [questionAnswers, setQuestionAnswers] = useState<Record<string, number | string>>({})
  const [completed, setCompleted] = useState(false)
  const [result, setResult] = useState<{
    score: number
    category: ResultCategory
    problemAreas: string[]
    recommendations: string[]
  } | null>(null)
  const [exportModalOpen, setExportModalOpen] = useState(false)
  const [exportName, setExportName] = useState('')
  const [exportId, setExportId] = useState('')

  function calculateResult() {
    let totalScore = 0
    const problemAreas: string[] = []

    ASSESSMENT_QUESTIONS.forEach((question) => {
      const answer = questionAnswers[question.id]
      if (answer === undefined || answer === null) return

      const value = Number(answer)
      const baseScore = 6 - value
      const score = ['8', '9', '10'].includes(question.id) ? 6 - baseScore : baseScore
      totalScore += score
      if (['1', '2', '4'].includes(question.id) && value >= 4) problemAreas.push('screen time')
      if (question.id === '3' && value >= 3) problemAreas.push('notifications')
      if (question.id === '5' && value >= 3) problemAreas.push('sleep')
      if (question.id === '6' && value >= 3) problemAreas.push('distractions')
      if (question.id === '7' && value >= 3) problemAreas.push('physical comfort')
      if (question.id === '8' && value >= 4) problemAreas.push('breaks')
      if (question.id === '9' && value >= 4) problemAreas.push('screen control')
      if (question.id === '10' && value >= 4) problemAreas.push('tool awareness')
    })

    const category = getCategoryFromScore(totalScore)
    const recommendations = getRecommendations(totalScore, problemAreas)

    setResult({
      score: totalScore,
      category,
      problemAreas,
      recommendations,
    })
  }

  function submitAssessment() {
    if (Object.keys(questionAnswers).length < ASSESSMENT_QUESTIONS.length) return
    calculateResult()
    setCompleted(true)
  }

  function exportToCsv() {
    if (!result) return
    const rows: string[] = []
    rows.push(['Digital Wellness Assessment Result'].join(','))
    rows.push(['Date', new Date().toISOString()].join(','))
    rows.push(['Name', exportName || 'Not provided'].join(','))
    rows.push(['ID', exportId || 'Not provided'].join(','))
    rows.push(['Score', `${result.score} / 50`].join(','))
    rows.push(['Category', result.category].join(','))
    rows.push(['Problem Areas', result.problemAreas.join('; ')].join(','))
    rows.push(['Recommendations', result.recommendations.join('; ')].join(','))
    rows.push('')
    rows.push(['Question', 'Answer'].join(','))
    ASSESSMENT_QUESTIONS.forEach((question) => {
      const answerValue = questionAnswers[question.id]
      const answerLabel = question.options?.find((opt) => String(opt.value) === String(answerValue))?.label ?? answerValue
      rows.push([`"${question.question}"`, `"${answerLabel}"`].join(','))
    })
    const csvContent = rows.join('\n')
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.setAttribute('href', url)
    link.setAttribute('download', `mindfultech-assessment-score-${result.score}.csv`)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    setExportModalOpen(false)
    setExportName('')
    setExportId('')
  }

  function openExportModal() {
    setExportModalOpen(true)
  }

  function cancelExportModal() {
    setExportModalOpen(false)
  }

  const scoreDotColor = (score: number) => {
    if (score >= 40) return 'bg-emerald-500'
    if (score >= 30) return 'bg-blue-500'
    if (score >= 20) return 'bg-amber-400'
    return 'bg-red-500'
  }

  const categoryLabel = (cat: ResultCategory) => {
    switch (cat) {
      case 'excellent': return 'Excellent Digital Wellness'
      case 'good': return 'Good Digital Wellness'
      case 'fair': return 'Fair Digital Wellness'
      case 'needs-improvement': return 'Needs Improvement'
    }
  }

  return (
    <section className="relative flex-1 bg-slate-100" style={{ backgroundImage: `linear-gradient(rgba(241,245,249,.28), rgba(241,245,249,.28)), url(${assessmentBackground})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}>
       <div className="container relative mx-auto px-4 py-10">
         <h1 className="text-3xl font-bold text-black mb-6 text-center">
          Digital Wellness Assessment
        </h1>

        {!completed ? (
          <form className="max-w-3xl mx-auto space-y-4" onSubmit={(e) => {
            e.preventDefault()
            submitAssessment()
          }}>
            <div className="text-center mb-8">
              <p className="text-slate-600 text-sm">
                This assessment is for educational purposes only. It is not a medical or psychological diagnosis.
              </p>
            </div>

            {ASSESSMENT_QUESTIONS.map((question) => (
              <div
                key={question.id}
                className="mb-6 rounded-2xl border-2 border-slate-300 bg-white p-6 shadow-sm"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-emerald-100 text-sm font-bold text-emerald-800">
                    {ASSESSMENT_QUESTIONS.indexOf(question) + 1}
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 style={{ color: '#000000', opacity: 1, display: 'block' }} className="mb-2 text-lg font-bold leading-7 !text-black">{question.question}</h3>
                    {question.description && (
                      <p className="mb-4 text-sm leading-6 text-slate-600">{question.description}</p>
                    )}

                    <div className="space-y-3">
                      {renderMultipleChoiceQuestion(question, questionAnswers, setQuestionAnswers)}
                    </div>
                  </div>
                </div>
              </div>
            ))}

             <Button type="submit" className="mt-8 w-full rounded-xl bg-emerald-600 text-white hover:bg-emerald-700">
              Submit Assessment
            </Button>
          </form>
        ) : result ? (
          <div className="max-w-3xl mx-auto text-center py-16">
             <div className="relative mx-auto mb-6 h-32 w-32 rounded-full border-8 border-white bg-slate-200 shadow-lg">
               <div className={`absolute inset-0 rounded-full ${scoreDotColor(result.score)} transition-all`} style={{ clipPath: `inset(${100 - (result.score / 50) * 100}% 0 0 0)` }} />
               <div className="absolute inset-3 flex flex-col items-center justify-center rounded-full bg-white text-center">
                 <span className="text-3xl font-bold text-black">{result.score}</span>
                 <span className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">out of 50</span>
               </div>
             </div>

            <h2 className="text-3xl font-bold text-foreground mb-4">
              {categoryLabel(result.category)}
            </h2>

             <p className="text-2xl font-medium text-muted-foreground mb-2">Score: {result.score} / 50</p>
             <p className="mb-8 text-sm text-muted-foreground">Your score is based on the scoring method below. Higher scores indicate healthier digital habits.</p>

             <div className="mx-auto mb-8 max-w-xl rounded-2xl border border-border/70 bg-muted/30 p-5 text-left">
               <h3 className="text-base font-semibold text-foreground">Scoring method</h3>
               <p className="mt-2 text-sm text-muted-foreground">Each answer is scored from 1 to 5: A = 5, B = 4, C = 3, D = 2, E = 1.</p>
               <p className="mt-2 text-sm text-muted-foreground">Questions 8, 9 and 10 are reverse scored because more frequent breaks, stronger screen-time control and regular wellness-tool use indicate healthier behaviour.</p>
               <div className="mt-4 grid grid-cols-2 gap-2 text-xs font-medium sm:grid-cols-5">
                 {['A = 5', 'B = 4', 'C = 3', 'D = 2', 'E = 1'].map((item) => <span key={item} className="rounded-lg bg-white px-2 py-2 text-center text-foreground shadow-sm">{item}</span>)}
               </div>
             </div>

             <div className="mx-auto mb-8 max-w-xl rounded-2xl border border-border/70 bg-white p-5 text-left">
               <h3 className="text-base font-semibold text-foreground">Wellness levels</h3>
               <div className="mt-3 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2"><span><strong className="text-emerald-700">40–50</strong> Excellent</span><span><strong className="text-blue-700">30–39</strong> Good</span><span><strong className="text-amber-700">20–29</strong> Moderate</span><span><strong className="text-red-700">10–19</strong> Needs Improvement</span></div>
             </div>

             <div className="mb-6">
               <h3 className="text-lg font-semibold text-foreground mb-3">Problem Areas Identified</h3>
              <div className="grid grid-cols-2 gap-2">
                {result.problemAreas.map((area, i) => (
                  <span key={i} className="px-3 py-1 rounded text-[10px] font-medium text-white bg-primary-600">
                    {area.replace(/\w+/g, (w) => w.charAt(0).toUpperCase() + w.slice(1))}
                  </span>
                ))}
              </div>
            </div>

            <h3 className="text-lg font-semibold text-foreground mb-4">Personalized Recommendations</h3>
            <ul className="text-left max-w-md mx-auto space-y-3">
              {result.recommendations.map((rec, i) => (
                <li key={i} className="pl-4 border-l-4 border-primary-500">
                  <p className="text-sm text-foreground line-clamp-2">{rec}</p>
                </li>
              ))}
            </ul>

            <div className="mt-8 pt-8 border-t border-border/60">
              <p className="text-sm text-muted-foreground">
                Remember: This assessment is an educational self-evaluation tool, not a medical or psychological diagnosis. For concerns about digital wellbeing, consult with a healthcare professional or counselor.
              </p>
            </div>

            <div className="mt-2 flex flex-wrap justify-center gap-3">
              <Button variant="outline" size="lg" onClick={openExportModal}>
                <FileDown className="h-4 w-4 mr-2" /> Export to Excel (CSV)
              </Button>
              <Button variant="outline" size="lg" onClick={() => setCompleted(false)}>
                Retake Assessment
              </Button>
            </div>

            {exportModalOpen && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                <div className="bg-white rounded-2xl p-6 shadow-xl max-w-md w-full border border-border/60">
                  <h3 className="text-lg font-bold text-black mb-4">Export Results</h3>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-medium text-black mb-1">Name</label>
                      <input
                        type="text"
                        value={exportName}
                        onChange={(e) => setExportName(e.target.value)}
                        className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm shadow-sm focus-visible:ring-2 focus-visible:ring-emerald-500 outline-none placeholder:text-slate-400"
                        placeholder="Enter your name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-black mb-1">Student ID</label>
                      <input
                        type="text"
                        value={exportId}
                        onChange={(e) => setExportId(e.target.value)}
                        className="w-full rounded-xl border border-border bg-background px-3 py-2 text-sm shadow-sm focus-visible:ring-2 focus-visible:ring-emerald-500 outline-none placeholder:text-slate-400"
                        placeholder="Enter your student ID"
                      />
                    </div>
                  </div>
                  <div className="mt-6 flex gap-3 justify-end">
                    <Button variant="outline" onClick={cancelExportModal} className="text-black border-black">
                      Cancel
                    </Button>
                    <Button variant="default" onClick={exportToCsv} className="bg-emerald-600 text-white hover:bg-emerald-700">
                      Download CSV
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : null}
      </div>
    </section>
  )
}