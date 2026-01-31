
import React, { useState, useEffect } from 'react';
import { COURSES } from '../data/courses';
import { Course } from '../types';

interface CourseBrowserProps {
  onClose: () => void;
  onConsultAI: (course: Course) => void;
  isSyllabusMode?: boolean;
  initialDepartment?: string;
}

const CourseBrowser: React.FC<CourseBrowserProps> = ({ onClose, onConsultAI, isSyllabusMode = false, initialDepartment }) => {
  const [search, setSearch] = useState('');
  const [filterLevel, setFilterLevel] = useState<'All' | 'Undergraduate' | 'Postgraduate'>('All');
  const [filterDepartment, setFilterDepartment] = useState<string | 'All'>(initialDepartment || 'All');

  // Sync internal state with prop if prop changes
  useEffect(() => {
    if (initialDepartment) {
      setFilterDepartment(initialDepartment);
    }
  }, [initialDepartment]);

  const uniqueDepartments = Array.from(new Set(COURSES.map(c => c.department))).sort();

  const filteredCourses = COURSES.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase()) || 
                          c.code.toLowerCase().includes(search.toLowerCase()) ||
                          c.department.toLowerCase().includes(search.toLowerCase());
    const matchesLevel = filterLevel === 'All' || c.level === filterLevel;
    const matchesDept = filterDepartment === 'All' || c.department === filterDepartment;
    return matchesSearch && matchesLevel && matchesDept;
  });

  const handleDownloadSyllabus = (course: Course) => {
    window.open(course.syllabusUrl, '_blank');
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={onClose}></div>
      
      <div className="relative w-full max-w-5xl h-full max-h-[90vh] bg-slate-50 rounded-3xl shadow-2xl overflow-hidden flex flex-col border border-white/20 animate-in zoom-in-95 duration-300">
        {/* Header */}
        <div className="bg-white px-6 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-800">{isSyllabusMode ? 'VIEW Syllabus Library' : 'VIEW Course Catalog'}</h2>
            <p className="text-sm text-slate-500">{isSyllabusMode ? 'Download course outlines and academic curricula' : "Vignan's Women's Engineering Academic Programs"}</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative flex-1 sm:w-64">
              <span className="material-icons absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">search</span>
              <input 
                type="text" 
                placeholder="Search courses..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-slate-100 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-pink-500/20"
              />
            </div>
            <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 rounded-lg">
              <span className="material-icons">close</span>
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white px-6 py-3 border-b border-slate-200 flex flex-wrap gap-2">
          <div className="flex gap-1 mr-4">
            {['All', 'Undergraduate', 'Postgraduate'].map((level) => (
              <button
                key={level}
                onClick={() => setFilterLevel(level as any)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                  filterLevel === level 
                    ? 'bg-pink-600 text-white shadow-md shadow-pink-200' 
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {level}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 overflow-x-auto custom-scrollbar no-scrollbar">
            <span className="text-[10px] font-bold text-slate-400 uppercase">Dept:</span>
            <select 
              value={filterDepartment}
              onChange={(e) => setFilterDepartment(e.target.value)}
              className="bg-slate-100 border border-slate-200 rounded-full px-3 py-1 text-xs font-medium text-slate-600 focus:outline-none"
            >
              <option value="All">All Departments</option>
              {uniqueDepartments.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Grid */}
        <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course) => (
              <div key={course.id} className="relative bg-white border border-slate-200 rounded-2xl p-5 hover:border-pink-300 transition-all hover:shadow-lg hover:shadow-pink-900/5 group flex flex-col">
                
                {/* TOP LEFT DOWNLOAD BUTTON */}
                <button 
                  onClick={() => handleDownloadSyllabus(course)}
                  title="Download Syllabus"
                  className="absolute -top-3 -left-3 w-10 h-10 bg-white border border-slate-100 rounded-full flex items-center justify-center text-pink-600 shadow-md hover:bg-pink-600 hover:text-white transition-all duration-300 z-10 group-hover:scale-110"
                >
                  <span className="material-icons text-lg">download</span>
                </button>

                <div className="flex justify-between items-start mb-4 ml-6">
                  <span className="px-2 py-1 bg-pink-50 text-pink-600 rounded text-[10px] font-bold tracking-wider">{course.code}</span>
                  <div className="flex flex-col items-end gap-1">
                    <span className={`text-[10px] font-bold uppercase tracking-widest ${course.level === 'Undergraduate' ? 'text-emerald-500' : 'text-purple-500'}`}>
                      {course.level}
                    </span>
                    <span className="text-[9px] text-slate-400 font-medium truncate max-w-[80px]">{course.department}</span>
                  </div>
                </div>
                
                <h3 className="font-bold text-slate-800 mb-2 leading-tight group-hover:text-pink-600 transition-colors ml-2">{course.name}</h3>
                <p className="text-xs text-slate-500 mb-4 line-clamp-2 ml-2">{course.description}</p>
                
                <div className="space-y-2 mb-6 border-t border-slate-50 pt-4 flex-1 ml-2">
                  <div className="flex items-center gap-2">
                    <span className="material-icons text-[14px] text-slate-400">school</span>
                    <span className="text-[11px] text-slate-600">Credits: <b>{course.credits}</b></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="material-icons text-[14px] text-slate-400">person</span>
                    <span className="text-[11px] text-slate-600">Faculty: <b>{course.faculty || 'N/A'}</b></span>
                  </div>
                </div>

                <div className="flex gap-2 mt-4 pt-4 border-t border-slate-50 ml-2">
                  <button 
                    onClick={() => handleDownloadSyllabus(course)}
                    className="flex-1 flex items-center justify-center gap-2 py-2 bg-slate-50 text-slate-600 hover:bg-slate-100 rounded-xl text-xs font-bold transition-all border border-slate-100"
                  >
                    <span className="material-icons text-sm">download</span>
                    PDF
                  </button>
                  <button 
                    onClick={() => onConsultAI(course)}
                    className="flex-1 py-2 bg-pink-50 text-pink-600 hover:bg-pink-600 hover:text-white rounded-xl text-xs font-bold transition-all border border-pink-100"
                  >
                    Details
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          {filteredCourses.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-center py-20">
              <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-300 mb-4">
                <span className="material-icons text-3xl">sentiment_dissatisfied</span>
              </div>
              <h4 className="text-lg font-bold text-slate-800 mb-1">No courses found</h4>
              <p className="text-sm text-slate-500">Try adjusting your search or filters</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CourseBrowser;
