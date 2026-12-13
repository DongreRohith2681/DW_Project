import { HelpCircle, Target, Palette, Shield, Laptop2, GraduationCap } from 'lucide-react'

export function AboutPage() {
  return (
    <section className="flex-1 bg-background">
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <h1 className="text-3xl font-bold text-foreground mb-8">About MindfulTech</h1>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div>
            <div className="w-12 h-12 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center mb-4">
              <HelpCircle className="h-6 w-6" />
            </div>
            <h2 className="text-xl font-semibold text-foreground mb-3">What Is Digital Wellness?</h2>
            <p className="text-black text-sm leading-relaxed">
              Digital wellness refers to the practice of maintaining a healthy balance between technology use and other aspects of life. It encompasses conscious technology choices, boundaries around digital device usage, and awareness of how digital habits impact mental health, physical wellbeing, productivity, and relationships. For students especially, developing digital wellness habits is crucial for academic success and personal growth.
            </p>
          </div>

          <div>
            <div className="w-12 h-12 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center mb-4">
              <Target className="h-6 w-6" />
            </div>
            <h2 className="text-xl font-semibold text-foreground mb-3">Why It Matters for Students</h2>
            <p className="text-black text-sm leading-relaxed">
              Students today spend significant portions of their day on digital devices for learning, entertainment, and social connection. Research shows that excessive screen time can lead to reduced academic performance, sleep disturbances, increased anxiety, and decreased attention span. MindfulTech helps students recognize these patterns and provides practical tools to develop healthier relationships with technology.
            </p>
          </div>

          <div>
            <div className="w-12 h-12 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center mb-4">
              <GraduationCap className="h-6 w-6" />
            </div>
            <h2 className="text-xl font-semibold text-foreground mb-3">Project Objectives</h2>
            <p className="text-black text-sm leading-relaxed">
              This platform aims to create a centralized, curated resource hub where students can:
            </p>
            <ul className="list-disc list-inside text-sm text-black space-y-1">
              <li>Discover digital wellness tools tailored to their specific needs</li>
              <li>Compare features, pricing, and compatibility across platforms</li>
              <li>Review student survey findings and project design decisions</li>
              <li>Participate in self-assessments to identify areas for improvement</li>
              <li>Contribute student feedback and media submissions</li>
            </ul>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div>
            <div className="w-12 h-12 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center mb-4">
              <Palette className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-3">Resource Selection</h3>
            <p className="text-black text-sm leading-relaxed">
              Resources are selected based on:
            </p>
            <ul className="list-disc list-inside text-sm text-black space-y-1">
              <li>Verified official product information</li>
              <li>Supported platforms and compatibility</li>
              <li>Pricing and free-tier limitations</li>
              <li>Privacy requirements and data practices</li>
              <li>Accessibility features and usability</li>
              <li>User reviews and community feedback</li>
            </ul>
          </div>

          <div>
            <div className="w-12 h-12 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center mb-4">
              <Shield className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-3">Verification Process</h3>
            <p className="text-black text-sm leading-relaxed">
              All resource information is verified against official sources. The date information was last checked is recorded. Where verification is unavailable, this is clearly marked. We never fabricate research findings.
            </p>
          </div>

          <div>
            <div className="w-12 h-12 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center mb-4">
              <Laptop2 className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-3">How Information Is Maintained</h3>
            <p className="text-black text-sm leading-relaxed">
              The resource library is updated quarterly to ensure accuracy. New tools are evaluated based on current market availability. User feedback and suggestions are integrated into the platform. Any changes to pricing, features, or platform support are reflected promptly.
            </p>
          </div>
        </div>

        <div className="border-t border-border/40 pt-12 text-center">
          <h3 className="text-lg font-semibold text-foreground mb-2">Academic Project Notice</h3>
          <p className="text-sm text-black">
            This project was developed as a student digital wellness resource hub. It is intended for educational purposes and should not replace professional advice for digital wellbeing concerns.
          </p>
        </div>
      </div>
    </section>
  )
}