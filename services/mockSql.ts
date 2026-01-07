import { DBRecord } from '../types';

/**
 * SQL Motoru Simülasyonu
 * Artık veritabanı durumunu (currentDatabase) argüman olarak alıyor.
 * Böylece yeni öğrenilen bilgileri de sorgulayabilir.
 */
export const executeSQL = (userQuery: string, topicContext: string, database: DBRecord[]): string | null => {
    const normalizedQuery = userQuery.toLowerCase();
    
    // Tokenize
    const tokens = normalizedQuery.split(/[\s,?.!]+/).filter(t => t.length > 2);

    // Score each record
    const scoredRecords = database.map(record => {
        let score = 0;
        
        // Topic bonus
        if (record.topic === topicContext) score += 2;
        if (record.topic === 'general') score += 1;

        // Keyword matching
        record.question_keywords.forEach(keyword => {
            const k = keyword.toLowerCase();
            if (normalizedQuery.includes(k)) {
                score += 10; // Direct keyword match is very important
            }
        });

        // Token matching
        tokens.forEach(token => {
            if (record.question_keywords.some(k => k.toLowerCase().includes(token) || token.includes(k.toLowerCase()))) {
                score += 2;
            }
        });

        return { record, score };
    });

    // Sort by score descending
    scoredRecords.sort((a, b) => b.score - a.score);

    const bestMatch = scoredRecords[0];

    // Threshold
    if (bestMatch && bestMatch.score >= 5) {
        return bestMatch.record.answer;
    }

    return null;
};

/**
 * Retrieves relevant context for AI generation (RAG)
 */
export const getContextForAI = (userQuery: string, database: DBRecord[]): string => {
    const normalizedQuery = userQuery.toLowerCase();
    const tokens = normalizedQuery.split(/[\s,?.!]+/).filter(t => t.length > 3);

    const relevant = database.filter(record => {
        return record.question_keywords.some(k => 
            normalizedQuery.includes(k.toLowerCase()) || 
            tokens.some(t => k.toLowerCase().includes(t))
        );
    });

    if (relevant.length === 0) return "";

    return relevant.slice(0, 3).map(r => `- ${r.answer}`).join("\n");
};