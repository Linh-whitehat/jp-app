// JLPT N2 Placement Test — 6 questions: 2 kanji, 2 vocab, 1 grammar, 1 reading
window.PLACEMENT_N2 = [
  {
    id: 'p_n2_01',
    level: 'N2',
    type: 'kanji',
    prompt: '「医療費」 cách đọc đúng là gì?',
    options: ['いりょひ', 'いりょうび', 'いりょうひ', 'いりょうはい'],
    answer: 2,
    explanation: '「医療費」(いりょうひ) gồm 3 chữ Hán: 医 (y khoa) + 療 (trị liệu) + 費 (chi phí). 費 đọc âm on là ひ. Nghĩa: chi phí y tế. Các cách đọc khác như いりょひ, いりょうび, いりょうはい đều không tồn tại trong từ vựng tiêu chuẩn.'
  },
  {
    id: 'p_n2_02',
    level: 'N2',
    type: 'kanji',
    prompt: 'Từ 「はってん」 mang nghĩa "sự phát triển". Hãy chọn cách viết chữ Hán đúng.',
    options: ['発転', '発店', '発展', '髪展'],
    answer: 2,
    explanation: '「発展」(はってん) = 発 (phát) + 展 (triển/khai/trưng bày). Các lựa chọn 「発転」 và 「発店」 không phải từ vựng N2; 「髪展」 (tóc + triển) cũng không có nghĩa.'
  },
  {
    id: 'p_n2_03',
    level: 'N2',
    type: 'vocab',
    prompt: '「余計」 nghĩa là gì?',
    options: ['đặc biệt / riêng biệt', 'thừa thãi / không cần thiết', 'quan trọng / cốt yếu', 'cần thiết / thiết yếu'],
    answer: 1,
    explanation: '「余計」(よけい, na-adj / adv) nghĩa là thừa thãi, dư thừa, không cần thiết. Ví dụ: 余計なお世話 (sự quan tâm thừa). Đây là từ vựng N2 phổ biến, cần phân biệt với 「別途」(đặc biệt) hay 「必要」(cần thiết).'
  },
  {
    id: 'p_n2_04',
    level: 'N2',
    type: 'vocab',
    prompt: '「見直す」 nghĩa là gì?',
    options: ['xem qua / lướt qua', 'bỏ qua / phớt lờ', 'xem lần cuối / xem cho xong', 'xem xét lại / nhìn nhận lại'],
    answer: 3,
    explanation: '「見直す」(みなおす) = 見 (xem) + 直す (sửa lại/làm lại). Nghĩa: xem xét lại, nhìn nhận lại (kế hoạch, bản thân...). Cần phân biệt với 「見送る」(tiễn/bỏ qua), 「見渡す」(nhìn khắp), 「見終わる」(xem xong).'
  },
  {
    id: 'p_n2_05',
    level: 'N2',
    type: 'grammar',
    prompt: 'Điền vào chỗ trống: 「大雨が降ると、洪水になる＿＿＿＿。」',
    options: ['ものがある', 'ことはない', 'おそれがある', 'わけがない'],
    answer: 2,
    explanation: '「〜おそれがある」 diễn tả nguy cơ tiêu cực có thể xảy ra (chỉ dùng với sự việc không mong muốn). Trong câu, 洪水 (lũ lụt) là sự kiện tiêu cực nên chỉ 「おそれがある」 phù hợp. 「〜ものがある」 nhấn mạnh cảm xúc; 「〜ことはない」 phủ định khả năng; 「〜わけがない」 nghĩa "không thể nào".'
  },
  {
    id: 'p_n2_06',
    level: 'N2',
    type: 'reading',
    prompt: 'Theo đoạn văn, cụm 「忘れってしまった」 cho thấy người này đã làm gì sau khi xem phim?',
    passage: '昨日、友達と一緒に映画を見に行った。映画はとても面白かったが、駐車場に車を忘れってしまった。結局、家まで歩いて帰った。',
    options: [
      'Lái xe thẳng về nhà ngay sau khi xem xong',
      'Để quên xe ở bãi đỗ rồi đi bộ về nhà',
      'Gọi taxi để cả nhóm cùng về nhà',
      'Quay lại rạp phim để hỏi nhân viên'
    ],
    answer: 1,
    explanation: 'Đoạn văn nêu rõ: 駐車場に車を忘れってしまった (đã để quên xe ở bãi đỗ) → 結局、家まで歩いて帰った (cuối cùng đi bộ về nhà). Các lựa chọn còn lại (lái xe về, gọi taxi, quay lại rạp) trái ngược với nội dung bài đọc.'
  }
];
