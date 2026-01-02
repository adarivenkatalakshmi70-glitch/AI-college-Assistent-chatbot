
export enum MessageRole {
  USER = 'user',
  BOT = 'bot'
}

export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: Date;
  groundingSources?: {
    title: string;
    uri: string;
  }[];
}

export interface QuickAction {
  label: string;
  icon: string;
  prompt: string;
  color: string;
}

export enum HelpCategory {
  ADMISSIONS = 'Admissions',
  ACADEMICS = 'Academics',
  EXAMS = 'Examinations',
  FEES = 'Fees & Scholarships',
  PLACEMENTS = 'Placements',
  CAMPUS = 'Campus Facilities',
  COURSES = 'Course Catalog',
  CALENDAR = 'Academic Calendar',
  SYLLABUS = 'Syllabus Library'
}

export interface Course {
  id: string;
  code: string;
  name: string;
  level: 'Undergraduate' | 'Postgraduate';
  department: string;
  credits: number;
  prerequisites: string[];
  faculty: string;
  description: string;
  syllabusUrl: string;
}

export enum EventCategory {
  ACADEMIC = 'Academic',
  EXAM = 'Examination',
  HOLIDAY = 'Holiday',
  EVENT = 'Campus Event'
}

export interface AcademicEvent {
  id: string;
  title: string;
  date: string;
  category: EventCategory;
  description: string;
}
