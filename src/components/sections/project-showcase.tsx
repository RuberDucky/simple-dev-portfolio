// This file demonstrates how to use the portfolio data with additional features
// Copy this component into src/components/sections/ and import it in page.tsx to use it

'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ExternalLink, Github } from 'lucide-react'
import { portfolioData } from '@/data/portfolio'

export function ProjectShowcase() {
    const { projects } = portfolioData

    return (
        <section id='projects-detailed' className='container mx-auto px-4 py-20'>
            <h2 className='text-4xl font-bold text-center mb-12'>Projects in Detail</h2>
            <div className='max-w-6xl mx-auto space-y-8'>
                {projects.map((project) => (
                    <Card key={project.id} className='p-8 hover:shadow-xl transition-shadow'>
                        <div className='grid md:grid-cols-3 gap-8'>
                            <div className={`h-64 bg-gradient-to-br ${project.image} rounded-lg md:col-span-1`}></div>
                            <div className='md:col-span-2 flex flex-col'>
                                <div className='flex items-start justify-between mb-4'>
                                    <div>
                                        <h3 className='text-3xl font-bold mb-2'>{project.title}</h3>
                                        <p className='text-primary font-semibold'>{project.year} • {project.role}</p>
                                    </div>
                                    <Badge variant='default'>{project.metrics}</Badge>
                                </div>

                                <p className='text-lg text-muted-foreground mb-4'>{project.fullDescription}</p>

                                <div className='mb-6'>
                                    <h4 className='font-semibold text-sm uppercase text-muted-foreground mb-2'>Key Achievements</h4>
                                    <ul className='space-y-1'>
                                        {project.highlights.map((highlight, i) => (
                                            <li key={i} className='text-sm text-muted-foreground flex items-start'>
                                                <span className='mr-2'>▸</span>
                                                {highlight}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className='mb-6'>
                                    <h4 className='font-semibold text-sm uppercase text-muted-foreground mb-2'>Technologies</h4>
                                    <div className='flex flex-wrap gap-2'>
                                        {project.tech.map((tech, i) => (
                                            <Badge key={i} variant='secondary'>{tech}</Badge>
                                        ))}
                                    </div>
                                </div>

                                <div className='flex gap-3 mt-auto'>
                                    {project.demo && (
                                        <Button
                                            onClick={() => window.open(project.demo)}
                                            className='flex-1'
                                        >
                                            <ExternalLink className='mr-2 h-4 w-4' />
                                            View Demo
                                        </Button>
                                    )}
                                    {project.github && (
                                        <Button
                                            variant='outline'
                                            onClick={() => window.open(project.github)}
                                            className='flex-1'
                                        >
                                            <Github className='mr-2 h-4 w-4' />
                                            Source Code
                                        </Button>
                                    )}
                                </div>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </section>
    )
}
