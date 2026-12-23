// JLPT N4 sentence-building exercises: 2 order, 2 combine, 2 communicate.
window.SENTENCE_LEVEL_N4 = [
    {
        id: 's_n4_001',
        level: 'N4',
        type: 'order',
        prompt_vi: 'Hôm qua tôi đã lỡ làm rơi điện thoại rồi (với cảm giác tiếc nuối).',
        tokens: ['昨日、', 'スマホを', '落として', 'しまいました'],
        romaji: 'Kinou, sumaho o otoshite shimaimashita.',
        explanation: '「〜てしまう」diễn tả hành động xảy ra một cách không mong muốn hoặc với cảm giác tiếc nuối. Thể て của động từ (落とし) ghép với trợ động từ しまう ở thể quá khứ lịch sự (しまいました). Chủ ngữ thường được lược bỏ trong hội thoại.'
    },
    {
        id: 's_n4_002',
        level: 'N4',
        type: 'order',
        prompt_vi: 'Tôi đã viết email cho thầy trước rồi (chuẩn bị cho cuộc họp).',
        tokens: ['先生に', 'メールを', '書いて', 'おきました'],
        romaji: 'Sensei ni meeru o kaite okimashita.',
        explanation: '「〜ておく」diễn tả hành động được làm trước/sẵn sàng cho một mục đích nào đó. Thể て của động từ (書き) ghép với trợ động từ おく ở thể quá khứ lịch sự (おきました). Thường đi kèm các trạng từ chỉ thời gian như 「先に」「昨日」.'
    },
    {
        id: 's_n4_003',
        level: 'N4',
        type: 'combine',
        sentence1: '窓を閉めました。',
        sentence2: 'でも、風が入ってきました。',
        pattern: '〜てしまう',
        options: [
            '窓を閉めてしまいました。でも、風が入ってきました。',
            '窓を閉めてしまう。でも、風が入ってきました。',
            '窓を閉めてしまったでした。でも、風が入ってきました。',
            '窓を閉めてしまいました。風が入ってきたが。'
        ],
        answer: 0,
        romaji: 'Mado o shimete shimaimashita. Demo, kaze ga haitte kimashita.',
        translation: 'Tôi đã đóng cửa sổ rồi, nhưng gió vẫn lọt vào.',
        explanation: '「〜てしまう」nhấn mạnh hành động đã hoàn tất với cảm giác bất ngờ/tiếc nuối. Đáp án đúng dùng しまいました (thể quá khứ lịch sự) và nối câu bằng でも (nhưng mà). Các đáp án sai: thiếu lịch sự (しまう đứng riêng), sai thì kết hợp (だったでした), và kết thúc bằng が theo cách tiếng Việt thay vì dấu chấm.'
    },
    {
        id: 's_n4_004',
        level: 'N4',
        type: 'combine',
        sentence1: '音楽を聞きます。',
        sentence2: '勉強します。',
        pattern: '〜ながら',
        options: [
            '音楽を聞きながら、勉強します。',
            '音楽を聞いながら、勉強します。',
            '音楽を聞きながらで、勉強します。',
            '音楽を聞きながらに、勉強します。'
        ],
        answer: 0,
        romaji: 'Ongaku o kiki nagara, benkyou shimasu.',
        translation: 'Tôi vừa nghe nhạc vừa học bài.',
        explanation: '「〜ながら」diễn tả hai hành động xảy ra đồng thời với cùng một chủ thể. Động từ thứ nhất lấy thể từ điển (聞く → 聞き + ながら), động từ thứ hai lấy thể MASU (勉強します). Các đáp án sai: mất âm き (聞い), thêm trợ từ で/ni không phù hợp ngay sau ながら.'
    },
    {
        id: 's_n4_005',
        level: 'N4',
        type: 'communicate',
        situation_vi: 'Bạn vừa phát hiện mình để quên ví ở nhà và cần gọi cho bạn. Hãy nói lịch sự rằng bạn có thể sẽ đến muộn một chút.',
        options: [
            'すみません、財布を忘れてしまいました。少し遅れるかもしれません。',
            'ごめん、財布忘れちゃった。遅れるよ。',
            'すみません、財布を忘れます。少し遅れます。',
            'もしもし、財布を忘れないでくださいね。'
        ],
        answer: 0,
        romaji: 'Sumimasen, saifu o wasurete shimaimashita. Sukoshi okureru kamoshiremasen.',
        translation: 'Xin lỗi, tôi đã lỡ quên ví rồi. Có lẽ tôi sẽ đến muộn một chút.',
        explanation: 'Đáp án đúng kết hợp 「〜てしまう」(tiếc nuối vì lỡ quên) và 「〜かもしれない」(có lẽ/có thể sẽ) - cách xin lỗi lịch sự và giải thích lý do rất tự nhiên ở trình độ N4. Các đáp án sai: quá suồng sã (ごめん/忘れちゃった/だよ), sai thì (忘れます thay vì 忘れました), và sai tình huống (nhờ đối phương đừng quên ví).'
    },
    {
        id: 's_n4_006',
        level: 'N4',
        type: 'communicate',
        situation_vi: 'Bạn của bạn rủ đi xem phim tối nay, nhưng bạn đã có kế hoạch phải học tiếng Nhật. Hãy từ chối một cách lịch sự và nêu lý do.',
        options: [
            '今日はちょっと…。日本語を勉強しなければならないんです。',
            '映画を見たいです。',
            'いいえ、映画は嫌いです。',
            '明日ね！'
        ],
        answer: 0,
        romaji: 'Kyou wa chotto... Nihongo o benkyou shinakereba naranai n desu.',
        translation: 'Hôm nay thì hơi... Tôi bắt buộc phải học tiếng Nhật.',
        explanation: 'Đáp án đúng dùng 「今日はちょっと…」để từ chối nhẹ nhàng kết hợp 「〜なければならない」(phải/bắt buộc) và 「〜んです」giải thích lý do - rất tự nhiên trong giao tiếp N4. Các đáp án sai: không từ chối (見たいです = tôi muốn xem), từ chối quá thẳng (映画は嫌い = tôi ghét phim), và đổi chủ đề (明日ね).'
    }
];
