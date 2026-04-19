'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { projects, projectCategories, ProjectCategoryDisplay } from '@/data/projects'

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategoryDisplay>('Tous')

  const filteredProjects = projects.filter((project) => {
    if (activeCategory === 'Tous') return true
    if (activeCategory === 'Entreprise') return project.category === 'entreprise'
    if (activeCategory === 'Personnels') return project.category === 'personnel'
    return true
  })

  return (
    <section id="projects" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-center mb-4">Mes projets</h2>
          <div className="w-20 h-px bg-foreground mx-auto mb-8" />
          <p className="text-center text-foreground/70 max-w-2xl mx-auto mb-12">
            Découvrez une sélection de mes réalisations, allant de projets personnels 
            à des solutions professionnelles pour entreprises.
          </p>
        </motion.div>

        {/* Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {projectCategories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? 'default' : 'outline'}
              onClick={() => setActiveCategory(category)}
              className="min-w-[120px]"
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              <Card className="overflow-hidden hover:shadow-soft-lg transition-all h-full flex flex-col bg-card border-foreground/10">
                {/* Image */}
                <div className="relative h-48 bg-foreground/5 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>

                {/* Content */}
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <CardTitle className="text-lg">{project.title}</CardTitle>
                    <Badge variant="outline" className="whitespace-nowrap text-xs capitalize">
                      {project.category}
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent className="flex-grow pb-4">
                  <p className="text-sm text-foreground/70 mb-4">{project.description}</p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>

                <Separator className="my-0" />

                {/* Links */}
                <CardFooter className="gap-3 pt-4">
                  <Button size="sm" variant="outline" className="flex-1" asChild>
                    <a href={project.projectUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Détails
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

