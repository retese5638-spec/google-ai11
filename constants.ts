import { DBRecord } from './types';

// Başlangıç veritabanı.
// Uygulama açıldığında bu veriler yüklenir, ancak kullanıcı yeni veri ekleyebilir.
export const INITIAL_DATABASE: DBRecord[] = [
    // --- MATEMATİK ---
    {
        id: 1,
        topic: 'math',
        question_keywords: ['pi', 'sayısı', 'kaçtır', 'değeri'],
        answer: "Pi sayısı (π), bir dairenin çevresinin çapına bölümü ile elde edilen matematik sabitidir. Yaklaşık değeri 3.14159'dur."
    },
    {
        id: 2,
        topic: 'math',
        question_keywords: ['pisagor', 'teoremi', 'üçgen'],
        answer: "Pisagor teoremi: Bir dik üçgende dik kenarların kareleri toplamı, hipotenüsün karesine eşittir (a² + b² = c²)."
    },
    {
        id: 3,
        topic: 'math',
        question_keywords: ['türev', 'nedir', 'değişim'],
        answer: "Türev, bir fonksiyonun bir noktadaki anlık değişim oranını gösterir. Geometrik olarak, grafiğe çizilen teğetin eğimidir."
    },
    {
        id: 4,
        topic: 'math',
        question_keywords: ['integral', 'alan', 'hesaplama'],
        answer: "İntegral, türevin ters işlemidir ve genellikle eğrilerin altında kalan alanı hesaplamak için kullanılır."
    },
    {
        id: 5,
        topic: 'math',
        question_keywords: ['fibonacci', 'dizisi', 'sayıları'],
        answer: "Fibonacci dizisi, her sayının kendinden önceki iki sayının toplamı olduğu sayı dizisidir: 0, 1, 1, 2, 3, 5, 8, 13..."
    },
    {
        id: 6,
        topic: 'math',
        question_keywords: ['faktöriyel', 'çarpım', 'ünlem'],
        answer: "Faktöriyel (!), 1'den n'ye kadar olan doğal sayıların çarpımıdır. Örneğin 5! = 5*4*3*2*1 = 120."
    },

    // --- KODLAMA ---
    {
        id: 10,
        topic: 'coding',
        question_keywords: ['react', 'hook', 'nedir'],
        answer: "React Hooks, sınıf (class) kullanmadan state ve diğer React özelliklerini fonksiyonel bileşenlerde kullanmanızı sağlayan yapılardır (örn: useState, useEffect)."
    },
    {
        id: 11,
        topic: 'coding',
        question_keywords: ['sql', 'select', 'sorgu'],
        answer: "SELECT komutu, veritabanından veri çekmek için kullanılır. Örnek: 'SELECT * FROM users WHERE age > 18'."
    },
    {
        id: 12,
        topic: 'coding',
        question_keywords: ['python', 'list', 'array', 'dizi'],
        answer: "Python'da listeler köşeli parantez [] ile tanımlanır. Değiştirilebilir (mutable) ve sıralı veri koleksiyonlarıdır."
    },
    {
        id: 13,
        topic: 'coding',
        question_keywords: ['api', 'rest', 'nedir'],
        answer: "API (Application Programming Interface), iki yazılımın birbiriyle konuşmasını sağlar. REST API ise HTTP protokolünü kullanan yaygın bir mimaridir."
    },
    {
        id: 14,
        topic: 'coding',
        question_keywords: ['git', 'commit', 'versiyon'],
        answer: "Git, dağıtık bir versiyon kontrol sistemidir. 'commit' komutu yapılan değişiklikleri yerel depoya kaydeder."
    },
    {
        id: 15,
        topic: 'coding',
        question_keywords: ['algoritma', 'nedir', 'mantık'],
        answer: "Algoritma, belli bir problemi çözmek veya belirli bir amaca ulaşmak için tasarlanan yol, işlem basamaklarıdır."
    },

    // --- GENEL ---
    {
        id: 90,
        topic: 'general',
        question_keywords: ['kimsin', 'adın'],
        answer: "Ben Retese5638 AI. Sürekli öğrenen, SQL tabanlı hafızaya sahip gelişmiş bir asistanım."
    },
    {
        id: 91,
        topic: 'general',
        question_keywords: ['yapay', 'zeka', 'ai'],
        answer: "Yapay zeka (AI), insan zekasını taklit eden ve verilerden öğrenerek görevleri yerine getirebilen sistemlerdir."
    }
];