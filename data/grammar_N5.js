// JLPT N5 grammar points (30)
window.GRAMMAR_LEVEL_N5 = [
    {
        id: 'g_n5_001',
        pattern: '〜は〜です',
        meaning: 'A là B (khẳng định)',
        structure: 'N1 + は + N2 + です',
        explanation: 'Dùng để giới thiệu, xác nhận danh từ với tính chất, nghề nghiệp, quốc tịch hoặc mô tả đồ vật.',
        examples: [
            { jp: '私は学生です。', kana: 'わたしはがくせいです。', romaji: 'watashi wa gakusei desu.', vi: 'Tôi là sinh viên.' },
            { jp: '田中さんは先生です。', kana: 'たなかさんはせんせいです。', romaji: 'tanaka san wa sensei desu.', vi: 'Anh Tanaka là giáo viên.' }
        ],
        level: 'N5'
    },
    {
        id: 'g_n5_002',
        pattern: '〜ではありません',
        meaning: 'không phải là',
        structure: 'N + ではありません',
        explanation: 'Phủ định lịch sự của 〜です, dùng để nói điều ngược lại với một danh từ.',
        examples: [
            { jp: '私は先生ではありません。', kana: 'わたしはせんせいではありません。', romaji: 'watashi wa sensei de wa arimasen.', vi: 'Tôi không phải là giáo viên.' },
            { jp: 'これは私の本ではありません。', kana: 'これはわたしのほんではありません。', romaji: 'kore wa watashi no hon de wa arimasen.', vi: 'Đây không phải sách của tôi.' }
        ],
        level: 'N5'
    },
    {
        id: 'g_n5_003',
        pattern: '〜ました',
        meaning: 'đã ~ (thể lịch sự)',
        structure: 'V-ます + ました',
        explanation: 'Diễn tả hành động đã xảy ra trong quá khứ ở thể lịch sự.',
        examples: [
            { jp: '昨日映画を見ました。', kana: 'きのうえいがをみました。', romaji: 'kinou eiga o mimashita.', vi: 'Hôm qua tôi đã xem phim.' },
            { jp: '朝ごはんを食べました。', kana: 'あさごはんをたべました。', romaji: 'asa gohan o tabemashita.', vi: 'Tôi đã ăn sáng.' }
        ],
        level: 'N5'
    },
    {
        id: 'g_n5_004',
        pattern: '〜ませんでした',
        meaning: 'đã không ~ (quá khứ phủ định)',
        structure: 'V-ます + ませんでした',
        explanation: 'Phủ định quá khứ ở thể lịch sự, nhấn mạnh hành động không xảy ra.',
        examples: [
            { jp: '昨日学校に行きませんでした。', kana: 'きのうがっこうにいきませんでした。', romaji: 'kinou gakkou ni ikimasen deshita.', vi: 'Hôm qua tôi đã không đi học.' },
            { jp: '何も食べませんでした。', kana: 'なにもたべませんでした。', romaji: 'nanimo tabemasen deshita.', vi: 'Tôi đã không ăn gì cả.' }
        ],
        level: 'N5'
    },
    {
        id: 'g_n5_005',
        pattern: '〜ています',
        meaning: 'đang ~ (tiếp diễn)',
        structure: 'V-て + います',
        explanation: 'Diễn tả hành động đang diễn ra tại thời điểm nói, hoặc trạng thái kéo dài (sống, kết hôn...).',
        examples: [
            { jp: '今、本を読んでいます。', kana: 'いま、ほんをよんでいます。', romaji: 'ima, hon o yonde imasu.', vi: 'Bây giờ tôi đang đọc sách.' },
            { jp: '東京に住んでいます。', kana: 'とうきょうにすんでいます。', romaji: 'toukyou ni sunde imasu.', vi: 'Tôi đang sống ở Tokyo.' }
        ],
        level: 'N5'
    },
    {
        id: 'g_n5_006',
        pattern: '〜てください',
        meaning: 'xin hãy ~',
        structure: 'V-て + ください',
        explanation: 'Yêu cầu hoặc nhờ ai đó làm gì một cách lịch sự.',
        examples: [
            { jp: 'ちょっと待ってください。', kana: 'ちょっとまってください。', romaji: 'chotto matte kudasai.', vi: 'Xin hãy đợi một chút.' },
            { jp: 'これを教えてください。', kana: 'これをおしえてください。', romaji: 'kore o oshiete kudasai.', vi: 'Xin hãy chỉ cho tôi cái này.' }
        ],
        level: 'N5'
    },
    {
        id: 'g_n5_007',
        pattern: '〜てもいい',
        meaning: 'được phép ~',
        structure: 'V-て + もいいです',
        explanation: 'Xin phép hoặc cho phép ai đó làm gì, dùng cả trong câu hỏi lẫn câu khẳng định.',
        examples: [
            { jp: 'ここで写真を撮ってもいいですか。', kana: 'ここでしゃしんをとってもいいですか。', romaji: 'koko de shashin o totte mo ii desu ka.', vi: 'Tôi có thể chụp ảnh ở đây không?' },
            { jp: 'もう帰ってもいいです。', kana: 'もうかえってもいいです。', romaji: 'mou kaette mo ii desu.', vi: 'Bạn có thể về rồi.' }
        ],
        level: 'N5'
    },
    {
        id: 'g_n5_008',
        pattern: '〜てはいけない',
        meaning: 'không được ~',
        structure: 'V-て + はいけません',
        explanation: 'Cấm ai đó làm gì, mang tính quy tắc hoặc mệnh lệnh của người có quyền.',
        examples: [
            { jp: 'ここでたばこを吸ってはいけません。', kana: 'ここでたばこをすってはいけません。', romaji: 'koko de tabako o sutte wa ikemasen.', vi: 'Không được hút thuốc ở đây.' },
            { jp: '授業中話してはいけません。', kana: 'じゅぎょうちゅうはなしてはいけません。', romaji: 'jugyou chuu hanashite wa ikemasen.', vi: 'Không được nói chuyện trong giờ học.' }
        ],
        level: 'N5'
    },
    {
        id: 'g_n5_009',
        pattern: '〜たい',
        meaning: 'muốn ~',
        structure: 'V-ます + たい',
        explanation: 'Diễn tả mong muốn của người nói; động từ nhóm 1 đổi âm cuối thành たい, nhóm 2 thêm たい vào sau dạng ます.',
        examples: [
            { jp: '水が飲みたいです。', kana: 'みずがのみたいです。', romaji: 'mizu ga nomitai desu.', vi: 'Tôi muốn uống nước.' },
            { jp: '日本に行きたいです。', kana: 'にほんにいきたいです。', romaji: 'nihon ni ikitai desu.', vi: 'Tôi muốn đi Nhật Bản.' }
        ],
        level: 'N5'
    },
    {
        id: 'g_n5_010',
        pattern: '〜たことがある',
        meaning: 'đã từng ~',
        structure: 'V-た + ことがあります',
        explanation: 'Diễn tả kinh nghiệm đã từng làm việc gì trong đời, có thể phủ định bằng 〜たことがない.',
        examples: [
            { jp: '寿司を食べたことがあります。', kana: 'すしをたべたことがあります。', romaji: 'sushi o tabeta koto ga arimasu.', vi: 'Tôi đã từng ăn sushi.' },
            { jp: '富士山に登ったことがあります。', kana: 'ふじさんにのぼったことがあります。', romaji: 'fujisan ni nobotta koto ga arimasu.', vi: 'Tôi đã từng leo núi Phú Sĩ.' }
        ],
        level: 'N5'
    },
    {
        id: 'g_n5_011',
        pattern: '〜ながら',
        meaning: 'vừa ~ vừa ~',
        structure: 'V-ます + ながら',
        explanation: 'Diễn tả hai hành động xảy ra đồng thời với cùng một chủ thể.',
        examples: [
            { jp: '音楽を聴きながら勉強します。', kana: 'おんがくをききながらべんきょうします。', romaji: 'ongaku o kiki nagara benkyou shimasu.', vi: 'Tôi vừa nghe nhạc vừa học.' },
            { jp: 'テレビを見ながらご飯を食べます。', kana: 'テレビをみながらごはんをたべます。', romaji: 'terebi o minagara gohan o tabemasu.', vi: 'Tôi vừa xem TV vừa ăn cơm.' }
        ],
        level: 'N5'
    },
    {
        id: 'g_n5_012',
        pattern: '〜より',
        meaning: 'hơn ~ (so sánh)',
        structure: 'N + より + Adj/N',
        explanation: 'Dùng trong so sánh để chỉ đối tượng có mức độ thấp hơn, thường kết hợp với ほうが.',
        examples: [
            { jp: '東京より大阪のほうが好きです。', kana: 'とうきょうよりおおさかのほうがすきです。', romaji: 'toukyou yori oosaka no hou ga suki desu.', vi: 'Tôi thích Osaka hơn Tokyo.' },
            { jp: 'バスより電車のほうが速いです。', kana: 'バスよりでんしゃのほうはやいです。', romaji: 'basu yori densha no hou ga hayai desu.', vi: 'Tàu điện nhanh hơn xe buýt.' }
        ],
        level: 'N5'
    },
    {
        id: 'g_n5_013',
        pattern: '〜がほしい',
        meaning: 'muốn có ~',
        structure: 'N + がほしいです',
        explanation: 'Diễn tả mong muốn sở hữu một vật hoặc có ai đó, chỉ dùng cho mong muốn của người nói.',
        examples: [
            { jp: '新しい車がほしいです。', kana: 'あたらしいくるまがほしいです。', romaji: 'atarashii kuruma ga hoshii desu.', vi: 'Tôi muốn có một chiếc xe mới.' },
            { jp: '友達がほしいです。', kana: 'ともだちがほしいです。', romaji: 'tomodachi ga hoshii desu.', vi: 'Tôi muốn có bạn.' }
        ],
        level: 'N5'
    },
    {
        id: 'g_n5_014',
        pattern: '〜つもり',
        meaning: 'có ý định ~',
        structure: 'V-る/た + つもりです',
        explanation: 'Diễn tả ý định hoặc dự định sẽ làm gì; có thể dùng với thì hiện tại hoặc quá khứ.',
        examples: [
            { jp: '来年日本に行くつもりです。', kana: 'らいねんにほんにいくつもりです。', romaji: 'rainen nihon ni iku tsumori desu.', vi: 'Tôi có ý định đi Nhật Bản năm sau.' },
            { jp: '医者になるつもりでした。', kana: 'いしゃになるつもりでした。', romaji: 'isha ni naru tsumori deshita.', vi: 'Tôi đã có ý định trở thành bác sĩ.' }
        ],
        level: 'N5'
    },
    {
        id: 'g_n5_015',
        pattern: '〜でしょう',
        meaning: 'có lẽ ~',
        structure: 'Adj/N + でしょう',
        explanation: 'Diễn tả suy đoán mềm về khả năng hoặc đưa ra ý kiến, lịch sự hơn だろう.',
        examples: [
            { jp: '明日は雨でしょう。', kana: 'あしたはあめでしょう。', romaji: 'ashita wa ame deshou.', vi: 'Ngày mai có lẽ trời mưa.' },
            { jp: '彼はもう帰ったでしょう。', kana: 'かれはもうかえったでしょう。', romaji: 'kare wa mou kaetta deshou.', vi: 'Anh ấy có lẽ đã về rồi.' }
        ],
        level: 'N5'
    },
    {
        id: 'g_n5_016',
        pattern: '〜と思います',
        meaning: 'tôi nghĩ ~',
        structure: 'Plain form + と思います',
        explanation: 'Diễn tả ý kiến hoặc suy nghĩ của người nói; mệnh đề sau dùng thể thường (đối với danh từ và tính từ ta).',
        examples: [
            { jp: '日本は綺麗だと思います。', kana: 'にほんはきれいだとおもいます。', romaji: 'nihon wa kirei da to omoimasu.', vi: 'Tôi nghĩ Nhật Bản đẹp.' },
            { jp: 'この店は美味しいと思います。', kana: 'このみせはおいしいとおもいます。', romaji: 'kono mise wa oishii to omoimasu.', vi: 'Tôi nghĩ quán này ngon.' }
        ],
        level: 'N5'
    },
    {
        id: 'g_n5_017',
        pattern: '〜とき',
        meaning: 'khi ~',
        structure: 'V-る/Adj-い + とき',
        explanation: 'Diễn tả thời điểm một sự việc xảy ra; dùng thì hiện tại cho hiện tại, thì quá khứ cho quá khứ.',
        examples: [
            { jp: '暇なとき、散歩します。', kana: 'ひまなとき、さんぽします。', romaji: 'hima na toki, sanpo shimasu.', vi: 'Khi rảnh, tôi đi dạo.' },
            { jp: '学校にいたとき、毎日勉強しました。', kana: 'がっこうにいたとき、まいにちべんきょうしました。', romaji: 'gakkou ni ita toki, mainichi benkyou shimashita.', vi: 'Khi còn ở trường, tôi học mỗi ngày.' }
        ],
        level: 'N5'
    },
    {
        id: 'g_n5_018',
        pattern: '〜たら',
        meaning: 'nếu / khi ~ thì',
        structure: 'V-たら / Adj-かったら',
        explanation: 'Diễn tả điều kiện hoặc sự kiện xảy ra trước, mang nghĩa "nếu ... thì" hoặc "khi ... xong thì".',
        examples: [
            { jp: '安かったら、買いたいです。', kana: 'やすかったら、かいたいです。', romaji: 'yasukattara, kaitai desu.', vi: 'Nếu rẻ, tôi muốn mua.' },
            { jp: '家に帰ったら、電話をください。', kana: 'いえにかえったら、でんわをください。', romaji: 'ie ni kaettara, denwa o kudasai.', vi: 'Khi về đến nhà, xin hãy gọi điện cho tôi.' }
        ],
        level: 'N5'
    },
    {
        id: 'g_n5_019',
        pattern: '〜と',
        meaning: 'khi / nếu ~ thì (tự nhiên)',
        structure: 'V-る + と',
        explanation: 'Diễn tả điều kiện tự nhiên, sự việc xảy ra thường xuyên kèm theo sự việc khác.',
        examples: [
            { jp: '春になると、桜が咲きます。', kana: 'はるになると、さくらがさきます。', romaji: 'haru ni naru to, sakura ga sakimasu.', vi: 'Khi mùa xuân đến, hoa anh đào nở.' },
            { jp: 'このボタンを押すと、ドアが開きます。', kana: 'このボタンをおすと、どあがあきます。', romaji: 'kono botan o osu to, doa ga akimasu.', vi: 'Khi nhấn nút này, cửa sẽ mở.' }
        ],
        level: 'N5'
    },
    {
        id: 'g_n5_020',
        pattern: '〜から',
        meaning: 'bởi vì ~',
        structure: 'Plain form + から',
        explanation: 'Đưa ra lý do cho mệnh đề phía sau, ngữ pháp trước thường nhấn mạnh nguyên nhân chủ quan.',
        examples: [
            { jp: '雨が降ったから、出かけませんでした。', kana: 'あめがふったから、でかけませんでした。', romaji: 'ame ga futta kara, dekakemasen deshita.', vi: 'Vì trời mưa nên tôi đã không đi.' },
            { jp: '疲れたから、休みました。', kana: 'つかれたから、やすみました。', romaji: 'tsukareta kara, yasumimashita.', vi: 'Vì mệt nên tôi đã nghỉ.' }
        ],
        level: 'N5'
    },
    {
        id: 'g_n5_021',
        pattern: '〜ので',
        meaning: 'bởi vì ~',
        structure: 'Plain form + ので',
        explanation: 'Đưa ra lý do khách quan; ngữ pháp trước dùng thể thường, mệnh đề chính có thể ở thì hiện tại hoặc quá khứ.',
        examples: [
            { jp: '寒いので、コートを着ます。', kana: 'さむいので、コートをきます。', romaji: 'samui node, kooto o kimasu.', vi: 'Vì lạnh nên tôi mặc áo khoác.' },
            { jp: '用事があるので、先に帰ります。', kana: 'ようじがあるので、さきにかえります。', romaji: 'youji ga aru node, saki ni kaerimasu.', vi: 'Vì có việc nên tôi về trước.' }
        ],
        level: 'N5'
    },
    {
        id: 'g_n5_022',
        pattern: '〜が',
        meaning: 'nhưng ~',
        structure: 'Clause + が + Clause',
        explanation: 'Nối hai mệnh đề có quan hệ tương phản hoặc nhượng bộ, tương đương với "nhưng".',
        examples: [
            { jp: '高いですが、買いたいです。', kana: 'たかいですが、かいたいです。', romaji: 'takai desu ga, kaitai desu.', vi: 'Đắt nhưng tôi muốn mua.' },
            { jp: '日本語は難しいですが、面白いです。', kana: 'にほんごはむずかしいですが、おもしろいです。', romaji: 'nihongo wa muzukashii desu ga, omoshiroi desu.', vi: 'Tiếng Nhật khó nhưng thú vị.' }
        ],
        level: 'N5'
    },
    {
        id: 'g_n5_023',
        pattern: '〜へ〜に行きます',
        meaning: 'đi ~ để ~',
        structure: 'N + へ + V-ます/N + に行きます',
        explanation: 'Diễn tả mục đích đi đâu đó để làm gì; phần sau dùng động từ nguyên mẫu hoặc danh từ chỉ hoạt động.',
        examples: [
            { jp: '日本へ勉強に行きます。', kana: 'にほんへべんきょうにいきます。', romaji: 'nihon e benkyou ni ikimasu.', vi: 'Tôi đi Nhật Bản để học.' },
            { jp: '公園へ散歩に行きました。', kana: 'こうえんへさんぽにいきました。', romaji: 'kouen e sanpo ni ikimashita.', vi: 'Tôi đã đi công viên dạo.' }
        ],
        level: 'N5'
    },
    {
        id: 'g_n5_024',
        pattern: '〜なければなりません',
        meaning: 'phải ~',
        structure: 'V-ない + なければなりません',
        explanation: 'Diễn tả sự bắt buộc phải làm gì ở thể lịch sự; thường rút gọn thành 〜なきゃ.',
        examples: [
            { jp: '薬を飲まなければなりません。', kana: 'くすりをのまなければなりません。', romaji: 'kusuri o nomanakereba narimasen.', vi: 'Tôi phải uống thuốc.' },
            { jp: '明日早く起きなければなりません。', kana: 'あしたはやおきなければなりません。', romaji: 'ashita hayaku okinakereba narimasen.', vi: 'Ngày mai tôi phải dậy sớm.' }
        ],
        level: 'N5'
    },
    {
        id: 'g_n5_025',
        pattern: '〜ても',
        meaning: 'ngay cả khi ~',
        structure: 'V-て / Adj-くて + も',
        explanation: 'Diễn tả điều kiện nhượng bộ, mang nghĩa "dù ... thì cũng"; tương đương với "kể cả".',
        examples: [
            { jp: '高くても買います。', kana: 'たかくてもかいます。', romaji: 'takakute mo kaimasu.', vi: 'Dù đắt tôi vẫn mua.' },
            { jp: '雨が降っても行きます。', kana: 'あめがふってもいきます。', romaji: 'ame ga futte mo ikimasu.', vi: 'Dù mưa tôi vẫn đi.' }
        ],
        level: 'N5'
    },
    {
        id: 'g_n5_026',
        pattern: '〜やすい / 〜にくい',
        meaning: 'dễ ~ / khó ~',
        structure: 'V-ます + やすい / にくい',
        explanation: 'Diễn tả đặc tính dễ hoặc khó làm gì; đổi đuôi động từ nhóm 1 và giữ nguyên cho nhóm 2.',
        examples: [
            { jp: 'この漢字は書きやすいです。', kana: 'このかんじはかきやすいです。', romaji: 'kono kanji wa kakiyasui desu.', vi: 'Chữ Hán này dễ viết.' },
            { jp: 'このペンは書きにくいです。', kana: 'このペンはかきにくいです。', romaji: 'kono pen wa kakinikui desu.', vi: 'Cây bút này khó viết.' }
        ],
        level: 'N5'
    },
    {
        id: 'g_n5_027',
        pattern: '〜てから',
        meaning: 'sau khi ~',
        structure: 'V-て + から',
        explanation: 'Diễn tả hành động ở mệnh đề chính xảy ra sau khi hành động ở mệnh đề trước hoàn tất.',
        examples: [
            { jp: '手を洗ってから、食べます。', kana: 'てをあらってから、たべます。', romaji: 'te o aratte kara, tabemasu.', vi: 'Sau khi rửa tay, tôi ăn.' },
            { jp: '家に帰ってから、電話します。', kana: 'いえにかえってから、でんわします。', romaji: 'ie ni kaette kara, denwa shimasu.', vi: 'Sau khi về nhà, tôi sẽ gọi điện.' }
        ],
        level: 'N5'
    },
    {
        id: 'g_n5_028',
        pattern: '〜前に',
        meaning: 'trước khi ~',
        structure: 'V-る + 前に',
        explanation: 'Diễn tả hành động ở mệnh đề chính xảy ra trước khi hành động ở mệnh đề sau.',
        examples: [
            { jp: '寝る前に、本を読みます。', kana: 'ねるまえに、ほんをよみます。', romaji: 'neru mae ni, hon o yomimasu.', vi: 'Trước khi ngủ, tôi đọc sách.' },
            { jp: '食事の前に、手を洗います。', kana: 'しょくじのまえに、てをあらいます。', romaji: 'shokuji no mae ni, te o araimasu.', vi: 'Trước bữa ăn, tôi rửa tay.' }
        ],
        level: 'N5'
    },
    {
        id: 'g_n5_029',
        pattern: '〜ために',
        meaning: 'vì ~ / để ~',
        structure: 'V-る + ために',
        explanation: 'Diễn tả mục đích hoặc lý do cho hành động ở mệnh đề chính; kết hợp với cả mục đích và lợi ích.',
        examples: [
            { jp: '日本語を勉強するために、日本に行きます。', kana: 'にほんごをべんきょうするために、にほんにいきます。', romaji: 'nihongo o benkyou suru tame ni, nihon ni ikimasu.', vi: 'Để học tiếng Nhật, tôi đi Nhật Bản.' },
            { jp: '家族のために料理を作ります。', kana: 'かぞくのためにりょうりをつくります。', romaji: 'kazoku no tame ni ryouri o tsukurimasu.', vi: 'Tôi nấu ăn vì gia đình.' }
        ],
        level: 'N5'
    },
    {
        id: 'g_n5_030',
        pattern: '〜ことができる',
        meaning: 'có thể ~',
        structure: 'V-る + ことができます',
        explanation: 'Diễn tả khả năng làm gì ở thể lịch sự; tương đương nhưng trang trọng hơn 〜れる/られる.',
        examples: [
            { jp: 'ここでは泳ぐことができます。', kana: 'ここではおよぐことができます。', romaji: 'koko de wa oyogu koto ga dekimasu.', vi: 'Ở đây có thể bơi.' },
            { jp: '漢字を読むことができます。', kana: 'かんじをよむことができます。', romaji: 'kanji o yomu koto ga dekimasu.', vi: 'Tôi có thể đọc chữ Hán.' }
        ],
        level: 'N5'
    }
];
