// JLPT N3 grammar - 30 patterns
window.GRAMMAR_LEVEL_N3 = [
    {
        id: 'g_n3_001',
        pattern: '〜わけだ',
        meaning: 'hóa ra là; đương nhiên là',
        structure: 'V/N/Adj (thể thông thường) + わけだ',
        explanation: 'Diễn tả sự suy luận logic: từ sự thật A suy ra kết luận B một cách tự nhiên.',
        examples: [
            { jp: '彼は十年も日本に住んでいる。日本語が上手なわけだ。', kana: 'かれはじゅうねんもにほんにすんでいる。にほんごがじょうずなわけだ。', romaji: 'kare wa juunen mo nihon ni sunde iru. nihongo ga jouzu na wake da.', vi: 'Anh ấy sống ở Nhật những mười năm. Bảo sao tiếng Nhật giỏi thế.' },
            { jp: '彼女は毎日練習している。上手なわけだ。', kana: 'かのじょはまいにちれんしゅうしている。じょうずなわけだ。', romaji: 'kanojo wa mainichi renshuu shite iru. jouzu na wake da.', vi: 'Cô ấy luyện tập mỗi ngày. Hóa ra là giỏi thế.' }
        ],
        level: 'N3'
    },
    {
        id: 'g_n3_002',
        pattern: '〜わけではない',
        meaning: 'không hẳn là; không phải là',
        structure: 'V/N/Adj (thể thông thường) + わけではない',
        explanation: 'Phủ định một phần kết luận, nhấn mạnh điều người nói không hoàn toàn như vậy.',
        examples: [
            { jp: '嫌いなわけではないが、あまり好きではない。', kana: 'きらいなわけではないが、あまりすきではない。', romaji: 'kirai na wake de wa nai ga, amari suki de wa nai.', vi: 'Không phải là ghét, nhưng cũng không thích lắm.' },
            { jp: '日本語が全然できないわけではない。', kana: 'にほんごがぜんぜんできないわけではない。', romaji: 'nihongo ga zenzen dekinai wake de wa nai.', vi: 'Không phải là không biết tiếng Nhật chút nào.' }
        ],
        level: 'N3'
    },
    {
        id: 'g_n3_003',
        pattern: '〜てからでないと',
        meaning: 'trừ khi làm thì không thể; cần làm trước',
        structure: 'Vて + からでないと + mệnh đề phủ định',
        explanation: 'Diễn tả điều kiện bắt buộc phải hoàn thành trước, nếu không thì hành động phía sau không thể thực hiện được.',
        examples: [
            { jp: '予約してからでないと、レストランには入れません。', kana: 'よやくしてからでないと、れすとらんにははいれません。', romaji: 'yoyaku shite kara de nai to, resutoran ni wa hairemasen.', vi: 'Phải đặt bàn trước thì mới vào được nhà hàng.' },
            { jp: '資料を全部読んでからでないと、会議には参加できません。', kana: 'しりょうをぜんぶよんでからでないと、かいぎにはさんかできません。', romaji: 'shiryou o zenbu yonde kara de nai to, kaigi ni wa sanka dekimasen.', vi: 'Trừ khi đọc xong toàn bộ tài liệu, bạn không thể tham gia cuộc họp.' }
        ],
        level: 'N3'
    },
    {
        id: 'g_n3_004',
        pattern: '〜ことになる',
        meaning: 'được quyết định là; sẽ trở thành',
        structure: 'V (thể từ điển) + ことになる',
        explanation: 'Diễn tả kết quả do hoàn cảnh hoặc người khác quyết định, người nói không chủ động.',
        examples: [
            { jp: '来月から給料が上がることになった。', kana: 'らいげつからきゅうりょうがあがることになった。', romaji: 'raigetsu kara kyuuryou ga agaru koto ni natta.', vi: 'Từ tháng sau lương sẽ được tăng.' },
            { jp: '会議は午後三時に開かれることになった。', kana: 'かいぎはごごさんじにひらかれることになった。', romaji: 'kaigi wa gogo sanji ni hirakareru koto ni natta.', vi: 'Cuộc họp đã được quyết định tổ chức vào lúc ba giờ chiều.' }
        ],
        level: 'N3'
    },
    {
        id: 'g_n3_005',
        pattern: '〜ようにする',
        meaning: 'cố gắng làm; sắp xếp để làm',
        structure: 'V (thể từ điển) / Vない + ようにする',
        explanation: 'Diễn tả nỗ lực hoặc cố gắng thay đổi thói quen hành vi của bản thân.',
        examples: [
            { jp: '野菜を多く食べるようにしている。', kana: 'やさいをおおくたべるようにしている。', romaji: 'yasai o ooku taberu you ni shite iru.', vi: 'Tôi đang cố gắng ăn nhiều rau hơn.' },
            { jp: '毎日運動するようにしてください。', kana: 'まいにちうんどうするようにしてください。', romaji: 'mainichi undou suru you ni shite kudasai.', vi: 'Xin hãy cố gắng tập thể dục mỗi ngày.' }
        ],
        level: 'N3'
    },
    {
        id: 'g_n3_006',
        pattern: '〜ようになる',
        meaning: 'trở nên có thể; bắt đầu',
        structure: 'V (thể từ điển) + ようになる',
        explanation: 'Diễn tả sự thay đổi trạng thái, một việc trước đây không thể giờ trở nên có thể.',
        examples: [
            { jp: '日本語が話せるようになった。', kana: 'にほんごがはなせるようになった。', romaji: 'nihongo ga hanaseru you ni natta.', vi: 'Tôi đã trở nên có thể nói tiếng Nhật.' },
            { jp: '最近、電車で通勤するようになった。', kana: 'さいきん、でんしゃでつうきんするようになった。', romaji: 'saikin, densha de tsuukin suru you ni natta.', vi: 'Gần đây, tôi bắt đầu đi tàu điện đi làm.' }
        ],
        level: 'N3'
    },
    {
        id: 'g_n3_007',
        pattern: '〜ばかりか',
        meaning: 'không những mà còn',
        structure: 'V/N/Adj + ばかりか',
        explanation: 'Bổ sung thông tin ở mức độ cao hơn, nhấn mạnh điều nghe còn đáng chú ý hơn.',
        examples: [
            { jp: '彼は日本語ばかりか、中国語も話せる。', kana: 'かれはにほんごばかりか、ちゅうごくごもはなせる。', romaji: 'kare wa nihongo bakari ka, chuugokugo mo hanaseru.', vi: 'Anh ấy không những nói được tiếng Nhật mà còn nói được tiếng Trung.' },
            { jp: '彼女は歌が上手なばかりか、踊りも上手だ。', kana: 'かのじょはうたがじょうずなばかりか、おどりもじょうずだ。', romaji: 'kanojo wa uta ga jouzu na bakari ka, odori mo jouzu da.', vi: 'Cô ấy không những hát hay mà còn nhảy giỏi.' }
        ],
        level: 'N3'
    },
    {
        id: 'g_n3_008',
        pattern: '〜だけでなく',
        meaning: 'không chỉ mà còn',
        structure: 'V/N/Adj + だけでなく',
        explanation: 'Liệt kê hai sự việc có tính chất tương đương, cả hai đều đúng.',
        examples: [
            { jp: '彼は日本語だけでなく、英語も話せる。', kana: 'かれはにほんごだけでなく、えいごもはなせる。', romaji: 'kare wa nihongo dake de naku, eigo mo hanaseru.', vi: 'Anh ấy không chỉ nói được tiếng Nhật mà còn nói được tiếng Anh.' },
            { jp: 'この店は料理だけでなく、サービスもいい。', kana: 'このみせはりょうりだけでなく、さーびすもいい。', romaji: 'kono mise wa ryouri dake de naku, saabisu mo ii.', vi: 'Nhà hàng này không chỉ món ăn ngon mà dịch vụ cũng tốt.' }
        ],
        level: 'N3'
    },
    {
        id: 'g_n3_009',
        pattern: '〜代わりに',
        meaning: 'thay cho; thay vì',
        structure: 'V (thể từ điển) + 代わりに',
        explanation: 'Diễn tả sự thay thế người hoặc việc này bằng người hoặc việc khác.',
        examples: [
            { jp: '田中先生のかわりに、山田先生が授業をした。', kana: 'たなかせんせいのかわりに、やまだせんせい がじゅぎょうをした。', romaji: 'tanaka sensei no kawari ni, yamada sensei ga jugyou o shita.', vi: 'Thay cho thầy Tanaka, thầy Yamada đã giảng bài.' },
            { jp: '今日は車で行く代わりに、電車で行く。', kana: 'きょうはくるまでいくかわりに、でんしゃでいく。', romaji: 'kyou wa kuruma de iku kawari ni, densha de iku.', vi: 'Hôm nay thay vì đi xe hơi thì đi tàu điện.' }
        ],
        level: 'N3'
    },
    {
        id: 'g_n3_010',
        pattern: '〜とおりに',
        meaning: 'theo đúng như; y như',
        structure: 'V (thể từ điển) + とおりに',
        explanation: 'Diễn tả hành động được thực hiện theo đúng như một mẫu, phương thức đã nói.',
        examples: [
            { jp: '説明書のとおりに作ってください。', kana: 'せつめいしょのとおりにつくってください。', romaji: 'setsumeisho no toori ni tsukutte kudasai.', vi: 'Hãy làm theo đúng như hướng dẫn sử dụng.' },
            { jp: '思ったとおりの結果になった。', kana: 'おもっていたとおりのけっかになった。', romaji: 'omotte ita toori no kekka ni natta.', vi: 'Kết quả đúng như đã nghĩ.' }
        ],
        level: 'N3'
    },
    {
        id: 'g_n3_011',
        pattern: '〜たところで',
        meaning: 'dù có làm cũng không; cho dù',
        structure: 'Vた + ところで + mệnh đề phủ định',
        explanation: 'Nhấn mạnh dù có cố gắng thực hiện hành động thì kết quả vẫn không thay đổi, thường đi với mệnh đề phủ định.',
        examples: [
            { jp: '今更謝ったところで、もう遅い。', kana: 'いまさらあやまったところで、もうおそい。', romaji: 'imasara ayamatta tokoro de, mou osoi.', vi: 'Dù có xin lỗi lúc này thì cũng đã muộn rồi.' },
            { jp: '彼に連絡したところで、来るはずがない。', kana: 'かれにれんらくしたところで、くるはずがない。', romaji: 'kare ni renraku shita tokoro de, kuru hazu ga nai.', vi: 'Dù có liên lạc với anh ấy thì chắc chắn anh ấy cũng không đến.' }
        ],
        level: 'N3'
    },
    {
        id: 'g_n3_012',
        pattern: '〜たびに',
        meaning: 'mỗi khi; mỗi lần',
        structure: 'V (thể từ điển) + たびに',
        explanation: 'Diễn tả hành động xảy ra lặp đi lặp lại mỗi khi sự việc trước xảy ra.',
        examples: [
            { jp: '彼女は京都に行くたびに、お寺を見学する。', kana: 'かのじょはきょうとにいくたびに、おてらをけんがくする。', romaji: 'kanojo wa kyouto ni iku tabi ni, otera o kengaku suru.', vi: 'Mỗi lần đến Kyoto, cô ấy đều tham quan chùa.' },
            { jp: 'この歌を聞くたびに、子供の頃を思い出す。', kana: 'このうたをきくたびに、こどものころをおもいだす。', romaji: 'kono uta o kiku tabi ni, kodomo no koro o omoidasu.', vi: 'Mỗi lần nghe bài hát này, tôi lại nhớ đến thời thơ ấu.' }
        ],
        level: 'N3'
    },
    {
        id: 'g_n3_013',
        pattern: '〜際に',
        meaning: 'khi; vào lúc; vào dịp',
        structure: 'V (thể từ điển) / N + の + 際に',
        explanation: 'Diễn tả thời điểm một sự việc xảy ra, văn viết hơn 時は và 時に.',
        examples: [
            { jp: 'お越しの際に、このカードをご提示ください。', kana: 'おこしのさいに、このかーどをごじていください。', romaji: 'okoshi no sai ni, kono kaado o gojitei kudasai.', vi: 'Khi đến, xin vui lòng xuất trình thẻ này.' },
            { jp: '面接の際には、履歴書を持参してください。', kana: 'めんせつのさいには、りれきしょをじさんしてください。', romaji: 'mensetsu no sai ni wa, rirekisho o jisan shite kudasai.', vi: 'Khi phỏng vấn, xin vui lòng mang theo sơ yếu lý lịch.' }
        ],
        level: 'N3'
    },
    {
        id: 'g_n3_014',
        pattern: '〜に対して',
        meaning: 'đối với; so với',
        structure: 'N + に対して',
        explanation: 'Chỉ đối tượng hướng tới của hành động, hoặc so sánh giữa hai đối tượng.',
        examples: [
            { jp: '彼は弱者に対してとても優しい。', kana: 'かれはじゃくしゃにたいしてとてもやさしい。', romaji: 'kare wa jakusha ni taishite totemo yasashii.', vi: 'Anh ấy rất dịu dàng đối với người yếu thế.' },
            { jp: '先生に対して敬語を使いましょう。', kana: 'せんせい にたいしてけいごをつかいましょう。', romaji: 'sensei ni taishite keigo o tsukaimashou.', vi: 'Hãy dùng kính ngữ đối với thầy cô.' }
        ],
        level: 'N3'
    },
    {
        id: 'g_n3_015',
        pattern: '〜について',
        meaning: 'về; liên quan đến',
        structure: 'N + について',
        explanation: 'Chỉ chủ đề, đối tượng được thảo luận, nói đến hoặc tìm hiểu.',
        examples: [
            { jp: '日本の文化について勉強しています。', kana: 'にほんのぶんかについてべんきょうしています。', romaji: 'nihon no bunka ni tsuite benkyou shite imasu.', vi: 'Tôi đang học về văn hóa Nhật Bản.' },
            { jp: 'この問題について、意見を聞かせてください。', kana: 'このもんだいについて、いけんをきかせてください。', romaji: 'kono mondai ni tsuite, iken o kikasete kudasai.', vi: 'Xin cho tôi nghe ý kiến của bạn về vấn đề này.' }
        ],
        level: 'N3'
    },
    {
        id: 'g_n3_016',
        pattern: '〜によって',
        meaning: 'tùy theo; bởi; do',
        structure: 'N + によって',
        explanation: 'Chỉ nguyên nhân, tác nhân gây ra hành động; hoặc sự khác biệt theo từng trường hợp.',
        examples: [
            { jp: '人によって考え方が違う。', kana: 'ひとによってかんがえかたがちがう。', romaji: 'hito ni yotte kangaekata ga chigau.', vi: 'Tùy theo người mà cách suy nghĩ khác nhau.' },
            { jp: 'この建物は有名な建築家によって設計された。', kana: 'このたてものはゆうめいなけんちくかによってせっけいされた。', romaji: 'kono tatemono wa yuumei na kenchikuka ni yotte sekkei sareta.', vi: 'Tòa nhà này được thiết kế bởi một kiến trúc sư nổi tiếng.' }
        ],
        level: 'N3'
    },
    {
        id: 'g_n3_017',
        pattern: '〜にとって',
        meaning: 'đối với; về phía',
        structure: 'N + にとって',
        explanation: 'Nhấn mạnh quan điểm, cảm xúc hoặc giá trị từ phía một đối tượng cụ thể.',
        examples: [
            { jp: 'あなたにとって、一番大切なものは何ですか。', kana: 'あなたにとって、いちばんたいせつなものはなんですか。', romaji: 'anata ni totte, ichiban taisetsu na mono wa nan desu ka.', vi: 'Đối với bạn, điều quan trọng nhất là gì?' },
            { jp: 'この試合は彼にとってとても重要だ。', kana: 'このしあいはかれにとってとてもじゅうようだ。', romaji: 'kono shiai wa kare ni totte totemo juuyou da.', vi: 'Trận đấu này rất quan trọng đối với anh ấy.' }
        ],
        level: 'N3'
    },
    {
        id: 'g_n3_018',
        pattern: '〜として',
        meaning: 'với tư cách là',
        structure: 'N + として',
        explanation: 'Chỉ vai trò, vị trí hoặc tư cách mà người/vật đang mang khi thực hiện hành động.',
        examples: [
            { jp: '留学生として日本に来ました。', kana: 'りゅうがくせいとしてにほんにきました。', romaji: 'ryuugakusei toshite nihon ni kimashita.', vi: 'Tôi đã đến Nhật Bản với tư cách là du học sinh.' },
            { jp: '彼は医者として三十年働いている。', kana: 'かれはいしゃとしてさんじゅうねんはたらいている。', romaji: 'kare wa isha toshite sanjuunen hataraite iru.', vi: 'Anh ấy đã làm việc với tư cách là bác sĩ được ba mươi năm.' }
        ],
        level: 'N3'
    },
    {
        id: 'g_n3_019',
        pattern: '〜にしては',
        meaning: 'xét về; với là',
        structure: 'N + にしては',
        explanation: 'Đánh giá thực tế có khoảng cách so với dự đoán thông thường về đối tượng đó.',
        examples: [
            { jp: '彼は初めてにしては上手に作った。', kana: 'かれははじめにしてはじょうずにつくった。', romaji: 'kare wa hajime ni shite wa jouzu ni tsukutta.', vi: 'Xét về lần đầu, anh ấy làm khá giỏi.' },
            { jp: '七十歳にしてはとても元気だ。', kana: 'ななじゅっさいにしてはとてもげんきだ。', romaji: 'nanajussai ni shite wa totemo genki da.', vi: 'Xét về bảy mươi tuổi thì rất khỏe mạnh.' }
        ],
        level: 'N3'
    },
    {
        id: 'g_n3_020',
        pattern: '〜わりに',
        meaning: 'so với thì; mặc dù vậy mà',
        structure: 'V (thể thường) / N + の + わりに',
        explanation: 'So sánh có sự chênh lệch bất ngờ giữa kỳ vọng và thực tế.',
        examples: [
            { jp: '彼は年齢のわりに若く見える。', kana: 'かれはねんれいのわりにわかくみえる。', romaji: 'kare wa nenrei no wari ni wakaku mieru.', vi: 'Anh ấy trông trẻ hơn so với tuổi.' },
            { jp: 'この本は値段のわりに内容が薄い。', kana: 'このほんはねだんのわりにないようがうすい。', romaji: 'kono hon wa nedan no wari ni naiyou ga usui.', vi: 'Cuốn sách này có nội dung mỏng so với giá tiền.' }
        ],
        level: 'N3'
    },
    {
        id: 'g_n3_021',
        pattern: '〜くせに',
        meaning: 'mặc dù; lại mang tiêu cực',
        structure: 'V (thể thường) / N + の / Adj + くせに',
        explanation: 'Diễn tả sự bất mãn, phê phán khi đối tượng hành động trái với điều kiện được nêu.',
        examples: [
            { jp: '知っているくせに教えてくれない。', kana: 'しっているくせにおしえてくれない。', romaji: 'shitte iru kuse ni oshiete kurenai.', vi: 'Biết rồi mà không chịu chỉ cho tôi.' },
            { jp: '学生のくせに、学校に行かない。', kana: 'がくせいのくせに、学校にいかない。', romaji: 'gakusei no kuse ni, gakkou ni ikanai.', vi: 'Là học sinh mà không chịu đi học.' }
        ],
        level: 'N3'
    },
    {
        id: 'g_n3_022',
        pattern: '〜おかげで',
        meaning: 'nhờ có; may nhờ',
        structure: 'N + のおかげで',
        explanation: 'Diễn tả kết quả tích cực nhờ vào nguyên nhân hoặc sự giúp đỡ nào đó.',
        examples: [
            { jp: 'あなたのおかげで合格できました。', kana: 'あなたのおかげで ごうかくできました。', romaji: 'anata no okage de gouaku dekimashta.', vi: 'Nhờ có bạn mà tôi đã đậu.' },
            { jp: '薬を飲んだおかげで、熱が下がった。', kana: 'くすりをのんだおかげで、ねつがさがった。', romaji: 'kusuri o nonda okage de, netsu ga sagatta.', vi: 'Nhờ uống thuốc mà cơn sốt đã giảm.' }
        ],
        level: 'N3'
    },
    {
        id: 'g_n3_023',
        pattern: '〜せいで',
        meaning: 'vì; tại; do',
        structure: 'N + のせいで',
        explanation: 'Diễn tả kết quả tiêu cực do nguyên nhân gây ra, mang sắc thái đổ lỗi.',
        examples: [
            { jp: '雨のせいで、試合が中止になった。', kana: 'あめのせいで、しあいがちゅうしになった。', romaji: 'ame no sei de, shiai ga chuushi ni natta.', vi: 'Vì trời mưa mà trận đấu bị hủy.' },
            { jp: '彼のせいで、私は遅刻した。', kana: 'かれのせいで、わたしはちこくした。', romaji: 'kare no sei de, watashi wa chikoku shita.', vi: 'Vì anh ấy mà tôi đã đến muộn.' }
        ],
        level: 'N3'
    },
    {
        id: 'g_n3_024',
        pattern: '〜ものだ',
        meaning: 'vốn dĩ là; thường thì',
        structure: 'V (thể thường) + ものだ',
        explanation: 'Diễn tả xu hướng, quy luật tự nhiên hoặc cảm xúc chân thành của người nói.',
        examples: [
            { jp: '年を取ると、目が衰えるものだ。', kana: 'としをとると、めがおとろえるものだ。', romaji: 'toshi o toru to, me ga otoeroeru mono da.', vi: 'Vốn dĩ khi lớn tuổi thì mắt sẽ yếu đi.' },
            { jp: '昔の子供はよく外で遊んだものだ。', kana: 'むかしのこどもはよくそとであそんだものだ。', romaji: 'mukashi no kodomo wa yoku soto de asonda mono da.', vi: 'Ngày xưa trẻ con vốn hay chơi ngoài trời.' }
        ],
        level: 'N3'
    },
    {
        id: 'g_n3_025',
        pattern: '〜ことだ',
        meaning: 'nên; cần phải',
        structure: 'V (thể từ điển) + ことだ',
        explanation: 'Đưa ra lời khuyên hoặc nhận định hành động nên làm để đạt mục tiêu.',
        examples: [
            { jp: '風邪を引いたら、暖かくして休むことだ。', kana: 'かぜをひいたら、あたたかくしてやすむことだ。', romaji: 'kaze o hiitara, atatakaku shite yasumu koto da.', vi: 'Khi bị cảm thì nên giữ ấm và nghỉ ngơi.' },
            { jp: '日本語が上手になりたいなら、毎日話すことだ。', kana: 'にほんごがじょうずになりたいなら、まいにちはなすことだ。', romaji: 'nihongo ga jouzu ni naritai nara, mainichi hanasu koto da.', vi: 'Muốn giỏi tiếng Nhật thì nên nói mỗi ngày.' }
        ],
        level: 'N3'
    },
    {
        id: 'g_n3_026',
        pattern: '〜ところが',
        meaning: 'nhưng mà; thế nhưng',
        structure: 'V (thể thường) + ところが',
        explanation: 'Diễn tả kết quả trái ngược với dự đoán vừa nêu ở mệnh đề trước.',
        examples: [
            { jp: '薬を飲んだ。ところが一向に治らない。', kana: 'くすりをのんだ。ところがいっこうに なおらない。', romaji: 'kusuri o nonda. tokoro ga ikkou ni naoranai.', vi: 'Tôi đã uống thuốc. Nhưng mà không thuyên giảm chút nào.' },
            { jp: '彼に電話した。ところが、留守だった。', kana: 'かれにでんわした。ところが、るすだった。', romaji: 'kare ni denwa shita. tokoro ga, rusu datta.', vi: 'Tôi đã gọi cho anh ấy. Nhưng mà anh ấy không có nhà.' }
        ],
        level: 'N3'
    },
    {
        id: 'g_n3_027',
        pattern: '〜たとたん',
        meaning: 'ngay khi vừa',
        structure: 'Vた + とたん (に)',
        explanation: 'Diễn tả sự việc xảy ra ngay lập tức, gần như đồng thời với hành động trước.',
        examples: [
            { jp: '家を出たとたん、雨が降り出した。', kana: 'いえをでたとたん、あめがふりだした。', romaji: 'ie o deta totan, ame ga furidashita.', vi: 'Ngay khi vừa rời nhà thì trời bắt đầu mưa.' },
            { jp: 'ベッドに入ったとたん、眠ってしまった。', kana: 'べっどにはいったとたん、ねむってしまった。', romaji: 'beddo ni haitta totan, nemutte shimatta.', vi: 'Ngay khi vừa lên giường thì đã ngủ thiếp đi.' }
        ],
        level: 'N3'
    },
    {
        id: 'g_n3_028',
        pattern: '〜ながらも',
        meaning: 'mặc dù; dù cho',
        structure: 'V (thể trung gian) / Adj + く / N + ながら + も',
        explanation: 'Diễn tả sự tương phản giữa hai trạng thái, nhấn mạnh nghịch lý.',
        examples: [
            { jp: '彼は若いながらも、すごくしっかりしている。', kana: 'かれはわかいながらも、すごくしっかりしている。', romaji: 'kare wa wakai nagara mo, sugoku shikkari shite iru.', vi: 'Mặc dù trẻ nhưng anh ấy rất chín chắn.' },
            { jp: '狭いながらも、きれいな部屋です。', kana: 'せまいながらも、きれいなへやです。', romaji: 'semai nagara mo, kirei na heya desu.', vi: 'Mặc dù nhỏ nhưng căn phòng rất đẹp.' }
        ],
        level: 'N3'
    },
    {
        id: 'g_n3_029',
        pattern: '〜てもらえないか',
        meaning: 'nhờ làm được không; phiền làm giúp',
        structure: 'Vて + もらえないか / もらえませんか',
        explanation: 'Lời nhờ vả lịch sự, hơi nhấn mạnh mong muốn người nghe giúp đỡ.',
        examples: [
            { jp: 'これを翻訳してもらえませんか。', kana: 'これをおんやくしてもらえませんか。', romaji: 'kore o honyaku shite moraemasen ka.', vi: 'Bạn có thể dịch cái này giúp tôi được không?' },
            { jp: 'ちょっと待ってもらえないか。', kana: 'ちょっとまってもらえないか。', romaji: 'chotto matte moraenai ka.', vi: 'Nhờ bạn đợi một chút được không?' }
        ],
        level: 'N3'
    },
    {
        id: 'g_n3_030',
        pattern: '〜て以来',
        meaning: 'từ khi; kể từ khi',
        structure: 'Vて + 以来',
        explanation: 'Chỉ mốc thời gian bắt đầu và nhấn mạnh trạng thái kéo dài liên tục đến hiện tại.',
        examples: [
            { jp: '日本に来て以来、ずっと東京に住んでいる。', kana: 'にほんにきていらい、ずっととうきょうにすんでいる。', romaji: 'nihon ni kite irai, zutto toukyou ni sunde iru.', vi: 'Từ khi đến Nhật, tôi vẫn luôn sống ở Tokyo.' },
            { jp: '彼と別れて以来、一度も会っていない。', kana: 'かれとわかれていらい、いちどもあっていない。', romaji: 'kare to wakarete irai, ichido mo atte inai.', vi: 'Từ khi chia tay anh ấy, tôi chưa gặp lại lần nào.' }
        ],
        level: 'N3'
    }
];
