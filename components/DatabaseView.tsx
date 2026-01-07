import React from 'react';
import { DBRecord } from '../types';
import { Search, Database } from 'lucide-react';

interface DatabaseViewProps {
    records: DBRecord[];
}

export const DatabaseView: React.FC<DatabaseViewProps> = ({ records }) => {
    const [searchTerm, setSearchTerm] = React.useState('');

    const filteredRecords = records.filter(r => 
        r.answer.toLowerCase().includes(searchTerm.toLowerCase()) || 
        r.question_keywords.some(k => k.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    return (
        <div className="flex flex-col h-full bg-slate-900 p-6 overflow-hidden animate-fadeIn">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                    <Database className="text-emerald-500" />
                    Bilgi Bankası ({records.length})
                </h2>
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                    <input 
                        type="text" 
                        placeholder="Kayıtlarda ara..." 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="bg-slate-800 text-white pl-10 pr-4 py-2 rounded-lg border border-slate-700 focus:outline-none focus:border-emerald-500 transition-colors w-64 md:w-80"
                    />
                </div>
            </div>

            <div className="flex-1 overflow-auto border border-slate-800 rounded-xl bg-slate-950/50 shadow-inner">
                <table className="w-full text-left text-sm text-slate-400">
                    <thead className="bg-slate-900 text-slate-200 sticky top-0 z-10 shadow-sm">
                        <tr>
                            <th className="p-4 font-medium border-b border-slate-800 w-20">ID</th>
                            <th className="p-4 font-medium border-b border-slate-800 w-32">Konu</th>
                            <th className="p-4 font-medium border-b border-slate-800 w-1/4">Anahtar Kelimeler</th>
                            <th className="p-4 font-medium border-b border-slate-800">Cevap</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                        {filteredRecords.map((record) => (
                            <tr key={record.id} className="hover:bg-slate-800/50 transition-colors group">
                                <td className="p-4 font-mono text-slate-500 group-hover:text-slate-300">#{record.id}</td>
                                <td className="p-4">
                                    <span className={`px-2 py-1 rounded text-xs font-medium border ${
                                        record.topic === 'math' ? 'bg-blue-900/20 text-blue-400 border-blue-500/20' :
                                        record.topic === 'coding' ? 'bg-orange-900/20 text-orange-400 border-orange-500/20' :
                                        'bg-slate-800 text-slate-400 border-slate-700'
                                    }`}>
                                        {record.topic === 'math' ? 'Matematik' : record.topic === 'coding' ? 'Kodlama' : 'Genel'}
                                    </span>
                                </td>
                                <td className="p-4">
                                    <div className="flex flex-wrap gap-1">
                                        {record.question_keywords.map((k, i) => (
                                            <span key={i} className="bg-slate-800 px-1.5 py-0.5 rounded text-xs text-slate-300 border border-slate-700">
                                                {k}
                                            </span>
                                        ))}
                                    </div>
                                </td>
                                <td className="p-4 text-slate-300">
                                    {record.answer}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {filteredRecords.length === 0 && (
                    <div className="flex flex-col items-center justify-center h-64 text-slate-500">
                        <Search size={48} className="mb-4 opacity-20" />
                        <p>Kayıt bulunamadı.</p>
                    </div>
                )}
            </div>
        </div>
    );
};