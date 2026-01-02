
import React, { useState } from 'react';
import { ACADEMIC_EVENTS } from '../data/events';
import { AcademicEvent, EventCategory } from '../types';

interface CalendarViewProps {
  onClose: () => void;
}

const CalendarView: React.FC<CalendarViewProps> = ({ onClose }) => {
  const [activeFilter, setActiveFilter] = useState<EventCategory | 'All'>('All');

  const filteredEvents = ACADEMIC_EVENTS.filter(event => 
    activeFilter === 'All' || event.category === activeFilter
  ).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const getCategoryColor = (category: EventCategory) => {
    switch (category) {
      case EventCategory.ACADEMIC: return 'bg-blue-100 text-blue-700 border-blue-200';
      case EventCategory.EXAM: return 'bg-red-100 text-red-700 border-red-200';
      case EventCategory.HOLIDAY: return 'bg-amber-100 text-amber-700 border-amber-200';
      case EventCategory.EVENT: return 'bg-purple-100 text-purple-700 border-purple-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  const getMonthName = (dateStr: string) => {
    return new Date(dateStr).toLocaleString('default', { month: 'long', year: 'numeric' });
  };

  // Group events by month
  const groupedEvents: { [key: string]: AcademicEvent[] } = {};
  filteredEvents.forEach(event => {
    const month = getMonthName(event.date);
    if (!groupedEvents[month]) groupedEvents[month] = [];
    groupedEvents[month].push(event);
  });

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={onClose}></div>
      
      <div className="relative w-full max-w-4xl h-full max-h-[85vh] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col border border-white/20 animate-in zoom-in-95 duration-300">
        {/* Header */}
        <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between bg-white">
          <div>
            <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
              <span className="material-icons text-pink-600">calendar_today</span>
              Academic Calendar 2024-25
            </h2>
            <p className="text-sm text-slate-500 mt-1 font-medium">VIEW Key Academic Dates & Schedules</p>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-all">
            <span className="material-icons">close</span>
          </button>
        </div>

        {/* Filters */}
        <div className="px-8 py-4 bg-slate-50/50 border-b border-slate-100 overflow-x-auto custom-scrollbar flex gap-2">
          {['All', ...Object.values(EventCategory)].map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter as any)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all border ${
                activeFilter === filter 
                  ? 'bg-pink-600 text-white border-pink-600 shadow-lg shadow-pink-200' 
                  : 'bg-white text-slate-600 border-slate-200 hover:border-pink-300 hover:text-pink-600'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Event List */}
        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar bg-white">
          {Object.keys(groupedEvents).length > 0 ? (
            <div className="space-y-12">
              {Object.entries(groupedEvents).map(([month, events]) => (
                <div key={month} className="relative">
                  <div className="sticky top-0 bg-white z-10 py-2 mb-6">
                    <h3 className="text-sm font-black text-pink-600 uppercase tracking-[0.2em]">{month}</h3>
                  </div>
                  <div className="space-y-4">
                    {events.map((event) => (
                      <div key={event.id} className="group flex gap-6 p-4 rounded-2xl hover:bg-slate-50 transition-all border border-transparent hover:border-slate-100">
                        <div className="flex-shrink-0 w-14 h-14 bg-slate-50 rounded-xl flex flex-col items-center justify-center border border-slate-100 group-hover:bg-white group-hover:shadow-sm transition-all">
                          <span className="text-[10px] font-bold text-slate-400 uppercase leading-none">
                            {new Date(event.date).toLocaleString('default', { month: 'short' })}
                          </span>
                          <span className="text-lg font-black text-slate-800">
                            {new Date(event.date).getDate()}
                          </span>
                        </div>
                        
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider border ${getCategoryColor(event.category)}`}>
                              {event.category}
                            </span>
                            <span className="text-[10px] font-bold text-slate-400">
                              {new Date(event.date).toLocaleDateString('default', { weekday: 'long' })}
                            </span>
                          </div>
                          <h4 className="font-bold text-slate-800 text-base mb-1 group-hover:text-pink-600 transition-colors">
                            {event.title}
                          </h4>
                          <p className="text-xs text-slate-500 leading-relaxed max-w-2xl">
                            {event.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center py-20 opacity-40">
              <span className="material-icons text-6xl mb-4">event_busy</span>
              <p className="font-bold text-slate-800">No events found for this filter</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-8 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest italic">
            * Dates are subject to change as per University notifications.
          </p>
          <button 
            className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-[10px] font-bold text-slate-600 hover:text-pink-600 hover:border-pink-200 transition-all"
            onClick={() => window.print()}
          >
            <span className="material-icons text-sm">print</span>
            Print Calendar
          </button>
        </div>
      </div>
    </div>
  );
};

export default CalendarView;
