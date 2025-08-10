'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Star, Quote } from 'lucide-react'

interface Testimonial {
  id: string
  name: string
  location: string
  avatar: string
  quote: string
  rating: number
}

const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Maria Petrenko',
    location: 'Chernihiv',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b4c0?w=150&h=150&fit=crop&crop=face',
    quote: 'Завдяки цій організації, наша школа отримала нове життя. Діти тепер мають сучасні класи та безпечне середовище для навчання.',
    rating: 5
  },
  {
    id: '2',
    name: 'Oleksandr Kovalenko',
    location: 'Kharkiv',
    avatar: 'https://ext.same-assets.com/2727318013/2519422682.jpeg',
    quote: 'Лікарня була повністю відновлена. Тепер ми можемо надавати якісну медичну допомогу всій громаді.',
    rating: 5
  },
  {
    id: '3',
    name: 'Oksana Shevchenko',
    location: 'Lviv',
    avatar: 'https://ext.same-assets.com/2727318013/215496293.jpeg',
    quote: 'Наш житловий комплекс став не лише красивішим, але й енергоефективнішим. Дякуємо за турботу про наше майбутнє.',
    rating: 5
  }
]

const StarRating = ({ rating }: { rating: number }) => {
  return (
    <div className="flex space-x-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`w-4 h-4 ${
            star <= rating
              ? 'text-ukraine-gold-500 fill-current'
              : 'text-gray-300'
          }`}
        />
      ))}
    </div>
  )
}

export function TestimonialsSection() {
  return (
    <section className="py-16 lg:py-24 bg-ukraine-blue-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 border border-ukraine-gold-400 rounded-full"></div>
        <div className="absolute bottom-20 right-20 w-24 h-24 border border-ukraine-gold-400 rounded-full"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 border border-ukraine-gold-400 rounded-full"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Історії успіху
          </h2>
          <p className="text-lg text-ukraine-blue-200 max-w-3xl mx-auto">
            Чуйте від людей, чиє життя змінилося завдяки нашим проектам відбудови та відновлення.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {testimonials.map((testimonial, index) => (
            <Card
              key={testimonial.id}
              className="bg-white/10 backdrop-blur-sm border-ukraine-blue-700 hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2"
            >
              <CardContent className="p-6">
                {/* Quote Icon */}
                <div className="mb-4">
                  <Quote className="w-8 h-8 text-ukraine-gold-400" />
                </div>

                {/* Quote Text */}
                <blockquote className="text-white/90 mb-6 leading-relaxed">
                  "{testimonial.quote}"
                </blockquote>

                {/* Rating */}
                <div className="mb-4">
                  <StarRating rating={testimonial.rating} />
                </div>

                {/* Author Info */}
                <div className="flex items-center space-x-3">
                  <Avatar className="w-12 h-12 border-2 border-ukraine-gold-400">
                    <AvatarImage
                      src={testimonial.avatar}
                      alt={testimonial.name}
                    />
                    <AvatarFallback className="bg-ukraine-gold-500 text-ukraine-blue-900 font-semibold">
                      {testimonial.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-semibold text-white">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-ukraine-blue-300">
                      {testimonial.location}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Community Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          <div className="text-center">
            <div className="text-4xl font-bold text-ukraine-gold-400 mb-2">
              1,200+
            </div>
            <p className="text-ukraine-blue-200">
              Відгуків від благодійників
            </p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-ukraine-gold-400 mb-2">
              4.9/5
            </div>
            <p className="text-ukraine-blue-200">
              Середній рейтинг задоволеності
            </p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-ukraine-gold-400 mb-2">
              98%
            </div>
            <p className="text-ukraine-blue-200">
              Рекомендують нашу роботу
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <h3 className="text-xl font-semibold mb-4">
            Хочете поділитися своєю історією?
          </h3>
          <p className="text-ukraine-blue-200 mb-6">
            Розкажіть нам, як наші проекти вплинули на ваше життя та громаду.
          </p>
          <button className="bg-ukraine-gold-500 hover:bg-ukraine-gold-600 text-ukraine-blue-900 px-8 py-3 rounded-lg font-semibold transition-colors duration-200">
            Поділитися історією
          </button>
        </div>
      </div>
    </section>
  )
}
