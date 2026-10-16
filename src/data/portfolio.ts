// Update site.canonicalUrl when the live domain is ready.
export const site = {
  title: 'Kundan Kumar | SDET & API Automation Engineer',
  description:
    'Portfolio of Kundan Kumar, an SDET specializing in backend/API automation, microservices testing, Java, Rest Assured, Selenium, and quality engineering.',
  canonicalUrl: 'https://kundankumar.dev/',
  resumeUrl: '/Kundan_Kumar_Resume_Final.docx',
} as const

export const profile = {
  name: 'Kundan Kumar',
  role: 'SDET | Backend & API Automation Engineer',
  tagline:
    'Building reliable quality engineering solutions for APIs, microservices, web, mobile, and connected-device platforms.',
  availability: '4.5+ Years in Quality Engineering',
  location: 'Gurugram, India',
  email: 'kundanarya.jeh@gmail.com',
  specialties: [
    'API Automation',
    'Microservices Testing',
    'Backend Validation',
    'Automation Frameworks',
    'Quality Engineering',
  ],
  social: {
    email: 'mailto:kundanarya.jeh@gmail.com',
    linkedin: 'https://www.linkedin.com/in/kundanaryakd/',
    github: 'https://github.com/jehkundan',
  },
} as const

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
] as const

export const about = {
  title: 'Engineering Quality Beyond the UI',
  summary: [
    'Kundan Kumar is an SDET / QA Automation Engineer with 4.5+ years of experience specializing in backend/API and microservices validation using Java, Rest Assured, Postman, and REST APIs.',
    'His experience includes functional, integration, end-to-end, regression, web, mobile, and connected-device testing across Spring Boot services and complex service integrations.',
    'He has hands-on experience with Selenium WebDriver, TestNG, Maven, Cucumber/BDD, Appium, Jenkins, Docker, Kubernetes, Git/GitHub, API mocking, database validation, and Agile quality engineering practices.',
  ],
  focus: [
    {
      title: 'Backend & API Testing',
      description:
        'Validating REST contracts, payloads, status codes, and data integrity across service boundaries.',
      label: 'REST API',
    },
    {
      title: 'Microservices Validation',
      description:
        'Exercising orchestration, routing, and integration paths across distributed Spring Boot services.',
      label: 'MICROSERVICE',
    },
    {
      title: 'Automation Engineering',
      description:
        'Designing maintainable frameworks with reusable components, reporting, and reliable assertions.',
      label: 'TEST AUTOMATION',
    },
    {
      title: 'CI/CD & Quality Engineering',
      description:
        'Embedding automated checks into Jenkins pipelines and containerized delivery workflows.',
      label: 'CI/CD',
    },
  ],
} as const

export const experience = [
  {
    id: 'dtdl',
    company: 'Deutsche Telekom Digital Labs',
    role: 'SDET 1',
    period: 'Oct 2025 – Present',
    current: true,
    description:
      'Working on TMUS backend microservices supporting home Wi-Fi capabilities and router-management platforms.',
    highlights: [
      'Designed functional, integration, and end-to-end test coverage for backend microservices supporting home Wi-Fi functionality.',
      'Validated REST API request routing and service orchestration.',
      'Tested Wi-Fi password changes, connected-device retrieval, parental-control rules, and Wi-Fi speed checks.',
      'Verified CPE command execution and response accuracy across CAMP, Cujo, and AirTies integrations.',
      'Developed and maintained Rest Assured and Postman automation for router-management APIs.',
      'Tested router information, firmware upgrade/downgrade, reboot/restart, and configuration APIs.',
      'Validated response codes, payload structures, data integrity, and router state changes.',
      'Worked with API mocking, Docker, Kubernetes, Jenkins, Spring Boot microservices, JIRA, and CI/CD workflows.',
    ],
    technologies: [
      'Java',
      'Rest Assured',
      'Postman',
      'REST APIs',
      'Spring Boot',
      'Microservices',
      'CAMP',
      'Cujo',
      'AirTies',
      'Docker',
      'Kubernetes',
      'Jenkins',
      'JIRA',
    ],
  },
  {
    id: '7eleven',
    company: '7-Eleven Global Solutions',
    role: 'Quality Engineer',
    period: 'Feb 2025 – Aug 2025',
    current: false,
    description:
      'Quality engineering across web, API, and mobile surfaces for a retail digital application.',
    highlights: [
      'Designed 400+ test cases covering functional, regression, and usability scenarios.',
      'Automated critical web workflows using Selenium.',
      'Reduced testing cycle time by approximately 40%.',
      'Performed REST API validation using Postman and Rest Assured.',
      'Executed functional, regression, system, UAT, API, and mobile testing.',
      'Achieved approximately 95% defect detection efficiency.',
      'Worked within a 12-member engineering team.',
    ],
    technologies: [
      'Selenium',
      'Java',
      'Rest Assured',
      'Postman',
      'TestNG',
      'Maven',
      'Jenkins',
      'Git',
      'GitHub',
      'JIRA',
    ],
  },
  {
    id: 'apple',
    company: 'Apple — Freelance',
    role: 'QA Engineer — UI & Globalization Testing',
    period: 'Aug 2025 – Oct 2025',
    current: false,
    description: 'UI, visual, and globalization validation across Apple platforms.',
    highlights: [
      'UI testing across iOS and macOS.',
      'Validated layouts, rendering, visual consistency, and interactive behavior.',
      'Tested multiple device types and screen resolutions.',
      'Performed globalization and localization testing.',
      'Validated languages, locales, currencies, regional settings, date/time formats and RTL behavior.',
      'Tested text truncation and culturally appropriate rendering.',
      'Performed regression validation after UI fixes.',
    ],
    technologies: ['iOS', 'macOS', 'UI Testing', 'Globalization', 'Localization'],
  },
  {
    id: 'ltimindtree',
    company: 'LTIMindtree',
    role: 'Quality Engineer',
    period: 'Jan 2022 – May 2024',
    current: false,
    description:
      'Built hybrid automation coverage and executed multi-platform quality engineering.',
    highlights: [
      'Engineered a hybrid automation framework using Java and Selenium WebDriver.',
      'Used Maven, Cucumber, TestNG and BDD practices.',
      'Executed functional, regression and UAT testing.',
      'Tested web, Android and iOS platforms.',
      'Performed backend API validation using Postman and Rest Assured.',
      'Reviewed requirements, user stories, specifications, and technical design documents.',
      'Used Jenkins, Git/GitHub, MySQL and Azure DevOps.',
    ],
    technologies: [
      'Java',
      'Selenium WebDriver',
      'Maven',
      'Cucumber',
      'TestNG',
      'BDD',
      'Appium',
      'Postman',
      'Rest Assured',
      'Jenkins',
      'Git',
      'GitHub',
      'MySQL',
      'Azure DevOps',
    ],
  },
] as const

