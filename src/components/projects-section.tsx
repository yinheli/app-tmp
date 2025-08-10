'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { MapPin, Calendar, DollarSign, Users, ArrowRight } from 'lucide-react'

interface Project {
  id: string
  title: string
  description: string
  image: string
  progress: number
  location: string
  timeline: string
  budget: string
  beneficiaries: string
  status: 'active' | 'completed' | 'planning'
}

const projects: Project[] = [
  {
    id: '1',
    title: 'Kharkiv Medical Center Reconstruction',
    description: 'Complete reconstruction of the main medical facility with modern equipment and expanded capacity.',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop',
    progress: 78,
    location: 'Kharkiv',
    timeline: 'Jun 2024 - Dec 2024',
    budget: '$2.4M',
    beneficiaries: '50,000+',
    status: 'active'
  },
  {
    id: '2',
    title: 'Lviv Housing Complex Restoration',
    description: 'Restoration of 12 residential buildings with energy-efficient upgrades and modern amenities.',
    image: 'https://ext.same-assets.com/2727318013/2078556380.jpeg',
    progress: 92,
    location: 'Lviv',
    timeline: 'Mar 2024 - Nov 2024',
    budget: '$1.8M',
    beneficiaries: '340',
    status: 'active'
  },
  {
    id: '3',
    title: 'Dnipro Infrastructure Network',
    description: 'Comprehensive reconstruction of power grid, water systems, and telecommunications infrastructure.',
    image: 'https://ext.same-assets.com/2727318013/2508757180.jpeg',
    progress: 45,
    location: 'Dnipro',
    timeline: 'Aug 2024 - Jun 2025',
    budget: '$5.2M',
    beneficiaries: '200,000+',
    status: 'active'
  },
  {
    id: '4',
    title: 'Chernihiv School Network Revival',
    description: 'Complete rebuilding of 8 schools with modern learning facilities and safety systems.',
    image: 'https://ext.same-assets.com/2727318013/1886958522.jpeg',
    progress: 100,
    location: 'Chernihiv',
    timeline: 'Jan 2024 - Aug 2024',
    budget: '$980K',
    beneficiaries: '2,800',
    status: 'completed'
  }
]

const getStatusColor = (status: string) => {
  switch (status) {
    case 'completed':
      return 'bg-green-100 text-green-700 border-green-200'
    case 'active':
      return 'bg-blue-100 text-blue-700 border-blue-200'
    case 'planning':
      return 'bg-yellow-100 text-yellow-700 border-yellow-200'
    default:
      return 'bg-gray-100 text-gray-700 border-gray-200'
  }
}

const getStatusText = (status: string) => {
  switch (status) {
    case 'completed':
      return 'Завершено'
    case 'active':
      return 'В процесі'
    case 'planning':
      return 'Планування'
    default:
      return 'Невідомо'
  }
}

export function ProjectsSection() {
  return (
    <section id="projects" className="py-16 lg:py-24 bg-ukraine-light">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-ukraine-blue-900 mb-4">
            Активні проекти
          </h2>
          <p className="text-lg text-ukraine-gray-100 max-w-3xl mx-auto">
            Ознайомтеся з нашими поточними проектами відбудови, що трансформують громади по всій Україні зі стійкістю та інноваціями.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {projects.map((project, index) => (
            <Card
              key={project.id}
              className="overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border-0 bg-white"
            >
              {/* Project Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
                <div className="absolute top-4 right-4">
                  <Badge className={`${getStatusColor(project.status)} border`}>
                    {getStatusText(project.status)}
                  </Badge>
                </div>
                <div className="absolute top-4 left-4">
                  <div className="bg-ukraine-blue-900/90 text-white px-3 py-1 rounded-lg text-sm font-semibold">
                    {project.progress}%
                  </div>
                </div>
              </div>

              <CardContent className="p-6">
                {/* Progress Bar */}
                <div className="mb-4">
                  <Progress
                    value={project.progress}
                    className="h-2 bg-ukraine-blue-100"
                  />
                </div>

                {/* Project Title */}
                <h3 className="text-xl font-bold text-ukraine-blue-900 mb-2 line-clamp-2">
                  {project.title}
                </h3>

                {/* Project Description */}
                <p className="text-ukraine-gray-100 mb-4 line-clamp-3">
                  {project.description}
                </p>

                {/* Project Details */}
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center text-ukraine-gray-100">
                    <MapPin className="w-4 h-4 mr-1 text-ukraine-blue-700" />
                    {project.location}
                  </div>
                  <div className="flex items-center text-ukraine-gray-100">
                    <Calendar className="w-4 h-4 mr-1 text-ukraine-blue-700" />
                    {project.timeline}
                  </div>
                  <div className="flex items-center text-ukraine-gray-100">
                    <DollarSign className="w-4 h-4 mr-1 text-ukraine-blue-700" />
                    {project.budget}
                  </div>
                  <div className="flex items-center text-ukraine-gray-100">
                    <Users className="w-4 h-4 mr-1 text-ukraine-blue-700" />
                    {project.beneficiaries}
                  </div>
                </div>

                {/* Learn More Link */}
                <div className="mt-4 pt-4 border-t border-ukraine-blue-100">
                  <button className="text-ukraine-blue-700 hover:text-ukraine-blue-900 font-semibold text-sm flex items-center transition-colors duration-200">
                    Дізнатися більше
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All Projects Button */}
        <div className="text-center">
          <button className="bg-ukraine-blue-900 hover:bg-ukraine-blue-800 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200 flex items-center mx-auto">
            Переглянути всі проекти
            <ArrowRight className="w-5 h-5 ml-2" />
          </button>
        </div>
      </div>
    </section>
  )
}
