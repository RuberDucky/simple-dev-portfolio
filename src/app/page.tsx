import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Github, Linkedin, Twitter, Mail, ExternalLink, ArrowRight } from 'lucide-react'
import { portfolioData } from '@/data/portfolio'

export default function Home() {
  const { stats, experience, projects, skills, social } = portfolioData

  return (
    <main className='min-h-screen bg-gradient-to-b from-background to-secondary/20'>
      {/* Navigation */}
      <nav className='fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b'>
        <div className='container mx-auto px-4 py-4 flex justify-between items-center'>
          <h1 className='text-2xl font-bold bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent'>Zain Ul Abdeen</h1>
          <div className='flex gap-8'>
            <a href='#about' className='hover:text-primary transition-colors text-sm'>About</a>
            <a href='#experience' className='hover:text-primary transition-colors text-sm'>Experience</a>
            <a href='#skills' className='hover:text-primary transition-colors text-sm'>Skills</a>
            <a href='#projects' className='hover:text-primary transition-colors text-sm'>Projects</a>
            <a href='#contact' className='hover:text-primary transition-colors text-sm'>Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className='container mx-auto px-4 pt-32 pb-20 text-center'>
        <div className='max-w-3xl mx-auto'>
          <h2 className='text-6xl font-bold mb-4 bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent'>Full Stack Developer</h2>
          <p className='text-xl text-muted-foreground mb-8'>Hi, I'm Zain Ul Abdeen. I build modern web applications with cutting-edge technologies and deliver scalable solutions.</p>
          <div className='flex gap-4 justify-center mb-12'>
            <Button size='lg'>View Projects <ArrowRight className='ml-2 h-4 w-4' /></Button>
            <Button size='lg' variant='outline'>Download CV</Button>
          </div>
          
          {/* Stats Section */}
          <div className='grid grid-cols-2 md:grid-cols-4 gap-6 mt-16'>
            {stats.map((stat, index) => (
              <div key={index} className='p-4 rounded-lg bg-card border'>
                <div className='text-3xl font-bold text-primary mb-2'>{stat.value}</div>
                <p className='text-sm text-muted-foreground'>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id='about' className='container mx-auto px-4 py-20'>
        <h2 className='text-4xl font-bold text-center mb-12'>About Me</h2>
        <Card className='max-w-4xl mx-auto p-8'>
          <p className='text-lg text-muted-foreground leading-relaxed'>
            I'm a passionate Full Stack Developer with expertise in building scalable web applications. 
            With a strong foundation in both frontend and backend technologies, I create seamless user experiences 
            and robust server-side solutions. I love solving complex problems and turning ideas into reality through code.
          </p>
        </Card>
      </section>

      {/* Experience Section */}
      <section id='experience' className='container mx-auto px-4 py-20'>
        <h2 className='text-4xl font-bold text-center mb-12'>Experience</h2>
        <div className='max-w-4xl mx-auto space-y-6'>
          {experience.map((exp, index) => (
            <Card key={index} className='p-6 border-l-4 border-l-primary hover:shadow-lg transition-shadow'>
              <div className='flex justify-between items-start mb-3'>
                <div>
                  <h3 className='text-2xl font-bold'>{exp.role}</h3>
                  <p className='text-primary font-semibold'>{exp.company}</p>
                </div>
                <span className='text-sm text-muted-foreground bg-secondary px-3 py-1 rounded-full'>{exp.period}</span>
              </div>
              <p className='text-muted-foreground'>{exp.description}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section id='skills' className='container mx-auto px-4 py-20'>
        <h2 className='text-4xl font-bold text-center mb-12'>Technical Skills</h2>
        <div className='grid md:grid-cols-3 gap-8 max-w-6xl mx-auto'>
          <Card className='p-6'>
            <h3 className='text-2xl font-bold mb-4'>Frontend</h3>
            <div className='space-y-3'>
              {skills.frontend.map((skill, index) => (
                <div key={index} className='flex justify-between items-center'>
                  <span className='font-medium'>{skill.name}</span>
                  <Badge variant={skill.level === 'Expert' ? 'default' : 'secondary'}>{skill.level}</Badge>
                </div>
              ))}
            </div>
          </Card>
          <Card className='p-6'>
            <h3 className='text-2xl font-bold mb-4'>Backend</h3>
            <div className='space-y-3'>
              {skills.backend.map((skill, index) => (
                <div key={index} className='flex justify-between items-center'>
                  <span className='font-medium'>{skill.name}</span>
                  <Badge variant={skill.level === 'Expert' ? 'default' : 'secondary'}>{skill.level}</Badge>
                </div>
              ))}
            </div>
          </Card>
          <Card className='p-6'>
            <h3 className='text-2xl font-bold mb-4'>Tools & Others</h3>
            <div className='space-y-3'>
              {skills.tools.map((skill, index) => (
                <div key={index} className='flex justify-between items-center'>
                  <span className='font-medium'>{skill.name}</span>
                  <Badge variant={skill.level === 'Expert' ? 'default' : 'secondary'}>{skill.level}</Badge>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>

      {/* Projects Section */}
      <section id='projects' className='container mx-auto px-4 py-20'>
        <h2 className='text-4xl font-bold text-center mb-12'>Featured Projects</h2>
        <div className='grid md:grid-cols-2 gap-8 max-w-6xl mx-auto'>
          {projects.map((project, index) => (
            <Card key={index} className='p-6 hover:shadow-xl transition-shadow flex flex-col'>
              <div className={`h-40 bg-gradient-to-br ${project.image} rounded-lg mb-4`}></div>
              <h3 className='text-xl font-bold mb-2'>{project.title}</h3>
              <p className='text-muted-foreground mb-4 flex-grow'>{project.description}</p>
              <div className='mb-4'>
                <p className='text-sm font-semibold text-primary mb-3'>{project.metrics}</p>
                <div className='flex flex-wrap gap-2'>
                  {project.tech.map((tech, i) => (
                    <Badge key={i} variant='secondary'>{tech}</Badge>
                  ))}
                </div>
              </div>
              <Button variant='outline' className='w-full'>View Project <ExternalLink className='ml-2 h-4 w-4' /></Button>
            </Card>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id='contact' className='container mx-auto px-4 py-20'>
        <h2 className='text-4xl font-bold text-center mb-12'>Get In Touch</h2>
        <Card className='max-w-2xl mx-auto p-8'>
          <p className='text-center text-lg text-muted-foreground mb-8'>
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
          </p>
          <div className='flex flex-col gap-4'>
            <Button size='lg' className='w-full'>
              <Mail className='mr-2 h-4 w-4' />
              Send Email
            </Button>
            <div className='flex gap-4 justify-center'>
              <Button variant='outline' size='sm'>
                <Linkedin className='mr-2 h-4 w-4' />
                LinkedIn
              </Button>
              <Button variant='outline' size='sm'>
                <Github className='mr-2 h-4 w-4' />
                GitHub
              </Button>
              <Button variant='outline' size='sm'>
                <Twitter className='mr-2 h-4 w-4' />
                Twitter
              </Button>
            </div>
          </div>
        </Card>
      </section>

      {/* Footer */}
      <footer className='container mx-auto px-4 py-8 text-center text-muted-foreground border-t'>
        <p>© 2025 Zain Ul Abdeen. All rights reserved.</p>
      </footer>
    </main>
  )
}
