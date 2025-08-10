'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { ChevronDown } from 'lucide-react'

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-ukraine-blue-900 text-white">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-ukraine-gold-500 rounded-lg flex items-center justify-center">
              <Image
                src="https://ext.same-assets.com/2727318013/2097818545.svg"
                alt="Blue Yellow LLC"
                width={24}
                height={24}
                className="text-white"
              />
            </div>
            <span className="text-lg font-semibold">Blue Yellow LLC</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <a
              href="#projects"
              className="text-white/90 hover:text-white transition-colors duration-200"
            >
              Проекти
            </a>
            <a
              href="#progress"
              className="text-white/90 hover:text-white transition-colors duration-200"
            >
              Прогрес
            </a>
            <a
              href="#stories"
              className="text-white/90 hover:text-white transition-colors duration-200"
            >
              Історії
            </a>
            <a
              href="#support"
              className="text-white/90 hover:text-white transition-colors duration-200"
            >
              Підтримка
            </a>
          </nav>

          {/* Language Selector */}
          <div className="hidden md:flex items-center">
            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:bg-ukraine-blue-800 border border-white/20 rounded-md px-3 py-1"
            >
              <span className="mr-1">🇺🇦</span>
              УК
              <ChevronDown className="ml-1 h-3 w-3" />
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-ukraine-blue-800 pt-4">
            <div className="flex flex-col space-y-3">
              <a
                href="#projects"
                className="text-white/90 hover:text-white transition-colors duration-200"
              >
                Проекти
              </a>
              <a
                href="#progress"
                className="text-white/90 hover:text-white transition-colors duration-200"
              >
                Прогрес
              </a>
              <a
                href="#stories"
                className="text-white/90 hover:text-white transition-colors duration-200"
              >
                Історії
              </a>
              <a
                href="#support"
                className="text-white/90 hover:text-white transition-colors duration-200"
              >
                Підтримка
              </a>
              <div className="pt-2">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-white hover:bg-ukraine-blue-800 border border-white/20 rounded-md px-3 py-1"
                >
                  <span className="mr-1">🇺🇦</span>
                  УК
                  <ChevronDown className="ml-1 h-3 w-3" />
                </Button>
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
