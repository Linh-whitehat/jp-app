/**
 * Japanese Vocabulary Data - 8 themes × 12 words = 96 total
 * Global: window.VOCAB_DATA
 */
(function() {
    'use strict';

    window.VOCAB_DATA = [
        // 1. Greetings - あいさつ / Chào hỏi
        { id: 'greeting_01', kanji: 'こんにちは', kana: 'こんにちは', romaji: 'konnichiwa', vi: 'Xin chào', theme: 'greetings', level: 'N5' },
        { id: 'greeting_02', kanji: 'ありがとう', kana: 'ありがとう', romaji: 'arigatou', vi: 'Cảm ơn', theme: 'greetings', level: 'N5' },
        { id: 'greeting_03', kanji: 'すみません', kana: 'すみません', romaji: 'sumimasen', vi: 'Xin lỗi', theme: 'greetings', level: 'N5' },
        { id: 'greeting_04', kanji: 'さようなら', kana: 'さようなら', romaji: 'sayounara', vi: 'Tạm biệt', theme: 'greetings', level: 'N5' },
        { id: 'greeting_05', kanji: 'おはよう', kana: 'おはよう', romaji: 'ohayou', vi: 'Chào buổi sáng', theme: 'greetings', level: 'N5' },
        { id: 'greeting_06', kanji: 'こんばんは', kana: 'こんばんは', romaji: 'konbanwa', vi: 'Chào buổi tối', theme: 'greetings', level: 'N5' },
        { id: 'greeting_07', kanji: 'はじめまして', kana: 'はじめまして', romaji: 'hajimemashite', vi: 'Rất vui được gặp bạn', theme: 'greetings', level: 'N5' },
        { id: 'greeting_08', kanji: '失礼します', kana: 'しつれいします', romaji: 'shitsurei shimasu', vi: 'Xin lỗi đã làm phiền', theme: 'greetings', level: 'N5' },
        { id: 'greeting_09', kanji: '大丈夫', kana: 'だいじょうぶ', romaji: 'daijoubu', vi: 'Không sao', theme: 'greetings', level: 'N5' },
        { id: 'greeting_10', kanji: 'はい', kana: 'はい', romaji: 'hai', vi: 'Vâng/Dạ', theme: 'greetings', level: 'N5' },
        { id: 'greeting_11', kanji: 'いいえ', kana: 'いいえ', romaji: 'iie', vi: 'Không', theme: 'greetings', level: 'N5' },
        { id: 'greeting_12', kanji: 'よろしくお願いします', kana: 'よろしくおねがいします', romaji: 'yoroshiku onegaishimasu', vi: 'Rất mong được giúp đỡ', theme: 'greetings', level: 'N5' },

        // 2. Numbers - 数字 / Số đếm
        { id: 'number_01', kanji: '一', kana: 'いち', romaji: 'ichi', vi: 'Một (1)', theme: 'numbers', level: 'N5' },
        { id: 'number_02', kanji: '二', kana: 'に', romaji: 'ni', vi: 'Hai (2)', theme: 'numbers', level: 'N5' },
        { id: 'number_03', kanji: '三', kana: 'さん', romaji: 'san', vi: 'Ba (3)', theme: 'numbers', level: 'N5' },
        { id: 'number_04', kanji: '四', kana: 'よん', romaji: 'yon', vi: 'Bốn (4)', theme: 'numbers', level: 'N5' },
        { id: 'number_05', kanji: '五', kana: 'ご', romaji: 'go', vi: 'Năm (5)', theme: 'numbers', level: 'N5' },
        { id: 'number_06', kanji: '六', kana: 'ろく', romaji: 'roku', vi: 'Sáu (6)', theme: 'numbers', level: 'N5' },
        { id: 'number_07', kanji: '七', kana: 'なな', romaji: 'nana', vi: 'Bảy (7)', theme: 'numbers', level: 'N5' },
        { id: 'number_08', kanji: '八', kana: 'はち', romaji: 'hachi', vi: 'Tám (8)', theme: 'numbers', level: 'N5' },
        { id: 'number_09', kanji: '九', kana: 'きゅう', romaji: 'kyuu', vi: 'Chín (9)', theme: 'numbers', level: 'N5' },
        { id: 'number_10', kanji: '十', kana: 'じゅう', romaji: 'juu', vi: 'Mười (10)', theme: 'numbers', level: 'N5' },
        { id: 'number_11', kanji: '百', kana: 'ひゃく', romaji: 'hyaku', vi: 'Một trăm (100)', theme: 'numbers', level: 'N5' },
        { id: 'number_12', kanji: '千', kana: 'せん', romaji: 'sen', vi: 'Một nghìn (1000)', theme: 'numbers', level: 'N5' },

        // 3. Family - 家族 / Gia đình
        { id: 'family_01', kanji: '父', kana: 'ちち', romaji: 'chichi', vi: 'Bố', theme: 'family', level: 'N5' },
        { id: 'family_02', kanji: '母', kana: 'はは', romaji: 'haha', vi: 'Mẹ', theme: 'family', level: 'N5' },
        { id: 'family_03', kanji: '兄', kana: 'あに', romaji: 'ani', vi: 'Anh trai', theme: 'family', level: 'N5' },
        { id: 'family_04', kanji: '弟', kana: 'おとうと', romaji: 'otouto', vi: 'Em trai', theme: 'family', level: 'N5' },
        { id: 'family_05', kanji: '姉', kana: 'あね', romaji: 'ane', vi: 'Chị gái', theme: 'family', level: 'N5' },
        { id: 'family_06', kanji: '妹', kana: 'いもうと', romaji: 'imouto', vi: 'Em gái', theme: 'family', level: 'N5' },
        { id: 'family_07', kanji: '祖父', kana: 'そふ', romaji: 'sofu', vi: 'Ông', theme: 'family', level: 'N5' },
        { id: 'family_08', kanji: '祖母', kana: 'そぼ', romaji: 'sobo', vi: 'Bà', theme: 'family', level: 'N5' },
        { id: 'family_09', kanji: '夫', kana: 'おっと', romaji: 'otto', vi: 'Chồng', theme: 'family', level: 'N5' },
        { id: 'family_10', kanji: '妻', kana: 'つま', romaji: 'tsuma', vi: 'Vợ', theme: 'family', level: 'N5' },
        { id: 'family_11', kanji: '家族', kana: 'かぞく', romaji: 'kazoku', vi: 'Gia đình', theme: 'family', level: 'N5' },
        { id: 'family_12', kanji: '子供', kana: 'こども', romaji: 'kodomo', vi: 'Con cái', theme: 'family', level: 'N5' },

        // 4. Food - 食べ物 / Đồ ăn & thức uống
        { id: 'food_01', kanji: 'ご飯', kana: 'ごはん', romaji: 'gohan', vi: 'Cơm', theme: 'food', level: 'N5' },
        { id: 'food_02', kanji: '水', kana: 'みず', romaji: 'mizu', vi: 'Nước', theme: 'food', level: 'N5' },
        { id: 'food_03', kanji: 'お茶', kana: 'おちゃ', romaji: 'ocha', vi: 'Trà', theme: 'food', level: 'N5' },
        { id: 'food_04', kanji: 'コーヒー', kana: 'コーヒー', romaji: 'koohii', vi: 'Cà phê', theme: 'food', level: 'N5' },
        { id: 'food_05', kanji: '寿司', kana: 'すし', romaji: 'sushi', vi: 'Sushi', theme: 'food', level: 'N5' },
        { id: 'food_06', kanji: 'ラーメン', kana: 'ラーメン', romaji: 'raamen', vi: 'Ramen', theme: 'food', level: 'N5' },
        { id: 'food_07', kanji: 'パン', kana: 'パン', romaji: 'pan', vi: 'Bánh mì', theme: 'food', level: 'N5' },
        { id: 'food_08', kanji: '魚', kana: 'さかな', romaji: 'sakana', vi: 'Cá', theme: 'food', level: 'N5' },
        { id: 'food_09', kanji: '肉', kana: 'にく', romaji: 'niku', vi: 'Thịt', theme: 'food', level: 'N5' },
        { id: 'food_10', kanji: '野菜', kana: 'やさい', romaji: 'yasai', vi: 'Rau', theme: 'food', level: 'N5' },
        { id: 'food_11', kanji: '果物', kana: 'くだもの', romaji: 'kudamono', vi: 'Trái cây', theme: 'food', level: 'N5' },
        { id: 'food_12', kanji: 'ビール', kana: 'ビール', romaji: 'biiru', vi: 'Bia', theme: 'food', level: 'N5' },

        // 5. Time - 時間 / Thời gian
        { id: 'time_01', kanji: '今日', kana: 'きょう', romaji: 'kyou', vi: 'Hôm nay', theme: 'time', level: 'N5' },
        { id: 'time_02', kanji: '明日', kana: 'あした', romaji: 'ashita', vi: 'Ngày mai', theme: 'time', level: 'N5' },
        { id: 'time_03', kanji: '昨日', kana: 'きのう', romaji: 'kinou', vi: 'Hôm qua', theme: 'time', level: 'N5' },
        { id: 'time_04', kanji: '今', kana: 'いま', romaji: 'ima', vi: 'Bây giờ', theme: 'time', level: 'N5' },
        { id: 'time_05', kanji: '朝', kana: 'あさ', romaji: 'asa', vi: 'Buổi sáng', theme: 'time', level: 'N5' },
        { id: 'time_06', kanji: '昼', kana: 'ひる', romaji: 'hiru', vi: 'Buổi trưa', theme: 'time', level: 'N5' },
        { id: 'time_07', kanji: '夜', kana: 'よる', romaji: 'yoru', vi: 'Buổi tối', theme: 'time', level: 'N5' },
        { id: 'time_08', kanji: '月曜日', kana: 'げつようび', romaji: 'getsuyoubi', vi: 'Thứ Hai', theme: 'time', level: 'N5' },
        { id: 'time_09', kanji: '火曜日', kana: 'かようび', romaji: 'kayoubi', vi: 'Thứ Ba', theme: 'time', level: 'N5' },
        { id: 'time_10', kanji: '水曜日', kana: 'すいようび', romaji: 'suiyoubi', vi: 'Thứ Tư', theme: 'time', level: 'N5' },
        { id: 'time_11', kanji: '木曜日', kana: 'もくようび', romaji: 'mokuyoubi', vi: 'Thứ Năm', theme: 'time', level: 'N5' },
        { id: 'time_12', kanji: '金曜日', kana: 'きんようび', romaji: 'kinyoubi', vi: 'Thứ Sáu', theme: 'time', level: 'N5' },

        // 6. Verbs - 動詞 / Động từ cơ bản
        { id: 'verb_01', kanji: '食べる', kana: 'たべる', romaji: 'taberu', vi: 'Ăn', theme: 'verbs', level: 'N5' },
        { id: 'verb_02', kanji: '飲む', kana: 'のむ', romaji: 'nomu', vi: 'Uống', theme: 'verbs', level: 'N5' },
        { id: 'verb_03', kanji: '行く', kana: 'いく', romaji: 'iku', vi: 'Đi', theme: 'verbs', level: 'N5' },
        { id: 'verb_04', kanji: '来る', kana: 'くる', romaji: 'kuru', vi: 'Đến', theme: 'verbs', level: 'N5' },
        { id: 'verb_05', kanji: '見る', kana: 'みる', romaji: 'miru', vi: 'Xem/Nhìn', theme: 'verbs', level: 'N5' },
        { id: 'verb_06', kanji: '聞く', kana: 'きく', romaji: 'kiku', vi: 'Nghe/Hỏi', theme: 'verbs', level: 'N5' },
        { id: 'verb_07', kanji: '話す', kana: 'はなす', romaji: 'hanasu', vi: 'Nói', theme: 'verbs', level: 'N5' },
        { id: 'verb_08', kanji: '読む', kana: 'よむ', romaji: 'yomu', vi: 'Đọc', theme: 'verbs', level: 'N5' },
        { id: 'verb_09', kanji: '書く', kana: 'かく', romaji: 'kaku', vi: 'Viết', theme: 'verbs', level: 'N5' },
        { id: 'verb_10', kanji: '勉強する', kana: 'べんきょうする', romaji: 'benkyou suru', vi: 'Học', theme: 'verbs', level: 'N5' },
        { id: 'verb_11', kanji: 'する', kana: 'する', romaji: 'suru', vi: 'Làm', theme: 'verbs', level: 'N5' },
        { id: 'verb_12', kanji: '寝る', kana: 'ねる', romaji: 'neru', vi: 'Ngủ', theme: 'verbs', level: 'N5' },

        // 7. Adjectives - 形容詞 / Tính từ
        { id: 'adj_01', kanji: '大きい', kana: 'おおきい', romaji: 'ookii', vi: 'To', theme: 'adjectives', level: 'N5' },
        { id: 'adj_02', kanji: '小さい', kana: 'ちいさい', romaji: 'chiisai', vi: 'Nhỏ', theme: 'adjectives', level: 'N5' },
        { id: 'adj_03', kanji: 'いい', kana: 'いい', romaji: 'ii', vi: 'Đẹp/Tốt', theme: 'adjectives', level: 'N5' },
        { id: 'adj_04', kanji: '美味しい', kana: 'おいしい', romaji: 'oishii', vi: 'Ngon', theme: 'adjectives', level: 'N5' },
        { id: 'adj_05', kanji: '楽しい', kana: 'たのしい', romaji: 'tanoshii', vi: 'Vui', theme: 'adjectives', level: 'N5' },
        { id: 'adj_06', kanji: '悲しい', kana: 'かなしい', romaji: 'kanashii', vi: 'Buồn', theme: 'adjectives', level: 'N5' },
        { id: 'adj_07', kanji: '暑い', kana: 'あつい', romaji: 'atsui', vi: 'Nóng (thời tiết)', theme: 'adjectives', level: 'N5' },
        { id: 'adj_08', kanji: '寒い', kana: 'さむい', romaji: 'samui', vi: 'Lạnh (thời tiết)', theme: 'adjectives', level: 'N5' },
        { id: 'adj_09', kanji: '新しい', kana: 'あたらしい', romaji: 'atarashii', vi: 'Mới', theme: 'adjectives', level: 'N5' },
        { id: 'adj_10', kanji: '古い', kana: 'ふるい', romaji: 'furui', vi: 'Cũ', theme: 'adjectives', level: 'N5' },
        { id: 'adj_11', kanji: '易しい', kana: 'やさしい', romaji: 'yasashii', vi: 'Dễ', theme: 'adjectives', level: 'N5' },
        { id: 'adj_12', kanji: '難しい', kana: 'むずかしい', romaji: 'muzukashii', vi: 'Khó', theme: 'adjectives', level: 'N5' },

        // 8. Places - 場所 / Địa điểm & giao thông
        { id: 'place_01', kanji: '学校', kana: 'がっこう', romaji: 'gakkou', vi: 'Trường học', theme: 'places', level: 'N5' },
        { id: 'place_02', kanji: '駅', kana: 'えき', romaji: 'eki', vi: 'Nhà ga', theme: 'places', level: 'N5' },
        { id: 'place_03', kanji: '病院', kana: 'びょういん', romaji: 'byouin', vi: 'Bệnh viện', theme: 'places', level: 'N5' },
        { id: 'place_04', kanji: '店', kana: 'みせ', romaji: 'mise', vi: 'Cửa hàng', theme: 'places', level: 'N5' },
        { id: 'place_05', kanji: '家', kana: 'いえ', romaji: 'ie', vi: 'Nhà', theme: 'places', level: 'N5' },
        { id: 'place_06', kanji: '会社', kana: 'かいしゃ', romaji: 'kaisha', vi: 'Công ty', theme: 'places', level: 'N5' },
        { id: 'place_07', kanji: '公園', kana: 'こうえん', romaji: 'kouen', vi: 'Công viên', theme: 'places', level: 'N5' },
        { id: 'place_08', kanji: 'レストラン', kana: 'レストラン', romaji: 'resutoran', vi: 'Nhà hàng', theme: 'places', level: 'N5' },
        { id: 'place_09', kanji: '電車', kana: 'でんしゃ', romaji: 'densha', vi: 'Xe lửa', theme: 'places', level: 'N5' },
        { id: 'place_10', kanji: 'バス', kana: 'バス', romaji: 'basu', vi: 'Xe buýt', theme: 'places', level: 'N5' },
        { id: 'place_11', kanji: '車', kana: 'くるま', romaji: 'kuruma', vi: 'Xe hơi', theme: 'places', level: 'N5' },
        { id: 'place_12', kanji: '飛行機', kana: 'ひこうき', romaji: 'hikouki', vi: 'Máy bay', theme: 'places', level: 'N5' }
    ];

    // Computed theme info
    window.VOCAB_DATA.themes = {
        greetings: { name: 'あいさつ', vi: 'Chào hỏi', count: 12 },
        numbers: { name: '数字', vi: 'Số đếm', count: 12 },
        family: { name: '家族', vi: 'Gia đình', count: 12 },
        food: { name: '食べ物', vi: 'Đồ ăn & thức uống', count: 12 },
        time: { name: '時間', vi: 'Thời gian', count: 12 },
        verbs: { name: '動詞', vi: 'Động từ cơ bản', count: 12 },
        adjectives: { name: '形容詞', vi: 'Tính từ', count: 12 },
        places: { name: '場所', vi: 'Địa điểm & giao thông', count: 12 }
    };

    window.VOCAB_DATA.totalCount = window.VOCAB_DATA.length;
})();