export const metrics = [
  { value: 4.5, suffix: '+', label: 'Years of QA Engineering', decimals: 1 },
  { value: 400, suffix: '+', label: 'Test Cases Designed', decimals: 0 },
  { value: 40, suffix: '%', label: 'Testing Cycle Reduction', decimals: 0 },
  { value: 95, suffix: '%', label: 'Defect Detection Efficiency', decimals: 0 },
  { value: 99, suffix: '%', label: 'Defect-Free Delivery Contribution', decimals: 0 },
] as const

export const projects = [
  {
    id: 'tmus',
    name: 'TMUS Backend',
    category: 'Telecom / Home Wi-Fi Backend',
    description:
      'Backend microservices enabling mobile application requests for Wi-Fi password updates, connected-device retrieval, parental controls, and speed checks.',
    work: [
      'Request routing validation',
      'Service orchestration testing',
      'CPE command validation',
      'Positive and failure scenario testing',
      'CAMP integration testing',
      'Cujo integration testing',
      'AirTies integration testing',
    ],
    tags: [
      'API Testing',
      'Microservices',
      'Integration Testing',
      'CPE',
      'CAMP',
      'Cujo',
      'AirTies',
    ],
    highlight: null,
    architecture: [
      'Mobile App',
      'TMUS Backend',
      'Microservices',
      'CAMP / Cujo / AirTies',
      'Router / CPE',
    ],
  },
  {
    id: 'magnus',
    name: 'Magnus',
    category: 'Router Device Management Platform',
    description:
      'A centralized router-management platform supporting device information, firmware operations, router restart/reboot, and configuration management.',
    work: [
      'Rest Assured API automation',
      'REST response validation',
      'Router state validation',
      'Firmware update/downgrade testing',
      'Configuration validation',
      'API mocking',
      'Regression testing',
      'Integration testing',
      'Containerized environment validation',
    ],
    tags: [
      'Java',
      'Rest Assured',
      'Postman',
      'Spring Boot',
      'API Mocking',
      'Docker',
      'Kubernetes',
      'Jenkins',
      'JIRA',
    ],
    highlight: null,
    architecture: [
      'Client Request',
      'Management APIs',
      'Device Services',
      'Firmware / Config',
      'Router State',
    ],
  },
  {
    id: '7eleven-digital',
    name: '7-Eleven Digital',
    category: 'Retail Digital Application',
    description:
      'Retail web and mobile application quality engineering covering functional, regression, usability, API, and mobile scenarios.',
    work: [
      'Functional and regression coverage',
      'Usability validation',
      'REST API checks',
      'Mobile scenario testing',
    ],
    tags: [
      'Selenium',
      'Rest Assured',
      'Postman',
      'TestNG',
      'Maven',
      'Jenkins',
      'Git',
      'GitHub',
      'JIRA',
    ],
    highlight: '40% reduction in testing cycle time through automation.',
    architecture: ['Web / Mobile', 'Application Layer', 'REST APIs', 'Quality Gates'],
  },
  {
    id: 'nfum',
    name: 'NFUM',
    category: 'Insurance Platform',
    description:
      'Insurance platform testing covering functionality, user experience, backend validation, and customer-service workflows.',
    work: [
      'Functional and UX validation',
      'Backend checks',
      'Customer-service workflow testing',
    ],
    tags: [
      'Java',
      'Selenium WebDriver',
      'Postman',
      'TestNG',
      'Maven',
      'MySQL',
      'Jenkins',
      'GitHub',
      'Microsoft Dynamics 365',
      'Azure DevOps',
    ],
    highlight:
      'Testing and customer-lifecycle analysis contributed to approximately a 15% improvement in customer retention.',
    architecture: [
      'Customer Portal',
      'Service Workflows',
      'Backend Validation',
      'Dynamics 365',
    ],
  },
] as const

