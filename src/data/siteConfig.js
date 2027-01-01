export const siteConfig = {
  name: 'Mohd. Arhaan Mazhar',
  displayName: 'Mohd. Arhaan Mazhar',
  headline: 'I build useful AI tools and websites.',
  subheading: 'I turn repetitive workflows and early-stage ideas into useful software from Python automation and LLM apps to clean, responsive websites.',
  shortBio: 'AI & web developer · Python · JavaScript · LLMs',
  about: "I'm Mohd. Arhaan Mazhar, an AI developer and web builder. Over the past three years, I've learned by building—from Python scripts that collect and clean data to web apps powered by large language models. I focus on practical projects that save time, reduce repetitive work, or make a business easier to find and use. If you have an idea or a manual task you'd like to improve, tell me about it and I'll be upfront about how I can help.",
  photo: '/photo.jpeg',
  copy: {
    mainNavigation: 'Main navigation', mobileNavigation: 'Mobile navigation', workWithMe: 'Work with me',
    seeMyWork: 'See my work', contactMe: 'Contact me', servicesEyebrow: 'What I can help with',
    servicesTitle: 'Useful software, built around the task.', projectsEyebrow: 'Selected work',
    projectsTitle: 'Projects built to solve real tasks.', processEyebrow: 'A simple approach',
    processTitle: 'From question to working software.', aboutEyebrow: 'About me', aboutTitle: 'I like practical projects.',
    faqEyebrow: 'FAQ', faqTitle: 'A few helpful details.', contactEyebrow: 'Contact',
    projectFilters: ['All', 'AI tools', 'Websites', 'Automation'], viewProject: 'View project',
    closeProject: 'Close project details', liveDemo: 'Live demo', source: 'Source',
  },
  skills: ['Python', 'JavaScript', 'NumPy', 'Pandas', 'LLMs'],
  nav: [
    { label: 'Services', id: 'services' }, { label: 'Work', id: 'projects' },
    { label: 'Process', id: 'process' }, { label: 'About', id: 'about' }, { label: 'FAQ', id: 'faq' },
  ],
  services: [
    { title: 'AI tools', text: 'Small, focused tools built around language models and practical tasks.' },
    { title: 'Automation', text: 'Scripts and workflows to reduce repetitive manual work.' },
    { title: 'Websites', text: 'Clear, responsive websites that are fast and easy to use.' },
  ],
  process: [
    { title: '01 · Understand', text: 'We clarify the problem, who it affects, and what a useful result looks like.' },
    { title: '02 · Build', text: 'I make a focused first version around the core task.' },
    { title: '03 · Refine', text: 'We review it together and adjust the details that matter.' },
  ],
  faq: [
    { question: 'What can you help build?', answer: 'Practical AI tools, workflow automation, and clear, fast websites.' },
    { question: 'How do we get started?', answer: 'Message me with the problem or idea. I’ll reply honestly about whether I can help.' },
    { question: 'Can you work with an existing idea?', answer: 'Yes. Share what you have in mind and what you want it to do.' },
  ],
  projects: [
    { title: 'Human Script Writer', category: 'AI tools', description: "Generates video scripts in a creator's own voice from their topic, audience and a voice sample.", tags: ['LLMs', 'Web app'], image: '/projects/human-script-writer (1).png', demo: 'https://human-script-writer-frontend.onrender.com/', note: 'Hosted on a free plan, so the first load can take a few seconds.' },
    { title: 'RemoteOK Job Scraper', category: 'Automation', description: "Pulls live remote jobs from RemoteOK's public feed, filters them by your keywords, cleans the descriptions, picks out salary hints and saves structured results to JSON.", tags: ['Python', 'requests', 'BeautifulSoup', 'regex'], source: 'https://github.com/Codevid50/Job-Scraper' },
    { title: 'Email Bot', category: 'Automation', description: 'A Python command-line tool that sends emails through Gmail SMTP and keeps a JSON log of what was sent.', tags: ['Python', 'smtplib', 'JSON'], source: 'https://github.com/Codevid50/Email-bot' },
    { title: 'CleanBuddy', category: 'Websites', description: 'A sample website for a cleaning business with quote requests and booking.', tags: [], badge: 'Sample design', demo: 'https://cleanbuddy-home-glow.lovable.app/' },
  ],
  contact: {
    heading: 'Have a problem to solve? Message me.',
    links: [
      { label: 'Instagram DM', href: 'https://www.instagram.com/iamarhaanmazhar' },
      { label: 'Email', href: 'mailto:arhaanmzhr@gmail.com' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/arhaan-mazhar-227166365/' },
      { label: 'GitHub', href: 'https://github.com/Codevid50' },
    ],
  },
}
