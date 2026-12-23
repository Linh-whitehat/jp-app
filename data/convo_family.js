// convo_family.js -- Japanese family dialogues (N5-N4)
window.CONVO_FAMILY = [
    {
        id: 'c_family_01',
        topic: 'family',
        title: 'Gioi thieu gia dinh',
        level: 'N5',
        roleA: 'Nguoi hoi',
        roleB: 'Tam',
        lines: [
            { speaker: 'A', jp: 'タムさん、ご家族は何人ですか。', kana: 'タムさん、ごかぞくはなんにんですか。', romaji: 'Tamu-san, go-kazoku wa nan-nin desu ka.', vi: 'Tam, gia dinh ban co may nguoi?' },
            { speaker: 'B', jp: '家族は四人です。父と母と兄と私です。', kana: 'かぞくはよにんです。ちちとははとあにとわたしです。', romaji: 'Kazoku wa yo-nin desu. Chichi to haha to ani to watashi desu.', vi: 'Gia dinh toi co bon nguoi. Bo, me, anh trai va toi.' },
            { speaker: 'A', jp: 'お兄さんは何をしますか。', kana: 'おにいさんはなにをしますか。', romaji: 'Oniisan wa nani wo shimasu ka.', vi: 'Anh trai ban lam gi?' },
            { speaker: 'B', jp: '兄は大学生です。東京で勉強しています。', kana: 'あにはだいがくせいです。とうきょうでべんきょうしています。', romaji: 'Ani wa daigakusei desu. Toukyou de benkyou shite imasu.', vi: 'Anh trai toi la sinh vien. Anh dang hoc o Tokyo.' },
            { speaker: 'A', jp: 'ご両親のお仕事は何ですか。', kana: 'ごりょうしんのおしごとはなんですか。', romaji: 'Go-ryoushin no o-shigoto wa nan desu ka.', vi: 'Cong viec cua bo me ban la gi?' },
            { speaker: 'B', jp: '父は医者で、母は先生です。', kana: 'ちちはいしゃで、はははせんせいです。', romaji: 'Chichi wa isha de, haha wa sensei desu.', vi: 'Bo toi la bac si, me toi la giao vien.' },
            { speaker: 'A', jp: 'お父さんは何歳ですか。', kana: 'おとうさんはなんさいですか。', romaji: 'Otousan wa nan-sai desu ka.', vi: 'Bo ban bao nhieu tuoi?' },
            { speaker: 'B', jp: '父は五十歳です。', kana: 'ちちはごじゅっさいです。', romaji: 'Chichi wa go-jus-sai desu.', vi: 'Bo toi 50 tuoi.' }
        ],
        quiz: [
            { q_vi: 'Tam co bao nhieu nguoi trong gia dinh?', options: ['三人です', '四人です', '五人です', '六人です'], answer: 1, explanation: 'Trong hoi thoai, Tam noi「家族は四人です」, nghia la gia dinh co bon nguoi (4 nguoi: bo, me, anh trai va Tam).' },
            { q_vi: 'Nghe nghiep cua bo Tam la gi?', options: ['先生 (giao vien)', '会社員 (nhan vien cong ty)', '医者 (bac si)', '学生 (sinh vien)'], answer: 2, explanation: 'Tam noi「父は医者で、母は先生です」, nghia la bo la bac si va me la giao vien.' }
        ]
    },
    {
        id: 'c_family_02',
        topic: 'family',
        title: 'Anh chi em va gia dinh',
        level: 'N5',
        roleA: 'Nguoi hoi',
        roleB: 'Linh',
        lines: [
            { speaker: 'A', jp: 'リンさん、兄弟がいますか。', kana: 'リンさん、きょうだいがいますか。', romaji: 'Rin-san, kyoudai ga imasu ka.', vi: 'Linh, ban co anh chi em khong?' },
            { speaker: 'B', jp: 'はい、姉が一人います。', kana: 'はい、あねがひとりいます。', romaji: 'Hai, ane ga hitori imasu.', vi: 'Co, toi co mot chi gai.' },
            { speaker: 'A', jp: 'お姉さんは今お仕事していますか。', kana: 'おねえさんはいまおしごとしていますか。', romaji: 'Oneesan wa ima o-shigoto shite imasu ka.', vi: 'Chi gai ban hien dang di lam khong?' },
            { speaker: 'B', jp: 'ええ、姉は看護師です。病院で働いています。', kana: 'ええ、あねはかんごしです。びょういんではたらいています。', romaji: 'Ee, ane wa kangoshi desu. Byouin de hataraite imasu.', vi: 'Vang, chi toi la y ta. Chi lam viec o benh vien.' },
            { speaker: 'A', jp: 'お姉さんはおいくつですか。', kana: 'おねえさんはおいくつですか。', romaji: 'Oneesan wa o-ikutsu desu ka.', vi: 'Chi gai ban bao nhieu tuoi?' },
            { speaker: 'B', jp: '姉は二十五歳で、結婚しています。', kana: 'あねはにじゅうごさいで、けっこんしています。', romaji: 'Ane wa ni-juu-go-sai de, kekkon shite imasu.', vi: 'Chi toi 25 tuoi va da ket hon.' },
            { speaker: 'A', jp: 'そうですか。ご家族は皆さん元気ですか。', kana: 'そうですか。ごかぞくはみなさんげんきですか。', romaji: 'Sou desu ka. Go-kazoku wa minasan genki desu ka.', vi: 'Vay a. Ca gia dinh ban deu khoe chu?' },
            { speaker: 'B', jp: 'はい、皆さん元気です。ありがとうございます。', kana: 'はい、みなさんげんきです。ありがとうございます。', romaji: 'Hai, minasan genki desu. Arigatou gozaimasu.', vi: 'Vang, moi nguoi deu khoe. Cam on ban.' }
        ],
        quiz: [
            { q_vi: 'Linh co anh chi em khong?', options: ['兄弟はいません', '兄がいます', '姉が一人います', '妹がいます'], answer: 2, explanation: 'Linh noi「はい、姉が一人います」, nghia la co mot chi gai.' },
            { q_vi: 'Chi gai cua Linh lam nghe gi?', options: ['先生 (giao vien)', '医者 (bac si)', '看護師 (y ta)', '学生 (sinh vien)'], answer: 2, explanation: 'Linh noi「姉は看護師です」, nghia la chi toi la y ta.' }
        ]
    }
];
