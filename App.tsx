import React, { useState, useEffect, useRef } from 'react';
import { Sidebar } from './components/Sidebar';
import { ChatWindow } from './components/ChatWindow';
import { DatabaseView } from './components/DatabaseView';
import { TrainingModal } from './components/TrainingModal';
import { Message, ViewMode, DBRecord, Topic } from './types';
import { INITIAL_DATABASE } from './constants';
import { executeSQL } from './services/mockSql';
import { Database, Menu, ShieldCheck } from 'lucide-react';

const App: React.FC = () => {
  // --- STATE INITIALIZATION WITH PERSISTENCE (SAFE MODE) ---

  // Load Messages from LocalStorage safely
  const [messages, setMessages] = useState<Message[]>(() => {
    try {
      const saved = localStorage.getItem('retese_chat_history');
      if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) {
            // Re-hydrate Date objects safely
            return parsed.map((m: any) => ({ 
              ...m, 
              timestamp: m.timestamp ? new Date(m.timestamp) : new Date() 
            }));
          }
      }
    } catch (e) {
      console.warn("Sohbet geçmişi bozuktu, sıfırlandı.", e);
    }
    // Default fallback
    return [{
      id: 'welcome',
      role: 'assistant',
      content: 'Merhaba! Ben Retese5638 AI. Tamamen yerel ve güvenli bir SQL asistanıyım. Öğrettiğiniz bilgilerle çalışırım. Sol menüden kapasitemi kontrol edebilirsiniz.',
      timestamp: new Date()
    }];
  });
  
  // Load Database from LocalStorage safely
  const [dbRecords, setDbRecords] = useState<DBRecord[]>(() => {
    try {
      const saved = localStorage.getItem('retese_db_records');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {
      console.warn("Veritabanı kaydı bozuktu, varsayılana dönüldü.", e);
    }
    return INITIAL_DATABASE;
  });
  
  const [mode, setMode] = useState<ViewMode>('chat');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isTyping, setIsTyping] = useState(false);
  const [isTrainingOpen, setIsTrainingOpen] = useState(false);

  // --- PERSISTENCE EFFECTS ---

  useEffect(() => {
    try {
      localStorage.setItem('retese_chat_history', JSON.stringify(messages));
    } catch (e) { console.error("Chat save error", e); }
  }, [messages]);

  useEffect(() => {
    try {
      localStorage.setItem('retese_db_records', JSON.stringify(dbRecords));
    } catch (e) { console.error("DB save error", e); }
  }, [dbRecords]);

  // Auto-scroll logic
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (mode === 'chat') {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping, mode]);

  // --- HANDLERS ---

  const handleAddRecord = (topic: Topic, keywords: string, answer: string) => {
    const newRecord: DBRecord = {
        id: Date.now(), // Use timestamp for unique IDs
        topic,
        question_keywords: keywords.split(',').map(k => k.trim()),
        answer
    };
    
    setDbRecords(prev => [...prev, newRecord]);
    
    const notification: Message = {
        id: Date.now().toString(),
        role: 'system',
        content: `**Hafıza Güncellendi:** "${keywords}" ile ilgili bilgi kalıcı belleğe yazıldı.`,
        timestamp: new Date()
    };
    setMessages(prev => [...prev, notification]);
  };

  const handleClearChat = () => {
      setMessages([{
        id: Date.now().toString(),
        role: 'assistant',
        content: 'Sohbet geçmişi temizlendi. Belleğim taze.',
        timestamp: new Date()
      }]);
  };

  const handleResetBrain = () => {
      if (window.confirm("Tüm öğrenilen verileri silmek ve fabrika ayarlarına dönmek istediğinize emin misiniz?")) {
          setDbRecords(INITIAL_DATABASE);
          setMessages([{
            id: Date.now().toString(),
            role: 'assistant',
            content: 'Sistem formatlandı. Fabrika ayarlarına dönüldü.',
            timestamp: new Date()
          }]);
          localStorage.removeItem('retese_db_records');
          localStorage.removeItem('retese_chat_history');
      }
  };

  const handleSendMessage = async (text: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, newMessage]);
    setIsTyping(true);

    try {
      let responseContent = '';
      
      // Local SQL Mode Logic
      const lowerText = text.toLowerCase();
      let topic: Topic = 'general';
      if (lowerText.includes('matematik') || lowerText.includes('topla') || lowerText.includes('hesap')) topic = 'math';
      if (lowerText.includes('kod') || lowerText.includes('yazılım') || lowerText.includes('react') || lowerText.includes('sql')) topic = 'coding';

      // Simulate SQL Query execution using the CURRENT STATE database
      
      const sqlResult = executeSQL(text, topic, dbRecords);
      
      await new Promise(resolve => setTimeout(resolve, 600)); // Düşünme simülasyonu
      
      if (sqlResult) {
        responseContent = sqlResult;
      } else {
        responseContent = "Veritabanımda bu soruya tam bir cevap bulamadım. 'Yapay Zekayı Eğit' butonunu kullanarak bana bunu öğretebilirsin. Öğrettiğin her şeyi sonsuza kadar hatırlarım.";
      }

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: responseContent,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, assistantMessage]);

    } catch (error) {
      console.error(error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "İşlem sırasında bir hata oluştu.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex h-screen bg-slate-900 text-white overflow-hidden font-inter">
      <TrainingModal 
        isOpen={isTrainingOpen} 
        onClose={() => setIsTrainingOpen(false)}
        onAddRecord={handleAddRecord}
      />

      {/* Mobile Sidebar Toggle */}
      <button 
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-slate-800 rounded-md border border-slate-700 shadow-lg"
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
      >
        <Menu size={24} className="text-slate-300" />
      </button>

      {/* Sidebar */}
      <div className={`${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 transition-transform duration-300 fixed lg:relative z-40 h-full w-72 bg-slate-950 border-r border-slate-800 flex flex-col shadow-2xl lg:shadow-none`}>
        <Sidebar 
          currentMode={mode} 
          setMode={(newMode) => {
            setMode(newMode);
            setIsSidebarOpen(false);
          }}
          onCloseMobile={() => setIsSidebarOpen(false)}
          onOpenTraining={() => setIsTrainingOpen(true)}
          dbCount={dbRecords.length}
          onClearChat={handleClearChat}
          onResetBrain={handleResetBrain}
        />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col relative w-full bg-slate-900">
        {/* Header */}
        <header className="h-16 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 flex items-center justify-between px-6 lg:px-8 z-30">
            <div className="flex items-center gap-3 ml-12 lg:ml-0">
                <div className={`p-2 rounded-lg transition-all duration-300 bg-emerald-600 shadow-[0_0_15px_rgba(16,185,129,0.4)]`}>
                    <Database size={20} />
                </div>
                <div>
                    <h1 className="font-bold text-lg tracking-tight flex items-center gap-2">
                        Retese5638 AI 
                        <span className="text-[10px] bg-slate-800 border border-slate-700 px-1.5 py-0.5 rounded text-slate-400">LOCAL</span>
                    </h1>
                    <div className="flex items-center gap-2">
                        <ShieldCheck size={12} className="text-emerald-400" />
                        <span className="text-xs text-slate-400 font-mono">
                            OFFLINE MODE
                        </span>
                    </div>
                </div>
            </div>
            
            <div className="hidden md:flex items-center gap-4">
                 <div className="text-right">
                    <div className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Durum</div>
                    <div className="text-xs text-emerald-400 font-mono">AKTİF</div>
                 </div>
            </div>
        </header>

        {/* Dynamic Main Area */}
        <main className="flex-1 overflow-hidden relative">
            {mode === 'chat' ? (
                <ChatWindow 
                    messages={messages} 
                    isTyping={isTyping} 
                    onSendMessage={handleSendMessage}
                    chatEndRef={chatEndRef}
                />
            ) : (
                <DatabaseView records={dbRecords} />
            )}
        </main>
      </div>
    </div>
  );
};

export default App;