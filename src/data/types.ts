export type Locale = 'en' | 'id';

export interface DiagramNode {
  id: string;
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
  inferred?: boolean;
}

export interface DiagramEdge {
  from: string;
  to: string;
  style: 'solid' | 'dashed';
  label?: string;
}

export interface DiagramData {
  title: string;
  desc: string;
  width: number;
  height: number;
  nodes: DiagramNode[];
  edges: DiagramEdge[];
}

export interface CaseStudyShared {
  id: string;
  num: string;
  name: string;
  category: string;
  year: string;
  layout: 'split' | 'wide' | 'inverted';
  repoUrl?: string;
  liveUrl?: string;
  stack: string[];
  diagram: DiagramData;
}

export interface CaseStudyText {
  problemContext: string;
  engineeringApproach: string;
  keyImplementation: string[];
}

export interface ExperienceShared {
  id: string;
  period: string;
  company: string;
  role: string;
  systemCategory: string;
}

export interface ExperienceText {
  contributions: string[];
}

export interface SkillGroup {
  number: string;
  title: string;
  skills: string[];
}

export interface EducationRecord {
  degree: string;
  institution: string;
  gpa: string;
  program: string;
}

export interface SharedData {
  person: {
    fullName: string;
    monogram: string;
    rolePrimary: string;
    roleSecondary: string;
    country: string;
    city: string;
    email: string;
    githubUser: string;
    githubUrl: string;
    linkedinUser: string;
    linkedinUrl: string;
    cvUrl: string;
  };
  education: EducationRecord;
  experiences: ExperienceShared[];
  caseStudies: CaseStudyShared[];
  skills: SkillGroup[];
}

export interface SiteText {
  meta: {
    title: string;
    description: string;
  };
  utility: {
    status: string;
    locationLabel: string;
  };
  nav: {
    about: string;
    experience: string;
    caseStudies: string;
    skills: string;
    contact: string;
    hireMe: string;
    cv: string;
    cvUnavailable: string;
    menuOpen: string;
    menuClose: string;
    switchLangAria: string;
  };
  hero: {
    statement: string;
    summary: string;
    btnExplore: string;
    btnContact: string;
    diagramTitle: string;
    diagramDesc: string;
  };
  about: {
    sectionNum: string;
    sectionTitle: string;
    manifestoHeading: string;
    manifestoBody: string[];
    dossierHeading: string;
    dossierParagraphs: string[];
    academicHeading: string;
    labels: {
      degree: string;
      institution: string;
      gpa: string;
      program: string;
    };
  };
  experience: {
    sectionNum: string;
    sectionTitle: string;
    tableHeaders: {
      logId: string;
      period: string;
      entity: string;
      role: string;
      category: string;
      contributions: string;
    };
    entries: Record<string, ExperienceText>;
  };
  caseStudies: {
    sectionNum: string;
    sectionTitle: string;
    labels: {
      problem: string;
      approach: string;
      architecture: string;
      implementation: string;
      stack: string;
      repoLink: string;
      liveLink: string;
      inferredNote: string;
    };
    studies: Record<string, CaseStudyText>;
  };
  skills: {
    sectionNum: string;
    sectionTitle: string;
  };
  contact: {
    sectionNum: string;
    sectionTitle: string;
    headline: string;
    lead: string;
    labels: {
      email: string;
      github: string;
      linkedin: string;
      cv: string;
      copyEmail: string;
      copiedNotice: string;
      notPublished: string;
    };
  };
  footer: {
    pageInfo: string;
    wibClock: string;
    rights: string;
  };
}
