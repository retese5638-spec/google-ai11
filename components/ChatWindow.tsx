import React, { useState } from 'react';
import { Message } from '../types';
import { Send, Cpu, User, Sparkles, AlertCircle } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface ChatWindowProps {
    messages: Message[];
    isTyping: boolean;
    onSendMessage: (text: string) => void;
    chatEndRef: React.RefObject<HTMLDivElement>;
    mode: 'local' | 'cloud';
}

export const ChatWindow: React.FC<ChatWindowProps> = ({ 
    messages, 
    isTyping, 
    onSendMessage,
    chatEndRef,
    mode
}) => {
    const [input, setInput] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (input.trim()) {
            onSendMessage(input);
            setInput('');
        }
    };

    return (
        <div className="flex flex-col h-full bg-slate-900">
            {/* Messages List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-6">
                {messages.map((msg) => {
                    const isUser = msg.role === 'user';
                    return (
                        <div 
                            key={msg.id} 
                            className={`flex ${isUser ? 'justify-end' : 'justify-start'} animate-fadeIn`}
                        >
                            <div className={`flex max-w-[85%] lg:max-w-[70%] gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
                                {/* Avatar */}
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1 shadow-lg ${
                                    isUser 
                                        ? 'bg-slate-700 text-slate-300' 
                                        : mode === 'cloud' ? 'bg-indigo-600 text-white shadow-indigo-500/20' : 'bg-emerald-600 text-white shadow-emerald-500/20'
                                }`}>
                                    {isUser ? <User size={16} /> : (mode === 'cloud' ? <Sparkles size={16} /> : <Cpu size={16} />)}
                                </div>

                                {/* Bubble */}
                                <div className={`p-4 rounded-2xl shadow-sm border ${
                                    isUser 
                                        ? 'bg-slate-800 border-slate-700 text-slate-100 rounded-tr-sm' 
                                        : 'bg-slate-950 border-slate-800 text-slate-200 rounded-tl-sm'
                                }`}>
                                    <div className="text-sm prose prose-invert prose-p:leading-relaxed prose-pre:bg-slate-900 prose-pre:border prose-pre:border-slate-800 max-w-none">
                                        <ReactMarkdown>{msg.content}</ReactMarkdown>
                                    </div>
                                    <div className="mt-2 text-[10px] text-slate-500 font-mono text-right opacity-70">
                                        {msg.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}

                {isTyping && (
                    <div className="flex justify-start">
                        <div className="flex max-w-[80%] gap-3">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1 ${
                                mode === 'cloud' ? 'bg-indigo-600' : 'bg-emerald-600'
                            }`}>
                                <Cpu size={16} className="animate-spin" />
                            </div>
                            <div className="bg-slate-950 border border-slate-800 p-4 rounded-2xl rounded-tl-sm flex items-center gap-2">
                                <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce delay-0"></span>
                                <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce delay-150"></span>
                                <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce delay-300"></span>
                            </div>
                        </div>
                    </div>
                )}
                
                <div ref={chatEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-slate-900 border-t border-slate-800">
                <div className="max-w-4xl mx-auto relative">
                    {mode === 'local' && (
                        <div className="absolute -top-10 left-0 bg-slate-800 text-xs text-slate-400 px-3 py-1 rounded-full border border-slate-700 flex items-center gap-2">
                            <AlertCircle size={12} />
                            SQL Modu: Sadece veritabanındaki soruları cevaplar.
                        </div>
                    )}
                    <form onSubmit={handleSubmit} className="relative flex items-center gap-2">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder={mode === 'cloud' ? "Retese5638 AI'a bir soru sor..." : "SQL veritabanında ara (örn: 'pisagor', 'python döngü')..."}
                            className={`w-full bg-slate-950 text-white placeholder-slate-500 pl-4 pr-12 py-4 rounded-xl border focus:outline-none focus:ring-1 transition-all shadow-inner ${
                                mode === 'cloud' 
                                    ? 'border-indigo-900/50 focus:border-indigo-500 focus:ring-indigo-500/20' 
                                    : 'border-emerald-900/50 focus:border-emerald-500 focus:ring-emerald-500/20'
                            }`}
                            disabled={isTyping}
                        />
                        <button 
                            type="submit" 
                            disabled={!input.trim() || isTyping}
                            className={`absolute right-2 p-2 rounded-lg transition-all ${
                                input.trim() && !isTyping
                                    ? (mode === 'cloud' ? 'bg-indigo-600 hover:bg-indigo-500 text-white' : 'bg-emerald-600 hover:bg-emerald-500 text-white')
                                    : 'bg-transparent text-slate-600 cursor-not-allowed'
                            }`}
                        >
                            <Send size={20} />
                        </button>
                    </form>
                    <div className="text-center mt-2">
                        <span className="text-[10px] text-slate-600">
                            Retese5638 AI v1.0 • {mode === 'cloud' ? 'Google Gemini Destekli' : 'Yerel Veritabanı Aktif'}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};