
import React from 'react';
import { ChatMessage as ChatMessageType, MessageRole } from '../types';
import { LOGO_URL } from '../constants';

interface ChatMessageProps {
  message: ChatMessageType;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isBot = message.role === MessageRole.BOT;

  return (
    <div className={`flex w-full mb-6 ${isBot ? 'justify-start' : 'justify-end animate-in fade-in slide-in-from-bottom-2 duration-300'}`}>
      <div className={`flex max-w-[85%] sm:max-w-[75%] gap-3 ${isBot ? 'flex-row' : 'flex-row-reverse'}`}>
        <div className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center shadow-sm overflow-hidden ${
          isBot ? 'bg-white border border-pink-100' : 'bg-slate-200 text-slate-600'
        }`}>
          {isBot ? (
            <img src={LOGO_URL} alt="VIEW Bot" className="w-6 h-6 object-contain" />
          ) : (
            <span className="material-icons text-lg text-slate-600">person</span>
          )}
        </div>
        
        <div className="flex flex-col gap-1">
          <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm ${
            isBot 
              ? 'bg-white border border-slate-100 text-slate-800 rounded-tl-none' 
              : 'bg-pink-600 text-white rounded-tr-none'
          }`}>
            <div className="whitespace-pre-wrap prose prose-sm max-w-none">
              {!message.content && isBot && <div className="flex gap-1 py-1"><div className="w-1.5 h-1.5 bg-pink-400 rounded-full animate-bounce"></div><div className="w-1.5 h-1.5 bg-pink-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div><div className="w-1.5 h-1.5 bg-pink-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div></div>}
              {message.content}
            </div>

            {isBot && message.groundingSources && message.groundingSources.length > 0 && (
              <div className="mt-4 pt-3 border-t border-slate-50">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter mb-2">Sources</p>
                <div className="flex flex-wrap gap-2">
                  {message.groundingSources.map((source, idx) => (
                    <a 
                      key={idx} 
                      href={source.uri} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-2 py-1 bg-slate-50 border border-slate-100 rounded-md text-[10px] text-pink-600 hover:bg-pink-50 transition-colors"
                    >
                      <span className="material-icons text-[12px]">link</span>
                      <span className="truncate max-w-[120px]">{source.title}</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
          <span className={`text-[9px] font-bold text-slate-300 uppercase tracking-widest ${!isBot ? 'text-right' : ''}`}>
            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;
