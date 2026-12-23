// Mua sam (kaimono) — 2 hoi thoai N5/N4: cua hang quan ao va cua hang giay.
window.CONVO_SHOPPING = [
    {
        id: 'c_shopping_01',
        topic: 'shopping',
        title: 'Cua hang quan ao — mua ao so mi',
        level: 'N5',
        roleA: 'Khach',
        roleB: 'Nhan vien cua hang',
        lines: [
            { speaker: 'A', jp: 'すみません。このシャツはいくらですか。', kana: 'すみません。このシャツはいくらですか。', romaji: 'Sumimasen. Kono shatsu wa ikura desu ka.', vi: 'Xin loi. Ao so mi nay bao nhieu tien a?' },
            { speaker: 'B', jp: 'そのシャツは三千八百円です。', kana: 'そのシャツはさんぜんはっぴゃくえんです。', romaji: 'Sono shatsu wa sanzen happyaku en desu.', vi: 'Ao so mi do la ba nghin tam tram yen.' },
            { speaker: 'A', jp: '試着してもいいですか。', kana: 'しちゃくしてもいいですか。', romaji: 'Shichaku shite mo ii desu ka.', vi: 'Toi co the thu duoc khong a?' },
            { speaker: 'B', jp: 'どうぞ。試着室はあちらです。', kana: 'どうぞ。しちゃくしつはあちらです。', romaji: 'Douzo. Shichaku shitsu wa achira desu.', vi: 'Xin moi. Phong thu do o ben kia a.' },
            { speaker: 'A', jp: 'これをください。', kana: 'これをください。', romaji: 'Kore o kudasai.', vi: 'Cho toi cai nay.' },
            { speaker: 'B', jp: 'ありがとうございます。袋にいれますか。', kana: 'ありがとうございます。ふくろにいれますか。', romaji: 'Arigatou gozaimasu. Fukuro ni iremasu ka.', vi: 'Cam on anh/chi. Co can bo vao tui khong a?' },
            { speaker: 'A', jp: 'はい、お願いします。', kana: 'はい、おねがいします。', romaji: 'Hai, onegaishimasu.', vi: 'Vang, lam on.' }
        ],
        quiz: [
            {
                q_vi: 'Khach da hoi gia ao so mi bang cau nao?',
                options: [
                    'それはなんですか。',
                    'どこですか。',
                    'いくらですか。',
                    'だれのシャツですか。'
                ],
                answer: 2,
                explanation: 'Cau "このシャツはいくらですか" nghia la "Ao so mi nay gia bao nhieu?", nen dap an la "いくらですか".'
            },
            {
                q_vi: 'Sau khi mac thu, khach noi gi de mua ao?',
                options: [
                    'これをください。',
                    'もっとあります。',
                    'それをください。',
                    'あれをください。'
                ],
                answer: 0,
                explanation: 'Khach noi "これをください" (Cho toi cai nay) de yeu cau nhan vien tinh tien, nen dap an la "これをください".'
            }
        ]
    },
    {
        id: 'c_shopping_02',
        topic: 'shopping',
        title: 'Cua hang giay — mua giay den',
        level: 'N4',
        roleA: 'Khach',
        roleB: 'Nhan vien cua hang',
        lines: [
            { speaker: 'A', jp: 'すみません。黒い靴はいくらですか。', kana: 'すみません。くろいくつはいくらですか。', romaji: 'Sumimasen. Kuroi kutsu wa ikura desu ka.', vi: 'Xin loi. Giay mau den gia bao nhieu a?' },
            { speaker: 'B', jp: 'こちらは一万二千円でございます。', kana: 'こちらはいちまんにせんえんでございます。', romaji: 'Kochira wa ichiman nisen en de gozaimasu.', vi: 'Doi nay la mot van hai nghin yen.' },
            { speaker: 'A', jp: 'もう少し小さいサイズはありますか。', kana: 'もうすこしちいさいサイズはありますか。', romaji: 'Mou sukoshi chiisai saizu wa arimasu ka.', vi: 'Co size nho hon mot chut khong a?' },
            { speaker: 'B', jp: '二十四センチでございます。どうぞ。', kana: 'にじゅうしせんちでございます。どうぞ。', romaji: 'Nijuu shi senchi de gozaimasu. Douzo.', vi: 'La hai bon centimet a. Xin moi.' },
            { speaker: 'A', jp: '試着してもいいですか。', kana: 'しちゃくしてもいいですか。', romaji: 'Shichaku shite mo ii desu ka.', vi: 'Toi co the thu duoc khong a?' },
            { speaker: 'B', jp: 'もちろんです。', kana: 'もちろんです。', romaji: 'Mochiron desu.', vi: 'Tat nhien roi a.' },
            { speaker: 'A', jp: 'これをください。カードでお願いします。', kana: 'これをください。カードでおねがいします。', romaji: 'Kore o kudasai. Kaado de onegaishimasu.', vi: 'Cho toi doi nay. Thanh toan bang the.' },
            { speaker: 'B', jp: 'ありがとうございます。', kana: 'ありがとうございます。', romaji: 'Arigatou gozaimasu.', vi: 'Cam on anh/chi nhieu a.' }
        ],
        quiz: [
            {
                q_vi: 'Doi giay mau den co gia bao nhien yen?',
                options: [
                    '八千円です。',
                    '一万円です。',
                    '一万二千円です。',
                    '二万円です。'
                ],
                answer: 2,
                explanation: 'Nhan vien noi "こちらは一万二千円でございます" nghia la "Doi nay la mot van hai nghin yen", nen dap an la "一万二千円です".'
            },
            {
                q_vi: 'Khach yeu cau thanh toan bang cach nao?',
                options: [
                    '現金でお願いします。',
                    'カードでお願いします。',
                    '切符でお願いします。',
                    'ポイントでお願いします。'
                ],
                answer: 1,
                explanation: 'Khach noi "カードでお願いします" nghia la "Lam on thanh toan bang the", nen dap an la "カードでお願いします".'
            }
        ]
    }
];
