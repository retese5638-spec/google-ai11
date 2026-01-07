import React from 'react';
import { Shield, X, PlusCircle, MessageSquare, Table, Trash2, RefreshCcw } from 'lucide-react';
import { ViewMode } from '../types';

interface SidebarProps {
    currentMode: ViewMode;
    setMode: (mode: ViewMode) => void;
    onCloseMobile: () => void;
    onOpenTraining: () => void;
    dbCount: number;
    onClearChat: () => void;
    onResetBrain: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
    currentMode, 
    setMode, 
    onCloseMobile,
    onOpenTraining,
    dbCount,
    onClearChat,
    onResetBrain
}) => {
    // Calculate imaginary "Memory Usage" based on record count
    const maxCapacity = 1000;
    const usagePercent = Math.min((dbCount / maxCapacity) * 100, 100);

    return (
        <div className="flex flex-col h-full text-slate-300 bg-slate-950">
            {/* Brand Header */}
            <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-gradient-to-r from-slate-900 to-slate-950">
                <div className="flex items-center gap-2.5 text-emerald-400">
                    <div className="bg-emerald-500/10 p-1.5 rounded-lg border border-emerald-500/20">
                        <Shield size={20} />
                    </div>
                    <div>
                        <span className="font-bold text-lg text-white tracking-wider block leading-none">RETE.SE</span>
                        <span className="text-[9px] text-slate-500 tracking-[0.2em] font-medium">SYSTEMS</span>
                    </div>
                </div>
                <button onClick={onCloseMobile} className="lg:hidden text-slate-400 hover:text-white transition-colors">
                    <X size={20} />
                </button>
            </div>

            <div className="flex-1 px-4 py-6 space-y-8 overflow-y-auto custom-scrollbar">
                
                {/* Navigation Menu */}
                <div className="space-y-2">
                    <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-1 mb-2">Arayüz</h3>
                    <button 
                        onClick={() => setMode('chat')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                            currentMode === 'chat' 
                            ? 'bg-gradient-to-r from-emerald-900/20 to-transparent text-emerald-400 border-l-2 border-emerald-500' 
                            : 'text-slate-400 hover:bg-slate-900 hover:text-white border-l-2 border-transparent'
                        }`}
                    >
                        <MessageSquare size={18} />
                        <span className="font-medium text-sm">Canlı Sohbet</span>
                    </button>
                    <button 
                        onClick={() => setMode('database_view')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                            currentMode === 'database_view' 
                            ? 'bg-gradient-to-r from-emerald-900/20 to-transparent text-emerald-400 border-l-2 border-emerald-500' 
                            : 'text-slate-400 hover:bg-slate-900 hover:text-white border-l-2 border-transparent'
                        }`}
                    >
                        <Table size={18} />
                        <span className="font-medium text-sm">Veri Bankası</span>
                    </button>
                </div>

                {/* Training & Memory Status */}
                <div className="bg-slate-900/30 rounded-xl border border-slate-800 overflow-hidden">
                    <div className="p-4 border-b border-slate-800/50">
                        <div className="flex justify-between items-end mb-2">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Hafıza Kapasitesi</span>
                            <span className="text-xs font-mono text-emerald-400">{usagePercent.toFixed(1)}%</span>
                        </div>
                        <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                            <div 
                                className="h-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)] transition-all duration-1000 ease-out"
                                style={{ width: `${usagePercent}%` }}
                            ></div>
                        </div>
                        <div className="mt-2 text-[10px] text-slate-500 text-right">
                            {dbCount} / {maxCapacity} Kayıt
                        </div>
                    </div>
                    
                    <button 
                        onClick={onOpenTraining}
                        className="w-full flex items-center justify-center gap-2 p-3 hover:bg-slate-800 transition-colors text-slate-300 hover:text-white group"
                    >
                        <PlusCircle size={16} className="text-emerald-500 group-hover:scale-110 transition-transform"/>
                        <span className="font-medium text-xs">Yeni Bilgi Öğret</span>
                    </button>
                </div>

                {/* Management Actions */}
                <div className="space-y-2 pt-4 border-t border-slate-800/50">
                    <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-1">Yönetim</h3>
                    <button 
                        onClick={onClearChat}
                        className="w-full flex items-center gap-3 px-3 py-2 text-slate-400 hover:text-white hover:bg-slate-900 rounded-lg transition-colors text-xs"
                    >
                        <Trash2 size={14} />
                        <span>Sohbeti Temizle</span>
                    </button>
                    <button 
                        onClick={onResetBrain}
                        className="w-full flex items-center gap-3 px-3 py-2 text-red-400/70 hover:text-red-400 hover:bg-red-900/10 rounded-lg transition-colors text-xs"
                    >
                        <RefreshCcw size={14} />
                        <span>Beyni Sıfırla (Reset)</span>
                    </button>
                </div>

            </div>

            {/* Footer */}
            <div className="p-4 border-t border-slate-800 bg-slate-950">
                <div className="flex items-center gap-2 text-[10px] text-slate-600">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span>Systems Online v2.0</span>
                </div>
            </div>
        </div>
    );
};