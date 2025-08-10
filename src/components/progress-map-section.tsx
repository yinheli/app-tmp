'use client'

import { useState } from 'react'
import { Progress } from '@/components/ui/progress'

interface Region {
  name: string
  projects: number
  progress: number
  color: string
}

const regions: Region[] = [
  { name: 'Kyiv', projects: 47, progress: 85, color: 'bg-ukraine-blue-600' },
  { name: 'Kharkiv', projects: 34, progress: 62, color: 'bg-ukraine-blue-500' },
  { name: 'Lviv', projects: 28, progress: 91, color: 'bg-ukraine-blue-700' },
  { name: 'Dnipro', projects: 41, progress: 74, color: 'bg-ukraine-blue-600' },
  { name: 'Chernihiv', projects: 22, progress: 88, color: 'bg-ukraine-blue-700' },
  { name: 'Poltava', projects: 19, progress: 56, color: 'bg-ukraine-blue-500' }
]

export function ProgressMapSection() {
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null)

  const totalProgress = regions.reduce((acc, region) => acc + region.progress, 0) / regions.length

  return (
    <section id="progress" className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-ukraine-blue-900 mb-4">
            Карта прогресу
          </h2>
          <p className="text-lg text-ukraine-gray-100 max-w-3xl mx-auto">
            Відстежуйте прогрес відбудови в різних регіонах України та дізнавайтесь про локальні ініціативи.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Map Visualization */}
          <div className="relative">
            <div className="aspect-square max-w-md mx-auto relative">
              {/* Ukraine Map Background */}
              <div className="w-full h-full bg-gradient-to-br from-ukraine-blue-100 to-ukraine-blue-200 rounded-2xl p-8 relative overflow-hidden">
                <img
                  src="https://ext.same-assets.com/2727318013/3560908259.jpeg"
                  alt="Ukraine map"
                  className="w-full h-full object-contain opacity-80"
                />

                {/* Interactive Region Dots */}
                <div className="absolute top-1/4 left-1/3">
                  <button
                    className="w-4 h-4 bg-ukraine-blue-600 rounded-full hover:scale-125 transition-transform duration-200 border-2 border-white shadow-lg"
                    onMouseEnter={() => setSelectedRegion('Kyiv')}
                    onMouseLeave={() => setSelectedRegion(null)}
                  />
                  {selectedRegion === 'Kyiv' && (
                    <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-ukraine-blue-900 text-white px-2 py-1 rounded text-xs whitespace-nowrap">
                      Kyiv - 85%
                    </div>
                  )}
                </div>

                <div className="absolute top-1/5 right-1/4">
                  <button
                    className="w-4 h-4 bg-ukraine-blue-500 rounded-full hover:scale-125 transition-transform duration-200 border-2 border-white shadow-lg"
                    onMouseEnter={() => setSelectedRegion('Kharkiv')}
                    onMouseLeave={() => setSelectedRegion(null)}
                  />
                  {selectedRegion === 'Kharkiv' && (
                    <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-ukraine-blue-900 text-white px-2 py-1 rounded text-xs whitespace-nowrap">
                      Kharkiv - 62%
                    </div>
                  )}
                </div>

                <div className="absolute top-1/3 left-1/6">
                  <button
                    className="w-4 h-4 bg-ukraine-blue-700 rounded-full hover:scale-125 transition-transform duration-200 border-2 border-white shadow-lg"
                    onMouseEnter={() => setSelectedRegion('Lviv')}
                    onMouseLeave={() => setSelectedRegion(null)}
                  />
                  {selectedRegion === 'Lviv' && (
                    <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-ukraine-blue-900 text-white px-2 py-1 rounded text-xs whitespace-nowrap">
                      Lviv - 91%
                    </div>
                  )}
                </div>

                <div className="absolute bottom-1/3 right-1/3">
                  <button
                    className="w-4 h-4 bg-ukraine-blue-600 rounded-full hover:scale-125 transition-transform duration-200 border-2 border-white shadow-lg"
                    onMouseEnter={() => setSelectedRegion('Dnipro')}
                    onMouseLeave={() => setSelectedRegion(null)}
                  />
                  {selectedRegion === 'Dnipro' && (
                    <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-ukraine-blue-900 text-white px-2 py-1 rounded text-xs whitespace-nowrap">
                      Dnipro - 74%
                    </div>
                  )}
                </div>
              </div>

              {/* Overall Progress Circle */}
              <div className="absolute -bottom-4 -right-4 bg-ukraine-gold-500 text-ukraine-blue-900 w-20 h-20 rounded-full flex items-center justify-center font-bold text-lg shadow-xl">
                {Math.round(totalProgress)}%
              </div>
            </div>
          </div>

          {/* Regional Statistics */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-ukraine-blue-900 mb-6">
              Прогрес по регіонах
            </h3>

            {regions.map((region, index) => (
              <div
                key={region.name}
                className="bg-ukraine-blue-50 rounded-lg p-4 hover:bg-ukraine-blue-100 transition-colors duration-200 cursor-pointer"
                onMouseEnter={() => setSelectedRegion(region.name)}
                onMouseLeave={() => setSelectedRegion(null)}
              >
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-semibold text-ukraine-blue-900">
                    {region.name}
                  </h4>
                  <div className="text-right">
                    <span className="text-sm text-ukraine-gray-100">
                      {region.projects} проектів
                    </span>
                    <div className="text-lg font-bold text-ukraine-blue-900">
                      {region.progress}%
                    </div>
                  </div>
                </div>
                <Progress
                  value={region.progress}
                  className="h-2 bg-ukraine-blue-200"
                />
              </div>
            ))}

            {/* Overall Stats */}
            <div className="mt-8 p-6 bg-ukraine-blue-900 text-white rounded-2xl">
              <h4 className="text-xl font-bold mb-2">Загальний прогрес</h4>
              <div className="text-3xl font-bold text-ukraine-gold-400 mb-2">
                {Math.round(totalProgress)}%
              </div>
              <p className="text-ukraine-blue-200">
                По всій території України
              </p>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-12 text-center">
          <p className="text-ukraine-gray-100 mb-4">
            Дізнайтеся більше про конкретні проекти у вашому регіоні
          </p>
          <button className="text-ukraine-blue-700 hover:text-ukraine-blue-900 font-semibold underline underline-offset-4 transition-colors duration-200">
            Знайти проекти поблизу →
          </button>
        </div>
      </div>
    </section>
  )
}
