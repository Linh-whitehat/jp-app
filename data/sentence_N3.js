// JLPT N3 sentence-building exercises: 2 order, 2 combine, 2 communicate
window.SENTENCE_LEVEL_N3 = [
    {
        id: 's_n3_001',
        level: 'N3',
        type: 'order',
        prompt_vi: 'De gioi tieng Nhat, toi dang co gang doc sach moi ngay.',
        tokens: [
            '日本語が上手になる',
            'ために、',
            '毎日',
            '本を',
            '読むようにしています'
        ],
        romaji: 'nihongo ga jōzu ni naru tame ni, mainichi hon o yomu yō ni shite imasu',
        explanation: `Cau co cum phu thuoc "日本語が上手になるため" o dau, theo sau la ket qua. Particle ga di voi 上手になる (tro nen gioi). ために chi muc dich. を danh dau tan ngu cua 読む. ようにしています dien ta no luc duy tri thoi quen. Thu tu: muc dich (cum phu thuoc) → trang tu thoi gian (毎日) → tan ngu (本を) → dong tu chinh.`
    },
    {
        id: 's_n3_002',
        level: 'N3',
        type: 'order',
        prompt_vi: 'Moi lan toi di du lich Nhat Ban, toi lai di tam suoi nuoc nong.',
        tokens: [
            '私は',
            '日本へ旅行に行く',
            'たびに、',
            '温泉に',
            '入ります'
        ],
        romaji: 'watashi wa nihon e ryokō ni iku tabi ni, onsen ni hairimasu',
        explanation: `Cau truc V(dien) + たびに: moi lan lam V thi... Thu tu: chu ngu (私は) → su kien lap lai (日本へ旅行に行く) → たびに → ket qua (温泉に入ります). は danh dau chu ngu. へ chi huong di cua 行く. 旅行に行く nghia la di du lich. に trong 温泉に danh dau noi chon cua dong tu 入る (vao).`
    },
    {
        id: 's_n3_003',
        level: 'N3',
        type: 'combine',
        sentence1: '薬を飲みました。',
        sentence2: '病気が治りました。',
        pattern: '〜おかげで',
        options: [
            '薬を飲んだおかげで、病気が治りました。',
            '病気が治ったおかげで、薬を飲みました。',
            '薬を飲むおかげで、病気が治りました。',
            '薬を飲んだせいで、病気が治りました。'
        ],
        answer: 0,
        romaji: 'kusuri o nonda okage de, byōki ga naorimashita',
        translation: 'Nho uong thuoc ma benh da khoi.',
        explanation: `V(ta) + おかげで + ket qua tich cuc. Đáp án 1 sai vi đao nguoc nhan qua (hieu qua truoc, nguyen nhan sau). Đáp án 2 sai vi 飲む (the tu dien) can chuyen thanh 飲んだ moi dung truoc おかげ. Đáp án 3 sai vi せいで chi ket qua tieu cuc, trong khi khoi benh la ket qua tich cuc.`
    },
    {
        id: 's_n3_004',
        level: 'N3',
        type: 'combine',
        sentence1: '私は学生です。',
        sentence2: '毎日日本語を勉強しています。',
        pattern: '〜として',
        options: [
            '学生として、私は毎日日本語を勉強しています。',
            '学生のとして、私は毎日日本語を勉強しています。',
            '学生としてが、私は毎日日本語を勉強しています。',
            '学生として、私は毎日日本語を勉強しません。'
        ],
        answer: 0,
        romaji: 'gakusei to shite, watashi wa mainichi nihongo o benkyō shite imasu',
        translation: 'Voi tu cach la sinh vien, toi dang hoc tieng Nhat moi ngay.',
        explanation: `Cau truc AとしてB: voi tu cach/vai tro A thi lam B. として khong them の giua no va danh tu, va khong the them を hoac が sau として. Đáp án 1 sai vi thua の sau 学生 (学生的 khong ton tai). Đáp án 2 sai vi として khong the dung voi が. Đáp án 3 sai vi trai nghia voi cau goc (khong hoc).`
    },
    {
        id: 's_n3_005',
        level: 'N3',
        type: 'communicate',
        situation_vi: 'Ban dang lam viec tai cong ty. Cap tren de nghi ban lam them gio hom nay, nhung ban co hen di kham bac si. Ban se tra loi cap tren nhu the nao?',
        options: [
            '申し訳ありませんが、今日は病院に行く予定がありますので、残業は難しいです。',
            '残業できません。すみません。',
            '残業したくないので、できません。',
            '今日は残業をするつもりはありません。'
        ],
        answer: 0,
        romaji: 'mōshiwake arimasen ga, kyō wa byōin ni iku yotei ga arimasu node, zangyō wa muzukashii desu',
        translation: 'Xin loi, hom nay toi co lich di benh vien nen viec tang ca kho thuc hien a.',
        explanation: `Cach tu choi lich su voi cap tren: 申し訳ありませんが (xin loi) + ly do cu the (co lich di benh vien) + ので (vi) + 難しいです (kho/khong tien). Nen tranh noi thang できません voi cap tren; dung 難しい de mem mai hon. Cac lua chon khac qua truc tiep hoac thieu le nghi.`
    },
    {
        id: 's_n3_006',
        level: 'N3',
        type: 'communicate',
        situation_vi: 'Ban dang o san bay Narita va muon hoi nhan vien quay check-in cua hang ANA o dau. Ban se noi gi?',
        options: [
            'すみません、ANAのチェックインカウンターはどこでしょうか。',
            'すみません、ANAはどこですか。',
            'すみません、ANAがチェックインカウンターはどこでしょうか。',
            'すみません、ANAのチェックインカウンターはなんですか。'
        ],
        answer: 0,
        romaji: 'sumimasen, ANA no chekku in kauntā wa doko deshō ka',
        translation: 'Xin loi, quay check-in cua ANA o dau a?',
        explanation: `Cau hoi lich su noi cong cong: すみません (xin loi) + danh tu A + の + danh tu B + は + どこでしょうか. でしょうか la the lich su kinh ngon hon ですか. Đáp án 1 sai vi ANAはどこ qua mo ho - khong ro hoi gi ve ANA. Đáp án 2 sai vi dung が thay vi の lien ket ANA voi quay (khong dung tro cu). Đáp án 3 sai vi なんですか hoi cai gi thay vi o dau.`
    }
];
