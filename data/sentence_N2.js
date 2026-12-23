// JLPT N2 — Sentence-building exercises: 2 order, 2 combine, 2 communicate
window.SENTENCE_LEVEL_N2 = [
    {
        id: 's_n2_001',
        level: 'N2',
        type: 'order',
        prompt_vi: 'Cùng với sự gia tăng dân số, vấn đề nhà ở đang ngày càng trở nên nghiêm trọng.',
        tokens: ['人口が', '増加する', 'に伴って', '住宅問題が', '深刻化する', '一方だ'],
        romaji: 'Jinkō ga zōka suru ni tomonatte, jūtaku mondai ga shinkoku-ka suru ippō da.',
        explanation: 'Aに伴ってB = "cùng với A thì B". 一方だ diễn tả xu hướng tiếp tục theo một chiều. Thứ tự: 主語 + V辞書 + に伴って + 主語 + V + 一方だ.'
    },
    {
        id: 's_n2_002',
        level: 'N2',
        type: 'order',
        prompt_vi: 'Mặc dù trời đang mưa to, anh ấy vẫn đến đúng như đã hẹn.',
        tokens: ['大雨が', '降っている', 'にもかかわらず', '彼は', '必ず来る'],
        romaji: 'Ōame ga futte iru ni mo kakawarazu, kare wa kanarazu kuru.',
        explanation: '〜にもかかわらず đặt ở giữa hai vế, nghĩa là "mặc dù...". Vế đầu là điều kiện, vế sau là kết quả trái ngược. Động từ 必ず来る đứng cuối câu làm vế chính.'
    },
    {
        id: 's_n2_003',
        level: 'N2',
        type: 'combine',
        sentence1: '彼はこのプロジェクトのために毎日練習している',
        sentence2: 'きっと優勝するに違いない',
        pattern: '〜に違いない',
        options: [
            '彼は毎日練習しているが、優勝するわけがない。',
            '彼は毎日練習しているから、きっと優勝するに違いない。',
            '彼は毎日練習しているのに、優勝できるかもしれない。',
            '彼は毎日練習しているから、優勝するはずだ。'
        ],
        answer: 1,
        romaji: 'Kare wa mainichi renshū shite iru kara, kitto yūshō suru ni chigai nai.',
        translation: 'Vì anh ấy luyện tập mỗi ngày vì dự án này, chắc chắn anh ấy sẽ giành chiến thắng.',
        explanation: '〜に違いない diễn tả sự suy đoán chắc chắn ("chắc hẳn là..."). Các lựa chọn khác có sắc thái khác: わけがない (không thể nào), かもしれない (có lẽ), はずだ (chắc hẳn là nhưng chưa chắc).'
    },
    {
        id: 's_n2_004',
        level: 'N2',
        type: 'combine',
        sentence1: '部長に強い言葉で命令された',
        sentence2: '私はその報告書を受け取らざるを得ない',
        pattern: '〜ざるを得ない',
        options: [
            '部長に命令されたので、報告書を受け取るわけがない。',
            '部長に命令されたので、報告書を受け取るしかない。',
            '部長に命令されたので、報告書を受け取らざるを得ない。',
            '部長に命令されたので、報告書を受け取る一方だ。'
        ],
        answer: 2,
        romaji: 'Buchō ni meirei sareta node, watashi wa sono hōkokusho wo uketorazaru wo enai.',
        translation: 'Vì bị trưởng phòng ra lệnh, tôi không thể không nhận bản báo cáo đó.',
        explanation: '〜ざるを得ない là hình thức phủ định văn viết của ない, nghĩa là "không thể không". Chỉ dùng khi bị ép buộc. しかない cũng có nghĩa "chỉ còn cách" nhưng khác sắc thái (thường dùng khi tự nguyện chấp nhận).'
    },
    {
        id: 's_n2_005',
        level: 'N2',
        type: 'communicate',
        situation_vi: 'Bạn đang trong cuộc họp quan trọng với đối tác Nhật. Người thuyết trình nói quá nhanh, bạn không theo kịp nội dung. Bạn nên nói gì?',
        options: [
            'もっと大きな声で話してください。',
            'すみませんが、もう少しゆっくり話していただけますでしょうか。',
            '日本語が分かりませんから、別の議題に変えていただけますか。',
            '会議を止めて休憩にしませんか。'
        ],
        answer: 1,
        romaji: 'Sumimasen ga, mō sukoshi yukkuri hanashite itadakemasu deshō ka.',
        translation: 'Xin lỗi, bạn có thể nói chậm hơn một chút được không?',
        explanation: 'Đây là cách lịch sự chuẩn mực trong ngữ cảnh công việc, dùng いただけますでしょうか (kính ngữ) để xin phép. Các lựa chọn khác quá trực tiếp (0), thiếu tự nhiên (2) hoặc không phù hợp (3).'
    },
    {
        id: 's_n2_006',
        level: 'N2',
        type: 'communicate',
        situation_vi: 'Bạn đọc báo thấy tin giá điện sẽ tăng từ tháng tới. Bạn muốn bình luận ngắn về vấn đề này trong cuộc trò chuyện với đồng nghiệp. Bạn sẽ nói gì?',
        options: [
            '電気料金が安くなるかもしれないので、良かった。',
            '電気料金について何も知りません。',
            '電気料金の値上げは嬉しい知らせだ。',
            '電気料金がまた上がるそうだ。これでは家計のやりくりが大変だ。'
        ],
        answer: 3,
        romaji: 'Denki ryōkin ga mata agaru sō da. Kore de wa kaike no yarikuri ga taihen da.',
        translation: 'Nghe nói giá điện lại tăng. Như vậy thì việc tính toán chi tiêu gia đình sẽ rất vất vả.',
        explanation: 'Đáp án đúng phản ánh đúng phản ứng tự nhiên trước tin giá tăng, dùng そうだ (nghe nói) và これでは (trong tình huống này thì). Các lựa chọn khác sai nghĩa (0, 2) hoặc né tránh vấn đề (1).'
    }
];
