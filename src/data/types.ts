export type Locale = 'en' | 'id';

export interface DiagramNodeGeometry {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  inferred?: boolean;
}

export interface DiagramEdgeGeometry {
  from: string;
  to: string;
  style: 'solid' | 'dashed';
}

export interface DiagramNode extends DiagramNodeGeometry {
  label: string;
}

export interface DiagramEdge extends DiagramEdgeGeometry {
  label?: string;
}

export interface DiagramGeometry {
  width: number;
  height: number;
  nodes: DiagramNodeGeometry[];
  edges: DiagramEdgeGeometry[];
}

export interface DiagramText {
  title: string;
  desc: string;
  nodes: Record<string, string>;
  edges: Record<string, string>;
}

export interface DiagramData {
  title: string;
  desc: string;
  width: number;
  height: number;
  nodes: DiagramNode[];
  edges: DiagramEdge[];
}

export interface LiveSubLink {
  label: string;
  url: string;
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
  liveLinks?: LiveSubLink[];
  stack: string[];
  diagram: DiagramGeometry;
}

export interface CaseStudyText {
  category?: string;
  problemContext: string;
  engineeringApproach: string;
  keyImplementation: string[];
  diagram: DiagramText;
}

export interface ExperienceShared {
  id: string;
  period: string;
  company: string;
  role: string;
  systemCategory: string;
}

export interface ExperienceText {
  role?: string;
  systemCategory?: string;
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
    roleSecondary: string;
    statement: string;
    profileLabel: string;
    summary: string;
    btnExplore: string;
    btnContact: string;
    diagramHeader: string;
    diagramTitle: string;
    diagramDesc: string;
    diagramCaption: string;
    diagramNodes: {
      hardwareTitle: string;
      hardwareSub: string;
      clientTitle: string;
      clientSub: string;
      serverTitle: string;
      serverSub: string;
      upEdge1: string;
      upEdge2: string;
      downEdge1: string;
      downEdge2: string;
    };
  };
  about: {
    sectionNum: string;
    sectionTitle: string;
    manifestoEyebrow: string;
    manifestoHeading: string;
    manifestoBody: string[];
    dossierEyebrow: string;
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
      diagramPrefix: string;
    };
    studies: Record<string, CaseStudyText>;
  };
  skills: {
    sectionNum: string;
    sectionTitle: string;
    groupTitles: Record<string, string>;
  };
  contact: {
    sectionNum: string;
    sectionTitle: string;
    headline: string;
    lead: string;
    labels: {
      email: string;
      emailStatus: string;
      github: string;
      githubStatus: string;
      linkedin: string;
      linkedinStatus: string;
      cv: string;
      cvStatus: string;
      cvAction: string;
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
