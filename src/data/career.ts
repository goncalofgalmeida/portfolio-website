/** A month written YYYY-MM, zero-padded so months sort and compare as strings. */
export type Month = `${number}-${0 | 1}${number}`

export interface CareerRole {
  title: string
  start: Month
  /** Left out while the role is current. */
  end?: Month
  /** Only the years are known: the bar uses the months, the text shows years. */
  yearsOnly?: boolean
}

export interface CareerEntry {
  id: string
  name: string
  url?: string
  place: string
  kind: 'work' | 'study'
  /** Also shown in the compact timeline on the home page. */
  featured?: boolean
  points?: string[]
  skills?: string[]
  /** Most recent first. */
  roles: CareerRole[]
}

/** Work and study, most recent first. */
export const CAREER: CareerEntry[] = [
  {
    id: 'pixelmatters',
    name: 'Pixelmatters',
    url: 'https://pixelmatters.com',
    place: 'Porto',
    kind: 'work',
    featured: true,
    skills: [
      'TypeScript',
      'Ruby on Rails',
      'AngularJS',
      'Docker',
      'Kubernetes',
    ],
    roles: [{ title: 'Full-Stack Engineer', start: '2025-07' }],
  },
  {
    id: 'boot-dev',
    name: 'Boot.dev',
    place: 'Remote',
    kind: 'study',
    skills: ['Python', 'TypeScript', 'Go', 'SQL', 'Docker', 'Kubernetes'],
    roles: [
      { title: 'Backend Developer Path', start: '2025-05', yearsOnly: true },
    ],
  },
  {
    id: 'worten',
    name: 'Worten',
    place: 'Guimarães',
    kind: 'work',
    roles: [{ title: 'Part-Time Salesman', start: '2024-12', end: '2025-04' }],
  },
  {
    id: '42-porto',
    name: '42 Porto',
    place: 'Porto',
    kind: 'study',
    featured: true,
    points: [
      'Learned low-level programming in C by building Unix programs.',
      'Built a 2D game, a program that exchanges data through Unix signals, and the base of a web server in a virtual machine.',
    ],
    skills: ['C', 'Unix'],
    roles: [
      {
        title: 'Common Core, Software Development',
        start: '2024-09',
        end: '2025-07',
        yearsOnly: true,
      },
    ],
  },
  {
    id: 'odin-project',
    name: 'The Odin Project',
    place: 'Remote',
    kind: 'study',
    points: [
      'Open-source, project-based course that runs from HTML to a Node.js backend with authentication and databases.',
    ],
    skills: ['JavaScript', 'Node.js', 'HTML', 'CSS'],
    roles: [
      {
        title: 'Full Stack JavaScript',
        start: '2024-01',
        end: '2025-03',
        yearsOnly: true,
      },
    ],
  },
  {
    id: 'bloomidea',
    name: 'Bloomidea',
    place: 'Braga',
    kind: 'work',
    featured: true,
    points: [
      'Managed small and medium projects, including IPC, Lenny Niemeyer and Ecoceno.',
      'Defined project requirements with stakeholders.',
      'Took part in testing and gave client support.',
    ],
    roles: [
      {
        title: 'Junior IT Project Manager, Internship',
        start: '2023-02',
        end: '2024-01',
      },
    ],
  },
  {
    id: 'sasocial',
    name: 'SASocial, IPVC',
    place: 'Remote',
    kind: 'work',
    points: [
      "Wrote copy for SASocial's website.",
      'Got a first taste of website management with WordPress.',
    ],
    roles: [
      {
        title: 'Communication Manager, Internship',
        start: '2022-11',
        end: '2023-01',
      },
    ],
  },
  {
    id: 'eye-innovations',
    name: 'Eye Innovations',
    place: 'Porto and Braga',
    kind: 'work',
    points: [
      'Set up the VAR screen and backup communications at Champions League and Europa League matches.',
      'Worked with international match teams.',
    ],
    roles: [
      { title: 'RRA Operator, Freelance', start: '2022-11', end: '2022-12' },
    ],
  },
  {
    id: 'esce',
    name: 'ESCE, IPVC',
    place: 'Portugal',
    kind: 'study',
    featured: true,
    roles: [
      {
        title: 'Postgraduate, Digital Marketing and E-Business',
        start: '2022-09',
        end: '2023-07',
        yearsOnly: true,
      },
      {
        title: 'Bachelor, Marketing and Business Communication',
        start: '2019-09',
        end: '2022-07',
        yearsOnly: true,
      },
    ],
  },
]
