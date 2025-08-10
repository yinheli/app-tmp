'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Calendar, ArrowRight, Clock } from 'lucide-react'

interface NewsArticle {
  id: string
  title: string
  excerpt: string
  image: string
  date: string
  readTime: string
  category: string
}

const newsArticles: NewsArticle[] = [
  {
    id: '1',
    title: 'Завершено відбудову лікарні в Харкові',
    excerpt: 'Медичний центр тепер може надавати допомогу більш ніж 50 000 пацієнтів щороку.',
    image: 'https://ext.same-assets.com/2727318013/713009153.jpeg',
    date: 'November 15, 2024',
    readTime: '3 хв',
    category: 'Проекти'
  },
  {
    id: '2',
    title: '340 сімей отримали нові домівки',
    excerpt: 'Житловий комплекс у Львові офіційно відкрито після масштабної реконструкції.',
    image: 'https://ext.same-assets.com/2727318013/3462835748.jpeg',
    date: 'November 12, 2024',
    readTime: '4 хв',
    category: 'Новини'
  },
  {
    id: '3',
    title: 'Запуск нової програми освіти',
    excerpt: 'Інноваційна програма професійного розвитку для молоді у відбудованих регіонах.',
    image: 'https://ext.same-assets.com/2727318013/3996149557.jpeg',
    date: 'November 8, 2024',
    readTime: '5 хв',
    category: 'Освіта'
  }
]

const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  const day = date.getDate()
  const month = date.toLocaleString('uk-UA', { month: 'long' })
  const year = date.getFullYear()
  return `${day} ${month}, ${year}`
}

export function NewsSection() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-ukraine-blue-900 mb-4">
            Останні новини
          </h2>
          <p className="text-lg text-ukraine-gray-100 max-w-3xl mx-auto">
            Слідкуйте за нашими досягненнями, новими проектами та історіями впливу на громади по всій Україні.
          </p>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {newsArticles.map((article, index) => (
            <Card
              key={article.id}
              className="group overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border-0 bg-white"
            >
              {/* Article Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-ukraine-blue-900 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {article.category}
                  </span>
                </div>
              </div>

              <CardContent className="p-6">
                {/* Date and Read Time */}
                <div className="flex items-center text-sm text-ukraine-gray-100 mb-3 space-x-4">
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    {formatDate(article.date)}
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    {article.readTime}
                  </div>
                </div>

                {/* Article Title */}
                <h3 className="text-xl font-bold text-ukraine-blue-900 mb-3 line-clamp-2 group-hover:text-ukraine-blue-700 transition-colors duration-200">
                  {article.title}
                </h3>

                {/* Article Excerpt */}
                <p className="text-ukraine-gray-100 mb-4 line-clamp-3">
                  {article.excerpt}
                </p>

                {/* Read More Link */}
                <button className="text-ukraine-blue-700 hover:text-ukraine-blue-900 font-semibold text-sm flex items-center transition-colors duration-200 group">
                  Читати повністю
                  <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform duration-200" />
                </button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Newsletter Signup */}
        <div className="bg-gradient-to-r from-ukraine-blue-50 to-ukraine-gold-50 rounded-2xl p-8 lg:p-12 text-center">
          <h3 className="text-2xl lg:text-3xl font-bold text-ukraine-blue-900 mb-4">
            Залишайтесь в курсі подій
          </h3>
          <p className="text-ukraine-gray-100 mb-8 max-w-2xl mx-auto text-lg">
            Підпишіться на нашу розсилку, щоб отримувати останні новини про проекти відбудови та можливості допомогти.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Ваша електронна пошта"
              className="flex-1 px-4 py-3 border border-ukraine-blue-200 rounded-lg focus:ring-2 focus:ring-ukraine-blue-500 focus:border-transparent outline-none"
            />
            <Button
              className="bg-ukraine-blue-900 hover:bg-ukraine-blue-800 text-white px-6 py-3 whitespace-nowrap"
            >
              Підписатися
            </Button>
          </div>

          <p className="text-sm text-ukraine-gray-100 mt-4">
            Ми поважаємо вашу приватність і ніколи не передаємо дані третім особам.
          </p>
        </div>

        {/* View All News Button */}
        <div className="text-center mt-12">
          <Button
            variant="outline"
            size="lg"
            className="border-ukraine-blue-900 text-ukraine-blue-900 hover:bg-ukraine-blue-900 hover:text-white px-8 py-3"
          >
            Переглянути всі новини
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  )
}
