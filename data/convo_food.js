// convo_food.js -- Japanese food dialogues (N5-N4)
window.CONVO_FOOD = [
    {
        id: 'c_food_01',
        topic: 'food',
        title: 'Dat mon o nha hang',
        level: 'N5',
        roleA: 'Tam',
        roleB: 'Nhan vien',
        lines: [
            { speaker: 'A', jp: 'すみません。注文をお願いします。', kana: 'すみません。ちゅうもんをおねがいします。', romaji: 'Sumimasen. Chuumon wo onegaishimasu.', vi: 'Xin loi. Cho toi goi mon.' },
            { speaker: 'B', jp: 'ご注文はお決まりですか。', kana: 'ごちゅうもんはおきまりですか。', romaji: 'Gochuumon wa okimari desu ka.', vi: 'Ban da chon mon xong chua?' },
            { speaker: 'A', jp: 'おすすめは何ですか。', kana: 'おすすめはなんですか。', romaji: 'O-susume wa nan desu ka.', vi: 'Mon nao duoc goi y?' },
            { speaker: 'B', jp: '今日のおすすめはラーメンです。とてもおいしいです。', kana: 'きょうのおすすめはラーメンです。とてもおいしいです。', romaji: 'Kyou no o-susume wa ramen desu. Totemo oishii desu.', vi: 'Mon goi y hom nay la ramen. Rat ngon.' },
            { speaker: 'A', jp: 'じゃあ、ラーメンをください。', kana: 'じゃあ、ラーメンをください。', romaji: 'Jaa, ramen wo kudasai.', vi: 'Vay cho toi xin ramen.' },
            { speaker: 'B', jp: '飲み物はいかがですか。', kana: 'のみものはいかがですか。', romaji: 'Nomimono wa ikaga desu ka.', vi: 'Ban dung gi uong nhi?' },
            { speaker: 'A', jp: 'ビールをお願いします。', kana: 'ビールをおねがいします。', romaji: 'Biiru wo onegaishimasu.', vi: 'Cho toi xin bia.' },
            { speaker: 'B', jp: 'かしこまりました。', kana: 'かしこまりました。', romaji: 'Kashikomarimashita.', vi: 'Vang, toi hieu roi a.' }
        ],
        quiz: [
            { q_vi: 'Tam da goi mon gi?', options: ['ラーメン', 'カレー', 'うどん', 'そば'], answer: 0, explanation: 'Trong hoi thoai, Tam noi「じゃあ、ラーメンをください」, nghia la vay cho toi xin mon ramen.' },
            { q_vi: 'Sau khi Tam goi mon chinh, nhan vien hoi dieu gi?', options: ['飲み物はいかがですか。', 'ご注文はお決まりですか。', 'お会計をお願いします。', 'ありがとうございました。'], answer: 0, explanation: 'Nhan vien hoi「飲み物はいかがですか」 (ban dung gi uong nhi) ngay sau khi Tam goi ramen.' }
        ]
    },
    {
        id: 'c_food_02',
        topic: 'food',
        title: 'So thich an uong',
        level: 'N5',
        roleA: 'Yumi',
        roleB: 'Ken',
        lines: [
            { speaker: 'A', jp: 'ケンさん、日本の食べ物で、何が一番好きですか。', kana: 'ケンさん、にほんのたべもので、なにがいちばんすきですか。', romaji: 'Ken-san, nihon no tabemono de, nani ga ichiban suki desu ka.', vi: 'Ken, trong cac mon an Nhat, ban thich nhat mon nao?' },
            { speaker: 'B', jp: '私は寿司が好きです。とてもおいしいです。', kana: 'わたしはすしがすきです。とてもおいしいです。', romaji: 'Watashi wa sushi ga suki desu. Totemo oishii desu.', vi: 'Toi thich sushi. No rat ngon.' },
            { speaker: 'A', jp: '寿司は私も好きです！', kana: 'すしはわたしもすきです！', romaji: 'Sushi wa watashi mo suki desu!', vi: 'Toi cung thich sushi!' },
            { speaker: 'B', jp: '甘いものはどうですか。', kana: 'あまいものはどうですか。', romaji: 'Amai mono wa dou desu ka.', vi: 'Con do ngot thi sao?' },
            { speaker: 'A', jp: '甘いもの大好きです！特にアイスクリームが好きです。', kana: 'あまいものだいすきです！とくにアイスクリームがすきです。', romaji: 'Amai mono daisuki desu! Tokuni aisu kuriimu ga suki desu.', vi: 'Toi rat thich do ngot! Dac biet la kem.' },
            { speaker: 'B', jp: '辛いものはどうですか。', kana: 'からいものはどうですか。', romaji: 'Karai mono wa dou desu ka.', vi: 'Con do cay thi sao?' },
            { speaker: 'A', jp: '辛いものは少し苦手です。', kana: 'からいものはすこしにがてです。', romaji: 'Karai mono wa sukoshi nigate desu.', vi: 'Toi hoi khong hop voi do cay.' },
            { speaker: 'B', jp: 'すみません、お会計をお願いします。', kana: 'すみません、おかいけいをおねがいします。', romaji: 'Sumimasen, o-kaikei wo onegaishimasu.', vi: 'Xin loi, cho toi xin tinh tien.' }
        ],
        quiz: [
            { q_vi: 'Ken thich mon an Nhat nao nhat?', options: ['寿司', 'ラーメン', 'カレー', 'うどん'], answer: 0, explanation: 'Ken noi「私は寿司が好きです」, nghia la toi thich sushi.' },
            { q_vi: 'Yumi khong thich loai do an nao?', options: ['辛いもの', '甘いもの', '寿司', '冷たいもの'], answer: 0, explanation: 'Yumi noi「辛いものは少し苦手です」, nghia la toi hoi khong hop voi do cay.' }
        ]
    }
];
