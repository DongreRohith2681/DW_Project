import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, Filter, Layers, DollarSign, Share2, ExternalLink } from 'lucide-react'
import { resourcesData } from '../data/resources'
import type { Resource } from '../types'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import { Select } from '../components/ui/select'
import type { SelectOption } from '../components/ui/select'

const CATEGORIES = [
  'Screen Time Management',
  'Focus and Productivity',
  'Notification Management',
  'Sleep and Bedtime Routines',
  'Privacy and Digital Safety',
]

const PLATFORMS = [
  'iOS', 'Android', 'Windows', 'macOS', 'Linux',
  'Chrome', 'Firefox', 'Safari', 'Edge', 'Web',
]

const PRICING_OPTIONS: SelectOption[] = [
  { value: 'Free', label: 'Free' },
  { value: 'Freemium', label: 'Freemium' },
  { value: 'Paid', label: 'Paid' },
  { value: 'Open Source', label: 'Open Source' },
]

const PLATFORM_OPTIONS: SelectOption[] = PLATFORMS.map(p => ({ value: p, label: p }))

export function ResourcesPage() {
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('')
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([])
  const [selectedPricing, setSelectedPricing] = useState<string[]>([])

  const filteredResources = useMemo(() => {
    return resourcesData.filter((resource) => {
      const matchesSearch = resource.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        resource.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        resource.category.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesCategory = !selectedCategory || resource.category === selectedCategory
      const matchesPlatform = selectedPlatforms.length === 0 ||
        selectedPlatforms.some(p => resource.platforms.includes(p as Resource['platforms'][number]))
      const matchesPricing = selectedPricing.length === 0 ||
        selectedPricing.includes(resource.pricing)

      return matchesSearch && matchesCategory && matchesPlatform && matchesPricing
    })
  }, [searchTerm, selectedCategory, selectedPlatforms, selectedPricing])

  const handleResourceClick = (resource: Resource) => {
    navigate(`/resources/${resource.id}`)
  }

  return (
    <section className="flex-1 bg-gray-500">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-black">Resource Explorer</h1>
            <p className="text-black">Discover, compare and choose digital wellness tools.</p>
          </div>
          <div className="flex gap-4 mt-4 lg:mt-0">
            <Button variant="outline" size="sm" onClick={() => setSelectedCategory('')}>
              Clear Filters
            </Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <div className="rounded-xl border border-border/60 bg-white p-6 sticky top-6">
              <h3 className="text-sm font-semibold text-black mb-4 flex items-center gap-2">
                <Search className="h-4 w-4" /> Search
              </h3>
              <Input
                placeholder="Search tools..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="mb-6"
              />

              <h3 className="text-sm font-semibold text-black mb-3 flex items-center gap-2">
                <Filter className="h-4 w-4" /> Category
              </h3>
              <div className="space-y-2 mb-6">
                {CATEGORIES.map(cat => (
                  <label key={cat} className="flex items-center gap-2 cursor-pointer text-sm">
                    <input
                      type="radio"
                      name="category"
                      checked={selectedCategory === cat}
                      onChange={() => setSelectedCategory(selectedCategory === cat ? '' : cat)}
                      className="w-4 h-4 text-primary-600"
                    />
                    <span className={cn(selectedCategory === cat ? 'text-primary-600 font-medium' : 'text-black')}>{cat}</span>
                  </label>
                ))}
              </div>

              <h3 className="text-sm font-semibold text-black mb-3 flex items-center gap-2">
                <Layers className="h-4 w-4" /> Platforms
              </h3>
              <div className="space-y-1 mb-6">
                {PLATFORM_OPTIONS.map(opt => (
                  <label key={opt.value} className="flex items-center gap-2 cursor-pointer text-sm">
                    <input
                      type="checkbox"
                      checked={selectedPlatforms.includes(opt.value)}
                      onChange={(e) => {
                        if (e.target.checked) setSelectedPlatforms([...selectedPlatforms, opt.value])
                        else setSelectedPlatforms(selectedPlatforms.filter(p => p !== opt.value))
                      }}
                      className="w-4 h-4 text-primary-600 rounded"
                    />
                    <span className="text-black">{opt.label}</span>
                  </label>
                ))}
              </div>

              <h3 className="text-sm font-semibold text-black mb-3 flex items-center gap-2">
                <DollarSign className="h-4 w-4" /> Pricing
              </h3>
              <Select
                options={PRICING_OPTIONS}
                value={selectedPricing[0] || ''}
                onValueChange={(v) => setSelectedPricing(v ? [v] : [])}
                placeholder="Select pricing"
              />
            </div>
          </div>

          {/* Resources Grid */}
          <div className="lg:col-span-3">
            <div className="flex justify-between items-center mb-6">
              <span className="text-sm text-black">
                {filteredResources.length} resource{filteredResources.length !== 1 ? 's' : ''} found
              </span>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredResources.length === 0 ? (
                <div className="col-span-3 py-16 text-center">
                  <p className="text-black">No resources match your filters.</p>
                </div>
              ) : (
                filteredResources.map((resource) => (
                  <div
                    key={resource.id}
                    className="rounded-xl border border-border/60 bg-white p-5 hover:shadow-md transition-all cursor-pointer group"
                    onClick={() => handleResourceClick(resource)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === 'Enter' && handleResourceClick(resource)}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <span className="w-8 h-8 rounded-lg bg-primary-100 flex items-center justify-center text-primary-600 font-medium">
                          {resource.name.charAt(0)}
                        </span>
                        <div>
                          <h3 style={{ color: '#000000', opacity: 1 }} className="font-semibold !text-black">{resource.name}</h3>
                          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${getPricingColor(resource.pricing)}`}>
                            {resource.pricing}
                          </span>
                        </div>
                      </div>
                      <ExternalLink className="h-4 w-4 text-black opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <p className="text-sm text-black mb-4 line-clamp-2">{resource.description}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {resource.platforms.slice(0, 3).map(p => (
                        <span key={p} className="px-2 py-1 rounded text-[10px] font-medium text-black border border-border/40 bg-white/50">
                          {p}
                        </span>
                      ))}
                    </div>
                    <a
                      href={resource.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-primary-600 flex items-center gap-1 hover:underline"
                    >
                      Official site <Share2 className="h-3 w-3" />
                    </a>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function getPricingColor(pricing: string): string {
  switch (pricing) {
    case 'Free': return 'text-green-700 bg-green-50 border border-green-100'
    case 'Freemium': return 'text-blue-700 bg-blue-50 border border-blue-100'
    case 'Paid': return 'text-orange-700 bg-orange-50 border border-orange-100'
    case 'Open Source': return 'text-purple-700 bg-purple-50 border border-purple-100'
    default: return 'text-black bg-muted border border-border/40'
  }
}

import { cn } from '../lib/utils'