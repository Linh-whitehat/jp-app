// N5 placement: 6 questions (2 kanji, 2 vocab, 1 grammar, 1 reading)
window.PLACEMENT_N5 = [
  {
    id: 'p_n5_01',
    level: 'N5',
    type: 'kanji',
    prompt: '「学校」 đọc như thế nào?',
    options: ['がっこう', 'だいがく', 'せんせい', 'がくせい'],
    answer: 0,
    explanation: '「学校」(trường học) đọc là がっこう (gakkou). 「学」đọc がく, 「校」đọc こう — không đọc theo âm On/Nhật Bản nguyên thuỷ mà theo âm kun-reading gắn liền N5.'
  },
  {
    id: 'p_n5_02',
    level: 'N5',
    type: 'vocab',
    prompt: '「みず」 nghĩa là gì?',
    options: ['nước', 'lửa', 'đất', 'gió'],
    answer: 0,
    explanation: '「みず」 là hiragana của kanji 水, nghĩa là "nước". Từ vựng N5 cơ bản xuất hiện trong みずのみ, みずうみ…'
  },
  {
    id: 'p_n5_03',
    level: 'N5',
    type: 'grammar',
    prompt: 'わたし＿＿がくせいです。',
    options: ['は', 'が', 'を', 'に'],
    answer: 0,
    explanation: 'Trợ từ chủ đề 「は」 đánh dấu "tôi" là chủ ngữ/chủ đề; cấu trúc N5 cốt lõi XはYです. 「が」nhấn mạnh chủ ngữ, 「を」tân ngữ, 「に」thời gian/nơi chốn — đều không hợp ở đây.'
  },
  {
    id: 'p_n5_04',
    level: 'N5',
    type: 'reading',
    prompt: 'Câu dưới đây có nghĩa là gì?',
    passage: 'まいにち ほんを よみます。',
    options: ['Mỗi ngày tôi đọc sách.', 'Mỗi ngày tôi viết sách.', 'Hôm nay tôi đọc sách.', 'Mỗi ngày tôi mua sách.'],
    answer: 0,
    explanation: 'まいにち (mỗi ngày) + ほん (sách) + を (trợ từ tân ngữ) + よみます (đọc-lịch sự). Verb 「読む」 chia thể lịch sự ます thành よみます.'
  },
  {
    id: 'p_n5_05',
    level: 'N5',
    type: 'kanji',
    prompt: '「やま」 viết bằng kanji là gì?',
    options: ['山', '川', '木', '火'],
    answer: 0,
    explanation: '「やま」 là cách đọc của kanji 山 (núi). 「川」đọc かわ (sông), 「木」đọc き (cây), 「火」đọc ひ (lửa) — đều không khớp âm やま.'
  },
  {
    id: 'p_n5_06',
    level: 'N5',
    type: 'vocab',
    prompt: '「おおきい」 nghĩa là gì?',
    options: ['lớn / to', 'nhỏ / bé', 'mới', 'cũ'],
    answer: 0,
    explanation: '「おおきい」 là tính từ đuôi い (i-adjective) nghĩa là "lớn / to". Phủ định: おおきくない. Đối của nó là 「ちいさい」(nhỏ).'
  }
];
