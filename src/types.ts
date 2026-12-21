export type ViewId = 'overview' | 'roadmap' | 'tools' | 'labs' | 'assessment';

export type LabId =
  | 'terminal'
  | 'sqli'
  | 'xss'
  | 'password'
  | 'crypto'
  | 'http';

export type ToolCategory = 'all' | 'network' | 'web' | 'crypto' | 'system';

export interface LessonCodeExample {
  title: string;
  language: string;
  vulnerableLabel?: string;
  vulnerableCode?: string;
  secureLabel: string;
  secureCode: string;
  explanation: string;
}

export interface LessonCheck {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  summary: string;
  keyPoints: string[];
  procedure: {
    step: string;
    detail: string;
  }[];
  codeExample?: LessonCodeExample;
  defenseTips: string[];
  check: LessonCheck;
  relatedLabId?: LabId;
}

export interface RoadmapStage {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  level: '입문' | '기초' | '중급' | '실전';
  estimatedTime: string;
  overview: string;
  objectives: string[];
  lessons: Lesson[];
}

export interface SecurityTool {
  id: string;
  name: string;
  category: Exclude<ToolCategory, 'all'>;
  categoryLabel: string;
  purpose: string;
  difficulty: '입문' | '초급' | '중급';
  howItWorks: string;
  commands: {
    cmd: string;
    desc: string;
  }[];
  defenseNote: string;
  officialSite: string;
}

export interface SetupChecklistItem {
  id: string;
  group: '지식 및 환경' | '합법 실습 플랫폼';
  title: string;
  detail: string;
  recommended: string;
}

export interface QuizQuestion {
  id: string;
  domain: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ReportChecklistItem {
  id: string;
  section: string;
  label: string;
  detail: string;
}

export interface UserProgress {
  completedLessons: string[];
  completedLabs: LabId[];
  checkedSetupItems: string[];
  checkedReportItems: string[];
  bestQuizScore: number | null;
  solvedCtfPuzzles: string[];
}
