/**
 * i18n Module - Internationalization for Japanese Learning App
 * Supports: Vietnamese (vi), English (en), Chinese (zh), Japanese (ja)
 */
(function() {
    'use strict';

    window.I18N_LANGS = {
        vi: 'Tiếng Việt',
        en: 'English',
        zh: '中文',
        ja: '日本語'
    };

    var dictionary = {
        'Học tiếng Nhật - Japanese Learning': {
            vi: 'Học tiếng Nhật - Japanese Learning',
            en: 'Learn Japanese - Japanese Learning',
            zh: '学习日语 - Japanese Learning',
            ja: '日本語を学ぶ - Japanese Learning'
        },
        'Học tiếng Nhật': {
            vi: 'Học tiếng Nhật',
            en: 'Learn Japanese',
            zh: '学习日语',
            ja: '日本語を学ぶ'
        },
        'Trang chủ': {
            vi: 'Trang chủ',
            en: 'Home',
            zh: '首页',
            ja: 'ホーム'
        },
        'Bảng chữ cái': {
            vi: 'Bảng chữ cái',
            en: 'Alphabet',
            zh: '字母表',
            ja: 'かな表'
        },
        'Kanji': {
            vi: 'Kanji',
            en: 'Kanji',
            zh: '汉字',
            ja: '漢字'
        },
        'Ngữ pháp': {
            vi: 'Ngữ pháp',
            en: 'Grammar',
            zh: '语法',
            ja: '文法'
        },
        'Luyện tập': {
            vi: 'Luyện tập',
            en: 'Practice',
            zh: '练习',
            ja: '練習'
        },
        'Từ vựng': {
            vi: 'Từ vựng',
            en: 'Vocabulary',
            zh: '词汇',
            ja: '単語'
        },
        'Quiz': {
            vi: 'Quiz',
            en: 'Quiz',
            zh: '测验',
            ja: 'クイズ'
        },
        'Test trình độ': {
            vi: 'Test trình độ',
            en: 'Placement Test',
            zh: '水平测试',
            ja: 'レベル診断'
        },
        'Trò chơi': {
            vi: 'Trò chơi',
            en: 'Games',
            zh: '游戏',
            ja: 'ゲーム'
        },
        'Bắt đầu hành trình học tiếng Nhật của bạn với hiragana, katakana và từ vựng cơ bản': {
            vi: 'Bắt đầu hành trình học tiếng Nhật của bạn với hiragana, katakana và từ vựng cơ bản',
            en: 'Start your Japanese learning journey with hiragana, katakana and basic vocabulary',
            zh: '开始您的日语学习之旅，学习平假名、片假名和基础词汇',
            ja: 'ひらがな、カタカナ、基本単語から始める日本語学習の旅'
        },
        'Tiến độ Hiragana': {
            vi: 'Tiến độ Hiragana',
            en: 'Hiragana Progress',
            zh: '平假名进度',
            ja: 'ひらがなの進捗'
        },
        'Tiến độ Katakana': {
            vi: 'Tiến độ Katakana',
            en: 'Katakana Progress',
            zh: '片假名进度',
            ja: 'カタカナの進捗'
        },
        'Từ vựng đã thuộc': {
            vi: 'Từ vựng đã thuộc',
            en: 'Vocabulary Mastered',
            zh: '已掌握词汇',
            ja: 'マスターした単語'
        },
        'Kanji đã học': {
            vi: 'Kanji đã học',
            en: 'Kanji Learned',
            zh: '已学汉字',
            ja: '学習した漢字'
        },
        'Ngữ pháp đã học': {
            vi: 'Ngữ pháp đã học',
            en: 'Grammar Learned',
            zh: '已学语法',
            ja: '学習した文法'
        },
        'Cơ bản': {
            vi: 'Cơ bản',
            en: 'Basic',
            zh: '基础',
            ja: '基本'
        },
        'Dakuten & Handakuten': {
            vi: 'Dakuten & Handakuten',
            en: 'Dakuten & Handakuten',
            zh: '浊音半浊音',
            ja: '濁点・半濁点'
        },
        'Âm ghép (yōon)': {
            vi: 'Âm ghép (yōon)',
            en: 'Compound sounds (yōon)',
            zh: '拗音',
            ja: '拗音 (ようおん)'
        },
        'Điểm cao nhất': {
            vi: 'Điểm cao nhất',
            en: 'High Scores',
            zh: '最高分',
            ja: 'ハイスコア'
        },
        'Chưa có kỷ lục': {
            vi: 'Chưa có kỷ lục',
            en: 'No record yet',
            zh: '暂无记录',
            ja: '記録なし'
        },
        'Bắt đầu học': {
            vi: 'Bắt đầu học',
            en: 'Start learning',
            zh: '开始学习',
            ja: '学習を始める'
        },
        'Học kana →': {
            vi: 'Học kana →',
            en: 'Learn kana →',
            zh: '学习假名 →',
            ja: 'カナを学ぶ →'
        },
        'Học kanji →': {
            vi: 'Học kanji →',
            en: 'Learn kanji →',
            zh: '学习汉字 →',
            ja: '漢字を学ぶ →'
        },
        'Học ngữ pháp →': {
            vi: 'Học ngữ pháp →',
            en: 'Learn grammar →',
            zh: '学习语法 →',
            ja: '文法を学ぶ →'
        },
        'Học từ vựng →': {
            vi: 'Học từ vựng →',
            en: 'Learn vocabulary →',
            zh: '学习词汇 →',
            ja: '単語を学ぶ →'
        },
        'Làm quiz →': {
            vi: 'Làm quiz →',
            en: 'Take quiz →',
            zh: '参加测验 →',
            ja: 'クイズを受ける →'
        },
        'Học tiếng Nhật mỗi ngày · 日本語を勉強しましょう': {
            vi: 'Học tiếng Nhật mỗi ngày · 日本語を勉強しましょう',
            en: 'Learn Japanese every day · 日本語を勉強しましょう',
            zh: '每天学习日语 · 日本語を勉強しましょう',
            ja: '毎日日本語を勉強 · 日本語を勉強しましょう'
        },
        'Đăng nhập': {
            vi: 'Đăng nhập',
            en: 'Sign in',
            zh: '登录',
            ja: 'サインイン'
        },
        'Đăng xuất': {
            vi: 'Đăng xuất',
            en: 'Sign out',
            zh: '退出',
            ja: 'サインアウト'
        },
        'Đăng nhập để đồng bộ tiến độ': {
            vi: 'Đăng nhập để đồng bộ tiến độ',
            en: 'Sign in to sync progress',
            zh: '登录以同步进度',
            ja: '進捗を同期するためにサインイン'
        },
        'Google': {
            vi: 'Google',
            en: 'Google',
            zh: 'Google',
            ja: 'Google'
        },
        'Email': {
            vi: 'Email',
            en: 'Email',
            zh: '邮箱',
            ja: 'メール'
        },
        'hoặc': {
            vi: 'hoặc',
            en: 'or',
            zh: '或',
            ja: 'または'
        },
        'Đăng nhập bằng Google': {
            vi: 'Đăng nhập bằng Google',
            en: 'Sign in with Google',
            zh: '使用 Google 登录',
            ja: 'Google でサインイン'
        },
        'Mật khẩu': {
            vi: 'Mật khẩu',
            en: 'Password',
            zh: '密码',
            ja: 'パスワード'
        },
        'Nhập mật khẩu': {
            vi: 'Nhập mật khẩu',
            en: 'Enter password',
            zh: '输入密码',
            ja: 'パスワードを入力'
        },
        'Đăng ký': {
            vi: 'Đăng ký',
            en: 'Sign up',
            zh: '注册',
            ja: '登録'
        },
        'Đóng': {
            vi: 'Đóng',
            en: 'Close',
            zh: '关闭',
            ja: '閉じる'
        },
        'Kana: {0}/10': {
            vi: 'Kana: {0}/10',
            en: 'Kana: {0}/10',
            zh: '假名：{0}/10',
            ja: 'カナ：{0}/10'
        },
        'Từ vựng N5: {0}/10': {
            vi: 'Từ vựng N5: {0}/10',
            en: 'Vocabulary N5: {0}/10',
            zh: '词汇 N5: {0}/10',
            ja: '単語 N5: {0}/10'
        },
        'Từ vựng N4: {0}/10': {
            vi: 'Từ vựng N4: {0}/10',
            en: 'Vocabulary N4: {0}/10',
            zh: '词汇 N4: {0}/10',
            ja: '単語 N4: {0}/10'
        },
        'Từ vựng N3: {0}/10': {
            vi: 'Từ vựng N3: {0}/10',
            en: 'Vocabulary N3: {0}/10',
            zh: '词汇 N3: {0}/10',
            ja: '単語 N3: {0}/10'
        },
        'Từ vựng N2: {0}/10': {
            vi: 'Từ vựng N2: {0}/10',
            en: 'Vocabulary N2: {0}/10',
            zh: '词汇 N2: {0}/10',
            ja: '単語 N2: {0}/10'
        },
        'Từ vựng N1: {0}/10': {
            vi: 'Từ vựng N1: {0}/10',
            en: 'Vocabulary N1: {0}/10',
            zh: '词汇 N1: {0}/10',
            ja: '単語 N1: {0}/10'
        },
        'Tổng hợp: {0}/10': {
            vi: 'Tổng hợp: {0}/10',
            en: 'Mixed: {0}/10',
            zh: '综合：{0}/10',
            ja: '総合：{0}/10'
        },
        'Kanji N5: {0}/10': {
            vi: 'Kanji N5: {0}/10',
            en: 'Kanji N5: {0}/10',
            zh: '汉字 N5: {0}/10',
            ja: '漢字 N5: {0}/10'
        },
        'Kanji N4: {0}/10': {
            vi: 'Kanji N4: {0}/10',
            en: 'Kanji N4: {0}/10',
            zh: '汉字 N4: {0}/10',
            ja: '漢字 N4: {0}/10'
        },
        'Kanji N3: {0}/10': {
            vi: 'Kanji N3: {0}/10',
            en: 'Kanji N3: {0}/10',
            zh: '汉字 N3: {0}/10',
            ja: '漢字 N3: {0}/10'
        },
        'Kanji N2: {0}/10': {
            vi: 'Kanji N2: {0}/10',
            en: 'Kanji N2: {0}/10',
            zh: '汉字 N2: {0}/10',
            ja: '漢字 N2: {0}/10'
        },
        'Kanji N1: {0}/10': {
            vi: 'Kanji N1: {0}/10',
            en: 'Kanji N1: {0}/10',
            zh: '汉字 N1: {0}/10',
            ja: '漢字 N1: {0}/10'
        },
        'Ngữ pháp N5: {0}/10': {
            vi: 'Ngữ pháp N5: {0}/10',
            en: 'Grammar N5: {0}/10',
            zh: '语法 N5: {0}/10',
            ja: '文法 N5: {0}/10'
        },
        'Ngữ pháp N4: {0}/10': {
            vi: 'Ngữ pháp N4: {0}/10',
            en: 'Grammar N4: {0}/10',
            zh: '语法 N4: {0}/10',
            ja: '文法 N4: {0}/10'
        },
        'Ngữ pháp N3: {0}/10': {
            vi: 'Ngữ pháp N3: {0}/10',
            en: 'Grammar N3: {0}/10',
            zh: '语法 N3: {0}/10',
            ja: '文法 N3: {0}/10'
        },
        'Ngữ pháp N2: {0}/10': {
            vi: 'Ngữ pháp N2: {0}/10',
            en: 'Grammar N2: {0}/10',
            zh: '语法 N2: {0}/10',
            ja: '文法 N2: {0}/10'
        },
        'Ngữ pháp N1: {0}/10': {
            vi: 'Ngữ pháp N1: {0}/10',
            en: 'Grammar N1: {0}/10',
            zh: '语法 N1: {0}/10',
            ja: '文法 N1: {0}/10'
        },
        'Đọc hiểu N5: {0}': {
            vi: 'Đọc hiểu N5: {0}',
            en: 'Reading N5: {0}',
            zh: '阅读理解 N5: {0}',
            ja: '読解 N5: {0}'
        },
        'Đọc hiểu N4: {0}': {
            vi: 'Đọc hiểu N4: {0}',
            en: 'Reading N4: {0}',
            zh: '阅读理解 N4: {0}',
            ja: '読解 N4: {0}'
        },
        'Đọc hiểu N3: {0}': {
            vi: 'Đọc hiểu N3: {0}',
            en: 'Reading N3: {0}',
            zh: '阅读理解 N3: {0}',
            ja: '読解 N3: {0}'
        },
        'Đọc hiểu N2: {0}': {
            vi: 'Đọc hiểu N2: {0}',
            en: 'Reading N2: {0}',
            zh: '阅读理解 N2: {0}',
            ja: '読解 N2: {0}'
        },
        'Đọc hiểu N1: {0}': {
            vi: 'Đọc hiểu N1: {0}',
            en: 'Reading N1: {0}',
            zh: '阅读理解 N1: {0}',
            ja: '読解 N1: {0}'
        },
        'Nghe hiểu N5: {0}': {
            vi: 'Nghe hiểu N5: {0}',
            en: 'Listening N5: {0}',
            zh: '听力理解 N5: {0}',
            ja: '聴解 N5: {0}'
        },
        'Nghe hiểu N4: {0}': {
            vi: 'Nghe hiểu N4: {0}',
            en: 'Listening N4: {0}',
            zh: '听力理解 N4: {0}',
            ja: '聴解 N4: {0}'
        },
        'Nghe hiểu N3: {0}': {
            vi: 'Nghe hiểu N3: {0}',
            en: 'Listening N3: {0}',
            zh: '听力理解 N3: {0}',
            ja: '聴解 N3: {0}'
        },
        'Nghe hiểu N2: {0}': {
            vi: 'Nghe hiểu N2: {0}',
            en: 'Listening N2: {0}',
            zh: '听力理解 N2: {0}',
            ja: '聴解 N2: {0}'
        },
        'Nghe hiểu N1: {0}': {
            vi: 'Nghe hiểu N1: {0}',
            en: 'Listening N1: {0}',
            zh: '听力理解 N1: {0}',
            ja: '聴解 N1: {0}'
        },
        'Hoàn thành một lượt quiz để lưu kỷ lục.': {
            vi: 'Hoàn thành một lượt quiz để lưu kỷ lục.',
            en: 'Complete a quiz round to save your record.',
            zh: '完成一轮测验以保存记录。',
            ja: 'クイズを 1 回完了して記録を保存します。'
        },
        'Bảng chữ': {
            vi: 'Bảng chữ',
            en: 'Character Table',
            zh: '字符表',
            ja: '文字表'
        },
        'Tập viết': {
            vi: 'Tập viết',
            en: 'Writing Practice',
            zh: '书写练习',
            ja: '書き練習'
        },
        'Tất cả': {
            vi: 'Tất cả',
            en: 'All',
            zh: '全部',
            ja: 'すべて'
        },
        'Chưa học': {
            vi: 'Chưa học',
            en: 'Unlearned',
            zh: '未学习',
            ja: '未学習'
        },
        'Đã học': {
            vi: 'Đã học',
            en: 'Learned',
            zh: '已学习',
            ja: '学習済み'
        },
        'Cơ bản': {
            vi: 'Cơ bản',
            en: 'Basic',
            zh: '基础',
            ja: '基本'
        },
        'Âm ghép (yōon)': {
            vi: 'Âm ghép (yōon)',
            en: 'Compound sounds (yōon)',
            zh: '拗音',
            ja: '拗音 (ようおん)'
        },
        'Chưa có dữ liệu cho phần này.': {
            vi: 'Chưa có dữ liệu cho phần này.',
            en: 'No data available for this section.',
            zh: '此部分暂无数据。',
            ja: 'このセクションのデータはありません。'
        },
        'Bạn đã vẽ: 0/{0} nét': {
            vi: 'Bạn đã vẽ: 0/{0} nét',
            en: 'You have drawn: 0/{0} strokes',
            zh: '已绘制：0/{0} 画',
            ja: '描画済み：0/{0} 画'
        },
        'Bạn đã vẽ: {0}/{1} nét': {
            vi: 'Bạn đã vẽ: {0}/{1} nét',
            en: 'You have drawn: {0}/{1} strokes',
            zh: '已绘制：{0}/{1} 画',
            ja: '描画済み：{0}/{1} 画'
        },
        'Đã học ✓': {
            vi: 'Đã học ✓',
            en: 'Learned ✓',
            zh: '已学习 ✓',
            ja: '学習済み ✓'
        },
        '✓ Đã tô xong {0} ({1} nét) — {2}': {
            vi: '✓ Đã tô xong {0} ({1} nét) — {2}',
            en: '✓ Finished tracing {0} ({1} strokes) — {2}',
            zh: '✓ 完成描摹 {0} ({1} 画) — {2}',
            ja: '✓ {0} のなぞり完了 ({1} 画) — {2}'
        },
        'Tập lại': {
            vi: 'Tập lại',
            en: 'Retry',
            zh: '重试',
            ja: 'リトライ'
        },
        'Chữ tiếp theo →': {
            vi: 'Chữ tiếp theo →',
            en: 'Next character →',
            zh: '下一个字符 →',
            ja: '次の文字 →'
        },
        'Xóa': {
            vi: 'Xóa',
            en: 'Clear',
            zh: '清除',
            ja: 'クリア'
        },
        'Ẩn mẫu': {
            vi: 'Ẩn mẫu',
            en: 'Hide guide',
            zh: '隐藏模板',
            ja: 'ガイドを非表示'
        },
        'Hiện mẫu': {
            vi: 'Hiện mẫu',
            en: 'Show guide',
            zh: '显示模板',
            ja: 'ガイドを表示'
        },
        'Xem thứ tự nét': {
            vi: 'Xem thứ tự nét',
            en: 'View stroke order',
            zh: '查看笔顺',
            ja: '筆順を表示'
        },
        'Xong ✓': {
            vi: 'Xong ✓',
            en: 'Done ✓',
            zh: '完成 ✓',
            ja: '完了 ✓'
        },
        'Đánh dấu đã học': {
            vi: 'Đánh dấu đã học',
            en: 'Mark as learned',
            zh: '标记为已学习',
            ja: '学習済みにマーク'
        },
        'Bỏ đánh dấu đã học': {
            vi: 'Bỏ đánh dấu đã học',
            en: 'Unmark as learned',
            zh: '取消标记为已学习',
            ja: '学習済みのマークを解除'
        },
        '{0}/{1} đã học': {
            vi: '{0}/{1} đã học',
            en: '{0}/{1} learned',
            zh: '{0}/{1} 已学习',
            ja: '{0}/{1} 学習済み'
        },
        'Nhấn vào thẻ để lật · Phím Space / ← → để điều hướng': {
            vi: 'Nhấn vào thẻ để lật · Phím Space / ← → để điều hướng',
            en: 'Click card to flip · Space / ← → to navigate',
            zh: '点击卡片翻转 · 空格键 / ← → 导航',
            ja: 'カードをクリックして反転 · スペース / ← → で移動'
        },
        'Trước': {
            vi: 'Trước',
            en: 'Previous',
            zh: '上一个',
            ja: '前へ'
        },
        'Sau': {
            vi: 'Sau',
            en: 'Next',
            zh: '下一个',
            ja: '次へ'
        },
        'Xáo trộn': {
            vi: 'Xáo trộn',
            en: 'Shuffle',
            zh: '洗牌',
            ja: 'シャッフル'
        },
        '✓ Đã thuộc': {
            vi: '✓ Đã thuộc',
            en: '✓ Mastered',
            zh: '✓ 已掌握',
            ja: '✓ マスター'
        },
        'Đã thuộc': {
            vi: 'Đã thuộc',
            en: 'Mastered',
            zh: '已掌握',
            ja: 'マスター'
        },
        'Không có từ vựng trong chủ đề này.': {
            vi: 'Không có từ vựng trong chủ đề này.',
            en: 'No vocabulary in this theme.',
            zh: '此主题下没有词汇。',
            ja: 'このテーマに単語はありません。'
        },
        'Phát âm': {
            vi: 'Phát âm',
            en: 'Pronounce',
            zh: '发音',
            ja: '発音'
        },
        'đã thuộc': {
            vi: 'đã thuộc',
            en: 'mastered',
            zh: '已掌握',
            ja: 'マスター'
        },
        'từ': {
            vi: 'từ',
            en: 'words',
            zh: '词',
            ja: '単語'
        },
        'Tìm kanji hoặc nghĩa...': {
            vi: 'Tìm kanji hoặc nghĩa...',
            en: 'Search kanji or meaning...',
            zh: '搜索汉字或含义...',
            ja: '漢字または意味を検索...'
        },
        'Không tìm thấy kết quả.': {
            vi: 'Không tìm thấy kết quả.',
            en: 'No results found.',
            zh: '未找到结果。',
            ja: '結果が見つかりません。'
        },
        'Chưa có dữ liệu kanji cho cấp này.': {
            vi: 'Chưa có dữ liệu kanji cho cấp này.',
            en: 'No kanji data for this level.',
            zh: '此级别没有汉字数据。',
            ja: 'このレベルの漢字データはありません。'
        },
        'Chưa có kanji nào.': {
            vi: 'Chưa có kanji nào.',
            en: 'No kanji yet.',
            zh: '还没有汉字。',
            ja: '漢字はまだありません。'
        },
        'Tìm mẫu ngữ pháp hoặc nghĩa...': {
            vi: 'Tìm mẫu ngữ pháp hoặc nghĩa...',
            en: 'Search grammar pattern or meaning...',
            zh: '搜索语法模式或含义...',
            ja: '文法パターンまたは意味を検索...'
        },
        'Không tìm thấy mẫu phù hợp.': {
            vi: 'Không tìm thấy mẫu phù hợp.',
            en: 'No matching pattern found.',
            zh: '未找到匹配的模式。',
            ja: '一致するパターンが見つかりません。'
        },
        'Cấu trúc:': {
            vi: 'Cấu trúc:',
            en: 'Structure:',
            zh: '结构:',
            ja: '構造:'
        },
        'Giải thích:': {
            vi: 'Giải thích:',
            en: 'Explanation:',
            zh: '解释:',
            ja: '説明:'
        },
        'Ví dụ:': {
            vi: 'Ví dụ:',
            en: 'Examples:',
            zh: '例子:',
            ja: '例文:'
        },
        'Bỏ đánh dấu': {
            vi: 'Bỏ đánh dấu',
            en: 'Unmark',
            zh: '取消标记',
            ja: 'マーク解除'
        },
        'Nhật → Romaji': {
            vi: 'Nhật → Romaji',
            en: 'Japanese → Romaji',
            zh: '日语 → 罗马字',
            ja: '日本語 → ローマ字'
        },
        'Nhật → Việt': {
            vi: 'Nhật → Việt',
            en: 'Japanese → Vietnamese',
            zh: '日语 → 越南语',
            ja: '日本語 → ベトナム語'
        },
        'Nhật → Nghĩa': {
            vi: 'Nhật → Nghĩa',
            en: 'Japanese → Meaning',
            zh: '日语 → 含义',
            ja: '日本語 → 意味'
        },
        'Mẫu câu → Nghĩa': {
            vi: 'Mẫu câu → Nghĩa',
            en: 'Pattern → Meaning',
            zh: '句型 → 含义',
            ja: '文型 → 意味'
        },
        'Kana + Từ vựng': {
            vi: 'Kana + Từ vựng',
            en: 'Kana + Vocabulary',
            zh: '假名 + 词汇',
            ja: 'カナ + 単語'
        },
        'Câu {0}/{1}': {
            vi: 'Câu {0}/{1}',
            en: 'Question {0}/{1}',
            zh: '问题 {0}/{1}',
            ja: '問題 {0}/{1}'
        },
        'Kana → Romaji': {
            vi: 'Kana → Romaji',
            en: 'Kana → Romaji',
            zh: '假名 → 罗马字',
            ja: 'カナ → ローマ字'
        },
        'Kanji → Nghĩa': {
            vi: 'Kanji → Nghĩa',
            en: 'Kanji → Meaning',
            zh: '汉字 → 含义',
            ja: '漢字 → 意味'
        },
        'Ngữ pháp → Nghĩa': {
            vi: 'Ngữ pháp → Nghĩa',
            en: 'Grammar → Meaning',
            zh: '语法 → 含义',
            ja: '文法 → 意味'
        },
        'Câu tiếp theo →': {
            vi: 'Câu tiếp theo →',
            en: 'Next question →',
            zh: '下一题 →',
            ja: '次の問題 →'
        },
        'Từ vựng {0}': {
            vi: 'Từ vựng {0}',
            en: 'Vocabulary {0}',
            zh: '词汇 {0}',
            ja: '単語 {0}'
        },
        'Kanji {0}': {
            vi: 'Kanji {0}',
            en: 'Kanji {0}',
            zh: '汉字 {0}',
            ja: '漢字 {0}'
        },
        'Ngữ pháp {0}': {
            vi: 'Ngữ pháp {0}',
            en: 'Grammar {0}',
            zh: '语法 {0}',
            ja: '文法 {0}'
        },
        'Xem lại bài làm': {
            vi: 'Xem lại bài làm',
            en: 'Review answers',
            zh: '查看答案',
            ja: '答えを見直す'
        },
        '✓ Đúng': {
            vi: '✓ Đúng',
            en: '✓ Correct',
            zh: '✓ 正确',
            ja: '✓ 正解'
        },
        '✗ Sai': {
            vi: '✗ Sai',
            en: '✗ Wrong',
            zh: '✗ 错误',
            ja: '✗ 不正解'
        },
        'Bạn chọn: {0}': {
            vi: 'Bạn chọn: {0}',
            en: 'You selected: {0}',
            zh: '你选择了：{0}',
            ja: '選択：{0}'
        },
        'Đáp án đúng: {0}': {
            vi: 'Đáp án đúng: {0}',
            en: 'Correct answer: {0}',
            zh: '正确答案：{0}',
            ja: '正解：{0}'
        },
        'Kỷ lục của bạn ({0}): {1}/10': {
            vi: 'Kỷ lục của bạn ({0}): {1}/10',
            en: 'Your record ({0}): {1}/10',
            zh: '你的记录 ({0}): {1}/10',
            ja: 'あなたの記録 ({0}): {1}/10'
        },
        'Làm lại': {
            vi: 'Làm lại',
            en: 'Retry',
            zh: '重试',
            ja: 'リトライ'
        },
        'Về trang chủ': {
            vi: 'Về trang chủ',
            en: 'Back to home',
            zh: '返回首页',
            ja: 'ホームに戻る'
        },
        'Chữ ghép — tô theo mẫu': {
            vi: 'Chữ ghép — tô theo mẫu',
            en: 'Compound character — trace the sample',
            zh: '组合字 — 照描范例',
            ja: '組み合わせ文字 — 見本をなぞる'
        },
        'Chưa có dữ liệu cho cấp này.': {
            vi: 'Chưa có dữ liệu cho cấp này.',
            en: 'No data for this level.',
            zh: '该级别暂无数据。',
            ja: 'このレベルのデータはありません。'
        },
        'đã học': {
            vi: 'đã học',
            en: 'learned',
            zh: '已学',
            ja: '学習済み'
        },
        'Kana': {
            vi: 'Kana',
            en: 'Kana',
            zh: '假名',
            ja: 'かな'
        },
        'Tổng hợp': {
            vi: 'Tổng hợp',
            en: 'Mixed',
            zh: '综合',
            ja: '総合'
        },
        'Đọc hiểu': {
            vi: 'Đọc hiểu',
            en: 'Reading',
            zh: '阅读理解',
            ja: '読解'
        },
        'Nghe hiểu': {
            vi: 'Nghe hiểu',
            en: 'Listening',
            zh: '听力理解',
            ja: '聴解'
        },
        'Đặt câu': {
            vi: 'Đặt câu',
            en: 'Sentence building',
            zh: '造句',
            ja: '文作り'
        },
        'Hội thoại': {
            vi: 'Hội thoại',
            en: 'Conversation',
            zh: '会话',
            ja: '会話'
        },
        'Luyện đề': {
            vi: 'Luyện đề',
            en: 'Mock exam',
            zh: '模拟考',
            ja: '模擬試験'
        },
        'Tốt nhất: {0}/{1} câu đúng': {
            vi: 'Tốt nhất: {0}/{1} câu đúng',
            en: 'Best: {0}/{1} correct',
            zh: '最佳：{0}/{1} 正确',
            ja: 'ベスト：{0}/{1} 正解'
        },
        'Chưa có kết quả': {
            vi: 'Chưa có kết quả',
            en: 'No result yet',
            zh: '暂无结果',
            ja: '結果なし'
        },
        'Đã làm đúng {0}/{1} bài': {
            vi: 'Đã làm đúng {0}/{1} bài',
            en: 'Correctly answered {0}/{1}',
            zh: '已正确回答 {0}/{1}',
            ja: '{0}/{1} 正解'
        },
        'Đã hoàn thành {0}/{1} bài': {
            vi: 'Đã hoàn thành {0}/{1} bài',
            en: 'Completed {0}/{1}',
            zh: '已完成 {0}/{1}',
            ja: '{0}/{1} 完了'
        },
        'Kỷ lục: {0}/{1}': {
            vi: 'Kỷ lục: {0}/{1}',
            en: 'Record: {0}/{1}',
            zh: '记录：{0}/{1}',
            ja: '記録：{0}/{1}'
        },
        'câu hỏi': {
            vi: 'câu hỏi',
            en: 'questions',
            zh: '问题',
            ja: '問題'
        },
        'Chi tiết →': {
            vi: 'Chi tiết →',
            en: 'Details →',
            zh: '详情 →',
            ja: '詳細 →'
        },
        'Không tìm thấy bài đọc.': {
            vi: 'Không tìm thấy bài đọc.',
            en: 'Reading passage not found.',
            zh: '未找到阅读文章。',
            ja: '読解文章が見つかりません。'
        },
        'Danh sách': {
            vi: 'Danh sách',
            en: 'List',
            zh: '列表',
            ja: 'リスト'
        },
        'Câu {0}': {
            vi: 'Câu {0}',
            en: 'Question {0}',
            zh: '问题 {0}',
            ja: '問題 {0}'
        },
        'Ẩn kana': {
            vi: 'Ẩn kana',
            en: 'Hide kana',
            zh: '隐藏假名',
            ja: '仮名を隠す'
        },
        'Hiện kana': {
            vi: 'Hiện kana',
            en: 'Show kana',
            zh: '显示假名',
            ja: '仮名を表示'
        },
        'Ẩn bản dịch': {
            vi: 'Ẩn bản dịch',
            en: 'Hide translation',
            zh: '隐藏翻译',
            ja: '翻訳を隠す'
        },
        'Hiện bản dịch': {
            vi: 'Hiện bản dịch',
            en: 'Show translation',
            zh: '显示翻译',
            ja: '翻訳を表示'
        },
        '✓ Đúng': {
            vi: '✓ Đúng',
            en: '✓ Correct',
            zh: '✓ 正确',
            ja: '✓ 正解'
        },
        '✗ Sai': {
            vi: '✗ Sai',
            en: '✗ Wrong',
            zh: '✗ 错误',
            ja: '✗ 不正解'
        },
        'Đáp án: {0}': {
            vi: 'Đáp án: {0}',
            en: 'Answer: {0}',
            zh: '答案：{0}',
            ja: '答え：{0}'
        },
        'Nộp bài': {
            vi: 'Nộp bài',
            en: 'Submit',
            zh: '提交',
            ja: '提出'
        },
        'Làm lại': {
            vi: 'Làm lại',
            en: 'Retry',
            zh: '重试',
            ja: 'リトライ'
        },
        'Quay lại danh sách': {
            vi: 'Quay lại danh sách',
            en: 'Back to list',
            zh: '返回列表',
            ja: 'リストに戻る'
        },
        'Bài nghe {0}': {
            vi: 'Bài nghe {0}',
            en: 'Listening {0}',
            zh: '听力 {0}',
            ja: '聴解 {0}'
        },
        'Nghe →': {
            vi: 'Nghe →',
            en: 'Listen →',
            zh: '听 →',
            ja: '聴く →'
        },
        'Không tìm thấy bài nghe.': {
            vi: 'Không tìm thấy bài nghe.',
            en: 'Listening item not found.',
            zh: '未找到听力项目。',
            ja: '聴解項目が見つかりません。'
        },
        'Nghe': {
            vi: 'Nghe',
            en: 'Listen',
            zh: '听',
            ja: '聴く'
        },
        'Trình duyệt không hỗ trợ phát âm.': {
            vi: 'Trình duyệt không hỗ trợ phát âm.',
            en: 'Browser does not support speech synthesis.',
            zh: '浏览器不支持语音合成。',
            ja: 'ブラウザが音声合成に対応していません。'
        },
        'Câu hỏi': {
            vi: 'Câu hỏi',
            en: 'Question',
            zh: '问题',
            ja: '問題'
        },
        'Nội dung:': {
            vi: 'Nội dung:',
            en: 'Content:',
            zh: '内容:',
            ja: '内容:'
        },
        'Nghe lại': {
            vi: 'Nghe lại',
            en: 'Replay',
            zh: '重听',
            ja: '再生'
        },
        'Hướng dẫn nhanh: đặt câu & ghép câu': {
            vi: 'Hướng dẫn nhanh: đặt câu & ghép câu',
            en: 'Quick guide: sentence building & combining',
            zh: '快速指南：造句与合并句子',
            ja: 'クイックガイド：文作り・文結合'
        },
        'Sắp xếp câu': {
            vi: 'Sắp xếp câu',
            en: 'Sentence ordering',
            zh: '句子排序',
            ja: '文並べ'
        },
        'Ghép câu': {
            vi: 'Ghép câu',
            en: 'Sentence combining',
            zh: '合并句子',
            ja: '文結合'
        },
        'Giao tiếp': {
            vi: 'Giao tiếp',
            en: 'Communication',
            zh: '交流',
            ja: 'コミュニケーション'
        },
        'Làm bài →': {
            vi: 'Làm bài →',
            en: 'Do exercise →',
            zh: '做题 →',
            ja: '問題を解く →'
        },
        'Không tìm thấy bài tập.': {
            vi: 'Không tìm thấy bài tập.',
            en: 'Exercise not found.',
            zh: '未找到练习。',
            ja: '問題が見つかりません。'
        },
        'Tình huống giao tiếp': {
            vi: 'Tình huống giao tiếp',
            en: 'Communication situation',
            zh: '交流场景',
            ja: 'コミュニケーション状況'
        },
        'Nghĩa:': {
            vi: 'Nghĩa:',
            en: 'Meaning:',
            zh: '意思:',
            ja: '意味:'
        },
        'Câu của bạn:': {
            vi: 'Câu của bạn:',
            en: 'Your sentence:',
            zh: '你的句子:',
            ja: 'あなたの文:'
        },
        '(Chưa chọn)': {
            vi: '(Chưa chọn)',
            en: '(Not selected)',
            zh: '（未选择）',
            ja: '（未選択）'
        },
        'Xóa': {
            vi: 'Xóa',
            en: 'Clear',
            zh: '清除',
            ja: 'クリア'
        },
        'Kiểm tra': {
            vi: 'Kiểm tra',
            en: 'Check',
            zh: '检查',
            ja: '確認'
        },
        '✓ Đúng!': {
            vi: '✓ Đúng!',
            en: '✓ Correct!',
            zh: '✓ 正确！',
            ja: '✓ 正解！'
        },
        '✗ Sai': {
            vi: '✗ Sai',
            en: '✗ Wrong',
            zh: '✗ 错误',
            ja: '✗ 不正解'
        },
        'Câu đúng:': {
            vi: 'Câu đúng:',
            en: 'Correct sentence:',
            zh: '正确句子:',
            ja: '正しい文:'
        },
        'Bài tiếp theo →': {
            vi: 'Bài tiếp theo →',
            en: 'Next exercise →',
            zh: '下一题 →',
            ja: '次の問題 →'
        },
        'Câu 1:': {
            vi: 'Câu 1:',
            en: 'Sentence 1:',
            zh: '句子 1:',
            ja: '文 1:'
        },
        'Câu 2:': {
            vi: 'Câu 2:',
            en: 'Sentence 2:',
            zh: '句子 2:',
            ja: '文 2:'
        },
        'Mẫu câu:': {
            vi: 'Mẫu câu:',
            en: 'Pattern:',
            zh: '句型:',
            ja: '文型:'
        },
        'Tình huống:': {
            vi: 'Tình huống:',
            en: 'Situation:',
            zh: '场景:',
            ja: '状況:'
        },
        'Đề thi thử {0}': {
            vi: 'Đề thi thử {0}',
            en: 'Mock exam {0}',
            zh: '模拟考 {0}',
            ja: '模擬試験 {0}'
        },
        '12 câu · 15 phút · gồm 文字・語彙 / 文法 / 読解 / 聴解': {
            vi: '12 câu · 15 phút · gồm 文字・語彙 / 文法 / 読解 / 聴解',
            en: '12 questions · 15 minutes · 文字・語彙 / 文法 / 読解 / 聴解',
            zh: '12 题 · 15 分钟 · 包含 文字・語彙 / 文法 / 読解 / 聴解',
            ja: '12 問 · 15 分 · 文字・語彙 / 文法 / 読解 / 聴解'
        },
        'Bắt đầu làm đề': {
            vi: 'Bắt đầu làm đề',
            en: 'Start exam',
            zh: '开始考试',
            ja: '試験開始'
        },
        'Chiến lược làm bài & mẹo thi JLPT': {
            vi: 'Chiến lược làm bài & mẹo thi JLPT',
            en: 'Exam strategy & JLPT tips',
            zh: '考试策略 & JLPT 技巧',
            ja: '試験戦略 & JLPT コツ'
        },
        '1. Cấu trúc đề & phân bổ thời gian:': {
            vi: '1. Cấu trúc đề & phân bổ thời gian:',
            en: '1. Exam structure & time allocation:',
            zh: '1. 考试结构 & 时间分配:',
            ja: '1. 試験構成 & 時間配分:'
        },
        '文字・語彙 (3–4 phút) · 文法 (3–4 phút) · 読解 (4–5 phút) · 聴解 (2–3 phút).': {
            vi: '文字・語彙 (3–4 phút) · 文法 (3–4 phút) · 読解 (4–5 phút) · 聴解 (2–3 phút).',
            en: '文字・語彙 (3-4 min) · 文法 (3-4 min) · 読解 (4-5 min) · 聴解 (2-3 min).',
            zh: '文字・語彙 (3-4 分钟) · 文法 (3-4 分钟) · 読解 (4-5 分钟) · 聴解 (2-3 分钟).',
            ja: '文字・語彙 (3-4 分) · 文法 (3-4 分) · 読解 (4-5 分) · 聴解 (2-3 分).'
        },
        'Tổng 15 phút cho 12 câu. Không dừng quá lâu ở 1 câu.': {
            vi: 'Tổng 15 phút cho 12 câu. Không dừng quá lâu ở 1 câu.',
            en: 'Total 15 minutes for 12 questions. Do not spend too long on one question.',
            zh: '12 题共 15 分钟。不要在一道题上停留太久。',
            ja: '12 問で 15 分。1 問に長時間かけないこと。'
        },
        '2. Cách xử lý từng dạng:': {
            vi: '2. Cách xử lý từng dạng:',
            en: '2. How to handle each type:',
            zh: '2. 如何处理每种题型:',
            ja: '2. 各問題の対処法:'
        },
        '• Loại trừ đáp án sai trước.': {
            vi: '• Loại trừ đáp án sai trước.',
            en: '• Eliminate wrong answers first.',
            zh: '• 先排除错误答案。',
            ja: '• 誤答を先に除外する。'
        },
        '• Chú ý trợ từ (は，が，を，に，で) và thể động từ.': {
            vi: '• Chú ý trợ từ (は，が，を，に，で) và thể động từ.',
            en: '• Pay attention to particles (は，が，を，に，で) and verb forms.',
            zh: '• 注意助词 (は，が，を，に，で) 和动词形式。',
            ja: '• 助詞 (は，が，を，に，で) と動詞の形に注意。'
        },
        '• Đọc câu hỏi trước khi đọc bài đọc.': {
            vi: '• Đọc câu hỏi trước khi đọc bài đọc.',
            en: '• Read questions before reading passage.',
            zh: '• 先读问题再读文章。',
            ja: '• 文章を読む前に問題を読む。'
        },
        '• Gạch chân keyword (tuy nhiên, vì vậy, nhưng...).': {
            vi: '• Gạch chân keyword (tuy nhiên, vì vậy, nhưng...).',
            en: '• Underline keywords (however, therefore, but...).',
            zh: '• 划出关键词 (但是，因此，不过...)。',
            ja: '• キーワードに下線 (しかし，したがって，だが...).'
        },
        '• Nghe keyword khi audio phát (tên, địa điểm, thời gian, lý do).': {
            vi: '• Nghe keyword khi audio phát (tên, địa điểm, thời gian, lý do).',
            en: '• Listen for keywords in audio (names, places, time, reasons).',
            zh: '• 听音频时注意关键词 (名字，地点，时间，原因)。',
            ja: '• オーディオでキーワードを聴く (名前，場所，時間，理由).'
        },
        '3. Mẹo phòng thi:': {
            vi: '3. Mẹo phòng thi:',
            en: '3. Test-taking tips:',
            zh: '3. 考试技巧:',
            ja: '3. 試験のコツ:'
        },
        '• Đánh dấu câu khó, quay lại sau nếu còn thời gian.': {
            vi: '• Đánh dấu câu khó, quay lại sau nếu còn thời gian.',
            en: '• Mark difficult questions, return later if time permits.',
            zh: '• 标记难题，有时间再回来。',
            ja: '• 難しい問題にマークし，時間があれば後で戻る。'
        },
        '• Kiểm tra lại đáp án trước khi nộp.': {
            vi: '• Kiểm tra lại đáp án trước khi nộp.',
            en: '• Review answers before submitting.',
            zh: '• 提交前复查答案。',
            ja: '• 提出前に答えを見直す。'
        },
        '• Giữ bình tĩnh, hít sâu khi gặp câu khó.': {
            vi: '• Giữ bình tĩnh, hít sâu khi gặp câu khó.',
            en: '• Stay calm, breathe deeply when encountering difficult questions.',
            zh: '• 遇到难题时保持冷静，深呼吸。',
            ja: '• 難しい問題に会っても冷静に，深く息をする。'
        },
        'Không thể tạo đề. Vui lòng chọn cấp khác.': {
            vi: 'Không thể tạo đề. Vui lòng chọn cấp khác.',
            en: 'Cannot generate exam. Please select another level.',
            zh: '无法生成试卷。请选择其他级别。',
            ja: '試験を生成できません。他のレベルを選んでください。'
        },
        'Thoát': {
            vi: 'Thoát',
            en: 'Exit',
            zh: '退出',
            ja: '退出'
        },
        'Thoát sẽ mất bài làm hiện tại. Bạn có chắc?': {
            vi: 'Thoát sẽ mất bài làm hiện tại. Bạn có chắc?',
            en: 'Exiting will lose current work. Are you sure?',
            zh: '退出将丢失当前作答。确定吗？',
            ja: '退出すると現在の作答が失われます。よろしいですか？'
        },
        'Câu tiếp theo →': {
            vi: 'Câu tiếp theo →',
            en: 'Next question →',
            zh: '下一题 →',
            ja: '次の問題 →'
        },
        'Nộp bài': {
            vi: 'Nộp bài',
            en: 'Submit',
            zh: '提交',
            ja: '提出'
        },
        'Cố lên nhé!': {
            vi: 'Cố lên nhé!',
            en: 'Keep it up!',
            zh: '加油！',
            ja: '頑張って！'
        },
        'Đừng bỏ cuộc!': {
            vi: 'Đừng bỏ cuộc!',
            en: 'Do not give up!',
            zh: '不要放弃！',
            ja: 'あきらめないで！'
        },
        'Chi tiết:': {
            vi: 'Chi tiết:',
            en: 'Details:',
            zh: '详情:',
            ja: '詳細:'
        },
        'Ôn tập:': {
            vi: 'Ôn tập:',
            en: 'Review:',
            zh: '复习:',
            ja: '復習:'
        },
        'Bạn: {0}': {
            vi: 'Bạn: {0}',
            en: 'You: {0}',
            zh: '你：{0}',
            ja: 'あなた：{0}'
        },
        '(Bỏ qua)': {
            vi: '(Bỏ qua)',
            en: '(Skipped)',
            zh: '（跳过）',
            ja: '（スキップ）'
        },
        'Làm đề mới': {
            vi: 'Làm đề mới',
            en: 'New exam',
            zh: '新试卷',
            ja: '新しい試験'
        },
        'Quay lại': {
            vi: 'Quay lại',
            en: 'Back',
            zh: '返回',
            ja: '戻る'
        },
        'Đã hoàn thành {0}/{1} đoạn hội thoại': {
            vi: 'Đã hoàn thành {0}/{1} đoạn hội thoại',
            en: 'Completed {0}/{1} dialogues',
            zh: '已完成 {0}/{1} 段对话',
            ja: '{0}/{1} 会話完了'
        },
        'Chưa có dữ liệu cho chủ đề này.': {
            vi: 'Chưa có dữ liệu cho chủ đề này.',
            en: 'No data for this topic.',
            zh: '此主题暂无数据。',
            ja: 'このトピックのデータはありません。'
        },
        'Phát cả bài': {
            vi: 'Phát cả bài',
            en: 'Play all',
            zh: '播放全部',
            ja: '全て再生'
        },
        'Dừng': {
            vi: 'Dừng',
            en: 'Stop',
            zh: '停止',
            ja: '停止'
        },
        'Hiện lời của {0}': {
            vi: 'Hiện lời của {0}',
            en: 'Show {0} lines',
            zh: '显示{0}的台词',
            ja: '{0}のセリフを表示'
        },
        'Ẩn lời của {0}': {
            vi: 'Ẩn lời của {0}',
            en: 'Hide {0} lines',
            zh: '隐藏{0}的台词',
            ja: '{0}のセリフを隠す'
        },
        'Lời của {0} — thử nói theo tình huống': {
            vi: 'Lời của {0} — thử nói according to situation',
            en: '{0} lines — try speaking according to situation',
            zh: '{0} 的台词 — 尝试根据场景说出',
            ja: '{0} のセリフ — 状況に合わせて言ってみる'
        },
        'Luyện phản hồi': {
            vi: 'Luyện phản hồi',
            en: 'Response practice',
            zh: '回应练习',
            ja: '返答練習'
        },
        'Vui lòng chọn đáp án cho tất cả câu hỏi.': {
            vi: 'Vui lòng chọn đáp án cho tất cả câu hỏi.',
            en: 'Please select answers for all questions.',
            zh: '请选择所有问题的答案。',
            ja: 'すべての問題の答えを選んでください。'
        },
        'Điểm: {0}/{1}': {
            vi: 'Điểm: {0}/{1}',
            en: 'Score: {0}/{1}',
            zh: '分数：{0}/{1}',
            ja: '得点：{0}/{1}'
        },
        'Đoạn tiếp theo →': {
            vi: 'Đoạn tiếp theo →',
            en: 'Next dialogue →',
            zh: '下一段 →',
            ja: '次の会話 →'
        },
        'Test trình độ tiếng Nhật': {
            vi: 'Test trình độ tiếng Nhật',
            en: 'Japanese Placement Test',
            zh: '日语水平测试',
            ja: '日本語レベル診断'
        },
        '30 câu trắc nghiệm trải đều N5→N1 (6 câu mỗi cấp), chọn 1 đáp án đúng, không tính giờ, khoảng 10–15 phút.': {
            vi: '30 câu trắc nghiệm trải đều N5→N1 (6 câu mỗi cấp), chọn 1 đáp án đúng, không tính giờ, khoảng 10–15 phút.',
            en: '30 multiple-choice questions across N5→N1 (6 per level), select 1 correct answer, untimed, about 10-15 minutes.',
            zh: '30 道选择题覆盖 N5→N1 (每级 6 题), 选 1 个正确答案，不限时，约 10-15 分钟。',
            ja: 'N5→N1 の 30 択一問題 (各レベル 6 問), 正解を 1 つ選択，時間無制限，約 10-15 分。'
        },
        'Lần trước:': {
            vi: 'Lần trước:',
            en: 'Previous:',
            zh: '上次:',
            ja: '前回:'
        },
        'Bắt đầu test': {
            vi: 'Bắt đầu test',
            en: 'Start test',
            zh: '开始测试',
            ja: 'テスト開始'
        },
        'Chưa có dữ liệu bài test.': {
            vi: 'Chưa có dữ liệu bài test.',
            en: 'No test data available.',
            zh: '暂无测试数据。',
            ja: 'テストデータがありません。'
        },
        'Không tìm thấy câu hỏi.': {
            vi: 'Không tìm thấy câu hỏi.',
            en: 'Question not found.',
            zh: '未找到问题。',
            ja: '問題が見つかりません。'
        },
        'Câu trước': {
            vi: 'Câu trước',
            en: 'Previous question',
            zh: '上一题',
            ja: '前の問題'
        },
        'Tiếp theo →': {
            vi: 'Tiếp theo →',
            en: 'Next →',
            zh: '下一题 →',
            ja: '次へ →'
        },
        'Xem kết quả': {
            vi: 'Xem kết quả',
            en: 'View results',
            zh: '查看结果',
            ja: '結果を見る'
        },
        'Không có kết quả.': {
            vi: 'Không có kết quả.',
            en: 'No results.',
            zh: '无结果。',
            ja: '結果なし。'
        },
        'Trình độ hiện tại của bạn': {
            vi: 'Trình độ hiện tại của bạn',
            en: 'Your current level',
            zh: '你目前的水平',
            ja: 'あなたの現在のレベル'
        },
        'Đúng {0}/30 câu': {
            vi: 'Đúng {0}/30 câu',
            en: 'Correct {0}/30 questions',
            zh: '正确 {0}/30 题',
            ja: '正解 {0}/30 問'
        },
        'Kết quả này chưa có dữ liệu xem lại — hãy làm lại test.': {
            vi: 'Kết quả này chưa có dữ liệu xem lại — hãy làm lại test.',
            en: 'This result has no review data — please retake the test.',
            zh: '此结果无复习数据 — 请重新测试。',
            ja: 'この結果には復習データがありません — 再受験してください。'
        },
        'Xem lại câu sai ({0})': {
            vi: 'Xem lại câu sai ({0})',
            en: 'Review wrong answers ({0})',
            zh: '复习错题 ({0})',
            ja: '誤答を復習 ({0})'
        },
        'Ẩn câu sai': {
            vi: 'Ẩn câu sai',
            en: 'Hide wrong answers',
            zh: '隐藏错题',
            ja: '誤答を隠す'
        },
        'Câu {0} · {1}': {
            vi: 'Câu {0} · {1}',
            en: 'Question {0} · {1}',
            zh: '题 {0} · {1}',
            ja: '問題 {0} · {1}'
        },
        'Bỏ trống': {
            vi: 'Bỏ trống',
            en: 'Blank',
            zh: '空白',
            ja: '空白'
        },
        'Bạn chọn:': {
            vi: 'Bạn chọn:',
            en: 'You selected:',
            zh: '你选择了:',
            ja: '選択:'
        },
        'Đáp án đúng:': {
            vi: 'Đáp án đúng:',
            en: 'Correct answer:',
            zh: '正确答案:',
            ja: '正解:'
        },
        'Bạn trả lời đúng tất cả các câu.': {
            vi: 'Bạn trả lời đúng tất cả các câu.',
            en: 'You answered all questions correctly.',
            zh: '你答对了所有题目。',
            ja: 'すべての問題に正解しました。'
        },
        'Lộ trình học tiếp theo': {
            vi: 'Lộ trình học tiếp theo',
            en: 'Next learning path',
            zh: '后续学习路径',
            ja: '次の学習パス'
        },
        'Bắt đầu từ N5': {
            vi: 'Bắt đầu từ N5',
            en: 'Start from N5',
            zh: '从 N5 开始',
            ja: 'N5 から始める'
        },
        'Tiếp tục N4': {
            vi: 'Tiếp tục N4',
            en: 'Continue N4',
            zh: '继续 N4',
            ja: 'N4 を続ける'
        },
        'Tiếp tục N3': {
            vi: 'Tiếp tục N3',
            en: 'Continue N3',
            zh: '继续 N3',
            ja: 'N3 を続ける'
        },
        'Tiếp tục N2': {
            vi: 'Tiếp tục N2',
            en: 'Continue N2',
            zh: '继续 N2',
            ja: 'N2 を続ける'
        },
        'Tiếp tục N1': {
            vi: 'Tiếp tục N1',
            en: 'Continue N1',
            zh: '继续 N1',
            ja: 'N1 を続ける'
        },
        'Ôn luyện nâng cao N1': {
            vi: 'Ôn luyện nâng cao N1',
            en: 'Advanced N1 practice',
            zh: 'N1 高级练习',
            ja: 'N1 上級練習'
        },
        'Bạn nên bắt đầu từ N5 để xây dựng nền tảng vững chắc.': {
            vi: 'Bạn nên bắt đầu từ N5 để xây dựng nền tảng vững chắc.',
            en: 'You should start from N5 to build a solid foundation.',
            zh: '你应该从 N5 开始建立扎实基础。',
            ja: 'N5 から始めて確固たる基礎を築きましょう。'
        },
        'Chúc mừng! Hãy tiếp tục ôn luyện nâng cao để thành thạo N1.': {
            vi: 'Chúc mừng! Hãy tiếp tục ôn luyện nâng cao để thành thạo N1.',
            en: 'Congratulations! Continue advanced practice to master N1.',
            zh: '恭喜！继续高级练习精通 N1。',
            ja: 'おめでとう！N1 をマスターするために上級練習を続けましょう。'
        },
        'Bạn đã sẵn sàng để học lên cấp độ {0}.': {
            vi: 'Bạn đã sẵn sàng để học lên cấp độ {0}.',
            en: 'You are ready to learn level {0}.',
            zh: '你已准备好学习级别 {0}。',
            ja: 'レベル{0}を学ぶ準備ができました。'
        },
        'Chi tiết từng cấp độ': {
            vi: 'Chi tiết từng cấp độ',
            en: 'Details by level',
            zh: '各级别详情',
            ja: 'レベル別詳細'
        },
        'Bạn đang ở giai đoạn nhập môn — hãy bắt đầu với N5.': {
            vi: 'Bạn đang ở giai đoạn nhập môn — hãy bắt đầu với N5.',
            en: 'You are at beginner stage — start with N5.',
            zh: '你处于入门阶段 — 从 N5 开始。',
            ja: '入門段階です — N5 から始めましょう。'
        },
        'Chúc mừng! Bạn đã nắm vững N5. Hãy tiếp tục với N4.': {
            vi: 'Chúc mừng! Bạn đã nắm vững N5. Hãy tiếp tục với N4.',
            en: 'Congratulations! You have mastered N5. Continue with N4.',
            zh: '恭喜！你已掌握 N5。继续 N4。',
            ja: 'おめでとう！N5 をマスターしました。N4 を続けましょう。'
        },
        'Tốt lắm! Bạn đã hoàn thành N4. Mục tiêu tiếp theo: N3.': {
            vi: 'Tốt lắm! Bạn đã hoàn thành N4. Mục tiêu tiếp theo: N3.',
            en: 'Well done! You have completed N4. Next goal: N3.',
            zh: '很好！你已完成 N4。下一个目标：N3。',
            ja: 'よくできました！N4 を完了しました。次の目標：N3.'
        },
        'Xuất sắc! Bạn đã đạt N3. Hãy thử sức với N2.': {
            vi: 'Xuất sắc! Bạn đã đạt N3. Hãy thử sức với N2.',
            en: 'Excellent! You have reached N3. Try N2.',
            zh: '优秀！你已达到 N3。挑战 N2。',
            ja: '素晴らしい！N3 に到達しました。N2 に挑戦しましょう。'
        },
        'Rất giỏi! Bạn đã chinh phục N2. Cấp độ cao nhất: N1.': {
            vi: 'Rất giỏi! Bạn đã chinh phục N2. Cấp độ cao nhất: N1.',
            en: 'Very good! You have conquered N2. Highest level: N1.',
            zh: '很好！你已征服 N2。最高级别：N1。',
            ja: 'とても良い！N2 を征服しました。最高レベル：N1.'
        },
        'Tuyệt vời! Bạn đã đạt cấp độ cao nhất N1.': {
            vi: 'Tuyệt vời! Bạn đã đạt cấp độ cao nhất N1.',
            en: 'Amazing! You have reached the highest level N1.',
            zh: '太棒了！你已达到最高级别 N1。',
            ja: 'すごい！最高レベル N1 に到達しました。'
        },
        'Nhận xét': {
            vi: 'Nhận xét',
            en: 'Comments',
            zh: '评语',
            ja: 'コメント'
        },
        'Làm lại test': {
            vi: 'Làm lại test',
            en: 'Retake test',
            zh: '重测',
            ja: '再受験'
        },
        'Về trang chủ': {
            vi: 'Về trang chủ',
            en: 'Back to home',
            zh: '返回首页',
            ja: 'ホームに戻る'
        },
        'Ghép thẻ': {
            vi: 'Ghép thẻ',
            en: 'Memory game',
            zh: '配对游戏',
            ja: 'メモリゲーム'
        },
        'Nối từ': {
            vi: 'Nối từ',
            en: 'Matching game',
            zh: '连线游戏',
            ja: 'マッチングゲーム'
        },
        'Lỗi': {
            vi: 'Lỗi',
            en: 'Mistakes',
            zh: '错误',
            ja: 'ミス'
        },
        'Đúng': {
            vi: 'Đúng',
            en: 'Correct',
            zh: '正确',
            ja: '正解'
        },
        'Nhật ↔ Việt': {
            vi: 'Nhật ↔ Việt',
            en: 'Japanese ↔ Vietnamese',
            zh: '日语 ↔ 越南语',
            ja: '日本語 ↔ ベトナム語'
        },
        'Hoàn thành! {0} lỗi': {
            vi: 'Hoàn thành! {0} lỗi',
            en: 'Completed! {0} mistakes',
            zh: '完成！{0} 个错误',
            ja: '完了！{0} ミス'
        },
        'Chơi lại': {
            vi: 'Chơi lại',
            en: 'Play again',
            zh: '再玩',
            ja: 'もう一度'
        },
        'Sắp xếp thành câu: ': {
            vi: 'Sắp xếp thành câu: ',
            en: 'Arrange into sentence: ',
            zh: '排列成句子：',
            ja: '文に並べ替える：'
        },
        'Chạm vào các từ bên dưới để ghép câu': {
            vi: 'Chạm vào các từ bên dưới để ghép câu',
            en: 'Tap words below to build sentence',
            zh: '点击下方单词组成句子',
            ja: '下の単語をタップして文を作る'
        },
        '✓ Chính xác': {
            vi: '✓ Chính xác',
            en: '✓ Correct',
            zh: '✓ 正确',
            ja: '✓ 正解'
        },
        '✗ Chưa đúng': {
            vi: '✗ Chưa đúng',
            en: '✗ Not quite',
            zh: '✗ 不正确',
            ja: '✗ 不正解'
        },
        'Sắp xếp từ thành câu': {
            vi: 'Sắp xếp từ thành câu',
            en: 'Arrange words into a sentence',
            zh: '连词成句',
            ja: '語を並べて文を作る'
        },
        'Câu tiếp theo': {
            vi: 'Câu tiếp theo',
            en: 'Next question',
            zh: '下一题',
            ja: '次の問題'
        },
        'Câu đúng: ': {
            vi: 'Câu đúng: ',
            en: 'Correct sentence: ',
            zh: '正确句子：',
            ja: '正しい文：'
        },
        'Đăng nhập': {
            vi: 'Đăng nhập',
            en: 'Log in',
            zh: '登录',
            ja: 'ログイン'
        },
        'Đăng xuất': {
            vi: 'Đăng xuất',
            en: 'Log out',
            zh: '退出登录',
            ja: 'ログアウト'
        },
        'Đăng nhập để đồng bộ tiến độ': {
            vi: 'Đăng nhập để đồng bộ tiến độ',
            en: 'Log in to sync your progress',
            zh: '登录以同步进度',
            ja: 'ログインして進捗を同期'
        },
        'Đóng': {
            vi: 'Đóng',
            en: 'Close',
            zh: '关闭',
            ja: '閉じる'
        },
        'Google': {
            vi: 'Google',
            en: 'Google',
            zh: 'Google',
            ja: 'Google'
        },
        'Email': {
            vi: 'Email',
            en: 'Email',
            zh: '邮箱',
            ja: 'メールアドレス'
        },
        'Đăng nhập bằng Google': {
            vi: 'Đăng nhập bằng Google',
            en: 'Sign in with Google',
            zh: '使用 Google 登录',
            ja: 'Google でログイン'
        },
        'hoặc': {
            vi: 'hoặc',
            en: 'or',
            zh: '或',
            ja: 'または'
        },
        'Mật khẩu': {
            vi: 'Mật khẩu',
            en: 'Password',
            zh: '密码',
            ja: 'パスワード'
        },
        'Nhập mật khẩu': {
            vi: 'Nhập mật khẩu',
            en: 'Enter password',
            zh: '输入密码',
            ja: 'パスワードを入力'
        },
        'Đăng ký': {
            vi: 'Đăng ký',
            en: 'Sign up',
            zh: '注册',
            ja: '新規登録'
        },
        'Chưa cấu hình Firebase. Hãy dán config vào js/firebase-config.js.': {
            vi: 'Chưa cấu hình Firebase. Hãy dán config vào js/firebase-config.js.',
            en: 'Firebase is not configured. Paste your config into js/firebase-config.js.',
            zh: '尚未配置 Firebase。请将配置粘贴到 js/firebase-config.js。',
            ja: 'Firebase が設定されていません。js/firebase-config.js に設定を貼り付けてください。'
        },
        'Email này đã được đăng ký.': {
            vi: 'Email này đã được đăng ký.',
            en: 'This email is already registered.',
            zh: '此邮箱已被注册。',
            ja: 'このメールは既に登録されています。'
        },
        'Email không hợp lệ.': {
            vi: 'Email không hợp lệ.',
            en: 'Invalid email.',
            zh: '邮箱无效。',
            ja: 'メールアドレスが無効です。'
        },
        'Đăng nhập bằng email/mật khẩu chưa được bật.': {
            vi: 'Đăng nhập bằng email/mật khẩu chưa được bật.',
            en: 'Email/password sign-in is not enabled.',
            zh: '尚未启用邮箱/密码登录。',
            ja: 'メール/パスワードログインが有効になっていません。'
        },
        'Mật khẩu quá yếu. Tối thiểu 6 ký tự.': {
            vi: 'Mật khẩu quá yếu. Tối thiểu 6 ký tự.',
            en: 'Password is too weak. Minimum 6 characters.',
            zh: '密码太弱，至少 6 个字符。',
            ja: 'パスワードが弱すぎます。6文字以上にしてください。'
        },
        'Tài khoản này đã bị vô hiệu hóa.': {
            vi: 'Tài khoản này đã bị vô hiệu hóa.',
            en: 'This account has been disabled.',
            zh: '此账号已被停用。',
            ja: 'このアカウントは無効になっています。'
        },
        'Không tìm thấy tài khoản với email này.': {
            vi: 'Không tìm thấy tài khoản với email này.',
            en: 'No account found with this email.',
            zh: '找不到使用此邮箱的账号。',
            ja: 'このメールのアカウントが見つかりません。'
        },
        'Mật khẩu không đúng.': {
            vi: 'Mật khẩu không đúng.',
            en: 'Incorrect password.',
            zh: '密码错误。',
            ja: 'パスワードが正しくありません。'
        },
        'Cửa sổ đăng nhập đã bị đóng.': {
            vi: 'Cửa sổ đăng nhập đã bị đóng.',
            en: 'The sign-in window was closed.',
            zh: '登录窗口已关闭。',
            ja: 'ログインウィンドウが閉じられました。'
        },
        'Lỗi kết nối mạng. Vui lòng kiểm tra lại.': {
            vi: 'Lỗi kết nối mạng. Vui lòng kiểm tra lại.',
            en: 'Network error. Please check your connection.',
            zh: '网络连接错误，请检查。',
            ja: 'ネットワークエラーです。確認してください。'
        },
        'Quá nhiều lần thử. Vui lòng chờ một chút.': {
            vi: 'Quá nhiều lần thử. Vui lòng chờ một chút.',
            en: 'Too many attempts. Please wait a moment.',
            zh: '尝试次数过多，请稍候。',
            ja: '試行回数が多すぎます。少し待ってください。'
        },
        'Có lỗi xảy ra. Vui lòng thử lại.': {
            vi: 'Có lỗi xảy ra. Vui lòng thử lại.',
            en: 'Something went wrong. Please try again.',
            zh: '发生错误，请重试。',
            ja: 'エラーが発生しました。もう一度お試しください。'
        },
        'Vui lòng nhập email và mật khẩu.': {
            vi: 'Vui lòng nhập email và mật khẩu.',
            en: 'Please enter your email and password.',
            zh: '请输入邮箱和密码。',
            ja: 'メールアドレスとパスワードを入力してください。'
        },
        'Mật khẩu phải có ít nhất 6 ký tự.': {
            vi: 'Mật khẩu phải có ít nhất 6 ký tự.',
            en: 'Password must be at least 6 characters.',
            zh: '密码至少需要 6 个字符。',
            ja: 'パスワードは6文字以上で入力してください。'
        },
        'Tên miền này chưa được phép đăng nhập. Hãy thêm linh-whitehat.github.io vào Authorized domains trong Firebase.': {
            vi: 'Tên miền này chưa được phép đăng nhập. Hãy thêm linh-whitehat.github.io vào Authorized domains trong Firebase.',
            en: 'This domain is not authorized for sign-in. Add linh-whitehat.github.io to Authorized domains in Firebase.',
            zh: '此域名尚未获准登录。请在 Firebase 的“授权域名”中添加 linh-whitehat.github.io。',
            ja: 'このドメインはログインが許可されていません。Firebase の「承認済みドメイン」に linh-whitehat.github.io を追加してください。'
        },
        'Trình duyệt đã chặn cửa sổ đăng nhập. Hãy cho phép popup hoặc thử lại.': {
            vi: 'Trình duyệt đã chặn cửa sổ đăng nhập. Hãy cho phép popup hoặc thử lại.',
            en: 'The browser blocked the sign-in window. Allow popups or try again.',
            zh: '浏览器已拦截登录窗口。请允许弹出窗口后重试。',
            ja: 'ブラウザがログインウィンドウをブロックしました。ポップアップを許可して再試行してください。'
        },
        'Trình duyệt không hỗ trợ đăng nhập kiểu này. Hãy mở web bằng HTTPS (GitHub Pages).': {
            vi: 'Trình duyệt không hỗ trợ đăng nhập kiểu này. Hãy mở web bằng HTTPS (GitHub Pages).',
            en: 'This browser does not support this sign-in method. Open the site over HTTPS (GitHub Pages).',
            zh: '此浏览器不支持这种登录方式。请通过 HTTPS（GitHub Pages）打开网站。',
            ja: 'このブラウザではこのログイン方法に対応していません。HTTPS（GitHub Pages）で開いてください。'
        },
        'Email này đã đăng ký bằng phương thức khác. Hãy dùng phương thức đó để đăng nhập.': {
            vi: 'Email này đã đăng ký bằng phương thức khác. Hãy dùng phương thức đó để đăng nhập.',
            en: 'This email is registered with a different method. Use that method to sign in.',
            zh: '此邮箱已使用其他方式注册，请用该方式登录。',
            ja: 'このメールは別の方法で登録されています。その方法でログインしてください。'
        },
        'Lộ trình': {
            vi: 'Lộ trình',
            en: 'Roadmap',
            zh: '学习路线',
            ja: '学習ロードマップ'
        },
        'Lộ trình học N5 → N1': {
            vi: 'Lộ trình học N5 → N1',
            en: 'Learning Roadmap N5 → N1',
            zh: '学习路线 N5 → N1',
            ja: '学習ロードマップ N5 → N1'
        },
        'Ước tính thời gian dựa trên chuẩn JLPT cho người tự học từ đầu; thực tế nhanh/chậm tùy mỗi người.': {
            vi: 'Ước tính thời gian dựa trên chuẩn JLPT cho người tự học từ đầu; thực tế nhanh/chậm tùy mỗi người.',
            en: 'Time estimates based on JLPT standards for self-study from zero; actual pace varies by individual.',
            zh: '时间估算基于 JLPT 标准，适用于从零开始的自学；实际进度因人而异。',
            ja: '学習時間は独学でゼロから始める場合の JLPT 基準に基づく目安です。実際のペースは個人によって異なります。'
        },
        'Trình độ hiện tại (bài test): {0}': {
            vi: 'Trình độ hiện tại (bài test): {0}',
            en: 'Current level (test): {0}',
            zh: '当前水平（测试）：{0}',
            ja: '現在のレベル（テスト）：{0}'
        },
        '15 phút/ngày': {
            vi: '15 phút/ngày',
            en: '15 min/day',
            zh: '15 分钟/天',
            ja: '15 分/日'
        },
        '30 phút/ngày': {
            vi: '30 phút/ngày',
            en: '30 min/day',
            zh: '30 分钟/天',
            ja: '30 分/日'
        },
        '1 giờ/ngày': {
            vi: '1 giờ/ngày',
            en: '1 hour/day',
            zh: '1 小时/天',
            ja: '1 時間/日'
        },
        '2 giờ/ngày': {
            vi: '2 giờ/ngày',
            en: '2 hours/day',
            zh: '2 小时/天',
            ja: '2 時間/日'
        },
        'Nhịp học': {
            vi: 'Nhịp học',
            en: 'Study pace',
            zh: '学习节奏',
            ja: '学習ペース'
        },
        'Đạt N1: {0} giờ ({1})': {
            vi: 'Đạt N1: {0} giờ ({1})',
            en: 'Reach N1: {0} hours ({1})',
            zh: '达到 N1：{0} 小时 ({1})',
            ja: 'N1 到達：{0} 時間 ({1})'
        },
        '~vài giờ': {
            vi: '~vài giờ',
            en: '~a few hours',
            zh: '~几小时',
            ja: '~数時間'
        },
        '~{0} ngày': {
            vi: '~{0} ngày',
            en: '~{0} days',
            zh: '~{0} 天',
            ja: '~{0} 日'
        },
        '~{0} tuần': {
            vi: '~{0} tuần',
            en: '~{0} weeks',
            zh: '~{0} 周',
            ja: '~{0} 週間'
        },
        '~{0} tháng': {
            vi: '~{0} tháng',
            en: '~{0} months',
            zh: '~{0} 个月',
            ja: '~{0} ヶ月'
        },
        '~{0} năm': {
            vi: '~{0} năm',
            en: '~{0} years',
            zh: '~{0} 年',
            ja: '~{0} 年'
        },
        'Nền tảng: bảng chữ cái, kanji cơ bản, mẫu câu đơn giản': {
            vi: 'Nền tảng: bảng chữ cái, kanji cơ bản, mẫu câu đơn giản',
            en: 'Foundation: alphabets, basic kanji, simple sentences',
            zh: '基础：字母表、基础汉字、简单句型',
            ja: '基礎：文字、基本漢字、単純な文型'
        },
        'Giao tiếp cơ bản: thể て/ない, so sánh, đời sống hằng ngày': {
            vi: 'Giao tiếp cơ bản: thể て/ない, so sánh, đời sống hằng ngày',
            en: 'Basic communication: te/nai forms, comparisons, daily life',
            zh: '基础交流：て/ない 形、比较、日常生活',
            ja: '基礎コミュニケーション：て形/ない形、比較、日常生活'
        },
        'Trung cấp: câu điều kiện, bị động, đọc hiểu đoạn vừa': {
            vi: 'Trung cấp: câu điều kiện, bị động, đọc hiểu đoạn vừa',
            en: 'Intermediate: conditional sentences, passive voice, reading comprehension',
            zh: '中级：条件句、被动语态、阅读理解',
            ja: '中級：条件文、受動態、読解'
        },
        'Trung cao cấp: kính ngữ, đọc báo, nghe hội thoại dài': {
            vi: 'Trung cao cấp: kính ngữ, đọc báo, nghe hội thoại dài',
            en: 'Upper-intermediate: honorifics, newspaper reading, long conversations',
            zh: '中高级：敬语、读报、长对话听力',
            ja: '中上級：敬語、新聞読解、長い会話'
        },
        'Cao cấp: thành ngữ, văn viết, đọc hiểu chuyên sâu': {
            vi: 'Cao cấp: thành ngữ, văn viết, đọc hiểu chuyên sâu',
            en: 'Advanced: idioms, formal writing, advanced reading comprehension',
            zh: '高级：成语、书面语、高级阅读理解',
            ja: '上級：成句、文章語、高度な読解'
        },
        'Cần ~{0} giờ · ở nhịp này {1}': {
            vi: 'Cần ~{0} giờ · ở nhịp này {1}',
            en: 'Requires ~{0} hours · at this pace {1}',
            zh: '需要 ~{0} 小时 · 按此节奏 {1}',
            ja: '約{0} 時間必要 · このペースで{1}'
        },
        'Chặng này: +{0} giờ ({1})': {
            vi: 'Chặng này: +{0} giờ ({1})',
            en: 'This stage: +{0} hours ({1})',
            zh: '本阶段：+{0} 小时 ({1})',
            ja: 'この段階：+{0} 時間 ({1})'
        },
        'Hoàn thành': {
            vi: 'Hoàn thành',
            en: 'Completed',
            zh: '已完成',
            ja: '完了'
        },
        '✓ Hoàn thành ({0})': {
            vi: '✓ Hoàn thành ({0})',
            en: '✓ Completed ({0})',
            zh: '✓ 已完成 ({0})',
            ja: '✓ 完了 ({0})'
        },
        'Đang học': {
            vi: 'Đang học',
            en: 'Currently learning',
            zh: '正在学习',
            ja: '学習中'
        },
        'Bạn đang ở đây': {
            vi: 'Bạn đang ở đây',
            en: 'You are here',
            zh: '你在这里',
            ja: '現在地'
        },
        'Kanji': {
            vi: 'Kanji',
            en: 'Kanji',
            zh: '汉字',
            ja: '漢字'
        },
        'Từ vựng': {
            vi: 'Từ vựng',
            en: 'Vocabulary',
            zh: '词汇',
            ja: '単語'
        },
        'Ngữ pháp': {
            vi: 'Ngữ pháp',
            en: 'Grammar',
            zh: '语法',
            ja: '文法'
        },
        'Đọc hiểu': {
            vi: 'Đọc hiểu',
            en: 'Reading',
            zh: '阅读理解',
            ja: '読解'
        },
        'Nghe hiểu': {
            vi: 'Nghe hiểu',
            en: 'Listening',
            zh: '听力',
            ja: '聴解'
        },
        'Sắp xếp câu': {
            vi: 'Sắp xếp câu',
            en: 'Sentence ordering',
            zh: '句子排序',
            ja: '文並べ'
        },
        '{0}/{1}': {
            vi: '{0}/{1}',
            en: '{0}/{1}',
            zh: '{0}/{1}',
            ja: '{0}/{1}'
        },
        'Đang học · {0}': {
            vi: 'Đang học · {0}',
            en: 'Learning · {0}',
            zh: '学习中 · {0}',
            ja: '学習中 · {0}'
        },
        'Danh sách bài học': {
            vi: 'Danh sách bài học',
            en: 'Lesson List',
            zh: '课程列表',
            ja: 'レッスン一覧'
        },
        'Đã học {0}/{1} bài học': {
            vi: 'Đã học {0}/{1} bài học',
            en: 'Completed {0}/{1} lessons',
            zh: '已完成 {0}/{1} 课',
            ja: '{0}/{1} レッスン完了'
        },
        'Bài {0}': {
            vi: 'Bài {0}',
            en: 'Lesson {0}',
            zh: '课程 {0}',
            ja: 'レッスン{0}'
        },
        'Nền tảng': {
            vi: 'Nền tảng',
            en: 'Foundation',
            zh: '基础',
            ja: '基礎'
        },
        'Sơ cấp': {
            vi: 'Sơ cấp',
            en: 'Elementary',
            zh: '初级',
            ja: '初級'
        },
        'Trung cấp': {
            vi: 'Trung cấp',
            en: 'Intermediate',
            zh: '中级',
            ja: '中級'
        },
        'Trung cao cấp': {
            vi: 'Trung cao cấp',
            en: 'Upper-intermediate',
            zh: '中高级',
            ja: '中上級'
        },
        'Cao cấp': {
            vi: 'Cao cấp',
            en: 'Advanced',
            zh: '高级',
            ja: '上級'
        },
        '★ ≥1 mục · ★★ ≥50% · ★★★ ≥80%': {
            vi: '★ ≥1 mục · ★★ ≥50% · ★★★ ≥80%',
            en: '★ ≥1 item · ★★ ≥50% · ★★★ ≥80%',
            zh: '★ ≥1 项 · ★★ ≥50% · ★★★ ≥80%',
            ja: '★ ≥1 アイテム · ★★ ≥50% · ★★★ ≥80%'
        },
        'Sao': {
            vi: 'Sao',
            en: 'Star',
            zh: '星',
            ja: '星'
        },
        'Lý thuyết': {
            vi: 'Lý thuyết',
            en: 'Theory',
            zh: '理论',
            ja: '理論'
        },
        'Bài tập vận dụng': {
            vi: 'Bài tập vận dụng',
            en: 'Practice',
            zh: '应用练习',
            ja: '応用問題'
        },
        'Luyện tập →': {
            vi: 'Luyện tập →',
            en: 'Practice →',
            zh: '练习 →',
            ja: '練習 →'
        },
        'Từ vựng': {
            vi: 'Từ vựng',
            en: 'Vocabulary',
            zh: '词汇',
            ja: '単語'
        },
        'Ngữ pháp': {
            vi: 'Ngữ pháp',
            en: 'Grammar',
            zh: '语法',
            ja: '文法'
        },
        'Kanji': {
            vi: 'Kanji',
            en: 'Kanji',
            zh: '汉字',
            ja: '漢字'
        },
        'Câu {0}/{1}': {
            vi: 'Câu {0}/{1}',
            en: 'Question {0}/{1}',
            zh: '问题 {0}/{1}',
            ja: '問題 {0}/{1}'
        },
        'Tiếp theo →': {
            vi: 'Tiếp theo →',
            en: 'Next →',
            zh: '下一题 →',
            ja: '次へ →'
        },
        'Xem kết quả': {
            vi: 'Xem kết quả',
            en: 'View results',
            zh: '查看结果',
            ja: '結果を見る'
        },
        'Đúng {0}/{1} câu': {
            vi: 'Đúng {0}/{1} câu',
            en: 'Correct {0}/{1} questions',
            zh: '正确 {0}/{1} 题',
            ja: '正解 {0}/{1} 問'
        },
        'Học lại lý thuyết': {
            vi: 'Học lại lý thuyết',
            en: 'Review theory',
            zh: '复习理论',
            ja: '理論を復習'
        },
        'Làm lại bài tập': {
            vi: 'Làm lại bài tập',
            en: 'Retry practice',
            zh: '重试练习',
            ja: '練習をやり直す'
        },
        'Bài tiếp theo →': {
            vi: 'Bài tiếp theo →',
            en: 'Next lesson →',
            zh: '下一课 →',
            ja: '次のレッスン →'
        },
        '← Danh sách bài học': {
            vi: '← Danh sách bài học',
            en: '← Lesson list',
            zh: '← 课程列表',
            ja: '← レッスン一覧'
        },
        'Từ 「{0}」 có nghĩa là gì?': {
            vi: 'Từ 「{0}」 có nghĩa là gì?',
            en: 'What does 「{0}」 mean?',
            zh: '「{0}」是什么意思？',
            ja: '「{0}」の意味は何？'
        },
        'Kanji「{0}」nghĩa là gì?': {
            vi: 'Kanji「{0}」nghĩa là gì?',
            en: 'What does kanji 「{0}」 mean?',
            zh: '汉字「{0}」是什么意思？',
            ja: '漢字「{0}」の意味は何？'
        },
        'Chọn câu tiếng Nhật đúng với nghĩa: {0}': {
            vi: 'Chọn câu tiếng Nhật đúng với nghĩa: {0}',
            en: 'Select the correct Japanese sentence: {0}',
            zh: '选择与意思相符的日语句子：{0}',
            ja: '意味に合う正しい日本語の文を選ぼう：{0}'
        },
        'Hoàn thành!': {
            vi: 'Hoàn thành!',
            en: 'Completed!',
            zh: '完成！',
            ja: '完了！'
        },
        'Chấm điểm': {
            vi: 'Chấm điểm',
            en: 'Score',
            zh: '评分',
            ja: '採点'
        },
        '★ ≥50% · ★★ ≥70% · ★★★ ≥90%': {
            vi: '★ ≥50% · ★★ ≥70% · ★★★ ≥90%',
            en: '★ ≥50% · ★★ ≥70% · ★★★ ≥90%',
            zh: '★ ≥50% · ★★ ≥70% · ★★★ ≥90%',
            ja: '★ ≥50% · ★★ ≥70% · ★★★ ≥90%'
        },
        'Bài {0} · {1} — {2}': {
            vi: 'Bài {0} · {1} — {2}',
            en: 'Lesson {0} · {1} — {2}',
            zh: '课程 {0} · {1} — {2}',
            ja: 'レッスン{0} · {1} — {2}'
        },
        'Bài {0}': {
            vi: 'Bài {0}',
            en: 'Lesson {0}',
            zh: '课程 {0}',
            ja: 'レッスン{0}'
        },
        'Từ {0} có nghĩa là gì?': {
            vi: 'Từ {0} có nghĩa là gì?',
            en: 'What does {0} mean?',
            zh: '「{0}」是什么意思？',
            ja: '「{0}」の意味は何ですか？'
        },
        'Kanji {0} có nghĩa là gì?': {
            vi: 'Kanji {0} có nghĩa là gì?',
            en: 'What does the kanji {0} mean?',
            zh: '汉字 {0} 是什么意思？',
            ja: '漢字 {0} の意味は何ですか？'
        },
        'Chọn nghĩa đúng cho: {0}': {
            vi: 'Chọn nghĩa đúng cho: {0}',
            en: 'Choose the correct meaning for: {0}',
            zh: '选择 {0} 的正确意思：',
            ja: '「{0}」の正しい意味を選んでください：'
        },
        'Câu {0}': {
            vi: 'Câu {0}',
            en: 'Question {0}',
            zh: '第 {0} 题',
            ja: '問題 {0}'
        }
    };

    function getLang() {
        try {
            var stored = localStorage.getItem('jpapp_lang');
            if (stored) {
                var parsed = JSON.parse(stored);
                if (typeof parsed === 'string' && window.I18N_LANGS[parsed]) {
                    return parsed;
                }
            }
        } catch (e) {
        }
        return 'vi';
    }

    function setLang(lang) {
        if (!window.I18N_LANGS[lang]) {
            lang = 'vi';
        }
        try {
            localStorage.setItem('jpapp_lang', JSON.stringify(lang));
        } catch (e) {
        }
        applyI18n();
        if (window.rerenderApp && typeof window.rerenderApp === 'function') {
            window.rerenderApp();
        }
    }

    function t(s, vars) {
        if (!s) return s;
        var lang = getLang();
        var translated = s;

        if (dictionary[s] && dictionary[s][lang]) {
            translated = dictionary[s][lang];
        } else if (dictionary[s] && dictionary[s].vi) {
            translated = dictionary[s].vi;
        }

        if (vars) {
            if (Array.isArray(vars)) {
                for (var i = 0; i < vars.length; i++) {
                    translated = translated.replace('{' + i + '}', String(vars[i]));
                }
            } else if (typeof vars === 'object') {
                for (var key in vars) {
                    if (vars.hasOwnProperty(key)) {
                        translated = translated.replace('{' + key + '}', String(vars[key]));
                    }
                }
            }
        }

        return translated;
    }

    function applyI18n() {
        var lang = getLang();

        document.documentElement.lang = lang;

        var metaTitle = document.querySelector('meta[name="i18n-title"]');
        if (metaTitle) {
            var titleKey = metaTitle.getAttribute('content');
            if (titleKey) {
                document.title = t(titleKey);
            }
        }

        var elements = document.querySelectorAll('[data-i18n]');
        for (var i = 0; i < elements.length; i++) {
            var el = elements[i];
            var key = el.getAttribute('data-i18n');
            if (key) {
                el.textContent = t(key);
            }
        }

        var langSelect = document.getElementById('lang-select');
        if (langSelect) {
            langSelect.value = lang;
        }

        if (window.CloudSync && typeof window.CloudSync.refresh === 'function') {
            window.CloudSync.refresh();
        }
    }

    window.I18N = {
        t: t,
        getLang: getLang,
        setLang: setLang,
        applyI18n: applyI18n,
        dict: dictionary
    };
    window.t = t;

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', applyI18n);
    } else {
        applyI18n();
    }
})();
