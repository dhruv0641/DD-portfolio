import { ProjectData, BlogPostData } from '@/types';
import { CertificateData } from '@/services/certificateService';
import { SkillCategory } from '@/services/skillService';
import { ExperienceData } from '@/services/experienceService';
import { EducationData } from '@/services/educationService';
import { TestimonialData } from '@/services/testimonialService';
import { ServiceData } from '@/services/coreService';
import { SeoData } from '@/services/seoService';

export const fallbackSettings: Record<string, string> = {
  name: 'Dhruv Dobariya',
  title: 'AI Engineer | Cybersecurity',
  tagline: 'Building intelligent and secure systems.',
  bio: 'An Applied AI Engineer designing the orchestration structures, state guardrails, and validation pipelines that transform stochastic model outputs into robust, deterministic systems.',
  ctaText: 'Explore Selected Work',
  contactEmail: 'dhruv.dobariya0641@gmail.com',
  githubUrl: 'https://github.com/dhruv0641',
  linkedinUrl: 'https://www.linkedin.com/in/dhruvdobariya',
  instagramUrl: 'https://instagram.com',
  status: 'AVAILABLE FOR NEW WORK',
  themeMode: 'dark',
  colorBg: '#090909',
  colorSurface: '#111111',
  colorText: '#F5F5F5',
  colorTextMuted: '#A1A1AA',
  colorAccent: '#0066FF',
  colorAccentRgb: '0, 102, 255',
  radius: '8px',
  showNoise: '1',
  reduceMotion: '0',
  cursorAura: '1',
  thoughtWave: '1',
  // Hero section settings
  heroTitlePrefix: 'Designing',
  heroTitleItalic: 'deterministic',
  heroTitleSuffix: 'workflows for AI agents.',
  heroCta1Text: 'Explore Case Studies',
  heroCta1Link: '#work',
  heroCta2Text: "Let's Build Together",
  heroCta2Link: '#build',
  // About / Identity section settings
  aboutTitlePrefix: 'Building software',
  aboutTitleItalic: 'that solves real problems.',
  aboutParagraph1: 'I operate at the intersection of machine cognition and human agency. Most modern AI products expose the raw, chaotic mechanics of underlying models. I believe software should tame that chaos—delivering high-utility, predictable, and deeply respectful interactions.',
  aboutParagraph2: 'I write robust, multi-agent state machines, optimized retrieval schemas, and evaluation harnesses. My work is built to be fast, production-ready, and architected to safeguard user attention instead of taxing it.',
  // Core Beliefs settings
  belief1Title: 'Human first, model second',
  belief1Desc: 'AI should elevate and extend human capability, not replace or simulate it. We construct software to empower human intent, not to create automated noise.',
  belief2Title: 'Deterministic guardrails',
  belief2Desc: 'Stochastic models produce unpredictable results. We wrap intelligence in mathematical guardrails, ensuring reliability in high-stakes environments.',
  belief3Title: 'Performance is respect',
  belief3Desc: 'Lag is cognitive drag. Orchestration, retrieval, and interface rendering are optimized for zero latency, respecting the flow state of the operator.',
  // Engineering Case Study settings
  caseStudyHeading: 'Designing scalable software for production environments.',
  caseStudyRole: 'Lead AI Engineer',
  caseStudyTimeline: '12 Weeks (Q1 2026)',
  caseStudyTech: 'Python, LangGraph, Qdrant, Claude 3.5 Sonnet, AWS ECS',
  caseStudyContextTitle: 'The Context',
  caseStudyContextText: 'Enterprise workflows were heavily dependent on manual data entry and unstructured review steps, creating a 12-hour turnaround bottleneck. Automated scripts failed to handle variance in document formats and unstructured inputs.',
  caseStudyChallengeTitle: 'The Challenge',
  caseStudyChallengeText: 'Parsing unstructured data tables and files into strict schema formats. Standard retrieval-augmented generation suffered from context leakage and output hallucination loops, causing errors in downstream production databases.',
  // Process section settings
  processHeadingPrefix: 'How I design and build',
  processHeadingItalic: 'production systems.',
  processSubtitle: 'A live simulation of the complete request lifecycle—from query ingestion to production processing and delivery.',
  // Contact section settings
  contactHeadingPrefix: "Let's build software",
  contactHeadingItalic: 'that solves real problems.',
  contactParagraph: "Whether you are looking to design robust backend architectures, scale query systems, or integrate intelligence into high-touch interfaces, I'm always open to talking design and implementation.",
};

export const fallbackProfile = {
  id: 'default-profile',
  name: 'Dhruv Dobariya',
  title: 'AI Engineer | Cybersecurity',
  tagline: 'Building intelligent and secure systems.',
  bio: 'An Applied AI Engineer designing the orchestration structures, state guardrails, and validation pipelines that transform stochastic model outputs into robust, deterministic systems.',
  contactEmail: 'dhruv.dobariya0641@gmail.com',
  location: 'Surat, India',
  resumeUrl: '#',
};

export const fallbackProjects: ProjectData[] = [];

export const fallbackBlogs: BlogPostData[] = [];

export const fallbackSkills: SkillCategory[] = [
  {
    id: 'cat-1',
    name: 'AI Engineering',
    skills: [
      { id: 's-1', name: 'LLM Orchestration (LangChain, LlamaIndex)', proficiency: 92 },
      { id: 's-2', name: 'Vector Search & pgvector', proficiency: 88 },
      { id: 's-3', name: 'Prompt Engineering & Guardrails', proficiency: 95 },
      { id: 's-4', name: 'RAG Architecture & Tuning', proficiency: 90 },
    ]
  },
  {
    id: 'cat-2',
    name: 'Software Engineering',
    skills: [
      { id: 's-5', name: 'Next.js & React', proficiency: 90 },
      { id: 's-6', name: 'TypeScript & Node.js', proficiency: 92 },
      { id: 's-7', name: 'Python & FastAPI', proficiency: 87 },
      { id: 's-8', name: 'SQL & Database Design', proficiency: 85 },
    ]
  }
];

export const fallbackExperience: ExperienceData[] = [];

export const fallbackEducation: EducationData[] = [];

export const fallbackCertificates: CertificateData[] = [];

export const fallbackTestimonials: TestimonialData[] = [];

export const fallbackServices: ServiceData[] = [
  {
    id: 'serv-1',
    name: 'Agentic System Design',
    description: 'Designing deterministic workflow state-machines, feedback guardrails, and validation structures for LLM products.',
    position: 0,
    status: 'active',
  },
  {
    id: 'serv-2',
    name: 'Enterprise RAG Architectures',
    description: 'Optimizing retrieval pipelines with semantic caching, hybrid BM25 search, cross-encoder rerankers, and vector DB tuning.',
    position: 1,
    status: 'active',
  }
];

export const fallbackSeo: SeoData = {
  id: 'default-seo',
  metaDescription: 'Portfolio of Dhruv Dobariya, an Applied AI Engineer building robust, deterministic agentic products.',
  ogImage: '/uploads/hero_visual.png',
  twitterCard: 'summary_large_image',
};
