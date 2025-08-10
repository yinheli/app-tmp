'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  Heart,
  Users,
  Building,
  Briefcase,
  ArrowRight,
  Mail
} from 'lucide-react'

interface SupportOption {
  id: string
  title: string
  description: string
  icon: React.ReactNode
  action: string
  actionUrl: string
  color: string
}

const supportOptions: SupportOption[] = [
  {
    id: '1',
    title: 'Поширення інформації',
    description: 'Розкажіть друзям та родині про наші проекти відбудови.',
    icon: <Heart className="w-8 h-8" />,
    action: 'Поділитися',
    actionUrl: 'mailto:info@blueyellow.pp.ua?subject=Spread%20the%20Word%20-%20Partnership%20Inquiry',
    color: 'bg-red-500'
  },
  {
    id: '2',
    title: 'Волонтерство',
    description: 'Приєднайтеся до наших команд та допоможіть безпосередньо.',
    icon: <Users className="w-8 h-8" />,
    action: 'Стати волонтером',
    actionUrl: 'mailto:info@blueyellow.pp.ua?subject=Volunteer%20Programs%20-%20Application',
    color: 'bg-blue-500'
  },
  {
    id: '3',
    title: 'Корпоративне партнерство',
    description: 'Компанії можуть підтримати проекти та отримати соціальний вплив.',
    icon: <Building className="w-8 h-8" />,
    action: 'Стати партнером',
    actionUrl: 'mailto:info@blueyellow.pp.ua?subject=Corporate%20Partnership%20-%20Collaboration%20Inquiry',
    color: 'bg-green-500'
  },
  {
    id: '4',
    title: 'Професійні послуги',
    description: 'Надайте свою експертизу у будівництві, архітектурі чи медицині.',
    icon: <Briefcase className="w-8 h-8" />,
    action: 'Запропонувати послуги',
    actionUrl: 'mailto:info@blueyellow.pp.ua?subject=Professional%20Services%20-%20Expertise%20Offer',
    color: 'bg-purple-500'
  }
]

export function SupportSection() {
  return (
    <section id="support" className="py-16 lg:py-24 bg-ukraine-light">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-ukraine-gold-500 rounded-2xl mb-6">
            <img
              src="https://ext.same-assets.com/2727318013/3464354346.svg"
              alt="Support icon"
              className="w-8 h-8 filter brightness-0"
            />
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-ukraine-blue-900 mb-4">
            Як ви можете допомогти
          </h2>
          <p className="text-lg text-ukraine-gray-100 max-w-3xl mx-auto">
            Існує багато способів підтримати відбудову України. Знайдіть той, що підходить саме вам.
          </p>
        </div>

        {/* Support Options Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {supportOptions.map((option, index) => (
            <Card
              key={option.id}
              className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-0 bg-white overflow-hidden"
            >
              <CardContent className="p-6 text-center">
                {/* Icon */}
                <div className={`inline-flex items-center justify-center w-16 h-16 ${option.color} text-white rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {option.icon}
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-ukraine-blue-900 mb-3">
                  {option.title}
                </h3>

                {/* Description */}
                <p className="text-ukraine-gray-100 mb-6 leading-relaxed">
                  {option.description}
                </p>

                {/* Action Button */}
                <Button
                  asChild
                  className="w-full bg-ukraine-blue-900 hover:bg-ukraine-blue-800 text-white"
                >
                  <a
                    href={option.actionUrl}
                    className="flex items-center justify-center"
                  >
                    <Mail className="w-4 h-4 mr-2" />
                    {option.action}
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Featured Call-to-Action */}
        <div className="bg-gradient-to-r from-ukraine-blue-900 to-ukraine-blue-800 rounded-2xl p-8 lg:p-12 text-white text-center">
          <h3 className="text-2xl lg:text-3xl font-bold mb-4">
            Готові зробити різницю?
          </h3>
          <p className="text-ukraine-blue-200 mb-8 max-w-2xl mx-auto text-lg">
            Приєднайтеся до тисяч людей, які вже допомагають відбудовувати Україну сильнішою ніж раніше.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-ukraine-gold-500 hover:bg-ukraine-gold-600 text-ukraine-blue-900 px-8 py-3"
              asChild
            >
              <a href="mailto:info@blueyellow.pp.ua?subject=Volunteer%20Programs%20-%20Application">
                Почати зараз
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10 px-8 py-3"
            >
              Дізнатися більше
            </Button>
          </div>
        </div>

        {/* Impact Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          <div className="text-center">
            <div className="text-4xl font-bold text-ukraine-blue-900 mb-2">
              5,000+
            </div>
            <p className="text-ukraine-gray-100">
              Активних волонтерів
            </p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-ukraine-blue-900 mb-2">
              150+
            </div>
            <p className="text-ukraine-gray-100">
              Корпоративних партнерів
            </p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-ukraine-blue-900 mb-2">
              $12M+
            </div>
            <p className="text-ukraine-gray-100">
              Залучено коштів
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