export const techCategories = [
  {
    id: 'programming',
    label: 'Programming',
    items: ['Java', 'Python', 'JavaScript'],
  },
  {
    id: 'backend',
    label: 'Backend & API',
    items: [
      'REST APIs',
      'Rest Assured',
      'Postman',
      'Spring Boot Services',
      'Microservices Testing',
      'API Automation',
      'Integration Testing',
    ],
  },
  {
    id: 'web',
    label: 'Web Automation',
    items: ['Selenium WebDriver', 'TestNG', 'Maven', 'Cucumber', 'BDD'],
  },
  {
    id: 'mobile',
    label: 'Mobile',
    items: ['Appium', 'Android', 'iOS'],
  },
  {
    id: 'devops',
    label: 'DevOps',
    items: ['Jenkins', 'Docker', 'Kubernetes', 'Git', 'GitHub'],
  },
  {
    id: 'database',
    label: 'Database',
    items: ['MySQL', 'MongoDB'],
  },
  {
    id: 'qm',
    label: 'Quality Management',
    items: ['JIRA', 'Azure DevOps', 'TestRail', 'Bugzilla', 'HP ALM', 'Radar'],
  },
  {
    id: 'testing',
    label: 'Testing',
    items: [
      'Functional',
      'Regression',
      'Integration',
      'System',
      'Smoke',
      'Sanity',
      'UAT',
      'End-to-End',
      'API',
      'Microservices',
      'UI',
      'Globalization',
      'Localization',
    ],
  },
] as const

export const automationFramework = {
  title: 'How I Think About Test Automation',
  description:
    'Effective automation is about maintainability, reusable components, test-data management, reporting, CI/CD integration, and meaningful validation — not simply automating test cases.',
  layers: [
    { id: 'cases', label: 'Test Cases', branch: 'center' },
    { id: 'runners', label: 'TestNG / Cucumber', branch: 'center' },
    { id: 'framework', label: 'Automation Framework', branch: 'center' },
    { id: 'selenium', label: 'Selenium', branch: 'left' },
    { id: 'rest', label: 'Rest Assured', branch: 'right' },
    { id: 'ui', label: 'Web UI', branch: 'left' },
    { id: 'api', label: 'REST APIs', branch: 'right' },
    { id: 'report', label: 'Validation / Reporting', branch: 'center' },
    { id: 'ci', label: 'Jenkins CI/CD', branch: 'center' },
  ],
} as const

export const achievements = [
  {
    title: 'Employee of the Month',
    description:
      'Recognized for improving testing efficiency through automation framework implementation.',
  },
  {
    title: 'Quality Delivery',
    description:
      'Played a key role in achieving 99% defect-free delivery for a critical client application.',
  },
  {
    title: 'Mentorship',
    description:
      'Trained and mentored junior team members on automation frameworks and testing tools.',
  },
] as const

export const certifications = [
  'Selenium LambdaTest 101',
  'Selenium WebDriver',
  'Core Java',
  'Generative AI',
  'Cloud Testing',
] as const

export const education = {
  degree: 'Master of Computer Science',
  period: 'Jan 2023 – Jan 2025',
} as const

export const languages = ['English', 'Hindi'] as const

export const contact = {
  headline: 'Let’s Build Reliable Software',
  supporting:
    'Interested in backend quality engineering, API automation, microservices testing, test automation frameworks, or SDET opportunities? Let’s connect.',
} as const

export const heroArchitecture = [
  'Mobile App',
  'Backend API',
  'Microservices',
  'Router / CPE',
  'External Services',
] as const

export const terminalLines = [
  { prompt: '$ whoami', value: 'Kundan Kumar' },
  { prompt: '$ role', value: 'SDET / QA Automation Engineer' },
  { prompt: '$ focus', value: 'Backend APIs · Microservices · Automation Engineering' },
  { prompt: '$ status', value: 'Building reliable software ✓' },
] as const
