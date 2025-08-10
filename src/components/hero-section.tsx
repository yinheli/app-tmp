'use client'

import { Button } from '@/components/ui/button'
import { ArrowRight, Heart } from 'lucide-react'

export function HeroSection() {
  return (
    <section className="relative min-h-[600px] lg:min-h-[700px] flex items-center justify-center text-white overflow-hidden">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(52, 76, 151, 0.85) 0%, rgba(55, 74, 111, 0.75) 50%, rgba(35, 52, 101, 0.9) 100%), url('https://ext.same-assets.com/2727318013/974493706.jpeg')`
        }}
      />

      {/* Floating "Відбудовуємо з надією" Badge */}
      <div className="absolute top-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-full px-6 py-2 flex items-center space-x-2">
          <Heart className="w-4 h-4 text-ukraine-gold-400" fill="currentColor" />
          <span className="text-sm font-medium">Відбудовуємо з надією</span>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6">
            <span className="block text-white">Україна</span>
            <span className="block text-ukraine-gold-400 mt-2">Відбудується</span>
            <span className="block text-ukraine-gold-400">Сильнішою</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl lg:text-2xl text-white/90 max-w-3xl mx-auto mb-8 leading-relaxed">
            Разом ми реконструюємо громади, відновлюємо інфраструктуру та відбудовуємо життя по всій Україні зі стійкістю, інноваціями та непохитною надією.
          </p>

          {/* CTA Button */}
          <Button
            size="lg"
            className="bg-ukraine-gold-500 hover:bg-ukraine-gold-600 text-ukraine-blue-900 font-semibold px-8 py-4 text-lg rounded-lg transition-all duration-300 transform hover:scale-105 shadow-xl"
          >
            Ознайомитись з проектами
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-1/4 left-8 w-2 h-16 bg-ukraine-gold-400/30 rounded-full hidden lg:block"></div>
        <div className="absolute bottom-1/4 right-8 w-2 h-12 bg-ukraine-gold-400/30 rounded-full hidden lg:block"></div>
        <div className="absolute top-1/3 right-16 w-1 h-8 bg-white/20 rounded-full hidden xl:block"></div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  )
}
