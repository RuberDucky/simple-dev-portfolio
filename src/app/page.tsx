import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export default function Home() {
  return (
    <main className='min-h-screen bg-gradient-to-b from-background to-secondary/20'>
      {/* Navigation */}
      <nav className='container mx-auto px-4 py-6 flex justify-between items-center'>
        <h1 className='text-2xl font-bold'>Zain Ul Abdeen</h1>
        <div className='flex gap-6'>
          <a href='#about' className='hover:text-primary transition-colors'>About</a>
          <a href='#skills' className='hover:text-primary transition-colors'>Skills</a>
          <a href='#projects' className='hover:text-primary transition-colors'>Projects</a>
          <a href='#contact' className='hover:text-primary transition-colors'>Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className='container mx-auto px-4 py-20 text-center'>
        <div className='max-w-3xl mx-auto'>
          <h2 className='text-6xl font-bold mb-4 bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent'>Full Stack Developer</h2>
          <p className='text-xl text-muted-foreground mb-8'>Hi, I'm Zain Ul Abdeen. I build modern web applications with cutting-edge technologies.</p>
          <div className='flex gap-4 justify-center'>
            <Button size='lg'>View Projects</Button>
            <Button size='lg' variant='outline'>Download CV</Button>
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

      {/* Skills Section */}
      <section id='skills' className='container mx-auto px-4 py-20'>
        <h2 className='text-4xl font-bold text-center mb-12'>Technical Skills</h2>
        <div className='grid md:grid-cols-3 gap-8 max-w-6xl mx-auto'>
          <Card className='p-6'>
            <h3 className='text-2xl font-bold mb-4'>Frontend</h3>
            <div className='flex flex-wrap gap-2'>
              <Badge>React</Badge>
              <Badge>Next.js</Badge>
              <Badge>TypeScript</Badge>
              <Badge>Tailwind CSS</Badge>
              <Badge>Vue.js</Badge>
              <Badge>HTML/CSS</Badge>
            </div>
          </Card>
          <Card className='p-6'>
            <h3 className='text-2xl font-bold mb-4'>Backend</h3>
            <div className='flex flex-wrap gap-2'>
              <Badge>Node.js</Badge>
              <Badge>Express</Badge>
              <Badge>Python</Badge>
              <Badge>Django</Badge>
              <Badge>PostgreSQL</Badge>
              <Badge>MongoDB</Badge>
            </div>
          </Card>
          <Card className='p-6'>
            <h3 className='text-2xl font-bold mb-4'>Tools & Others</h3>
            <div className='flex flex-wrap gap-2'>
              <Badge>Git</Badge>
              <Badge>Docker</Badge>
              <Badge>AWS</Badge>
              <Badge>REST APIs</Badge>
              <Badge>GraphQL</Badge>
              <Badge>CI/CD</Badge>
            </div>
          </Card>
        </div>
      </section>

      {/* Projects Section */}
      <section id='projects' className='container mx-auto px-4 py-20'>
        <h2 className='text-4xl font-bold text-center mb-12'>Featured Projects</h2>
        <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto'>
          <Card className='p-6 hover:shadow-xl transition-shadow'>
            <div className='h-40 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg mb-4'></div>
            <h3 className='text-xl font-bold mb-2'>E-Commerce Platform</h3>
            <p className='text-muted-foreground mb-4'>Full-stack e-commerce solution with payment integration and admin dashboard</p>
            <div className='flex gap-2 mb-4'>
              <Badge variant='secondary'>Next.js</Badge>
              <Badge variant='secondary'>Node.js</Badge>
              <Badge variant='secondary'>Stripe</Badge>
            </div>
            <Button variant='outline' className='w-full'>View Project</Button>
          </Card>
          <Card className='p-6 hover:shadow-xl transition-shadow'>
            <div className='h-40 bg-gradient-to-br from-green-500 to-teal-600 rounded-lg mb-4'></div>
            <h3 className='text-xl font-bold mb-2'>Task Management App</h3>
            <p className='text-muted-foreground mb-4'>Collaborative task management tool with real-time updates and team features</p>
            <div className='flex gap-2 mb-4'>
              <Badge variant='secondary'>React</Badge>
              <Badge variant='secondary'>Firebase</Badge>
              <Badge variant='secondary'>Tailwind</Badge>
            </div>
            <Button variant='outline' className='w-full'>View Project</Button>
          </Card>
          <Card className='p-6 hover:shadow-xl transition-shadow'>
            <div className='h-40 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg mb-4'></div>
            <h3 className='text-xl font-bold mb-2'>Social Media Dashboard</h3>
            <p className='text-muted-foreground mb-4'>Analytics dashboard for social media metrics with data visualization</p>
            <div className='flex gap-2 mb-4'>
              <Badge variant='secondary'>Vue.js</Badge>
              <Badge variant='secondary'>Python</Badge>
              <Badge variant='secondary'>PostgreSQL</Badge>
            </div>
            <Button variant='outline' className='w-full'>View Project</Button>
          </Card>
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
            <Button size='lg' className='w-full'>Send Email</Button>
            <div className='flex gap-4 justify-center'>
              <Button variant='outline'>LinkedIn</Button>
              <Button variant='outline'>GitHub</Button>
              <Button variant='outline'>Twitter</Button>
            </div>
          </div>
        </Card>
      </section>

      {/* Footer */}
      <footer className='container mx-auto px-4 py-8 text-center text-muted-foreground border-t'>
        <p>© 2025 Zain. All rights reserved.</p>
      </footer>
    </main>
  )
}
