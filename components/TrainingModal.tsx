import React, { useState } from 'react';
import { X, Save, Plus, Database } from 'lucide-react';
import { Topic, DBRecord } from '../types';

interface TrainingModalProps {
    isOpen: boolean;
    onClose: () => void;
    onAddRecord: (topic: Topic, keywords: string, answer: string) => void;
}

export const TrainingModal: React.FC<TrainingModalProps> = ({ isOpen, onClose, onAddRecord }) => {
    const [topic, setTopic] = useState<Topic>('general');
    const [keywords, setKeywords] = useState('');
    const [answer, setAnswer] = useState('');

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (keywords.trim() && answer.trim()) {
            onAddRecord(topic, keywords, answer);
            // Reset form
            setKeywords('');
            setAnswer('');
            // Optional: Close on submit or keep open for bulk entry
            onClose(); 
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fadeIn">
            <div className="bg-slate-900 border border-slate-700 w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden transform transition-all scale-100">
                {/* Header */}
                <div className="bg-slate-800 p-4 flex justify-between items-center border-b border-slate-700">
                    <div className="flex items-center gap-2 text-emerald-400">
                        <Database size={20} />
                        <h2 className="font-bold text-white tracking-wide">AI Eğitimi / Veri Girişi</h2>
                    </div>
                    <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
                        <X size={24} />
                    </button>
                </div>

                {/* Body */}
                <div className="p-6">
                    <div className="mb-4 bg-emerald-900/20 border border-emerald-500/20 p-3 rounded-lg text-xs text-emerald-200">
                        Buraya eklediğiniz bilgiler anında yerel SQL hafızasına kaydedilecek ve Retese5638 AI tarafından kullanılmaya başlanacaktır.
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-1">Konu (Topic)</label>
                            <select 
                                value={topic} 
                                onChange={(e) => setTopic(e.target.value as Topic)}
                                className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
                            >
                                <option value="math">Matematik</option>
                                <option value="coding">Kodlama & Yazılım</option>
                                <option value="general">Genel / Diğer</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-1">Anahtar Kelimeler (Virgülle ayırın)</label>
                            <input 
                                type="text" 
                                value={keywords}
                                onChange={(e) => setKeywords(e.target.value)}
                                placeholder="Örn: react, hook, state, nedir"
                                className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none placeholder-slate-600"
                            />
                            <p className="text-[10px] text-slate-500 mt-1">Bu kelimeler soruda geçtiğinde AI bu cevabı kullanacak.</p>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-1">Öğretilecek Cevap</label>
                            <textarea 
                                value={answer}
                                onChange={(e) => setAnswer(e.target.value)}
                                rows={4}
                                placeholder="AI'ın vermesini istediğiniz cevabı buraya yazın..."
                                className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none placeholder-slate-600 resize-none"
                            />
                        </div>

                        <div className="pt-2 flex justify-end">
                            <button 
                                type="submit" 
                                disabled={!keywords.trim() || !answer.trim()}
                                className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-700 disabled:text-slate-500 text-white px-6 py-2.5 rounded-lg font-medium transition-all shadow-lg shadow-emerald-900/20"
                            >
                                <Save size={18} />
                                Hafızaya Kaydet
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};