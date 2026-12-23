// N1 Placement Test — JLPT N1 question bank (6 items: 2 kanji, 2 vocab, 1 grammar, 1 reading)
window.PLACEMENT_N1 = [
  {
    id: 'p_n1_01',
    level: 'N1',
    type: 'kanji',
    prompt: '「動揺」 được đọc như thế nào trong câu sau? — 「彼の心は激しく動揺した。」',
    options: ['どうよう', 'どうゆう', 'どうよ', 'どうや'],
    answer: 0,
    explanation: '「動揺」đọc là どうよう (động dao), nghĩa là sự bất an, xáo động trong tâm hồn. Các cách đọc khác như どうゆう / どうよ / どうや đều không tồn tại ở từ này.'
  },
  {
    id: 'p_n1_02',
    level: 'N1',
    type: 'kanji',
    prompt: '「インフルエンザが蔓延している。」 — 「蔓延」 được đọc là gì?',
    options: ['まんえん', 'ばんえん', 'まんねん', 'まんけん'],
    answer: 0,
    explanation: '「蔓延」đọc là まんえん, nghĩa là sự lan tràn, phát tán (thường dùng cho dịch bệnh hoặc tin xấu). Trong từ này 蔓 đọc là まん chứ không phải づる như khi đứng một mình.'
  },
  {
    id: 'p_n1_03',
    level: 'N1',
    type: 'vocab',
    prompt: '「緻密」 nghĩa là gì?',
    options: [
      'Chi tiết, tỉ mỉ, kỹ lưỡng đến từng điểm nhỏ',
      'Thô sơ, sơ sài, qua loa cho xong',
      'Đơn giản, dễ hiểu, không phức tạp',
      'Rộng lớn, bao quát, mang tính toàn diện'
    ],
    answer: 0,
    explanation: '「緻密」(ちみつ) là tính từ N1 chỉ sự "tỉ mỉ, chi tiết, mật thiết" — mang nghĩa tích cực. Đối lập với 粗雑 (thô sơ, sơ sài).'
  },
  {
    id: 'p_n1_04',
    level: 'N1',
    type: 'vocab',
    prompt: '「一目置く」 nghĩa là gì?',
    options: [
      'Liếc nhìn qua một lần rồi bỏ qua',
      'Công nhận đối thủ mạnh hơn nên dè chừng từ đầu',
      'Đặt cược một lần vào một ván cờ quan trọng',
      'Phớt lờ, không thèm để ý đến đối phương'
    ],
    answer: 1,
    explanation: '「一目置く」(いちもくおく) xuất phát từ cờ shogi, nghĩa là "đặt trước một quân cờ hơn đối thủ" → thừa nhận đối phương mạnh hơn và phải dè chừng. Đây là idiom N1 rất hay xuất hiện trong đề thi.'
  },
  {
    id: 'p_n1_05',
    level: 'N1',
    type: 'grammar',
    prompt: '次の文の空欄に入る最も適切な表現を選びなさい。「天候不良のため、試合は中止を＿＿＿＿。」',
    options: [
      '余儀なくされた',
      '余儀なくさせた',
      '余儀なくしている',
      '余儀なくする'
    ],
    answer: 0,
    explanation: 'Cấu trúc N1 「〜を余儀なくされる」 = bị buộc phải (làm điều không mong muốn). Vế trước (中止) là đối tượng bị buộc, chủ ngữ đứng ở vai trò bị động → 「中止を余儀なくされた」 = "đã bị buộc phải hủy bỏ".'
  },
  {
    id: 'p_n1_06',
    level: 'N1',
    type: 'reading',
    prompt: '次の文章「リモートワークの普及について」を読み、筆者の最も伝えたい考えとして最も適切なものはどれか。',
    passage: '近年、リモートワークが定着しつつある。これにより、通勤時間の削減や居住地の自由度が広がるなど、多くの利点が生まれている。一方で、対面のコミュニケーションが減少し、チームの一体感が損なわれやすいという指摘もある。',
    options: [
      'リモートワークには多くの利点がある一方で、対面コミュニケーションの減少という課題も抱えている',
      'リモートワークは対面勤務より全ての面で優れているため、全面的に導入すべきである',
      'リモートワークは対面での一体感を損なうため、即刻廃止すべきである',
      '通勤時間の問題は完全に解決され、もはや議論する必要がなくなった'
    ],
    answer: 0,
    explanation: 'Đoạn văn trình bày cả hai mặt: lợi ích (giảm thời gian đi lại, tự do chọn nơi ở) lẫn hạn chế (giảm giao tiếp trực tiếp, dễ mất sự gắn kết đội nhóm). Tác giả đưa ra cái nhìn cân bằng, không ủng hộ tuyệt đối cũng không phủ nhận → chỉ có phương án 0 phản ánh đúng quan điểm này.'
  }
];
