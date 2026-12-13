import { useState } from 'react'
import { resourcesData } from '../data/resources'
import { Check, ChevronRight } from 'lucide-react'
import type { Resource } from '../types'

const COMPARISON_FIELDS = [
  { key: 'name', label: 'Name' },
  { key: 'category', label: 'Category' },
  { key: 'purpose', label: 'Purpose' },
  { key: 'platforms', label: 'Platforms' },
  { key: 'pricing', label: 'Pricing' },
  { key: 'isOpenSource', label: 'Open Source' },
  { key: 'privacyRequirements', label: 'Privacy' },
  { key: 'accessibility', label: 'Accessibility' },
  { key: 'advantages', label: 'Advantages' },
  { key: 'limitations', label: 'Limitations' },
  { key: 'officialUrl', label: 'Official Link' },
] as const

type ComparisonField = typeof COMPARISON_FIELDS[number]['key']

export function ComparePage() {
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('table')

  const selectedResources = resourcesData.filter(r => selectedIds.includes(r.id))

  const toggleSelect = (id: string) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])
  }

  const getValue = (resource: Resource, field: ComparisonField): string => {
    switch (field) {
      case 'name': return resource.name
      case 'category': return resource.category
      case 'purpose': return resource.purpose
      case 'platforms': return resource.platforms.join(', ')
      case 'pricing': return `${resource.pricing}${resource.pricingDetails ? ` - ${resource.pricingDetails}` : ''}`
      case 'isOpenSource': return resource.isOpenSource ? 'Yes' : 'No'
      case 'privacyRequirements': return resource.privacyRequirements
      case 'accessibility': return resource.accessibility
      case 'advantages': return resource.advantages.join('; ')
      case 'limitations': return resource.limitations.join('; ')
      case 'officialUrl': return resource.officialUrl
      default: return ''
    }
  }

  return (
    <section className="flex-1 bg-gray-500">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-black mb-2">Compare Tools</h1>
          <p className="text-black">Select up to 4 resources to compare side by side.</p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <div className="rounded-xl border border-border/60 bg-white p-6 sticky top-6">
              <h3 className="text-sm font-semibold text-black mb-4 flex items-center gap-2">
                Available Resources
              </h3>
              <p className="text-xs text-black mb-4">
                Selected: {selectedIds.length}/4
              </p>
              <div className="space-y-2 max-h-[60vh] overflow-y-auto">
                {resourcesData.map(resource => (
                  <label
                    key={resource.id}
                    className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors ${
                      selectedIds.includes(resource.id)
                        ? 'bg-primary-50 border border-primary-200'
                        : 'hover:bg-accent'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={selectedIds.includes(resource.id)}
                      onChange={() => {
                        if (selectedIds.includes(resource.id)) {
                          toggleSelect(resource.id)
                        } else if (selectedIds.length < 4) {
                          toggleSelect(resource.id)
                        }
                      }}
                      disabled={!selectedIds.includes(resource.id) && selectedIds.length >= 4}
                      className="w-4 h-4 text-primary-600 rounded"
                    />
                    <div className="flex-1 min-w-0">
                      <div style={{ color: '#000000', opacity: 1 }} className="font-medium text-sm !text-black truncate">{resource.name}</div>
                      <div className="text-xs text-black">{resource.category}</div>
                    </div>
                  </label>
                ))}
              </div>
              {selectedIds.length > 0 && (
                <button
                  onClick={() => setSelectedIds([])}
                  className="mt-4 w-full text-sm text-black hover:text-black"
                >
                  Clear all
                </button>
              )}
            </div>
          </div>

          <div className="lg:col-span-3">
            {selectedResources.length === 0 ? (
              <div className="rounded-xl border border-border/60 bg-white p-12 text-center">
                <ChevronRight className="h-12 w-12 mx-auto text-black/50 mb-4" />
                <h3 className="text-lg font-medium text-black mb-2">Select resources to compare</h3>
                <p className="text-black">Choose up to 4 tools from the sidebar to see a side-by-side comparison.</p>
              </div>
            ) : (
              <div className="rounded-xl border border-border/60 bg-white overflow-hidden">
                <div className="flex items-center justify-between border-b border-border/60 p-4">
                  <h3 className="font-semibold text-black">Comparison ({selectedResources.length})</h3>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setViewMode('cards')}
                      className={`px-3 py-1 text-sm rounded ${viewMode === 'cards' ? 'bg-primary text-primary-foreground' : 'text-black hover:text-black'}`}
                    >
                      Cards
                    </button>
                    <button
                      onClick={() => setViewMode('table')}
                      className={`px-3 py-1 text-sm rounded ${viewMode === 'table' ? 'bg-primary text-primary-foreground' : 'text-black hover:text-black'}`}
                    >
                      Table
                    </button>
                  </div>
                </div>

                {viewMode === 'table' ? (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-border/60">
                          <th className="text-left p-4 font-medium text-black w-48">Property</th>
                          {selectedResources.map(r => (
                            <th key={r.id} className="text-left p-4 font-medium text-black text-center">
                              {r.name}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {COMPARISON_FIELDS.map(field => (
                          <tr key={field.key} className="border-b border-border/40">
                            <td className="p-4 font-medium text-black w-48">{field.label}</td>
                            {selectedResources.map(r => (
                              <td key={r.id} className="p-4 text-sm text-black text-center">
                                {field.key === 'isOpenSource' ? (
                                  r.isOpenSource ? (
                                    <Check className="h-4 w-4 text-green-600 mx-auto" />
                                  ) : (
                                    <span className="text-black">No</span>
                                  )
                                ) : field.key === 'officialUrl' ? (
                                  <a href={r.officialUrl} target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline">
                                    View
                                  </a>
                                ) : (
                                  getValue(r, field.key as ComparisonField)
                                )}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
                    {selectedResources.map(resource => (
                      <div key={resource.id} className="rounded-lg border border-border/60 bg-white/50 p-4">
                        <h4 style={{ color: '#000000', opacity: 1 }} className="font-semibold !text-black mb-4 pb-2 border-b border-border/40">{resource.name}</h4>
                        <div className="space-y-3 text-sm">
                          {COMPARISON_FIELDS.slice(1).map(field => (
                            <div key={field.key}>
                              <span className="text-black font-medium">{field.label}:</span>
                              <div className="text-black mt-1">
                                {field.key === 'isOpenSource' ? (
                                  resource.isOpenSource ? 'Yes' : 'No'
                                ) : field.key === 'officialUrl' ? (
                                  <a href={resource.officialUrl} target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline">
                                    Official Website
                                  </a>
                                ) : (
                                  getValue(resource, field.key as ComparisonField)
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}