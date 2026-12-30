export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  locationOrMode?: string;
  period: string;
  isCurrent: boolean;
  bullets: string[];
  tags: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  period?: string;
  category: 'Analytics' | 'Campaigns';
  tools: string[];
  summary: string;
  highlights: string[];
  outcome: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  details?: string;
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  year: string;
  detail?: string;
}

export interface ResumeData {
  fullName: string;
  shortName: string;
  initials: string;
  headlineRole: string;
  brandBadgeLeft: string;
  brandBadgeRight: string;
  heroPillBadge: string;
  heroHeadlineLine1: { white: string; accent: string };
  heroHeadlineLine2: { white: string; accent: string };
  availabilityText: string;
  contact: {
    phone: string;
    phoneHref: string;
    email: string;
    linkedinUrl: string;
    linkedinLabel: string;
  };
  summary: string;
  heroGreeting: string;
  heroParagraph1: string;
  heroParagraph2: string;
  heroParagraph3: string;
  heroTagline: string;
  experience: ExperienceItem[];
  projects: ProjectItem[];
  skillGroups: SkillGroup[];
  education: EducationItem[];
  certifications: CertificationItem[];
}

export const resumeData: ResumeData = {
  fullName: 'Adwaith Chandran P.U',
  shortName: 'Adwaith',
  initials: 'AC',
  headlineRole: 'MBA Marketing & Business Analytics',
  brandBadgeLeft: 'Marketing',
  brandBadgeRight: 'Analytics',
  heroPillBadge: 'Marketer × Demand Gen × Business Analytics',
  heroHeadlineLine1: { white: 'Every', accent: 'Brand' },
  heroHeadlineLine2: { white: 'Has a', accent: 'Story' },
  availabilityText: 'Open to demand generation opportunities',
  contact: {
    phone: '+91-9747298017',
    phoneHref: 'tel:+919747298017',
    email: 'adwaithchandrenadwaith@gmail.com',
    linkedinUrl: 'https://www.linkedin.com/in/adwaith-chandran-p-u-2180492a7/',
    linkedinLabel: 'linkedin.com/in/adwaith-chandran-p-u-2180492a7',
  },
  summary:
    'Marketing graduate (MBA) with experience in demand generation, lead generation, and inside sales. Supported lead outreach, follow-ups, and pipeline movement at Testhouse India, working with sales and marketing teams to drive conversions. Currently a Marketing Intern in Demand Generation, combining lead generation with SEO and content support. Familiar with Google Analytics, Meta Business Suite, MS Excel, Power BI, and Canva for campaign tracking. Seeking a demand generation role to drive pipeline growth.',
  heroGreeting: "Hi, I'm Adwaith Chandran P.U.",
  heroParagraph1:
    "I'm a curious mind with a passion for marketing, creativity, and the stories behind every brand. I enjoy exploring how ideas connect with people, how brands build their identity, and how the right strategy can turn ideas into meaningful impact.",
  heroParagraph2:
    'With experience in Demand Generation and skills in marketing, market research, data analysis, Excel, SQL, and Power BI, I bring together creative thinking and analytical insights to explore new opportunities and solve business challenges.',
  heroParagraph3:
    "I believe great marketing is more than just reaching an audience—it's about understanding people, creating connections, and making every interaction count.",
  heroTagline: "I'm Here to Make It Matter.",
  experience: [
    {
      id: 'testhouse-india',
      role: 'Marketing Intern - Demand Generation | Marketing Inside Sales & India Sales',
      company: 'Testhouse India',
      period: 'August 2026 – Present',
      isCurrent: true,
      bullets: [
        'Supported inside sales and marketing activities for the India market, including lead outreach, follow-ups, and prospect communication.',
        'Coordinated with the sales and marketing teams to move leads through the pipeline and support client conversions.',
        'Maintained lead and client records and tracked outreach activity to support sales reporting.',
      ],
      tags: ['Demand Generation', 'Inside Sales', 'Pipeline Movement', 'Lead Outreach'],
    },
    {
      id: 'digicult-global',
      role: 'Marketing Intern',
      company: 'Digicult Global Pvt Ltd',
      locationOrMode: 'Remote',
      period: 'October 2025 – November 2025',
      isCurrent: false,
      bullets: [
        'Assisted in planning and executing digital marketing campaigns across social media platforms, increasing brand visibility and audience engagement.',
        'Created and scheduled content for Instagram and Facebook while maintaining a consistent brand voice.',
        'Conducted market research and competitor analysis to identify trends and support the team’s strategic decisions.',
        'Tracked campaign metrics (reach, impressions, engagement rate) using Google Analytics and Meta Insights.',
      ],
      tags: ['Social Media Campaigns', 'Competitor Analysis', 'Google Analytics', 'Meta Insights'],
    },
  ],
  projects: [
    {
      id: 'csat-analysis',
      title: 'Customer Satisfaction (CSAT) Analysis Project',
      subtitle: 'Marketing Research & Analytics',
      category: 'Analytics',
      tools: ['MS Excel', 'Power BI'],
      summary:
        'Analysed Customer Satisfaction (CSAT) data to measure customer experience, uncover satisfaction drivers, and translate feedback into clear visual dashboards.',
      highlights: [
        'Analysed Customer Satisfaction (CSAT) data to measure customer experience and identify the factors affecting satisfaction.',
        'Summarised CSAT scores and feedback trends into clear charts and dashboards for easy interpretation.',
        'Recommended improvements to service and customer engagement based on the findings.',
      ],
      outcome: 'Actionable service and engagement recommendations backed by Power BI and Excel dashboards.',
    },
    {
      id: 'campaign-client-acquisition',
      title: 'Marketing Campaign Management & Client Acquisition Project',
      subtitle: 'Client Pitching, Content & Campaign Delivery',
      period: 'October 2025 – November 2025',
      category: 'Campaigns',
      tools: ['Canva', 'Meta Business Suite', 'MS Excel', 'Google Analytics'],
      summary:
        'Developed pitch proposals and aligned campaign messaging across content, ad production, and client coordination, contributing to 3 new client acquisitions.',
      highlights: [
        'Prepared and presented marketing proposals in client pitches, contributing to the acquisition of 3 new clients.',
        'Developed pitch content with the Content Marketing team, aligning messaging with each client’s brand identity and business objectives.',
        'Supported end-to-end advertisement production, assisting the advertising team during ad shoots for promotional photo and video materials.',
        'Managed client communication and follow-ups, ensuring smooth coordination between clients and internal teams.',
      ],
      outcome: 'Contributed to the acquisition of 3 new clients through tailored pitch proposals and campaign execution.',
    },
  ],
  skillGroups: [
    {
      id: 'digital-marketing',
      title: 'Digital Marketing',
      description: 'Planning, content production, and social channel execution for brand visibility.',
      skills: [
        'Social Media Marketing',
        'Content Marketing Strategy',
        'Campaign Planning & Execution',
        'Content Creation & Scheduling',
      ],
    },
    {
      id: 'sales-client-handling',
      title: 'Sales & Client Handling',
      description: 'Moving prospects from initial outreach through pitch delivery and follow-up.',
      skills: [
        'Inside Sales',
        'Lead Follow-up',
        'Client Communication',
        'Proposal & Pitch Preparation',
      ],
    },
    {
      id: 'research-analytics',
      title: 'Research & Analytics',
      description: 'Turning customer feedback and competitive research into practical recommendations.',
      skills: [
        'Consumer Behaviour Analysis',
        'Competitive Analysis',
        'Market Research',
        'CSAT Analysis',
        'Data Analytics',
      ],
    },
    {
      id: 'tools',
      title: 'Tools',
      description: 'Analytics, reporting, design, and campaign tracking platforms.',
      skills: [
        'Google Analytics',
        'Meta Business Suite',
        'MS Excel',
        'Power BI',
        'Canva',
        'SQL (basic)',
      ],
    },
  ],
  education: [
    {
      id: 'mba',
      degree: 'MBA',
      institution: 'Kerala Institute of Co-operative Management, University of Kerala',
      period: '2024–2026',
    },
    {
      id: 'bcom',
      degree: 'B.Com Co-operation (Distance Education)',
      institution: 'University of Kerala',
      period: 'Graduated 2023',
      details: 'CGPA: 5.76/10',
    },
  ],
  certifications: [
    {
      id: 'google-data-analytics',
      name: 'Google Data Analytics Certificate',
      issuer: 'Coursera',
      year: '2024',
      detail: 'SQL, data cleaning, dashboards, and presentations',
    },
    {
      id: 'content-marketing-strategy',
      name: 'Content Marketing Strategy',
      issuer: 'Microsoft',
      year: '2026',
    },
    {
      id: 'business-analytics-excel',
      name: 'Business Analytics with Excel',
      issuer: 'Microsoft',
      year: '2025',
    },
    {
      id: 'business-communication-essentials',
      name: 'Business Communication Essentials',
      issuer: 'IIM Bangalore',
      year: '2026',
    },
    {
      id: 'principles-of-management',
      name: 'Principles of Management',
      issuer: 'Banaras Hindu University',
      year: '2025',
    },
  ],
};
