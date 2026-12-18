export type Evidence = 'implemented' | 'customised' | 'documented' | 'proposed'

export interface Link {
  label: string
  href: string
}

export interface ProfileData {
  name: string
  role: string
  company: string
  positioning: string[]
  email: string
  github: string
  linkedin: string
  hackerrank: string
  resumeHref: string
  heroHeadline: [string, string]
  heroDescription: string
  siteUrl: string
}

export interface TimelineEntry {
  when: string
  what: string
  where: string
  current?: boolean
}

export interface ExperienceItem {
  title: string
  body: string
  tag?: string
}

export type SkillContext = 'work' | 'project' | 'familiar'

export interface SkillGroup {
  icon: string
  title: string
  blurb: string
  items: { name: string; context: SkillContext }[]
}

export interface ProjectSummary {
  slug: string
  path: string
  name: string
  category: string
  headline: string
  description: string
  highlights: string[]
  flagship?: boolean
  ownership: string
}
