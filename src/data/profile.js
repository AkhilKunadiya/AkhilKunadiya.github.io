// Everything here comes from the resume. Edit this file to update the site.
export const profile = {
  name: 'Akhil Kunadiya',
  role: 'Front-end engineer',
  headline: 'I build investor relations and newsroom websites with Sitecore, Vue.js and JavaScript.',
  about:
    'Three years and counting on CMS-driven web applications: reusable renderings, HubSpot integrations and dynamic UI modules. I’m now expanding into headless Sitecore (JSS / XM Cloud), full-stack development and AI engineering.',
  email: 'akhil14d@gmail.com',
  phone: '+91 7622875970',
  location: 'Vadodara, Gujarat, India',
  github: 'https://github.com/AkhilKunadiya',
  linkedin: 'https://www.linkedin.com/in/akhil-kunadiya-1229531a0/',
}

export const roles = [
  {
    id: 'se', title: 'Software Engineer', company: 'IDX™', from: 'Jun 2024', to: 'Present', place: 'Vadodara, on-site',
    points: [
      'Design, develop and maintain responsive Sitecore CMS front ends with HTML5, CSS3, JavaScript and Vue.js.',
      'Build and customise Sitecore layouts, renderings and components; manage content in Experience Editor and Page Editor.',
      'Integrate third-party APIs and tune performance with lazy loading, code splitting and asset minification.',
      'Ensure cross-browser compatibility and accessibility (WCAG, ARIA), working with designers and back-end developers in Agile sprints.',
      'Provide front-end incident support from P1 to P5: critical UI failures, layout issues and rendering bugs.',
      'Analyse root causes with QA, DevOps and back-end teams; keep incident logs and improve support documentation.',
      'Guide junior developers through code reviews and keep up with Sitecore and front-end standards.',
    ],
  },
  {
    id: 'ase', title: 'Associate Front-End Engineer', company: 'IDX™', from: 'Jul 2023', to: 'Jun 2024', place: 'Vadodara, on-site',
    points: [
      'Developed and maintained Sitecore front ends with HTML5, CSS3 and JavaScript; customised layouts, renderings and components.',
      'Built responsive, accessible interfaces and handled day-to-day content in Experience Editor and Page Editor.',
      'Integrated third-party tools, optimised performance and reviewed code in Agile teams.',
      'Worked closely with UI/UX designers and back-end developers.',
    ],
  },
  {
    id: 'intern', title: 'Front-End Intern', company: 'IDX™', from: 'Jan 2023', to: 'Jun 2023', place: 'Vadodara, on-site',
    points: [
      'Helped build and maintain Sitecore CMS components with senior developer guidance.',
      'Learned HTML5, CSS3, JavaScript and Sitecore fundamentals in production.',
    ],
  },
  {
    id: 'infolabz', title: 'Web Development Intern', company: 'Infolabz IT Services', from: 'May 2022', to: 'Jun 2022', place: 'Ahmedabad',
    points: [
      'Built dynamic pages with React and ES6+ that consumed live news and cryptocurrency APIs.',
      'Practised component-based architecture and asynchronous data fetching.',
    ],
  },
]

export const skillGroups = [
  { name: 'Languages', skills: ['JavaScript', 'HTML5', 'CSS3', 'C/C++', 'Python', 'Java'] },
  { name: 'Frameworks and libraries', skills: ['Vue.js', 'React', 'Highcharts', 'Swiper.js', 'Bootstrap', 'Node.js', 'Express.js'] },
  { name: 'CMS and platforms', skills: ['Sitecore', 'Sitecore JSS / XM Cloud (learning)', 'HubSpot'] },
  { name: 'Tools', skills: ['Git / GitHub', 'VS Code', 'Postman', 'Screaming Frog', 'CookiePro', 'npm', 'Yarn'] },
  { name: 'Databases', skills: ['MS SQL Server', 'MySQL', 'MongoDB'] },
  { name: 'Practices', skills: ['Reusable renderings', 'REST APIs', 'Accessibility', 'Performance', 'Responsive design', 'Cross-browser'] },
]

// How to recognise a skill inside an experience bullet (only skills that roles mention)
export const skillPatterns = {
  JavaScript: /JavaScript|ES6/, HTML5: /HTML5/, CSS3: /CSS3/, 'Vue.js': /Vue/, React: /React\b/,
  Sitecore: /Sitecore/, 'Reusable renderings': /renderings|component/i, 'REST APIs': /API/,
  Accessibility: /accessib/i, Performance: /performance/i, 'Responsive design': /responsive/i, 'Cross-browser': /cross-browser/i,
}

export const specialities = [
  { name: 'Investor relations sites', text: 'Front ends where listed companies publish information for their investors.' },
  { name: 'Newsrooms and blogs', text: 'CMS-driven publishing pages that editors can manage themselves.' },
  { name: 'Reusable renderings', text: 'Sitecore components built once and used across pages.' },
  { name: 'HubSpot integrations', text: 'Connecting marketing tools into the site experience.' },
]

export const education = [
  { school: 'Sardar Vallabhbhai Patel Institute of Technology, Vasad (GTU)', course: 'B.Tech, Computer Engineering', years: '2019 – 2023', score: 'GPA 8.78' },
  { school: 'Sardar Patel Higher Secondary School, Visavadar', course: '12th Science (PCM)', years: '2017 – 2019', score: 'GPA 8.0' },
  { school: 'Noble Secondary School, Visavadar', course: '10th SSC', years: '2016 – 2017', score: 'GPA 8.5' },
]

export const certificates = [
  { name: 'Responsive Web Design (300 hours)', by: 'freeCodeCamp', url: 'https://www.freecodecamp.org/certification/akhilkunadiya/responsive-web-design' },
  { name: 'Google Cloud Platform Fundamentals', by: 'Google', url: 'https://drive.google.com/file/d/1pWsmMpkIdJOct9_h_BTZSoBMeN5ByXz1/view?usp=sharing' },
  { name: 'Problem Solving', by: 'HackerRank', url: 'https://www.hackerrank.com/certificates/187f24b733da' },
]
