import React from 'react';
import { Database, BrainCircuit, Code, Calculator, Info, Shield, X, PlusCircle } from 'lucide-react';
import { ViewMode } from '../types';

interface SidebarProps {
    currentMode: ViewMode;
    setMode: (mode: ViewMode) => void;
    useCloudAI: boolean;
    setUseCloudAI: (val: boolean) => void;
    onCloseMobile: () => void;
    onOpenTraining: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
    currentMode, 
    setMode, 
    useCloudAI, 
    setUseCloudAI,
    onCloseMobile,
    onOpenTraining
}) => {
    return (
        <div className="flex flex-col h-full text-slate-300">
            <div className="p-6 border-b border-slate-800 flex justify-between items-center">
                <div className="flex items-center gap-2 text-emerald-400">
                    <Shield size={24} />
                    <span className="font-bold text-xl text-white tracking-wider">RETE.SE</span>
                </div>
                <button onClick={onCloseMobile} className="lg:hidden text-slate-400 hover:text-white">
                    <X size={24} />
                </button>
            </div>

            <div className="flex-1 p-4 space-y-8 overflow-y-auto">
                {/* Engine Selector */}
                <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
                    <h3 className="text-xs font-bold text-slate-500 uppercase mb-4 tracking-wider">İşlemci Çekirdeği</h3>
                    
                    <button 
                        onClick={() => setUseCloudAI(false)}
                        className={`w-full flex items-center gap-3 p-3 rounded-lg mb-2 transition-all duration-200 border ${!useCloudAI ? 'bg-emerald-900/30 border-emerald-500/50 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.1)]' : 'hover:bg-slate-800 border-transparent text-slate-400'}`}
                    >
                        <Database size={18} />
                        <div className="text-left">
                            <div className="font-semibold text-sm">Yerel SQL</div>
                            <div className="text-[10px] opacity-70">Çevrimdışı • Hızlı • Sınırlı</div>
                        </div>
                    </button>

                    <button 
                        onClick={() => setUseCloudAI(true)}
                        className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all duration-200 border ${useCloudAI ? 'bg-indigo-900/30 border-indigo-500/50 text-indigo-300 shadow-[0_0_15px_rgba(99,102,241,0.1)]' : 'hover:bg-slate-800 border-transparent text-slate-400'}`}
                    >
                        <BrainCircuit size={18} />
                        <div className="text-left">
                            <div className="font-semibold text-sm">Gemini AI</div>
                            <div className="text-[10px] opacity-70">Online • Yaratıcı • Sınırsız</div>
                        </div>
                    </button>
                </div>

                {/* Training Button */}
                <div>
                     <button 
                        onClick={onOpenTraining}
                        className="w-full flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-white p-3 rounded-lg border border-slate-700 transition-colors group"
                    >
                        <PlusCircle size={18} className="text-emerald-400 group-hover:scale-110 transition-transform"/>
                        <span className="font-medium text-sm">Yapay Zekayı Eğit</span>
                    </button>
                </div>

                {/* Topics */}
                <div>
                    <h3 className="text-xs font-bold text-slate-500 uppercase mb-3 tracking-wider">Uzmanlık Alanları</h3>
                    <ul className="space-y-1">
                        <li className="flex items-center gap-3 px-4 py-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-md cursor-default transition-colors">
                            <Calculator size={18} className="text-blue-400" />
                            <span>Matematik</span>
                        </li>
                        <li className="flex items-center gap-3 px-4 py-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-md cursor-default transition-colors">
                            <Code size={18} className="text-orange-400" />
                            <span>Kodlama & Yazılım</span>
                        </li>
                    </ul>
                </div>

                 {/* System Status */}
                 <div>
                    <h3 className="text-xs font-bold text-slate-500 uppercase mb-3 tracking-wider">Sistem Durumu</h3>
                    <div className="bg-slate-900 p-3 rounded text-xs font-mono space-y-2 border border-slate-800">
                        <div className="flex justify-between">
                            <span className="text-slate-500">Çekirdek:</span>
                            <span className="text-green-400">v5.6.39</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-slate-500">Veritabanı:</span>
                            <span className="text-blue-400">Dinamik SQL</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-slate-500">API:</span>
                            <span className={useCloudAI ? "text-green-400" : "text-slate-600"}>{useCloudAI ? 'AKTİF' : 'PASİF'}</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="p-4 border-t border-slate-800">
                <div className="flex items-center gap-3 text-xs text-slate-500">
                    <Info size={14} />
                    <span>Retese5638 AI © 2025</span>
                </div>
            </div>
        </div>
    );
};