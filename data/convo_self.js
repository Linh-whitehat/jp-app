// Giới thiệu bản thân (自己紹介) - N5/N4 conversation dialogues
window.CONVO_SELF = [
    {
        id: 'c_self_01',
        topic: 'self',
        title: 'Gặp gỡ lần đầu',
        level: 'N5',
        roleA: 'Minh',
        roleB: 'Tanaka',
        lines: [
            { speaker: 'A', jp: 'はじめまして。わたしはミンです。', kana: 'はじめまして。わたしはミンです。', romaji: 'hajimemashite. watashi wa min desu.', vi: 'Rất vui được gặp bạn. Tôi là Minh.' },
            { speaker: 'B', jp: 'はじめまして。田中です。よろしくおねがいします。', kana: 'はじめまして。たなかです。よろしくおねがいします。', romaji: 'hajimemashite. tanaka desu. yoroshiku onegaishimasu.', vi: 'Rất vui được gặp bạn. Tôi là Tanaka. Rất mong được giúp đỡ.' },
            { speaker: 'A', jp: '田中さんは学生ですか。', kana: 'たなかさんはがくせいですか。', romaji: 'tanaka-san wa gakusei desu ka.', vi: 'Tanaka là sinh viên phải không?' },
            { speaker: 'B', jp: 'はい、学生です。ミンさんは?', kana: 'はい、がくせいです。ミンさんは?', romaji: 'hai, gakusei desu. min-san wa?', vi: 'Vâng, là sinh viên. Còn Minh thì sao?' },
            { speaker: 'A', jp: 'わたしも学生です。ベトナムから来ました。', kana: 'わたしがくせいです。ベトナムからきました。', romaji: 'watashi mo gakusei desu. betonamu kara kimashita.', vi: 'Tôi cũng là sinh viên. Tôi đến từ Việt Nam.' },
            { speaker: 'B', jp: 'そうですか。どうぞよろしくおねがいします。', kana: 'そうですか。どうぞよろしくおねがいします。', romaji: 'sou desu ka. douzo yoroshiku onegaishimasu.', vi: 'Vậy à. Rất mong được giúp đỡ.' },
            { speaker: 'A', jp: 'こちらこそ、よろしくおねがいします。', kana: 'こちらこそ、よろしくおねがいします。', romaji: 'kochira koso, yoroshiku onegaishimasu.', vi: 'Phía tôi cũng vậy, rất mong được giúp đỡ.' }
        ],
        quiz: [
            {
                q_vi: 'Câu nào dùng để hỏi tên của người đối diện một cách lịch sự?',
                options: ['はじめまして。', 'お名前は何ですか。', 'ありがとうございます。', 'さようなら。'],
                answer: 1,
                explanation: '「お名前は何ですか」 là câu lịch sự để hỏi tên người khác.'
            },
            {
                q_vi: '"どうぞよろしくおねがいします" có nghĩa là gì?',
                options: ['Tạm biệt nhé.', 'Xin lỗi bạn.', 'Cảm ơn bạn rất nhiều.', 'Rất mong được giúp đỡ / hợp tác tốt.'],
                answer: 3,
                explanation: '「どうぞよろしくおねがいします」 là câu chào lịch sự, nghĩa là "Rất mong được giúp đỡ / hợp tác tốt".'
            }
        ]
    },
    {
        id: 'c_self_02',
        topic: 'self',
        title: 'Giới thiệu nghề nghiệp',
        level: 'N4',
        roleA: 'Lan',
        roleB: 'Yuki',
        lines: [
            { speaker: 'A', jp: 'こんにちは。わたしはランです。', kana: 'こんにちは。わたしはランです。', romaji: 'konnichiwa. watashi wa ran desu.', vi: 'Xin chào. Tôi là Lan.' },
            { speaker: 'B', jp: 'こんにちは。ゆきです。よろしくおねがいします。', kana: 'こんにちは。ゆきです。よろしくおねがいします。', romaji: 'konnichiwa. yuki desu. yoroshiku onegaishimasu.', vi: 'Xin chào. Tôi là Yuki. Rất mong được giúp đỡ.' },
            { speaker: 'A', jp: 'ゆきさんのおしごとは何ですか。', kana: 'ゆきさんのおしごとはなんですか。', romaji: 'yuki-san no oshigoto wa nan desu ka.', vi: 'Công việc của Yuki là gì vậy?' },
            { speaker: 'B', jp: 'わたしはかいしゃいんです。東京のしごとです。', kana: 'わたしはかいしゃいんです。とうきょうのしごとです。', romaji: 'watashi wa kaishain desu. toukyou no shigoto desu.', vi: 'Tôi là nhân viên công ty. Công việc ở Tokyo.' },
            { speaker: 'A', jp: 'そうですか。わたしはエンジニアです。', kana: 'そうですか。わたしはエンジニアです。', romaji: 'sou desu ka. watashi wa enjinia desu.', vi: 'Vậy à. Tôi là kỹ sư.' },
            { speaker: 'B', jp: 'それはいいですね。日本はすきですか。', kana: 'それはいいですね。にほんはすきですか。', romaji: 'sore wa ii desu ne. nihon wa suki desu ka.', vi: 'Tốt thế nhỉ. Bạn có thích Nhật Bản không?' },
            { speaker: 'A', jp: 'はい、とてもすきです。にほんごもべんきょうしています。', kana: 'はい、とてもすきです。にほんごもべんきょうしています。', romaji: 'hai, totemo suki desu. nihongo mo benkyou shiteimasu.', vi: 'Vâng, tôi rất thích. Tôi cũng đang học tiếng Nhật.' }
        ],
        quiz: [
            {
                q_vi: 'Câu nào dùng để hỏi nghề nghiệp của người khác?',
                options: ['おしごとは何ですか。', 'おなまえは何ですか。', 'どこから来ましたか。', 'にほんごはすきですか。'],
                answer: 0,
                explanation: '「おしごとは何ですか」 dùng để hỏi nghề nghiệp của người đối diện.'
            },
            {
                q_vi: '「かいしゃいん」 nghĩa là gì trong câu "わたしはかいしゃいんです"?',
                options: ['Giáo viên', 'Bác sĩ', 'Nhân viên công ty', 'Sinh viên đại học'],
                answer: 2,
                explanation: '「かいしゃいん」(会社員) nghĩa là "nhân viên công ty".'
            }
        ]
    }
];
