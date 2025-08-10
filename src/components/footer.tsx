'use client'

import Image from 'next/image'
import { Mail, Phone, MapPin } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-ukraine-blue-900 text-white">
      <div className="container mx-auto px-4 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-8 h-8 bg-ukraine-gold-500 rounded-lg flex items-center justify-center">
                <Image
                  src="https://ext.same-assets.com/2727318013/3047828275.svg"
                  alt="Blue Yellow LLC"
                  width={24}
                  height={24}
                  className="text-white"
                />
              </div>
              <span className="text-xl font-bold">Blue Yellow LLC</span>
            </div>
            <p className="text-ukraine-blue-200 mb-6 leading-relaxed">
              Разом ми відбудовуємо Україну, робимо її сильнішою та красивішою, ніж раніше.
            </p>
            <p className="text-ukraine-blue-300 text-sm">
              Ми не приймаємо пожертви. Ми не є неприбутковою організацією. Ми приймаємо співробітництво за комерційними моделями.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Швидкі посилання</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="#projects"
                  className="text-ukraine-blue-200 hover:text-white transition-colors duration-200"
                >
                  Проекти
                </a>
              </li>
              <li>
                <a
                  href="#progress"
                  className="text-ukraine-blue-200 hover:text-white transition-colors duration-200"
                >
                  Прогрес
                </a>
              </li>
              <li>
                <a
                  href="#stories"
                  className="text-ukraine-blue-200 hover:text-white transition-colors duration-200"
                >
                  Історії
                </a>
              </li>
              <li>
                <a
                  href="#support"
                  className="text-ukraine-blue-200 hover:text-white transition-colors duration-200"
                >
                  Підтримка
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Контакти</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:info@blueyellow.pp.ua"
                  className="flex items-center text-ukraine-blue-200 hover:text-white transition-colors duration-200"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  info@blueyellow.pp.ua
                </a>
              </li>
              <li>
                <a
                  href="tel:+13072845888"
                  className="flex items-center text-ukraine-blue-200 hover:text-white transition-colors duration-200"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  +1 307 284 5888
                </a>
              </li>
              <li className="flex items-start text-ukraine-blue-200">
                <MapPin className="w-4 h-4 mr-2 mt-1 flex-shrink-0" />
                <span>
                  1603 Capitol Ave Suite 413<br />
                  C1776<br />
                  Cheyenne, WY 82001, United States
                </span>
              </li>
            </ul>
          </div>

          {/* Support Ukraine */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Підтримайте Україну</h3>
            <p className="text-ukraine-blue-200 mb-4">
              Дізнайтесь, як ви можете допомогти нам відбудувати.
            </p>
            <div className="space-y-3">
              <a
                href="#support"
                className="block bg-ukraine-gold-500 hover:bg-ukraine-gold-600 text-ukraine-blue-900 px-4 py-2 rounded-lg font-semibold text-center transition-colors duration-200"
              >
                Стати волонтером
              </a>
              <a
                href="#projects"
                className="block border border-ukraine-blue-700 hover:bg-ukraine-blue-800 text-white px-4 py-2 rounded-lg font-semibold text-center transition-colors duration-200"
              >
                Переглянути проекти
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-ukraine-blue-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-ukraine-blue-300 text-sm mb-4 md:mb-0">
              © 2024 ТОВ "Блю Еллоу". Разом ми відбудовуємося сильнішими.
            </p>

            {/* Social Links or Additional Info */}
            <div className="flex space-x-6 text-sm">
              <a
                href="#"
                className="text-ukraine-blue-300 hover:text-white transition-colors duration-200"
              >
                Політика конфіденційності
              </a>
              <a
                href="#"
                className="text-ukraine-blue-300 hover:text-white transition-colors duration-200"
              >
                Умови використання
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Ukraine Flag Pattern */}
      <div className="h-2 bg-gradient-to-r from-blue-500 to-yellow-400"></div>
    </footer>
  )
}
