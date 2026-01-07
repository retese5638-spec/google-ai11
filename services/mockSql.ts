import { DBRecord } from '../types';

/**
 * SQL Motoru Simülasyonu v2.0
 * İyileştirilmiş Skorlama Algoritması
 */
export const executeSQL = (userQuery: string, topicContext: string, database: DBRecord[]): string | null => {
    const normalizedQuery = userQuery.toLowerCase().trim();
    
    // Basit kelime köklerini ayırma (Basic Stemming simulation)
    // Soru işaretlerini ve noktalama işaretlerini kaldır
    const cleanQuery = normalizedQuery.replace(/[.,/#!$%^&*;:{}=\-_`~()]/g, "");
    const tokens = cleanQuery.split(/\s+/).filter(t => t.length > 2); // 2 harften kısa kelimeleri at

    const scoredRecords = database.map(record => {
        let score = 0;
        
        // 1. Topic Context Bonus (Bağlam Uyumu)
        if (record.topic === topicContext) score += 3;

        // 2. Keyword Matching (Anahtar Kelime Uyumu)
        record.question_keywords.forEach(keyword => {
            const k = keyword.toLowerCase();
            
            // Tam eşleşme (Exact match)
            if (cleanQuery.includes(k)) {
                score += 15; // Çok yüksek puan
            } 
            // Parçalı eşleşme (Partial match inside tokens)
            else if (tokens.some(t => t.includes(k) || k.includes(t))) {
                score += 5;
            }
        });

        // 3. Density Penalty (Yoğunluk Cezası) - Basit versiyon

        return { record, score };
    });

    // Skora göre sırala (En yüksek en üstte)
    scoredRecords.sort((a, b) => b.score - a.score);

    const bestMatch = scoredRecords[0];

    // Threshold (Eşik Değeri)
    if (bestMatch && bestMatch.score >= 10) {
        return bestMatch.record.answer;
    }

    return null;
};