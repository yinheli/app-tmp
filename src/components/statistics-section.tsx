'use client'

import { useEffect, useState } from 'react'
import { TrendingUp } from 'lucide-react'

interface StatItem {
  icon: string
  value: string
  label: string
  change: string
  trend: 'up' | 'down'
}

const statistics: StatItem[] = [
  {
    icon: 'https://ext.same-assets.com/2727318013/1007153267.svg',
    value: '2,847',
    label: 'Завершені проекти',
    change: '+23%',
    trend: 'up'
  },
  {
    icon: 'https://ext.same-assets.com/2727318013/4288459853.svg',
    value: '156,000',
    label: 'Людей отримали допомогу',
    change: '+15%',
    trend: 'up'
  },
  {
    icon: 'https://ext.same-assets.com/2727318013/1804410430.svg',
    value: '89%',
    label: 'Успішність проектів',
    change: '+8%',
    trend: 'up'
  },
  {
    icon: 'https://ext.same-assets.com/2727318013/3726704096.svg',
    value: '45,000',
    label: 'Відновлені домівки',
    change: '+31%',
    trend: 'up'
  }
]

export function StatisticsSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 }
    )

    const section = document.getElementById('statistics-section')
    if (section) {
      observer.observe(section)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="statistics-section"
      className="py-16 lg:py-24 bg-white"
    >
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-ukraine-blue-900 mb-4">
            Наші досягнення
          </h2>
          <p className="text-lg text-ukraine-gray-100 max-w-2xl mx-auto">
            Цифри, які відображають наш прогрес у відбудові та відновленні України.
          </p>
        </div>

        {/* Statistics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {statistics.map((stat, index) => (
            <div
              key={index}
              className={`text-center p-6 rounded-2xl bg-gradient-to-br from-ukraine-blue-50 to-white border border-ukraine-blue-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 ${
                isVisible ? 'animate-fade-in' : 'opacity-0'
              }`}
              style={{
                animationDelay: `${index * 0.2}s`
              }}
            >
              {/* Icon */}
              <div className="w-16 h-16 mx-auto mb-4 p-3 bg-ukraine-blue-900 rounded-2xl">
                <img
                  src={stat.icon}
                  alt=""
                  className="w-full h-full object-contain filter brightness-0 invert"
                />
              </div>

              {/* Value */}
              <div className="mb-2">
                <span className="text-3xl lg:text-4xl font-bold text-ukraine-blue-900">
                  {stat.value}
                </span>
              </div>

              {/* Label */}
              <h3 className="text-sm lg:text-base font-medium text-ukraine-gray-100 mb-3">
                {stat.label}
              </h3>

              {/* Change Indicator */}
              <div className="flex items-center justify-center space-x-1">
                <TrendingUp className="w-4 h-4 text-green-500" />
                <span className="text-sm font-semibold text-green-600">
                  {stat.change}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-ukraine-gray-100 mb-4">
            Дізнайтеся більше про наші проекти та їх вплив
          </p>
          <button className="text-ukraine-blue-700 hover:text-ukraine-blue-900 font-semibold underline underline-offset-4 transition-colors duration-200">
            Переглянути детальну статистику →
          </button>
        </div>
      </div>
    </section>
  )
}
