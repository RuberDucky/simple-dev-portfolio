export const portfolioData = {
    personal: {
        name: 'Zain Ul Abdeen',
        title: 'Full Stack Developer',
        description: 'Hi, I\'m Zain Ul Abdeen. I build modern web applications with cutting-edge technologies and deliver scalable solutions.',
        bio: 'I\'m a passionate Full Stack Developer with expertise in building scalable web applications. With a strong foundation in both frontend and backend technologies, I create seamless user experiences and robust server-side solutions. I love solving complex problems and turning ideas into reality through code.',
        email: 'zaindev@duck.com',
        phone: '+1 (234) 567-8900',
    },

    stats: [
        { label: 'Years Experience', value: '5+' },
        { label: 'Projects Completed', value: '25+' },
        { label: 'Happy Clients', value: '15+' },
        { label: 'Open Source Contributions', value: '40+' },
    ],

    experience: [
        {
            role: 'Senior Full Stack Developer',
            company: 'Tech Solutions Inc.',
            period: '2023 - Present',
            location: 'San Francisco, CA',
            description: 'Led development of scalable microservices architecture. Improved API performance by 40% through optimization. Managed a team of 5 developers and successfully delivered 8+ client projects.',
            highlights: [
                'Architected microservices reducing latency by 40%',
                'Mentored 5+ junior developers',
                'Implemented CI/CD pipelines reducing deployment time by 60%',
                'Led migration from monolithic to microservices architecture'
            ]
        },
        {
            role: 'Full Stack Developer',
            company: 'Digital Innovations Ltd.',
            period: '2021 - 2023',
            location: 'Austin, TX',
            description: 'Developed and maintained 10+ client projects using modern tech stack. Mentored junior developers and established best practices. Improved code quality and reduced bugs by 35%.',
            highlights: [
                'Developed 10+ full-stack applications',
                'Established coding standards and best practices',
                'Reduced production bugs by 35%',
                'Trained 3 junior developers'
            ]
        },
        {
            role: 'Junior Developer',
            company: 'StartUp Labs',
            period: '2020 - 2021',
            location: 'New York, NY',
            description: 'Built responsive web applications and learned modern tech stack. Contributed to 5+ projects and gained hands-on experience with React, Node.js, and PostgreSQL.',
            highlights: [
                'Built 5+ responsive web applications',
                'Learned React, Node.js, and PostgreSQL',
                'Contributed to open-source projects',
                'Participated in agile development process'
            ]
        },
    ],

    projects: [
        {
            id: 1,
            title: 'E-Commerce Platform',
            description: 'Full-stack e-commerce solution with Stripe payment integration, admin dashboard, inventory management, and order tracking. Features include product management, user authentication, and real-time inventory updates.',
            fullDescription: 'A comprehensive e-commerce platform built with Next.js and Node.js. Includes features like product catalog, shopping cart, Stripe payment integration, admin dashboard for inventory management, and order tracking system. The platform processes $50K in monthly revenue and serves 10K+ active users.',
            tech: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Stripe', 'Tailwind CSS', 'Redux', 'AWS S3'],
            link: 'https://github.com',
            github: 'https://github.com/example/ecommerce',
            demo: 'https://ecommerce-demo.example.com',
            image: 'from-blue-500 to-purple-600',
            metrics: '10K+ Users | $50K Revenue',
            year: 2023,
            role: 'Full Stack Developer',
            highlights: [
                'Integrated Stripe payment gateway',
                'Built admin dashboard with React',
                'Implemented real-time inventory management',
                'Optimized database queries reducing load time by 50%'
            ]
        },
        {
            id: 2,
            title: 'Task Management App',
            description: 'Collaborative real-time task management with team features, notifications, and analytics. Built with modern React patterns. Supports multiple teams, real-time updates, and detailed analytics.',
            fullDescription: 'A collaborative task management application with real-time synchronization. Features include team collaboration, task assignment, progress tracking, notifications, and comprehensive analytics dashboard. Used by 5K+ monthly active users across multiple organizations.',
            tech: ['React', 'Firebase', 'Tailwind CSS', 'Zustand', 'Socket.io', 'Chart.js', 'React Query'],
            link: 'https://github.com',
            github: 'https://github.com/example/task-manager',
            demo: 'https://tasks-demo.example.com',
            image: 'from-green-500 to-teal-600',
            metrics: '5K+ Monthly Active Users',
            year: 2023,
            role: 'Lead Frontend Developer',
            highlights: [
                'Implemented real-time collaboration with Socket.io',
                'Built responsive UI with Tailwind CSS',
                'Created analytics dashboard with Chart.js',
                'Optimized performance using React.memo and useMemo'
            ]
        },
        {
            id: 3,
            title: 'Social Media Analytics Dashboard',
            description: 'Comprehensive analytics platform for tracking social metrics across multiple platforms with data visualization. Real-time updates, detailed reports, and predictive analytics.',
            fullDescription: 'A comprehensive social media analytics platform that aggregates data from Twitter, Instagram, Facebook, and LinkedIn. Features real-time metrics, advanced data visualization, trend analysis, and predictive analytics. Currently used by 500+ active accounts.',
            tech: ['Vue.js', 'Python', 'FastAPI', 'PostgreSQL', 'Chart.js', 'Redis', 'Celery', 'Docker'],
            link: 'https://github.com',
            github: 'https://github.com/example/analytics',
            demo: 'https://analytics-demo.example.com',
            image: 'from-orange-500 to-red-600',
            metrics: '500+ Active Accounts',
            year: 2022,
            role: 'Full Stack Developer',
            highlights: [
                'Integrated with 4 social media APIs',
                'Built real-time data pipeline with Celery',
                'Created interactive dashboards with Chart.js',
                'Implemented caching with Redis reducing queries by 70%'
            ]
        },
        {
            id: 4,
            title: 'Real-time Chat Application',
            description: 'Secure messaging platform with end-to-end encryption, file sharing, and group chat capabilities. Supports 2K+ daily active users with high availability.',
            fullDescription: 'A secure messaging platform featuring end-to-end encryption, file sharing, group chats, and user presence. Built with Next.js and WebSocket for real-time communication. The application handles 2K+ daily active users with 99.9% uptime.',
            tech: ['Next.js', 'WebSocket', 'MongoDB', 'Redis', 'Socket.io', 'TweetNaCl.js', 'AWS EC2', 'Docker'],
            link: 'https://github.com',
            github: 'https://github.com/example/chat-app',
            demo: 'https://chat-demo.example.com',
            image: 'from-pink-500 to-rose-600',
            metrics: '2K+ Daily Active Users',
            year: 2022,
            role: 'Backend Lead',
            highlights: [
                'Implemented end-to-end encryption with TweetNaCl.js',
                'Built real-time messaging with WebSocket',
                'Designed scalable architecture for 2K+ concurrent users',
                'Implemented user presence tracking and typing indicators'
            ]
        },
    ],

    skills: {
        frontend: [
            { name: 'React', level: 'Expert', years: 4 },
            { name: 'Next.js', level: 'Expert', years: 3 },
            { name: 'TypeScript', level: 'Expert', years: 3 },
            { name: 'Tailwind CSS', level: 'Advanced', years: 3 },
            { name: 'Vue.js', level: 'Advanced', years: 2 },
            { name: 'HTML/CSS', level: 'Expert', years: 5 },
        ],
        backend: [
            { name: 'Node.js', level: 'Expert', years: 4 },
            { name: 'Express', level: 'Advanced', years: 3 },
            { name: 'Python', level: 'Advanced', years: 3 },
            { name: 'Django', level: 'Intermediate', years: 1 },
            { name: 'PostgreSQL', level: 'Advanced', years: 3 },
            { name: 'MongoDB', level: 'Advanced', years: 3 },
        ],
        tools: [
            { name: 'Git & GitHub', level: 'Expert', years: 5 },
            { name: 'Docker', level: 'Advanced', years: 2 },
            { name: 'AWS', level: 'Advanced', years: 2 },
            { name: 'GraphQL', level: 'Advanced', years: 2 },
            { name: 'REST APIs', level: 'Expert', years: 5 },
            { name: 'CI/CD Pipelines', level: 'Advanced', years: 2 },
        ],
    },

    social: {
        github: 'https://github.com',
        linkedin: 'https://linkedin.com/in/example',
        twitter: 'https://twitter.com/example',
        email: 'mailto:zain@example.com',
    },

    navigation: [
        { name: 'About', href: '#about' },
        { name: 'Experience', href: '#experience' },
        { name: 'Skills', href: '#skills' },
        { name: 'Projects', href: '#projects' },
        { name: 'Contact', href: '#contact' },
    ],
}
