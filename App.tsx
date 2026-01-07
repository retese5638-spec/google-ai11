import React, { useState, useEffect, useRef } from 'react';
import { Sidebar } from './components/Sidebar';
import { ChatWindow } from './components/ChatWindow';
import { TrainingModal } from './components/TrainingModal';
import { Message, ViewMode, DBRecord, Topic } from './types';
import { INITIAL_DATABASE } from './constants';
import { executeSQL, getContextForAI } from './services/mockSql';
import { generateAIResponse } from './services/geminiService';
import { Database, BrainCircuit, Menu } from 'lucide-react';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: 'Merhaba! Ben Retese5638 AI. Sürekli öğrenen, SQL tabanlı matematik ve kodlama asistanıyım. Bana soru sorabilir veya "Yapay Zekayı Eğit" butonunu kullanarak bana yeni şeyler öğretebilirsiniz.',
      timestamp: new Date()
    }
  ]);
  
  // State for the dynamic database (Simulates SQL table)
  const [dbRecords, setDbRecords] = useState<DBRecord[]>(INITIAL_DATABASE);
  
  const [mode, setMode] = useState<ViewMode>('chat');
  const [useCloudAI, setUseCloudAI] = useState<boolean>(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isTyping, setIsTyping] = useState(false);
  const [isTrainingOpen, setIsTrainingOpen] = useState(false);

  // Auto-scroll logic
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleAddRecord = (topic: Topic, keywords: string, answer: string) => {
    const newRecord: DBRecord = {
        id: dbRecords.length + 100, // Simple ID generation
        topic,
        question_keywords: keywords.split(',').map(k => k.trim()),
        answer
    };
    
    setDbRecords(prev => [...prev, newRecord]);
    
    // Notify user in chat
    const notification: Message = {
        id: Date.now().toString(),
        role: 'system',
        content: `**Sistem Güncellemesi:** Yeni bilgi başarıyla veritabanına eklendi! Konu: ${topic}`,
        timestamp: new Date()
    };
    setMessages(prev => [...prev, notification]);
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
      
      if (!useCloudAI) {
        // Local SQL Mode
        const lowerText = text.toLowerCase();
        let topic = 'general';
        if (lowerText.includes('matematik') || lowerText.includes('topla') || lowerText.includes('hesap')) topic = 'math';
        if (lowerText.includes('kod') || lowerText.includes('yazılım') || lowerText.includes('react') || lowerText.includes('sql')) topic = 'coding';

        // Simulate SQL Query execution using the CURRENT STATE database
        const sqlQuery = `SELECT answer FROM knowledge_base WHERE (keywords MATCH '${text}') LIMIT 1`;
        console.log(`Executing SQL on ${dbRecords.length} records: ${sqlQuery}`);
        
        const sqlResult = executeSQL(text, topic, dbRecords);
        
        // Processing delay simulation
        await new Promise(resolve => setTimeout(resolve, 600));
        
        if (sqlResult) {
          responseContent = sqlResult;
        } else {
          responseContent = "Veritabanımda bu soruya tam bir cevap bulamadım. 'Yapay Zekayı Eğit' menüsünden bu sorunun cevabını bana öğretebilir veya 'Gelişmiş AI' moduna geçebilirsiniz.";
        }

      } else {
        // Gemini AI Mode + RAG (Retrieval Augmented Generation)
        
        // 1. First, search local DB for context
        const localContext = getContextForAI(text, dbRecords);
        console.log("RAG Context found:", localContext);

        // 2. Send prompt + context to Gemini
        const aiResponse = await generateAIResponse(text, localContext);
        responseContent = aiResponse;
      }

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: responseContent,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, assistantMessage]);

    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "Bir sistem hatası oluştu.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex h-screen bg-slate-900 text-white overflow-hidden">
      <TrainingModal 
        isOpen={isTrainingOpen} 
        onClose={() => setIsTrainingOpen(false)}
        onAddRecord={handleAddRecord}
      />

      {/* Mobile Sidebar Toggle */}
      <button 
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-slate-800 rounded-md border border-slate-700"
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
      >
        <Menu size={24} />
      </button>

      {/* Sidebar */}
      <div className={`${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 transition-transform duration-300 fixed lg:relative z-40 h-full w-64 bg-slate-950 border-r border-slate-800 flex flex-col`}>
        <Sidebar 
          currentMode={mode} 
          setMode={setMode} 
          useCloudAI={useCloudAI} 
          setUseCloudAI={setUseCloudAI}
          onCloseMobile={() => setIsSidebarOpen(false)}
          onOpenTraining={() => setIsTrainingOpen(true)}
        />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col relative w-full">
        {/* Header */}
        <header className="h-16 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 flex items-center justify-between px-6 lg:px-8">
            <div className="flex items-center gap-3 ml-10 lg:ml-0">
                <div className={`p-2 rounded-lg ${useCloudAI ? 'bg-indigo-600' : 'bg-emerald-600'}`}>
                    {useCloudAI ? <BrainCircuit size={20} /> : <Database size={20} />}
                </div>
                <div>
                    <h1 className="font-bold text-lg tracking-tight">Retese5638 AI</h1>
                    <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${useCloudAI ? 'bg-indigo-400 animate-pulse' : 'bg-emerald-400'}`}></span>
                        <span className="text-xs text-slate-400 font-mono">
                            {useCloudAI ? 'GELİŞMİŞ MODEL (ONLINE)' : `SQL ÇEKİRDEK (${dbRecords.length} KAYIT)`}
                        </span>
                    </div>
                </div>
            </div>
        </header>

        {/* Chat Area */}
        <main className="flex-1 overflow-hidden relative">
            <ChatWindow 
                messages={messages} 
                isTyping={isTyping} 
                onSendMessage={handleSendMessage}
                chatEndRef={chatEndRef}
                mode={useCloudAI ? 'cloud' : 'local'}
            />
        </main>
      </div>
    </div>
  );
};

export default App;