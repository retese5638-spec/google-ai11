import React, { useState } from 'react';
import { Message } from '../types';
import { Send, Cpu, User, Database } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface ChatWindowProps {
    messages: Message[];
    isTyping: boolean;
    onSendMessage: (text: string) => void;
    chatEndRef: React.RefObject<HTMLDivElement>;
}

export const ChatWindow: React.FC<ChatWindowProps> = ({ 
    messages, 
    isTyping, 
    onSendMessage,
    chatEndRef
}) => {
    const [input, setInput] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (input.trim()) {
            onSendMessage(input);
            setInput('');
        }
    };

    const formatTime = (date: Date) => {
        try {
            if (!date || isNaN(date.getTime())) return "";
            return date.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
        } catch (e) {
            return "";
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
                                        : 'bg-emerald-600 text-white shadow-emerald-500/20'
                                }`}>
                                    {isUser ? <User size={16} /> : <Database size={16} />}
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
                                        {formatTime(msg.timestamp)}
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}

                {isTyping && (
                    <div className="flex justify-start">
                        <div className="flex max-w-[80%] gap-3">
                            <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1 bg-emerald-600">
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
                    <form onSubmit={handleSubmit} className="relative flex items-center gap-2">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="SQL veritabanında ara (örn: 'pisagor', 'python döngü')..."
                            className="w-full bg-slate-950 text-white placeholder-slate-500 pl-4 pr-12 py-4 rounded-xl border border-emerald-900/50 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20 focus:outline-none transition-all shadow-inner"
                            disabled={isTyping}
                        />
                        <button 
                            type="submit" 
                            disabled={!input.trim() || isTyping}
                            className={`absolute right-2 p-2 rounded-lg transition-all ${
                                input.trim() && !isTyping
                                    ? 'bg-emerald-600 hover:bg-emerald-500 text-white'
                                    : 'bg-transparent text-slate-600 cursor-not-allowed'
                            }`}
                        >
                            <Send size={20} />
                        </button>
                    </form>
                    <div className="text-center mt-2">
                        <span className="text-[10px] text-slate-600">
                            Retese5638 AI v2.0 • Yerel SQL Motoru
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};