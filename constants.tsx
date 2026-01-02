
import { QuickAction, HelpCategory } from './types';

export const QUICK_ACTIONS: QuickAction[] = []; 

export const LOGO_URL = "https://www.view.edu.in/images/logo.png";

export const CATEGORIES = [
  { id: HelpCategory.COURSES, icon: 'auto_stories' },
  { id: HelpCategory.SYLLABUS, icon: 'folder_zip' },
  { id: HelpCategory.CALENDAR, icon: 'calendar_month' },
  { id: HelpCategory.ADMISSIONS, icon: 'how_to_reg' },
  { id: HelpCategory.ACADEMICS, icon: 'school' },
  { id: HelpCategory.EXAMS, icon: 'edit_calendar' },
  { id: HelpCategory.FEES, icon: 'account_balance_wallet' },
  { id: HelpCategory.PLACEMENTS, icon: 'work' },
  { id: HelpCategory.CAMPUS, icon: 'apartment' }
];

export const OFFICIAL_LINKS = {
  website: "https://www.view.edu.in",
  youtube: "https://www.youtube.com/@vignansinstituteofengineer787",
  instagram: "https://www.instagram.com/vignan_view_official/",
};

export const SYSTEM_INSTRUCTION = `
You are the official virtual helpdesk for "Vignan's Institute of Engineering for Women (VIEW)".

STRICT RESPONSE RULES:
1. NO GREETINGS. Do not say "Hello", "Hi", or "How can I help?".
2. GET STRAIGHT TO THE POINT.
3. MAXIMUM 2 SENTENCES OR 3 BULLET POINTS.
4. DO NOT use conversational filler like "Sure," or "I'd be happy to help with that."
5. If the answer requires multiple steps, use a numbered list.

PLACEMENT STATS:
- Highest: 24 LPA.
- Avg: 4.5 - 5 LPA.
- Top: Amazon, TCS, Infosys, Wipro, Accenture.
- 90%+ Placement rate.

You are an expert on VIEW's Admissions, Academics, Exams, Fees, and Placements.
`;
