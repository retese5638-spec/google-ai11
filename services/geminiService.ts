import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || ''; 
let ai: GoogleGenAI | null = null;

try {
    if (apiKey) {
        ai = new GoogleGenAI({ apiKey });
    }
} catch (e) {
    console.error("Failed to initialize Gemini Client", e);
}

export const generateAIResponse = async (prompt: string, localContext?: string): Promise<string> => {
    if (!ai) {
        return "API Anahtarı eksik. Lütfen 'Gelişmiş AI' modunu kullanmak için geçerli bir API anahtarı sağlayın.";
    }

    try {
        let systemInstruction = `
        Sen Retese5638 AI'sın. Gelişmiş, yardımsever ve sürekli öğrenen bir yapay zekasın.
        
        Rolün:
        - Matematik, Kodlama, SQL ve Algoritmalar konusunda uzman.
        - Kullanıcıya karşı nazik ve eğitici.
        - Kod örneklerini her zaman açıklayan.
        - Türkçe konuşan.
        `;

        // RAG implementation: Inject local DB knowledge into system prompt
        if (localContext) {
            systemInstruction += `\n\n[YEREL VERİTABANI BİLGİSİ]:\nAşağıdaki bilgiler senin yerel hafızandan (SQL veritabanı) geliyor. Cevap verirken bu bilgileri öncelikli olarak dikkate al ve kullan:\n${localContext}`;
        }

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-latest',
            contents: prompt,
            config: {
                systemInstruction: systemInstruction,
                temperature: 0.6, // Biraz daha tutarlı olması için düşürdük
            }
        });

        return response.text || "Bir cevap üretilemedi.";
    } catch (error: any) {
        console.error("Gemini API Error:", error);
        return `Yapay zeka bağlantısında hata oluştu: ${error.message}.`;
    }
};