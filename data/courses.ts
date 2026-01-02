
import { Course } from '../types';

export const COURSES: Course[] = [
  {
    id: 'cs101',
    code: 'CS101',
    name: 'Introduction to Computer Science',
    level: 'Undergraduate',
    department: 'Computer Science',
    credits: 4,
    prerequisites: ['None'],
    faculty: 'Dr. Alan Turing',
    description: 'A foundational course covering algorithms, data structures, and the principles of computing.',
    syllabusUrl: 'https://www.view.edu.in/syllabus/cs101.pdf'
  },
  {
    id: 'cs402',
    code: 'CS402',
    name: 'Advanced Artificial Intelligence',
    level: 'Postgraduate',
    department: 'Computer Science',
    credits: 3,
    prerequisites: ['CS101', 'Mathematics for CS'],
    faculty: 'Prof. Geoffrey Hinton',
    description: 'In-depth study of neural networks, deep learning, and reinforcement learning applications.',
    syllabusUrl: 'https://www.view.edu.in/syllabus/cs402.pdf'
  },
  {
    id: 'bus205',
    code: 'BUS205',
    name: 'Principles of Marketing',
    level: 'Undergraduate',
    department: 'Business Administration',
    credits: 3,
    prerequisites: ['Macroeconomics'],
    faculty: 'Dr. Philip Kotler',
    description: 'Explores the fundamentals of marketing strategy, consumer behavior, and brand management.',
    syllabusUrl: 'https://www.view.edu.in/syllabus/bus205.pdf'
  },
  {
    id: 'bus501',
    code: 'BUS501',
    name: 'Strategic Management',
    level: 'Postgraduate',
    department: 'Business Administration',
    credits: 4,
    prerequisites: ['Graduate Standing'],
    faculty: 'Prof. Michael Porter',
    description: 'Advanced analysis of competitive strategy and organizational performance in global markets.',
    syllabusUrl: 'https://www.view.edu.in/syllabus/bus501.pdf'
  },
  {
    id: 'eng310',
    code: 'ENG310',
    name: 'Structural Engineering',
    level: 'Undergraduate',
    department: 'Civil Engineering',
    credits: 4,
    prerequisites: ['Physics II', 'Calculus III'],
    faculty: 'Dr. Fazlur Rahman Khan',
    description: 'Focused on the design and analysis of steel and concrete structures for buildings and bridges.',
    syllabusUrl: 'https://www.view.edu.in/syllabus/eng310.pdf'
  },
  {
    id: 'sci212',
    code: 'SCI212',
    name: 'Molecular Biology',
    level: 'Undergraduate',
    department: 'Biological Sciences',
    credits: 4,
    prerequisites: ['General Chemistry', 'Biology I'],
    faculty: 'Dr. Jennifer Doudna',
    description: 'Investigates the molecular basis of biological activity, including DNA replication and gene expression.',
    syllabusUrl: 'https://www.view.edu.in/syllabus/sci212.pdf'
  }
];
