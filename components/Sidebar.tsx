
import React from 'react';
import { CATEGORIES, OFFICIAL_LINKS, LOGO_URL } from '../constants';
import { HelpCategory } from '../types';
import { COURSES } from '../data/courses';

interface SidebarProps {
  onSelectCategory: (category: HelpCategory) => void;
  onSelectDepartment: (dept: string) => void;
  activeCategory?: HelpCategory;
  activeDepartment?: string;
}

const Sidebar: React.FC<SidebarProps> = ({ onSelectCategory, onSelectDepartment, activeCategory, activeDepartment }) => {
  // Select a few popular courses for quick syllabus download
  const quickSyllabi = COURSES.slice(0, 3);

  // Extract unique departments
  const uniqueDepartments = Array.from(new Set(COURSES.map(c => c.department))).sort();

  return (
    <aside className="w-72 bg-white border-r border-slate-200 flex flex-col h-full hidden lg:flex">
      <div className="p-6 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-white border border-slate-100 rounded-xl flex items-center justify-center p-1 shadow-sm overflow-hidden">
            <img src={LOGO_URL} alt="Vignan Logo" className="w-full h-full object-contain" />
          </div>
          <div>
            <h1 className="font-bold text-slate-800 leading-tight">VIEW Helpdesk</h1>
            <p className="text-[10px] text-slate-500 font-medium tracking-tight">Vignan's Institute for Women</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 overflow-y-auto custom-scrollbar">
        <div className="mb-6">
          <p className="px-3 mb-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">Information Hub</p>
          <div className="space-y-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${
                  activeCategory === cat.id && !activeDepartment
                    ? 'bg-pink-50 text-pink-700 font-medium' 
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <span className={`material-icons text-xl ${activeCategory === cat.id && !activeDepartment ? 'text-pink-600' : 'text-slate-400'}`}>
                  {cat.icon}
                </span>
                <span className="text-sm">{cat.id}</span>
              </button>
            ))}
          </div>
        </div>

        {/* DEPARTMENTS SECTION */}
        <div className="mb-6">
          <p className="px-3 mb-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">Departments</p>
          <div className="space-y-1">
            {uniqueDepartments.map((dept) => (
              <button
                key={dept}
                onClick={() => onSelectDepartment(dept)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 ${
                  activeDepartment === dept 
                    ? 'bg-pink-50 text-pink-700 font-medium' 
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <span className={`material-icons text-sm ${activeDepartment === dept ? 'text-pink-600' : 'text-slate-400'}`}>
                  domain
                </span>
                <span className="text-xs truncate">{dept}</span>
              </button>
            ))}
          </div>
        </div>

        {/* QUICK SYLLABUS DOWNLOAD SECTION */}
        <div className="mb-6 px-3">
          <p className="mb-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Quick Syllabi</p>
          <div className="space-y-2">
            {quickSyllabi.map(course => (
              <a
                key={course.id}
                href={course.syllabusUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-2 rounded-xl border border-slate-100 bg-slate-50 hover:bg-pink-50 hover:border-pink-200 transition-all"
              >
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-pink-600">{course.code}</span>
                  <span className="text-[11px] font-medium text-slate-700 truncate w-32">{course.name}</span>
                </div>
                <span className="material-icons text-slate-400 group-hover:text-pink-600 transition-colors">download</span>
              </a>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <p className="px-3 mb-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">Connect With Us</p>
          <div className="space-y-1">
            <a
              href={OFFICIAL_LINKS.website}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-all"
            >
              <span className="material-icons text-xl text-slate-400">language</span>
              <span className="text-sm font-medium">Official Website</span>
            </a>
            <a
              href={OFFICIAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-all"
            >
              <span className="material-icons text-xl text-slate-400">photo_camera</span>
              <span className="text-sm font-medium">Instagram Page</span>
            </a>
          </div>
        </div>
      </nav>

      <div className="p-4 border-t border-slate-100 flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-slate-200 overflow-hidden">
          <img src="https://picsum.photos/32/32?random=women" alt="User" />
        </div>
        <div className="flex-1">
          <p className="text-xs font-semibold text-slate-800">Student Portal</p>
          <p className="text-[10px] text-slate-500">Active Session</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
