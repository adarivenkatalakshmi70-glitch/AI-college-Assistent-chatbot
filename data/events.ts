
import { AcademicEvent, EventCategory } from '../types';

export const ACADEMIC_EVENTS: AcademicEvent[] = [
  {
    id: '1',
    title: 'Commencement of Class Work - Odd Semester',
    date: '2024-07-15',
    category: EventCategory.ACADEMIC,
    description: 'Start of regular classes for the academic year 2024-25.'
  },
  {
    id: '2',
    title: 'Independence Day Celebrations',
    date: '2024-08-15',
    category: EventCategory.HOLIDAY,
    description: 'National holiday. Flag hoisting ceremony at 8:30 AM.'
  },
  {
    id: '3',
    title: 'Mid-Term Examinations - I',
    date: '2024-09-09',
    category: EventCategory.EXAM,
    description: 'First internal assessments for all B.Tech years.'
  },
  {
    id: '4',
    title: 'Annual Sports Meet - VIJETA',
    date: '2024-10-20',
    category: EventCategory.EVENT,
    description: 'Intra-college sports competition and athletic events.'
  },
  {
    id: '5',
    title: 'Diwali Holidays',
    date: '2024-10-31',
    category: EventCategory.HOLIDAY,
    description: 'Festival holidays for students and staff.'
  },
  {
    id: '6',
    title: 'Mid-Term Examinations - II',
    date: '2024-11-18',
    category: EventCategory.EXAM,
    description: 'Second internal assessments before semester ends.'
  },
  {
    id: '7',
    title: 'End Semester Laboratory Exams',
    date: '2024-12-02',
    category: EventCategory.EXAM,
    description: 'Practical examinations for all laboratory courses.'
  },
  {
    id: '8',
    title: 'End Semester Theory Examinations',
    date: '2024-12-16',
    category: EventCategory.EXAM,
    description: 'Final theory exams for the Odd Semester.'
  },
  {
    id: '9',
    title: 'Winter Vacation',
    date: '2025-01-01',
    category: EventCategory.HOLIDAY,
    description: 'Short break before commencement of Even Semester.'
  },
  {
    id: '10',
    title: 'Campus Placement Drive - Amazon',
    date: '2024-09-25',
    category: EventCategory.EVENT,
    description: 'On-campus recruitment drive for final year students.'
  }
];
