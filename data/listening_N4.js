// N4 Listening Items - Station, Restaurant, Phone Call
window.LISTENING_LEVEL_N4 = [
    {
        id: 'l_n4_001',
        level: 'N4',
        script: '女：「すみません、新宿駅までどうやって行きますか。」男：「ここで二番のバスに乗って、駅で降りてください。大体十五分ぐらいです。」女：「わかりました。ありがとうございます。」',
        kana: 'おんな：「すみません、しんじゅくえきまでどうやっていきますか。」おとこ：「ここで二ばんのバスにのって、えきでおりてください。だいたいじゅうごふんぐらいです。」おんな：「わかりました。ありがとうございます。」',
        translation: 'Khách nữ: "Xin lỗi, làm sao để đi đến ga Shinjuku ạ?" Người đàn ông: "Bạn hãy lên xe buýt số 2 ở đây và xuống ở ga. Khoảng 15 phút." Khách nữ: "Tôi hiểu rồi. Cảm ơn nhiều ạ."',
        questions: [
            {
                q: 'Người này nên đi xe buýt số mấy để đến ga Shinjuku?',
                options: ['Số 1', 'Số 2', 'Số 3'],
                answer: 1,
                explanation: 'Trong đoạn hội thoại, người đàn ông nói: "二番のバスに乗って" - hãy lên xe buýt số 2.'
            }
        ]
    },
    {
        id: 'l_n4_002',
        level: 'N4',
        script: '店員：「いらっしゃいませ。ご注文はお決まりですか。」客：「すみません、天ぷら定食をお願いします。」店員：「お飲み物はいかがですか。」客：「日本茶をください。あと、お会計はいくらですか。」店員：「全部で二千八百円です。」',
        kana: 'てんいん：「いらっしゃいませ。ちゅうもんはおきまりですか。」きゃく：「すみません、てんぷらていしょくをおねがいします。」てんいん：「おのみものはいかがですか。」きゃく：「にほんちゃをください。あと、おかいけいはいくらですか。」てんいん：「ぜんぶでにせんはっぴゃくえんです。」',
        translation: 'Nhân viên: "Xin chào quý khách. Quý khách đã chọn món xong chưa ạ?" Khách: "Xin lỗi, cho tôi xin cơm set tempura." Nhân viên: "Quý khách dùng gì uống ạ?" Khách: "Cho tôi trà Nhật. À, tổng hóa đơn bao nhiêu ạ?" Nhân viên: "Tất cả là 2.800 yên ạ."',
        questions: [
            {
                q: 'Tổng hóa đơn bữa ăn là bao nhiêu tiền?',
                options: ['1.800 yên', '2.800 yên', '3.800 yên'],
                answer: 1,
                explanation: 'Nhân viên nói "全部で二千八百円です" - tất cả là 2.800 yên.'
            }
        ]
    },
    {
        id: 'l_n4_003',
        level: 'N4',
        script: '山田：「もしもし、山田です。明日の会議は何時ですか。」佐藤：「明日は午後三時からです。資料はもう用意しましたか。」山田：「はい、先ほど送りました。会議の場所も変えましたか。」佐藤：「いいえ、同じ会議室Aです。三十分前に来てください。」',
        kana: 'やまだ：「もしもし、やまだです。あしたのかいぎはなんじですか。」さとう：「あしたはごごさんじからです。しりょうはもうよういしましたか。」やまだ：「はい、さきほどおくりました。かいぎのばしょもかえましたか。」さとう：「いいえ、おなじかいぎしつAです。さんじっぷんまえにきてください。」',
        translation: 'Yamada: "Alo, tôi là Yamada. Cuộc họp ngày mai lúc mấy giờ ạ?" Sato: "Ngày mai bắt đầu từ 3 giờ chiều. Tài liệu đã chuẩn bị chưa?" Yamada: "Vâng, tôi vừa gửi rồi. Địa điểm họp có thay đổi không ạ?" Sato: "Không, vẫn phòng họp A. Anh hãy đến trước 30 phút nhé."',
        questions: [
            {
                q: 'Cuộc họp ngày mai sẽ bắt đầu lúc mấy giờ?',
                options: ['2 giờ chiều', '3 giờ chiều', '4 giờ chiều'],
                answer: 1,
                explanation: 'Trong đoạn hội thoại, Sato nói: "明日は午後三時からです" - ngày mai bắt đầu từ 3 giờ chiều.'
            }
        ]
    }
];
