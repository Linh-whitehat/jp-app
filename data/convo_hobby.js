// Conversation data - topic: Sở thích (趣味) - N4 level, 2 dialogues about weekend activities, music/movies/sports, frequencies and invitations.
window.CONVO_HOBBY = [
    {
        id: 'c_hobby_01',
        topic: 'hobby',
        title: 'Cuối tuần đi xem phim cùng nhau',
        level: 'N4',
        roleA: 'A (Bạn)',
        roleB: 'B (Tanaka)',
        lines: [
            {
                speaker: 'A',
                jp: '週末はよく何をしますか。',
                kana: 'しゅうまつはよくなにをしますか。',
                romaji: 'shuumatsu wa yoku nani o shimasu ka.',
                vi: 'Cuối tuần bạn thường làm gì?'
            },
            {
                speaker: 'B',
                jp: 'わたしはよく映画を見ます。',
                kana: 'わたしはよくえいがをみます。',
                romaji: 'watashi wa yoku eiga o mimasu.',
                vi: 'Tôi thường xem phim.'
            },
            {
                speaker: 'A',
                jp: 'どんな映画が好きですか。',
                kana: 'どんなえいががすきですか。',
                romaji: 'donna eiga ga suki desu ka.',
                vi: 'Bạn thích phim như thế nào?'
            },
            {
                speaker: 'B',
                jp: '日本の映画が好きです。ときどき音楽も聞きます。',
                kana: 'にほんのえいががすきです。ときどきおんがくもききます。',
                romaji: 'nihon no eiga ga suki desu. tokidoki ongaku mo kikimasu.',
                vi: 'Tôi thích phim Nhật. Thỉnh thoảng tôi cũng nghe nhạc.'
            },
            {
                speaker: 'A',
                jp: 'そうですか。一緒に映画を見ませんか。',
                kana: 'そうですか。いっしょにえいがをみませんか。',
                romaji: 'sou desu ka. issho ni eiga o mimasen ka.',
                vi: 'Vậy à. Bạn có muốn cùng đi xem phim không?'
            },
            {
                speaker: 'B',
                jp: 'いいですね。ぜひ行きましょう。',
                kana: 'いいですね。ぜひいきましょう。',
                romaji: 'ii desu ne. zehi ikimashou.',
                vi: 'Hay quá nhỉ. Chúng ta nhất định đi nhé.'
            },
            {
                speaker: 'A',
                jp: '来週の土曜日はどうですか。',
                kana: 'らいしゅうのどようびはどうですか。',
                romaji: 'raishuu no doyoubi wa dou desu ka.',
                vi: 'Thứ Bảy tuần sau được không?'
            },
            {
                speaker: 'B',
                jp: '来週の土曜日は大丈夫です。',
                kana: 'らいしゅうのどようびはだいじょうぶです。',
                romaji: 'raishuu no doyoubi wa daijoubu desu.',
                vi: 'Thứ Bảy tuần sau tôi rảnh.'
            }
        ],
        quiz: [
            {
                q_vi: 'B thích loại phim nào?',
                options: [
                    'アメリカの映画',
                    '日本の映画',
                    'フランスの映画',
                    '韓国の映画'
                ],
                answer: 1,
                explanation: 'B nói 「日本の映画が好きです」 nghĩa là "Tôi thích phim Nhật".'
            },
            {
                q_vi: 'A và B sẽ đi xem phim vào ngày nào?',
                options: [
                    '今週の日曜日',
                    '今週の土曜日',
                    '来週の日曜日',
                    '来週の土曜日'
                ],
                answer: 3,
                explanation: 'A hỏi 「来週の土曜日はどうですか」 (Thứ Bảy tuần sau được không?) và B đồng ý "来週の土曜日は大丈夫です", nên họ hẹn vào thứ Bảy tuần sau.'
            }
        ]
    },
    {
        id: 'c_hobby_02',
        topic: 'hobby',
        title: 'Cùng nhau chơi tennis cuối tuần',
        level: 'N4',
        roleA: 'A (Yamada)',
        roleB: 'B (Tanaka)',
        lines: [
            {
                speaker: 'A',
                jp: '田中さんの趣味は何ですか。',
                kana: 'たなかさんのしゅみはなんですか。',
                romaji: 'tanaka san no shumi wa nan desu ka.',
                vi: 'Sở thích của anh Tanaka là gì?'
            },
            {
                speaker: 'B',
                jp: 'わたしの趣味はサッカーです。',
                kana: 'わたしのしゅみはサッカーです。',
                romaji: 'watashi no shumi wa sakkaa desu.',
                vi: 'Sở thích của tôi là bóng đá.'
            },
            {
                speaker: 'A',
                jp: 'サッカーが得意ですか。',
                kana: 'サッカーがとくいですか。',
                romaji: 'sakkaa ga tokui desu ka.',
                vi: 'Bạn giỏi bóng đá phải không?'
            },
            {
                speaker: 'B',
                jp: 'はい、得意です。よく友達とサッカーをします。',
                kana: 'はい、とくいです。よくともだちとサッカーをします。',
                romaji: 'hai, tokui desu. yoku tomodachi to sakkaa o shimasu.',
                vi: 'Vâng, tôi giỏi. Tôi thường chơi bóng đá với bạn bè.'
            },
            {
                speaker: 'A',
                jp: 'すごいですね。わたしはサッカーはあまり好きじゃないです。',
                kana: 'すごいですね。わたしはサッカーはあまりすきじゃないです。',
                romaji: 'sugoi desu ne. watashi wa sakkaa wa amari suki janai desu.',
                vi: 'Giỏi quá nhỉ. Còn tôi thì không thích bóng đá lắm.'
            },
            {
                speaker: 'B',
                jp: 'じゃあ、一緒にテニスをしませんか。',
                kana: 'じゃあ、いっしょにテニスをしませんか。',
                romaji: 'jaa, issho ni tenisu o shimasen ka.',
                vi: 'Vậy bạn có muốn cùng chơi tennis không?'
            },
            {
                speaker: 'A',
                jp: 'テニスは好きです。ぜひお願いします。',
                kana: 'テニスはすきです。ぜひおねがいします。',
                romaji: 'tenisu wa suki desu. zehi onegai shimasu.',
                vi: 'Tôi thích tennis mà. Nhờ bạn nhé.'
            },
            {
                speaker: 'B',
                jp: 'よかったです。週末の公園で会いましょう。',
                kana: 'よかったです。しゅうまつのこうえんであいましょう。',
                romaji: 'yokatta desu. shuumatsu no kouen de aimashou.',
                vi: 'Tốt quá. Chúng ta gặp nhau ở công viên cuối tuần nhé.'
            }
        ],
        quiz: [
            {
                q_vi: 'Sở thích của B là gì?',
                options: [
                    'テニス',
                    'サッカー',
                    '野球',
                    'バスケットボール'
                ],
                answer: 1,
                explanation: 'B nói 「わたしの趣味はサッカーです」 nghĩa là "Sở thích của tôi là bóng đá".'
            },
            {
                q_vi: 'A và B sẽ gặp nhau ở đâu vào cuối tuần?',
                options: [
                    '学校',
                    'レストラン',
                    '公園',
                    'プール'
                ],
                answer: 2,
                explanation: 'B nói 「週末の公園で会いましょう」 nghĩa là "Chúng ta hãy gặp nhau ở công viên vào cuối tuần".'
            }
        ]
    }
];
