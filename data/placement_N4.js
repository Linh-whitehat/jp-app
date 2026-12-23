// Placement N4 — 6 câu: 2 kanji, 2 vocab, 1 grammar, 1 reading
window.PLACEMENT_N4 = [
  {
    id: 'p_n4_01',
    level: 'N4',
    type: 'kanji',
    prompt: '「会社」の「会」の読み方はどれですか。',
    options: ['かい', 'え', 'あう', 'あ'],
    answer: 0,
    explanation: 'Trong「会社」(かいしゃ), kanji「会」được đọc là「かい」. Cách đọc「あう」chỉ dùng khi「会」làm động từ「会う」(gặp). Các lựa chọn khác không phải cách đọc chuẩn của kanji này.'
  },
  {
    id: 'p_n4_02',
    level: 'N4',
    type: 'kanji',
    prompt: '「かぞく」の正しい漢字表記はどれですか。',
    options: ['家族', '家旅', '室族', '宅属'],
    answer: 0,
    explanation: '「かぞく」được viết bằng「家族」(gia đình). Hán tự「家」nghĩa là nhà,「族」nghĩa là tộc/dòng họ.「家旅」không phải từ có nghĩa trong tiếng Nhật;「室族」và「宅属」là chữ ghép không tồn tại.'
  },
  {
    id: 'p_n4_03',
    level: 'N4',
    type: 'vocab',
    prompt: '「約束」の意味はどれですか。',
    options: ['lời hứa, sự hẹn ước', 'sách giáo khoa, cuốn vở', 'giờ học, bài học', 'kỳ nghỉ, ngày lễ'],
    answer: 0,
    explanation: '「約束」(やくそく) có nghĩa là lời hứa, sự hẹn ước.「教科書」= sách giáo khoa,「授業」= giờ học,「休み」= kỳ nghỉ/ngày nghỉ.'
  },
  {
    id: 'p_n4_04',
    level: 'N4',
    type: 'vocab',
    prompt: '「寂しい」の意味はどれですか。',
    options: ['cô đơn, buồn bã, cảm thấy vắng vẻ', 'vui vẻ, hạnh phúc', 'bận rộn, vội vàng', 'yên tĩnh, tĩnh lặng'],
    answer: 0,
    explanation: 'Tính từ「寂しい」(さびしい) nghĩa là cảm thấy cô đơn, buồn bã, vắng người.「楽しい」= vui vẻ,「忙しい」= bận rộn,「静かな」= yên tĩnh.'
  },
  {
    id: 'p_n4_05',
    level: 'N4',
    type: 'grammar',
    prompt: 'すみません、ちょっと待っ_____。',
    options: ['てください', 'てくださいませんか', 'てしまう', 'ていない'],
    answer: 0,
    explanation: 'Cấu trúc「V-て + ください」dùng để nhờ ai đó làm gì một cách lịch sự.「待ってください」= xin hãy đợi một chút.「〜てしまう」diễn tả hành động xảy ra/bất ngờ,「〜ていない」nghĩa là "chưa làm" — đều không phù hợp ngữ cảnh câu.'
  },
  {
    id: 'p_n4_06',
    level: 'N4',
    type: 'reading',
    prompt: 'この文章と合っているものはどれですか。',
    passage: '来週の土曜日、山田さんの誕生日パーティーをします。みんなでケーキを作ってから、彼女の家へ行きます。',
    options: ['パーティーは来週の土曜日にあります。', 'パーティーは昨日ありました。', 'パーティーは山田さんの家で作ります。', 'ケーキは買いました。'],
    answer: 0,
    explanation: 'Bài đọc ghi「来週の土曜日」(thứ Bảy tuần sau), nên phương án 0 đúng.「ケーキを作ってから」nghĩa là "làm bánh xong rồi mới…" → tự làm bánh, không mua.「彼女の家へ行きます」là đến nhà cô ấy sau khi làm bánh, không nói là làm bánh tại đó.'
  }
];
