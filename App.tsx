
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { ChatMessage as ChatMessageType, MessageRole, HelpCategory, Course } from './types';
import Sidebar from './components/Sidebar';
import ChatMessage from './components/ChatMessage';
import CourseBrowser from './components/CourseBrowser';
import CalendarView from './components/CalendarView';
import { geminiService } from './services/geminiService';
import { LOGO_URL } from './constants';

const App: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessageType[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [activeCategory, setActiveCategory] = useState<HelpCategory | undefined>();
  const [selectedDepartment, setSelectedDepartment] = useState<string | undefined>();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isCourseBrowserOpen, setIsCourseBrowserOpen] = useState(false);
  const [isSyllabusMode, setIsSyllabusMode] = useState(false);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  const scrollToBottom = useCallback(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  // Speech Recognition Setup
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInputValue(transcript);
        setIsListening(false);
      };

      recognitionRef.current.onerror = () => {
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }
  }, []);

  const toggleListening = () => {
    if (!recognitionRef.current) {
      alert("Speech recognition is not supported in your browser.");
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
    } else {
      setIsListening(true);
      recognitionRef.current.start();
    }
  };

  const handleSend = async (text?: string) => {
    const messageText = text || inputValue;
    if (!messageText.trim() || isLoading) return;

    const userMessage: ChatMessageType = {
      id: Date.now().toString(),
      role: MessageRole.USER,
      content: messageText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    const botMessageId = (Date.now() + 1).toString();
    const initialBotMessage: ChatMessageType = {
      id: botMessageId,
      role: MessageRole.BOT,
      content: '',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, initialBotMessage]);

    try {
      let accumulatedContent = '';
      let groundingSources: { title: string, uri: string }[] = [];

      const stream = geminiService.streamChat(messageText);
      for await (const chunk of stream) {
        if (chunk.text) {
          accumulatedContent += chunk.text;
          setMessages(prev => prev.map(msg => 
            msg.id === botMessageId ? { ...msg, content: accumulatedContent } : msg
          ));
        }

        const chunks = chunk.candidates?.[0]?.groundingMetadata?.groundingChunks;
        if (chunks) {
          const newSources = chunks
            .filter(c => c.web)
            .map(c => ({ title: c.web!.title, uri: c.web!.uri }));
          
          if (newSources.length > 0) {
            groundingSources = [...groundingSources, ...newSources];
            groundingSources = Array.from(new Map(groundingSources.map(s => [s.uri, s])).values());
            
            setMessages(prev => prev.map(msg => 
              msg.id === botMessageId ? { ...msg, groundingSources } : msg
            ));
          }
        }
      }
    } catch (error) {
      console.error("Failed to fetch bot response", error);
      setMessages(prev => prev.map(msg => 
        msg.id === botMessageId ? { ...msg, content: "Network error. Please try again." } : msg
      ));
    } finally {
      setIsLoading(false);
    }
  };

  const handleCategorySelect = (category: HelpCategory) => {
    setSelectedDepartment(undefined);
    if (category === HelpCategory.COURSES) {
      setIsCourseBrowserOpen(true);
      setIsSyllabusMode(false);
      if (window.innerWidth < 1024) setIsSidebarOpen(false);
      return;
    }
    if (category === HelpCategory.SYLLABUS) {
      setIsCourseBrowserOpen(true);
      setIsSyllabusMode(true);
      if (window.innerWidth < 1024) setIsSidebarOpen(false);
      return;
    }
    if (category === HelpCategory.CALENDAR) {
      setIsCalendarOpen(true);
      if (window.innerWidth < 1024) setIsSidebarOpen(false);
      return;
    }
    setActiveCategory(category);
    handleSend(`Overview of ${category} at VIEW?`);
    if (window.innerWidth < 1024) setIsSidebarOpen(false);
  };

  const handleDepartmentSelect = (dept: string) => {
    setSelectedDepartment(dept);
    setActiveCategory(HelpCategory.COURSES);
    setIsCourseBrowserOpen(true);
    setIsSyllabusMode(false);
    if (window.innerWidth < 1024) setIsSidebarOpen(false);
  };

  const handleConsultCourseAI = (course: Course) => {
    setIsCourseBrowserOpen(false);
    handleSend(`Details for ${course.code}: ${course.name}.`);
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <Sidebar 
        onSelectCategory={handleCategorySelect} 
        onSelectDepartment={handleDepartmentSelect}
        activeCategory={activeCategory} 
        activeDepartment={selectedDepartment}
      />

      {isCourseBrowserOpen && (
        <CourseBrowser 
          onClose={() => { setIsCourseBrowserOpen(false); setSelectedDepartment(undefined); }} 
          onConsultAI={handleConsultCourseAI}
          isSyllabusMode={isSyllabusMode}
          initialDepartment={selectedDepartment}
        />
      )}

      {isCalendarOpen && (
        <CalendarView 
          onClose={() => setIsCalendarOpen(false)}
        />
      )}

      {isSidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setIsSidebarOpen(false)}></div>
          <div className="relative w-72 h-full">
             <Sidebar 
               onSelectCategory={handleCategorySelect} 
               onSelectDepartment={handleDepartmentSelect}
               activeCategory={activeCategory} 
               activeDepartment={selectedDepartment}
             />
             <button 
                onClick={() => setIsSidebarOpen(false)}
                className="absolute top-4 -right-12 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg"
             >
               <span className="material-icons">close</span>
             </button>
          </div>
        </div>
      )}

      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 sm:px-8 z-10 shadow-sm">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 text-slate-500 hover:bg-slate-50 rounded-lg transition-colors"
            >
              <span className="material-icons">menu</span>
            </button>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 lg:hidden bg-white border border-slate-100 rounded-lg flex items-center justify-center p-1 shadow-sm overflow-hidden">
                <img src={LOGO_URL} alt="VIEW Logo" className="w-full h-full object-contain" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-slate-800 leading-none tracking-tight">VIEW Helpdesk</h2>
                <div className="flex items-center gap-1.5 mt-1">
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-[10px] text-slate-500 font-medium uppercase tracking-tighter">AI Assistant Active</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button 
              onClick={() => setIsCalendarOpen(true)}
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-full hover:bg-slate-100 transition-colors"
            >
              <span className="material-icons text-sm text-slate-500">calendar_month</span>
              <span className="text-[11px] font-bold text-slate-600">Calendar</span>
            </button>
            <button 
              onClick={() => { setIsCourseBrowserOpen(true); setIsSyllabusMode(true); }}
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-full hover:bg-slate-100 transition-colors"
            >
              <span className="material-icons text-sm text-slate-500">download</span>
              <span className="text-[11px] font-bold text-slate-600">Syllabi</span>
            </button>
            <button 
              onClick={() => { setIsCourseBrowserOpen(true); setIsSyllabusMode(false); }}
              className="flex items-center gap-2 px-3 py-1.5 bg-pink-50 border border-pink-100 rounded-full hover:bg-pink-100 transition-colors"
            >
              <span className="material-icons text-sm text-pink-600">auto_stories</span>
              <span className="text-[11px] font-bold text-pink-700">Courses</span>
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-hidden flex flex-col relative">
          <div 
            ref={scrollRef}
            className="flex-1 overflow-y-auto px-4 sm:px-8 pt-8 pb-32 custom-scrollbar"
          >
            {messages.length === 0 ? (
              <div className="max-w-2xl mx-auto mt-20 text-center animate-in fade-in zoom-in duration-700">
                <div className="inline-flex w-24 h-24 bg-white border-2 border-pink-50 rounded-[2.5rem] items-center justify-center p-4 mb-8 shadow-xl">
                  <img src={LOGO_URL} alt="VIEW Main Logo" className="w-full h-full object-contain" />
                </div>
                <h3 className="text-3xl font-extrabold text-slate-800 mb-4 tracking-tight">Welcome to VIEW</h3>
                <p className="text-slate-500 text-base mb-10 max-w-md mx-auto leading-relaxed font-medium">
                  How can I help you today? Ask me about courses, fees, or placements.
                </p>
                <div className="flex justify-center flex-wrap gap-3">
                    <button onClick={() => setIsCalendarOpen(true)} className="px-4 py-2 bg-white border border-slate-200 rounded-full text-xs font-semibold text-slate-600 hover:border-pink-300 hover:text-pink-600 transition-all shadow-sm flex items-center gap-2">
                       <span className="material-icons text-sm">event</span>
                       Academic Calendar
                    </button>
                    <button onClick={() => handleSend("What are the top placements this year?")} className="px-4 py-2 bg-white border border-slate-200 rounded-full text-xs font-semibold text-slate-600 hover:border-pink-300 hover:text-pink-600 transition-all shadow-sm">Placement Stats</button>
                    <button onClick={() => handleSend("Tell me about admission dates.")} className="px-4 py-2 bg-white border border-slate-200 rounded-full text-xs font-semibold text-slate-600 hover:border-pink-300 hover:text-pink-600 transition-all shadow-sm">Admission Dates</button>
                </div>
              </div>
            ) : (
              <div className="max-w-3xl mx-auto w-full">
                {messages.map((msg) => (
                  <ChatMessage key={msg.id} message={msg} />
                ))}
              </div>
            )}
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 bg-gradient-to-t from-slate-50 via-slate-50 to-transparent">
            <div className="max-w-3xl mx-auto">
              <form 
                onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                className="relative bg-white border border-slate-200 rounded-3xl shadow-xl shadow-pink-900/5 p-2 focus-within:border-pink-400 transition-all duration-300 flex items-center"
              >
                <button 
                    type="button" 
                    onClick={toggleListening}
                    className={`p-3 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                        isListening 
                        ? 'bg-red-50 text-red-500 animate-pulse scale-110 shadow-lg shadow-red-100' 
                        : 'text-slate-400 hover:bg-slate-50 hover:text-pink-600'
                    }`}
                >
                    <span className="material-icons text-[22px]">{isListening ? 'mic' : 'mic_none'}</span>
                </button>
                
                <input 
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder={isListening ? "Listening..." : "Type or speak your question..."}
                  disabled={isLoading}
                  className="flex-1 bg-transparent py-3 px-3 text-sm text-slate-800 outline-none placeholder:text-slate-400 font-medium"
                />
                
                <button 
                  type="submit"
                  disabled={!inputValue.trim() || isLoading}
                  className={`p-3 w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-200 shadow-lg ${
                    !inputValue.trim() || isLoading 
                      ? 'bg-slate-100 text-slate-400 cursor-not-allowed shadow-none' 
                      : 'bg-pink-600 text-white hover:bg-pink-700 shadow-pink-600/20 active:scale-95'
                  }`}
                >
                  <span className="material-icons text-[20px]">{isLoading ? 'hourglass_top' : 'arrow_upward'}</span>
                </button>
              </form>
              <p className="mt-3 text-center text-[10px] text-slate-400 font-bold uppercase tracking-widest">Official Vignan's Women's Engineering Portal</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
