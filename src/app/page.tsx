import { Header } from '@/components/header'
import { HeroSection } from '@/components/hero-section'
import { StatisticsSection } from '@/components/statistics-section'
import { ProjectsSection } from '@/components/projects-section'
import { ProgressMapSection } from '@/components/progress-map-section'
import { TestimonialsSection } from '@/components/testimonials-section'
import { SupportSection } from '@/components/support-section'
import { NewsSection } from '@/components/news-section'
import { Footer } from '@/components/footer'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-ukraine-light">
      <Header />
      <main>
        <HeroSection />
        <StatisticsSection />
        <ProjectsSection />
        <ProgressMapSection />
        <TestimonialsSection />
        <SupportSection />
        <NewsSection />
      </main>
      <Footer />
    </div>
  )
}
