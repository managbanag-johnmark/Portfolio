export const resumeData = {
  personal: {
    name: 'John Mark E. Managbanag',
    shortName: 'John Mark Managbanag',
    initials: 'JM',
    title: 'Backend Developer, QA Tester & IT Operations',
    academicStatus: 'BS in Information Technology • PUP-Taguig',
    location: 'Central Bicutan, Taguig City, Metro Manila',
    phone: '+63 961 168 6447',
    phoneRaw: '+639611686447',
    email: 'jmmanagbanag123@gmail.com',
    github: 'https://github.com/managbanag-johnmark',
    githubHandle: 'github.com/managbanag-johnmark',
    facebook: 'https://www.facebook.com/johnmark.managbanag',
    facebookHandle: 'facebook.com/johnmark.managbanag',
    avatarUrl: '/profile.jpg',
    resumePdfUrl: '/Managbanag_JohnMark_Resume.pdf',
    resumeDocxUrl: '/Managbanag_JohnMark_Resume.docx',
    summaryLead:
      'Building resilient backend systems and catching edge cases before they reach production.',
    summary:
      'I engineer clean database workflows with Laravel and MySQL, validate software end-to-end through rigorous QA testing, and keep systems and network infrastructure running reliably.'
  },

  metrics: [
    {
      value: '03',
      label: 'Featured Systems',
      detail: 'Web Backend, Desktop Engine & System Utility'
    },
    {
      value: '09',
      label: 'Technical Domains',
      detail: 'Backend, Frontend, QA, DevOps, Security & Systems'
    },
    {
      value: 'Live',
      label: 'Production Platform',
      detail: 'puptas.undraftedbsit2027.com'
    },
    {
      value: '2027',
      label: 'BSIT Cohort',
      detail: 'Polytechnic University of the Philippines – Taguig'
    }
  ],

  education: [
    {
      institution: 'Polytechnic University of the Philippines – Taguig Branch',
      location: 'Taguig City, Metro Manila',
      degree: 'Bachelor of Science in Information Technology (BSIT)',
      period: 'Expected Graduation: 2027',
      statusBadge: '4th Year BSIT'
    }
  ],

  skillCategories: [
    {
      id: 'qa-ops',
      index: '01',
      category: 'Quality Assurance & IT Operations',
      description: 'End-to-end verification, data validation, UAT, and systematic operational troubleshooting.',
      skills: [
        'Functional Testing',
        'Data Validation',
        'User Acceptance Testing (UAT)',
        'Issue Tracking & Documentation',
        'Technical Troubleshooting'
      ]
    },
    {
      id: 'backend-dev',
      index: '02',
      category: 'Backend Development',
      description: 'Server-side architecture, ORM data modeling, asynchronous job queues, and RESTful APIs.',
      skills: [
        'Laravel',
        'Eloquent ORM',
        'REST APIs',
        'Queues and Job Scheduling'
      ]
    },
    {
      id: 'frontend-dev',
      index: '03',
      category: 'Frontend',
      description: 'Component-based web interfaces, semantic markup, and responsive styling.',
      skills: [
        'Vue.js (basic)',
        'HTML',
        'CSS (basic)'
      ]
    },
    {
      id: 'infra-devops',
      index: '04',
      category: 'Infrastructure & DevOps',
      description: 'Cloud deployment pipelines, in-memory caching/queues, and collaborative version control.',
      skills: [
        'Railway',
        'Redis',
        'Git',
        'GitHub'
      ]
    },
    {
      id: 'security',
      index: '05',
      category: 'Security',
      description: 'Access governance, system activity auditing, and Philippine data privacy compliance.',
      skills: [
        'Role-Based Access Control (RBAC)',
        'Audit Logging',
        'Data Privacy Compliance (RA 10173)'
      ]
    },
    {
      id: 'db-data',
      index: '06',
      category: 'Databases & Data Tools',
      description: 'Relational database management, SQL querying, data cleaning, and reporting analytics.',
      skills: [
        'MySQL',
        'SQL Querying',
        'Data Cleaning',
        'Reporting & Dashboards'
      ]
    },
    {
      id: 'systems-admin',
      index: '07',
      category: 'Systems & Networking',
      description: 'Operating system administration, disk storage management, and virtualized environments.',
      skills: [
        'Windows & Linux Administration',
        'Disk Partitioning & Provisioning',
        'Virtualization'
      ]
    },
    {
      id: 'networking',
      index: '08',
      category: 'Networking',
      description: 'Network topology simulation, IPv4 addressing, wireless configuration, and physical cabling.',
      skills: [
        'Cisco Packet Tracer',
        'IPv4 Addressing',
        'Network Types and Media',
        'Wireless Access',
        'Crimping'
      ]
    },
    {
      id: 'tools-scripting',
      index: '09',
      category: 'Tools & Scripting Literacy',
      description: 'Automation scripting and multi-language programming foundation.',
      skills: [
        'PowerShell (basic)',
        'PHP',
        'Python',
        'Java (basic)',
        'JavaScript (basic)',
        'C++ (basic)'
      ]
    }
  ],

  projects: [
    {
      id: 'puptas',
      number: '01',
      title: 'PUP-Taguig Admission System (PUPTAS)',
      role: 'Backend Developer',
      category: 'Backend & Database Engineering',
      subtitle: 'Centralized Admission & Document Tracking Platform',
      techStack: ['MySQL', 'Laravel', 'Vue.js', 'Laravel Mail', 'Resend'],
      liveUrl: 'https://puptas.undraftedbsit2027.com',
      liveLabel: 'puptas.undraftedbsit2027.com',
      status: 'Live in Production',
      overview:
        'A centralized web-based student admission and document tracking platform built for PUP-Taguig that replaces manual paper-based procedures with online document submission, automated email notifications using Laravel Mail with Resend, and real-time administrative reporting.',
      highlights: [
        'Managed backend database operations and system workflows for a centralized web-based admission platform, replacing manual paper-based procedures with online document submission and real-time tracking.',
        'Configured automated email notification workflows using Laravel Mail with Resend as the email provider for interview schedules, pending requirements, and admission status updates across the applicant lifecycle.',
        'Built dynamic administrative reports and dashboards tracking application volumes, completion rates, and decision timelines to support staff decision-making.',
        'Monitored system stability, troubleshot operational issues, and maintained data integrity during active student admission periods.'
      ],
      architectureSteps: [
        {
          stage: '01 / Online Submission',
          detail: 'Applicants submit admission documents digitally through the Vue.js portal.'
        },
        {
          stage: '02 / Laravel & MySQL Core',
          detail: 'Eloquent ORM and relational database workflows manage requirement verification and applicant states.'
        },
        {
          stage: '03 / Laravel Mail + Resend',
          detail: 'Automated email notification workflows via Laravel Mail with Resend deliver lifecycle updates.'
        },
        {
          stage: '04 / Executive Dashboards',
          detail: 'Dynamic administrative reports track application volume, completion rates, and timelines.'
        }
      ]
    },
    {
      id: 'movie-reco',
      number: '02',
      title: 'Movie-Reco (Content-Based Recommendation System)',
      role: 'QA Tester',
      category: 'Quality Assurance & Data Validation',
      subtitle: 'Desktop Recommendation & Metadata Application',
      techStack: ['Python', 'Functional Testing', 'Data Validation', 'GUI Testing'],
      liveUrl: null,
      liveLabel: 'Desktop Application',
      status: 'QA Verified',
      overview:
        'A Python desktop content-based recommendation engine and metadata explorer. Executed comprehensive functional testing and dataset validation to ensure accurate title suggestions, reliable session persistence, and polished GUI interactions.',
      highlights: [
        'Executed functional and data validation testing on the content-based recommendation engine and movie/user datasets to verify accurate title suggestions.',
        'Tested user authentication, profile preferences, and recommendation history logging to ensure consistent data persistence across sessions.',
        'Evaluated interactive GUI workflows and edge cases, documenting output discrepancies and verifying fixes to improve overall usability.'
      ],
      architectureSteps: [
        {
          stage: '01 / Engine & Dataset Audit',
          detail: 'Validated content-based similarity calculations against movie and user metadata datasets.'
        },
        {
          stage: '02 / Persistence Verification',
          detail: 'Tested authentication flows, profile preferences, and multi-session recommendation history.'
        },
        {
          stage: '03 / GUI Edge-Case Testing',
          detail: 'Audited interactive desktop views, search boundary states, and filter combinations.'
        },
        {
          stage: '04 / Issue Documentation',
          detail: 'Documented output discrepancies and verified bug fixes to elevate overall usability.'
        }
      ]
    },
    {
      id: 'disk-man',
      number: '03',
      title: 'Disk-Man (Windows Disk Care & Storage Utility)',
      role: 'QA Tester',
      category: 'Systems & Storage Utility QA',
      subtitle: 'System Maintenance & Storage Visualization Tool',
      techStack: ['PowerShell', 'End-to-End QA', 'Disk Partitioning', 'Storage Charts'],
      liveUrl: null,
      liveLabel: 'Windows System Utility',
      status: 'System Validated',
      overview:
        'A PowerShell-based Windows system maintenance and storage visualization tool. Conducted end-to-end functional testing across disk cleanup, partition/formatting workflows, virtual drive mounting, and user prompt error handling.',
      highlights: [
        'Conducted end-to-end functional testing across disk cleanup, system maintenance, and disk partitioning/formatting workflows to verify safe and accurate execution.',
        'Tested GUI navigation, folder storage chart generation, and virtual drive mounting scenarios to identify and prevent configuration or display errors.',
        'Validated user prompts and error handling across scripts to ensure clear instructions and reliable operation for technicians and end users.'
      ],
      architectureSteps: [
        {
          stage: '01 / Cleanup & Maintenance QA',
          detail: 'Verified safe execution of automated disk cleanup and Windows maintenance scripts.'
        },
        {
          stage: '02 / Partition & Virtual Mounts',
          detail: 'Tested disk partitioning, formatting workflows, and virtual drive mounting scenarios.'
        },
        {
          stage: '03 / Storage Chart Accuracy',
          detail: 'Validated folder storage chart generation and GUI navigation responsiveness.'
        },
        {
          stage: '04 / Prompt & Error Safety',
          detail: 'Audited technician prompts and error recovery across PowerShell scripts.'
        }
      ]
    }
  ]
};
