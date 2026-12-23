// JLPT N5 - sentence-building exercises (6 items: 2 order, 2 combine, 2 communicate)
window.SENTENCE_LEVEL_N5 = [
    {
        id: 's_n5_001', level: 'N5', type: 'order',
        prompt_vi: 'Tôi ăn cơm mỗi ngày.',
        tokens: ['わたしは', 'まいにち', 'ごはんを', 'たべます'],
        romaji: 'watashi wa mainichi gohan o tabemasu.',
        explanation: 'Trật tự SOV: chủ ngữ + thời gian + tân ngữ với を + động từ đứng cuối câu.'
    },
    {
        id: 's_n5_002', level: 'N5', type: 'order',
        prompt_vi: 'Cô ấy uống cà phê mỗi sáng.',
        tokens: ['かのじょは', 'まいあさ', 'コーヒーを', 'のみます'],
        romaji: 'kanojo wa maiasa koohii o nomimasu.',
        explanation: 'かのじょは đánh dấu chủ ngữ bằng は; まいあさ là trạng từ thời gian đứng trước tân ngữ; を đánh dấu tân ngữ trực tiếp; động từ のみます đứng cuối câu theo trật tự SOV.'
    },
    {
        id: 's_n5_003', level: 'N5', type: 'combine',
        sentence1: 'あめがふります。', sentence2: 'でかけません。', pattern: '〜ので',
        options: [
            'あめがふるので、でかけません。',
            'あめがふりますので、でかけません。',
            'あめがふるだから、でかけません。',
            'あめふるので、でかけません。'
        ],
        answer: 0, romaji: 'ame ga furu node, dekakemasen.',
        translation: 'Vì trời mưa nên tôi không ra ngoài.',
        explanation: 'ので nối nguyên nhân với kết quả; động từ trước ので phải ở thể thông thường (thể từ điển), không dùng thể ます, và particle が phải có giữa danh từ và động từ.'
    },
    {
        id: 's_n5_004', level: 'N5', type: 'combine',
        sentence1: 'しんぶんを よみます。', sentence2: 'コーヒーを のみます。', pattern: '〜て形',
        options: [
            'しんぶんをよんで、コーヒーをのみます。',
            'しんぶんをよみて、コーヒーをのみます。',
            'しんぶんをよみますて、コーヒーをのみます。',
            'しんぶんをよむて、コーヒーをのみます。'
        ],
        answer: 0, romaji: 'shinbun o yonde, koohii o nomimasu.',
        translation: 'Tôi đọc báo rồi uống cà phê.',
        explanation: 'て形 của động từ godan nhóm 1 đuôi む/ぶ/ぬ biến thành んで (よむ → よんで). Ghép hai hành động tuần tự bằng 「て形 + dấu phẩy + mệnh đề thứ hai」; không ghép trực tiếp thể ます hay thể từ điển với て.'
    },
    {
        id: 's_n5_005', level: 'N5', type: 'communicate',
        situation_vi: 'Bạn muốn hỏi giá một món đồ trong cửa hàng.',
        options: [
            'kore wa nan desu ka.',
            'kore wa oishii desu ka.',
            'kore wa ikura desu ka.',
            'kore wa kirei desu ka.'
        ],
        answer: 2, romaji: 'kore wa ikura desu ka.',
        translation: 'Cái này bao nhiêu tiền ạ?',
        explanation: 'この/これ + は + いくらですか là mẫu hỏi giá cơ bản ở N5; いくら dùng cho giá tiền, còn なん chỉ hỏi "cái gì", không dùng để hỏi giá.'
    },
    {
        id: 's_n5_006', level: 'N5', type: 'communicate',
        situation_vi: 'Bạn gặp một người lần đầu và muốn giới thiệu tên của mình.',
        options: [
            'はじめまして、わたしはたなかです。',
            'こんにちは、わたしはたなかをです。',
            'はじめまして、たなかをです。',
            'はじめまして、たなかさんがあります。'
        ],
        answer: 0, romaji: 'hajimemashite, watashi wa tanaka desu.',
        translation: 'Rất vui được gặp bạn, tôi là Tanaka.',
        explanation: '「はじめまして」 dùng khi gặp lần đầu. Mẫu giới thiệu tên là 「わたしは + tên + です」 với particle は đánh dấu chủ ngữ; không dùng を cho chủ ngữ và không dùng あります cho con người.'
    }
];
