// N3 placement questions: 2 kanji, 2 vocab, 1 grammar, 1 reading
window.PLACEMENT_N3 = [
  {
    id: 'p_n3_01',
    level: 'N3',
    type: 'kanji',
    prompt: 'Hãy chọn cách đọc đúng của từ 「経済」 trong câu: 日本の経済は世界で三番目に大きい。',
    options: ['けいざい', 'けえざい', 'けいさい', 'けんざい'],
    answer: 0,
    explanation: '「経済」đọc là けいざい (keizai). Lưu ý kanji 「済」trong từ này đọc là ざい, kết hợp với けい tạo âm keizai; không phải keeza, keisai hay kenzai.'
  },
  {
    id: 'p_n3_02',
    level: 'N3',
    type: 'kanji',
    prompt: 'Hãy viết từ 「穏やかな」 bằng hiragana.',
    options: ['おだやかな', 'おだだかな', 'ゆるやかな', 'おだにかな'],
    answer: 0,
    explanation: '「穏やか」đọc là おだやか (odayaka) theo âm kun. Khi bổ nghĩa cho danh từ, tính từ đuôi な biến thành 「穏やかな」. Đây là dạng kanji → hiragana (kanji-for-kana) thường gặp ở N3.'
  },
  {
    id: 'p_n3_03',
    level: 'N3',
    type: 'vocab',
    prompt: '「申し込む」 nghĩa là gì?',
    options: ['Đăng ký / nộp đơn chính thức', 'Từ bỏ / hủy bỏ', 'Hoàn thành / xong xuôi', 'Lặp lại / thử lại'],
    answer: 0,
    explanation: '「申し込む」(mōshikomu) là động từ N3 nghĩa là "đăng ký / nộp đơn / gửi yêu cầu chính thức". Ví dụ: 面接を申し込む (nộp đơn xin phỏng vấn). Khác với 「申し込み」(đơn đăng ký, danh từ) và 「申し込む」chỉ hành động.'
  },
  {
    id: 'p_n3_04',
    level: 'N3',
    type: 'vocab',
    prompt: '「預ける」 nghĩa là gì?',
    options: ['Rút ra / lấy lại', 'Gửi / nhờ giữ hộ', 'Đếm / kiểm tra', 'Treo / móc lên'],
    answer: 1,
    explanation: '「預ける」(azukeru) nghĩa là "gửi, nhờ giữ hộ, ủy thác". Cần phân biệt với 「預かる」(azukaru) nghĩa "giữ hộ cho ai đó" và 「預金」(azukany) danh từ "tiền gửi". Ví dụ: 子供を叔母に預ける (gửi con nhờ dì trông).'
  },
  {
    id: 'p_n3_05',
    level: 'N3',
    type: 'grammar',
    prompt: 'Chọn cấu trúc đúng để điền vào chỗ trống: 雨____、試合が中止になる。',
    options: ['が降ったら', 'が降るば', 'が降なら', 'が降ために'],
    answer: 0,
    explanation: '「〜たら」diễn tả điều kiện giả định kèm kết quả: "nếu A xảy ra thì B". Câu đầy đủ: 雨が降ったら、試合が中止になる (Nếu trời mưa thì trận đấu sẽ bị hủy). Với 〜たら, vế kết quả dùng dạng không quá khứ (中止になる); nếu muốn nói kết quả đã xảy ra trong quá khứ thì diễn đạt bằng lý do: 雨が降ったので、試合は中止になった. Các phương án khác sai: 降るば (phải là 降れば), 降なら (phải là 降るなら), 降ために (phải là 降るために).'
  },
  {
    id: 'p_n3_06',
    level: 'N3',
    type: 'reading',
    prompt: 'Đoạn văn trên cho biết điều gì về tác giả?',
    passage: '昨日、駅で財布を落としてしまいました。中身は現金とカードでしたが、幸い、交番に届けてありました。',
    options: [
      'Tác giả làm rơi ví và nó đã được gửi tới đồn cảnh sát',
      'Tác giả nhặt được ví của người khác ở ga tàu',
      'Tác giả mua một chiếc ví mới tại ga tàu',
      'Tác giả đợi bạn ở đồn cảnh sát gần ga'
    ],
    answer: 0,
    explanation: '「財布を落としてしまいました」 = "đã lỡ làm rơi ví" (〜てしまう: hành động không mong muốn kèm tiếc nuối). 「届けてありました」 = "đã được gửi tới" (passive form 〜てある: trạng thái kết quả của việc gửi). Đoạn văn kể tác giả rơi ví ở ga và may mắn nó đã được gửi tới đồn cảnh sát.'
  }
];
