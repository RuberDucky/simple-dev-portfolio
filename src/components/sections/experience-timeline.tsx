// Enhanced Experience component with timeline and highlights
// Copy this into src/components/sections/ if you want to use it instead of the default

'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { portfolioData } from '@/data/portfolio'

export function ExperienceTimeline() {
    const { experience } = portfolioData

    return (
        <section id='experience-timeline' className='container mx-auto px-4 py-20'>
            <h2 className='text-4xl font-bold text-center mb-12'>Work Experience</h2>
            <div className='max-w-4xl mx-auto'>
                {experience.map((exp, index) => (
                    <div key={index} className='relative mb-8'>
                        {/* Timeline line */}
                        {index !== experience.length - 1 && (
                            <div className='absolute left-8 top-20 w-1 h-20 bg-gradient-to-b from-primary to-transparent'></div>
                        )}

                        <div className='flex gap-6'>
                            {/* Timeline dot */}
                            <div className='flex flex-col items-center'>
                                <div className='w-16 h-16 rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center'>
                                    <div className='w-8 h-8 rounded-full bg-primary'></div>
                                </div>
                            </div>

                            {/* Content */}
                            <Card className='flex-1 p-6 hover:shadow-lg transition-shadow'>
                                <div className='flex justify-between items-start mb-3'>
                                    <div>
                                        <h3 className='text-2xl font-bold'>{exp.role}</h3>
                                        <p className='text-primary font-semibold'>{exp.company}</p>
                                        <p className='text-sm text-muted-foreground'>{exp.location}</p>
                                    </div>
                                    <Badge className='ml-4'>{exp.period}</Badge>
                                </div>

                                <p className='text-muted-foreground mb-4'>{exp.description}</p>

                                {exp.highlights && (
                                    <div className='mt-4'>
                                        <h4 className='text-sm font-semibold uppercase text-muted-foreground mb-2'>Key Achievements</h4>
                                        <ul className='space-y-2'>
                                            {exp.highlights.map((highlight, i) => (
                                                <li key={i} className='text-sm text-muted-foreground flex items-start'>
                                                    <span className='mr-2 mt-0.5 text-primary'>✓</span>
                                                    {highlight}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </Card>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}
