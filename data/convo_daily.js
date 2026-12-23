/**
 * convo_daily.js — Japanese conversation data: 毎日の生活 (Sinh hoạt hàng ngày)
 * Level: N5–N4 | 2 dialogues | window.CONVO_DAILY
 * Topics: morning routine, daily schedule
 */
window.CONVO_DAILY = [
    {
        id: 'c_daily_01',
        topic: 'daily',
        title: '朝の生活 (Buổi sáng hàng ngày)',
        level: 'N5',
        roleA: '田中さん (Tanaka)',
        roleB: '山田さん (Yamada)',
        lines: [
            {
                speaker: 'A',
                jp: '毎朝6時に起きる。',
                kana: 'まいあさ ろくじに おきる。',
                romaji: 'maiasa roku-ji ni okiru.',
                vi: 'Tôi thức dậy lúc 6 giờ mỗi sáng.'
            },
            {
                speaker: 'B',
                jp: '早いですね。',
                kana: 'はやい ですね。',
                romaji: 'hayai desu ne.',
                vi: 'Sớm nhỉ.'
            },
            {
                speaker: 'A',
                jp: 'はい、起きてから顔を洗います。',
                kana: 'はい、おきてから かおを あらいます。',
                romaji: 'hai, okite kara kao wo araimasu.',
                vi: 'Vâng, sau khi thức dậy thì tôi rửa mặt.'
            },
            {
                speaker: 'B',
                jp: 'そのあと朝ごはんを食べますか。',
                kana: 'そのあと あさごはんを たべますか。',
                romaji: 'sono ato asagohan wo tabemasu ka.',
                vi: 'Sau đó bạn có ăn sáng không?'
            },
            {
                speaker: 'A',
                jp: 'はい、トーストとコーヒーを飲みます。',
                kana: 'はい、トーストと コーヒーを のみます。',
                romaji: 'hai, toosuto to koohii wo nomimasu.',
                vi: 'Vâng, tôi ăn bánh mì nướng và uống cà phê.'
            },
            {
                speaker: 'B',
                jp: '何時に家を出ますか。',
                kana: 'なんじに いえを でますか。',
                romaji: 'nanji ni ie wo demasu ka.',
                vi: 'Bạn rời nhà lúc mấy giờ?'
            },
            {
                speaker: 'A',
                jp: '8時に会社に行きます。',
                kana: 'はちじに かいしゃに いきます。',
                romaji: 'hachi-ji ni kaisha ni ikimasu.',
                vi: 'Tôi đi làm lúc 8 giờ.'
            },
            {
                speaker: 'B',
                jp: '電車で通勤しますか。',
                kana: 'でんしゃで つうきん しますか。',
                romaji: 'densha de tsuukin shimasu ka.',
                vi: 'Bạn đi làm bằng tàu điện à?'
            }
        ],
        quiz: [
            {
                q_vi: 'Người nói thức dậy lúc mấy giờ mỗi sáng?',
                options: [
                    '毎朝5時に起きます',
                    '毎朝6時に起きます',
                    '毎朝7時に起きます',
                    '毎朝8時に起きます'
                ],
                answer: 1,
                explanation: 'Theo đoạn hội thoại, người nói A nói "毎朝6時に起きます" nghĩa là "Tôi thức dậy lúc 6 giờ mỗi sáng".'
            },
            {
                q_vi: 'Bữa sáng của người nói gồm những gì?',
                options: [
                    '何も食べません',
                    'トーストとコーヒーを飲みます',
                    '果物だけ食べます',
                    'お茶だけ飲みます'
                ],
                answer: 1,
                explanation: 'Người nói A nói "トーストとコーヒーを飲みます" nghĩa là "Tôi ăn bánh mì nướng và uống cà phê".'
            }
        ]
    },
    {
        id: 'c_daily_02',
        topic: 'daily',
        title: '一日の生活 (Một ngày của tôi)',
        level: 'N5',
        roleA: '佐藤さん (Satou)',
        roleB: '鈴木さん (Suzuki)',
        lines: [
            {
                speaker: 'A',
                jp: '今日は忙しかったです。',
                kana: 'きょうは いそがしかったです。',
                romaji: 'kyou wa isogashikatta desu.',
                vi: 'Hôm nay tôi bận lắm.'
            },
            {
                speaker: 'B',
                jp: '何時に会社に行きましたか。',
                kana: 'なんじに かいしゃに いきましたか。',
                romaji: 'nanji ni kaisha ni ikimashita ka.',
                vi: 'Bạn đã đi làm lúc mấy giờ?'
            },
            {
                speaker: 'A',
                jp: '9時に会社に行きました。',
                kana: 'くじに かいしゃに いきました。',
                romaji: 'ku-ji ni kaisha ni ikimashita.',
                vi: 'Tôi đã đi làm lúc 9 giờ.'
            },
            {
                speaker: 'B',
                jp: '昼ごはんは何時に食べましたか。',
                kana: 'ひるごはんは なんじに たべましたか。',
                romaji: 'hirugohan wa nanji ni tabemashita ka.',
                vi: 'Bạn đã ăn trưa lúc mấy giờ?'
            },
            {
                speaker: 'A',
                jp: '12時に食べました。休憩時間が楽しかったです。',
                kana: 'じゅうにじに たべました。きゅうけいじかんが たのしかったです。',
                romaji: 'juuni-ji ni tabemashita. kyuukei jikan ga tanoshikatta desu.',
                vi: 'Tôi đã ăn lúc 12 giờ. Giờ nghỉ trưa rất vui.'
            },
            {
                speaker: 'B',
                jp: '仕事が終わってから何をしましたか。',
                kana: 'しごとが おわってから なにを しましたか。',
                romaji: 'shigoto ga owatte kara nani wo shimashita ka.',
                vi: 'Sau khi tan làm, bạn đã làm gì?'
            },
            {
                speaker: 'A',
                jp: '友達と映画を見ました。',
                kana: 'ともだちと えいがを みました。',
                romaji: 'tomodachi to eiga wo mimashita.',
                vi: 'Tôi đã xem phim với bạn bè.'
            },
            {
                speaker: 'B',
                jp: '何時に寝ますか。',
                kana: 'なんじに ねますか。',
                romaji: 'nanji ni nemasu ka.',
                vi: 'Bạn đi ngủ lúc mấy giờ?'
            }
        ],
        quiz: [
            {
                q_vi: 'Hôm nay bạn đã đi làm lúc mấy giờ?',
                options: [
                    '8時に会社に行きました',
                    '9時に会社に行きました',
                    '10時に会社に行きました',
                    '11時に会社に行きました'
                ],
                answer: 1,
                explanation: 'Theo đoạn hội thoại, người nói A nói "9時に会社に行きました" nghĩa là "Tôi đã đi làm lúc 9 giờ".'
            },
            {
                q_vi: 'Sau khi tan làm, bạn đã làm gì?',
                options: [
                    '家に帰りました',
                    '友達と映画を見ました',
                    '買い物をしました',
                    '勉強しました'
                ],
                answer: 1,
                explanation: 'Người nói A nói "友達と映画を見ました" nghĩa là "Tôi đã xem phim với bạn bè".'
            }
        ]
    }
];
