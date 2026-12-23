/**
 * Japanese Kana Data - Hiragana and Katakana
 * Global: window.KANA_DATA
 */
(function() {
    'use strict';

    window.KANA_DATA = {
        hiragana: {
            name: 'Hiragana',
            basic: [
                // あ行 (vowel row)
                { kana: 'あ', romaji: 'a', group: 'co_ban' },
                { kana: 'い', romaji: 'i', group: 'co_ban' },
                { kana: 'う', romaji: 'u', group: 'co_ban' },
                { kana: 'え', romaji: 'e', group: 'co_ban' },
                { kana: 'お', romaji: 'o', group: 'co_ban' },
                // か行 (k row)
                { kana: 'か', romaji: 'ka', group: 'co_ban' },
                { kana: 'き', romaji: 'ki', group: 'co_ban' },
                { kana: 'く', romaji: 'ku', group: 'co_ban' },
                { kana: 'け', romaji: 'ke', group: 'co_ban' },
                { kana: 'こ', romaji: 'ko', group: 'co_ban' },
                // さ行 (s row)
                { kana: 'さ', romaji: 'sa', group: 'co_ban' },
                { kana: 'し', romaji: 'shi', group: 'co_ban' },
                { kana: 'す', romaji: 'su', group: 'co_ban' },
                { kana: 'せ', romaji: 'se', group: 'co_ban' },
                { kana: 'そ', romaji: 'so', group: 'co_ban' },
                // た行 (t row)
                { kana: 'た', romaji: 'ta', group: 'co_ban' },
                { kana: 'ち', romaji: 'chi', group: 'co_ban' },
                { kana: 'つ', romaji: 'tsu', group: 'co_ban' },
                { kana: 'て', romaji: 'te', group: 'co_ban' },
                { kana: 'と', romaji: 'to', group: 'co_ban' },
                // な行 (n row)
                { kana: 'な', romaji: 'na', group: 'co_ban' },
                { kana: 'に', romaji: 'ni', group: 'co_ban' },
                { kana: 'ぬ', romaji: 'nu', group: 'co_ban' },
                { kana: 'ね', romaji: 'ne', group: 'co_ban' },
                { kana: 'の', romaji: 'no', group: 'co_ban' },
                // は行 (h row)
                { kana: 'は', romaji: 'ha', group: 'co_ban' },
                { kana: 'ひ', romaji: 'hi', group: 'co_ban' },
                { kana: 'ふ', romaji: 'fu', group: 'co_ban' },
                { kana: 'へ', romaji: 'he', group: 'co_ban' },
                { kana: 'ほ', romaji: 'ho', group: 'co_ban' },
                // ま行 (m row)
                { kana: 'ま', romaji: 'ma', group: 'co_ban' },
                { kana: 'み', romaji: 'mi', group: 'co_ban' },
                { kana: 'む', romaji: 'mu', group: 'co_ban' },
                { kana: 'め', romaji: 'me', group: 'co_ban' },
                { kana: 'も', romaji: 'mo', group: 'co_ban' },
                // や行 (y row) - with gaps
                { kana: 'や', romaji: 'ya', group: 'co_ban' },
                { kana: null, romaji: null, group: 'gap' }, // yi gap
                { kana: 'ゆ', romaji: 'yu', group: 'co_ban' },
                { kana: null, romaji: null, group: 'gap' }, // ye gap
                { kana: 'よ', romaji: 'yo', group: 'co_ban' },
                // ら行 (r row)
                { kana: 'ら', romaji: 'ra', group: 'co_ban' },
                { kana: 'り', romaji: 'ri', group: 'co_ban' },
                { kana: 'る', romaji: 'ru', group: 'co_ban' },
                { kana: 'れ', romaji: 're', group: 'co_ban' },
                { kana: 'ろ', romaji: 'ro', group: 'co_ban' },
                // わ行 (w row) - with gaps, plus ん
                { kana: 'わ', romaji: 'wa', group: 'co_ban' },
                { kana: null, romaji: null, group: 'gap' }, // wi gap
                { kana: null, romaji: null, group: 'gap' }, // wu gap
                { kana: null, romaji: null, group: 'gap' }, // we gap
                { kana: 'を', romaji: 'wo', group: 'co_ban' },
                { kana: 'ん', romaji: 'n', group: 'co_ban' }
            ],
            dakuten: [
                // が行 (ga row)
                { kana: 'が', romaji: 'ga', group: 'dakuten' },
                { kana: 'ぎ', romaji: 'gi', group: 'dakuten' },
                { kana: 'ぐ', romaji: 'gu', group: 'dakuten' },
                { kana: 'げ', romaji: 'ge', group: 'dakuten' },
                { kana: 'ご', romaji: 'go', group: 'dakuten' },
                // ざ行 (za row)
                { kana: 'ざ', romaji: 'za', group: 'dakuten' },
                { kana: 'じ', romaji: 'ji', group: 'dakuten' },
                { kana: 'ず', romaji: 'zu', group: 'dakuten' },
                { kana: 'ぜ', romaji: 'ze', group: 'dakuten' },
                { kana: 'ぞ', romaji: 'zo', group: 'dakuten' },
                // だ行 (da row)
                { kana: 'だ', romaji: 'da', group: 'dakuten' },
                { kana: 'ぢ', romaji: 'ji', group: 'dakuten' },
                { kana: 'づ', romaji: 'zu', group: 'dakuten' },
                { kana: 'で', romaji: 'de', group: 'dakuten' },
                { kana: 'ど', romaji: 'do', group: 'dakuten' },
                // ば行 (ba row)
                { kana: 'ば', romaji: 'ba', group: 'dakuten' },
                { kana: 'び', romaji: 'bi', group: 'dakuten' },
                { kana: 'ぶ', romaji: 'bu', group: 'dakuten' },
                { kana: 'べ', romaji: 'be', group: 'dakuten' },
                { kana: 'ぼ', romaji: 'bo', group: 'dakuten' },
                // ぱ行 (pa row - handakuten)
                { kana: 'ぱ', romaji: 'pa', group: 'dakuten' },
                { kana: 'ぴ', romaji: 'pi', group: 'dakuten' },
                { kana: 'ぷ', romaji: 'pu', group: 'dakuten' },
                { kana: 'ぺ', romaji: 'pe', group: 'dakuten' },
                { kana: 'ぽ', romaji: 'po', group: 'dakuten' }
            ],
            youon: [
                // きゃ行 (kya row)
                { kana: 'きゃ', romaji: 'kya', group: 'youon' },
                { kana: 'きゅ', romaji: 'kyu', group: 'youon' },
                { kana: 'きょ', romaji: 'kyo', group: 'youon' },
                // しゃ行 (sha row)
                { kana: 'しゃ', romaji: 'sha', group: 'youon' },
                { kana: 'しゅ', romaji: 'shu', group: 'youon' },
                { kana: 'しょ', romaji: 'sho', group: 'youon' },
                // ちゃ行 (cha row)
                { kana: 'ちゃ', romaji: 'cha', group: 'youon' },
                { kana: 'ちゅ', romaji: 'chu', group: 'youon' },
                { kana: 'ちょ', romaji: 'cho', group: 'youon' },
                // にゃ行 (nya row)
                { kana: 'にゃ', romaji: 'nya', group: 'youon' },
                { kana: 'にゅ', romaji: 'nyu', group: 'youon' },
                { kana: 'にょ', romaji: 'nyo', group: 'youon' },
                // ひゃ行 (hya row)
                { kana: 'ひゃ', romaji: 'hya', group: 'youon' },
                { kana: 'ひゅ', romaji: 'hyu', group: 'youon' },
                { kana: 'ひょ', romaji: 'hyo', group: 'youon' },
                // みゃ行 (mya row)
                { kana: 'みゃ', romaji: 'mya', group: 'youon' },
                { kana: 'みゅ', romaji: 'myu', group: 'youon' },
                { kana: 'みょ', romaji: 'myo', group: 'youon' },
                // りゃ行 (rya row)
                { kana: 'りゃ', romaji: 'rya', group: 'youon' },
                { kana: 'りゅ', romaji: 'ryu', group: 'youon' },
                { kana: 'りょ', romaji: 'ryo', group: 'youon' },
                // ぎゃ行 (gya row)
                { kana: 'ぎゃ', romaji: 'gya', group: 'youon' },
                { kana: 'ぎゅ', romaji: 'gyu', group: 'youon' },
                { kana: 'ぎょ', romaji: 'gyo', group: 'youon' },
                // じゃ行 (ja row)
                { kana: 'じゃ', romaji: 'ja', group: 'youon' },
                { kana: 'じゅ', romaji: 'ju', group: 'youon' },
                { kana: 'じょ', romaji: 'jo', group: 'youon' },
                // びゃ行 (bya row)
                { kana: 'びゃ', romaji: 'bya', group: 'youon' },
                { kana: 'びゅ', romaji: 'byu', group: 'youon' },
                { kana: 'びょ', romaji: 'byo', group: 'youon' },
                // ぴゃ行 (pya row)
                { kana: 'ぴゃ', romaji: 'pya', group: 'youon' },
                { kana: 'ぴゅ', romaji: 'pyu', group: 'youon' },
                { kana: 'ぴょ', romaji: 'pyo', group: 'youon' }
            ]
        },
        katakana: {
            name: 'Katakana',
            basic: [
                // ア行 (vowel row)
                { kana: 'ア', romaji: 'a', group: 'co_ban' },
                { kana: 'イ', romaji: 'i', group: 'co_ban' },
                { kana: 'ウ', romaji: 'u', group: 'co_ban' },
                { kana: 'エ', romaji: 'e', group: 'co_ban' },
                { kana: 'オ', romaji: 'o', group: 'co_ban' },
                // カ行 (k row)
                { kana: 'カ', romaji: 'ka', group: 'co_ban' },
                { kana: 'キ', romaji: 'ki', group: 'co_ban' },
                { kana: 'ク', romaji: 'ku', group: 'co_ban' },
                { kana: 'ケ', romaji: 'ke', group: 'co_ban' },
                { kana: 'コ', romaji: 'ko', group: 'co_ban' },
                // サ行 (s row)
                { kana: 'サ', romaji: 'sa', group: 'co_ban' },
                { kana: 'シ', romaji: 'shi', group: 'co_ban' },
                { kana: 'ス', romaji: 'su', group: 'co_ban' },
                { kana: 'セ', romaji: 'se', group: 'co_ban' },
                { kana: 'ソ', romaji: 'so', group: 'co_ban' },
                // タ行 (t row)
                { kana: 'タ', romaji: 'ta', group: 'co_ban' },
                { kana: 'チ', romaji: 'chi', group: 'co_ban' },
                { kana: 'ツ', romaji: 'tsu', group: 'co_ban' },
                { kana: 'テ', romaji: 'te', group: 'co_ban' },
                { kana: 'ト', romaji: 'to', group: 'co_ban' },
                // ナ行 (n row)
                { kana: 'ナ', romaji: 'na', group: 'co_ban' },
                { kana: 'ニ', romaji: 'ni', group: 'co_ban' },
                { kana: 'ヌ', romaji: 'nu', group: 'co_ban' },
                { kana: 'ネ', romaji: 'ne', group: 'co_ban' },
                { kana: 'ノ', romaji: 'no', group: 'co_ban' },
                // ハ行 (h row)
                { kana: 'ハ', romaji: 'ha', group: 'co_ban' },
                { kana: 'ヒ', romaji: 'hi', group: 'co_ban' },
                { kana: 'フ', romaji: 'fu', group: 'co_ban' },
                { kana: 'ヘ', romaji: 'he', group: 'co_ban' },
                { kana: 'ホ', romaji: 'ho', group: 'co_ban' },
                // マ行 (m row)
                { kana: 'マ', romaji: 'ma', group: 'co_ban' },
                { kana: 'ミ', romaji: 'mi', group: 'co_ban' },
                { kana: 'ム', romaji: 'mu', group: 'co_ban' },
                { kana: 'メ', romaji: 'me', group: 'co_ban' },
                { kana: 'モ', romaji: 'mo', group: 'co_ban' },
                // ヤ行 (y row) - with gaps
                { kana: 'ヤ', romaji: 'ya', group: 'co_ban' },
                { kana: null, romaji: null, group: 'gap' }, // yi gap
                { kana: 'ユ', romaji: 'yu', group: 'co_ban' },
                { kana: null, romaji: null, group: 'gap' }, // ye gap
                { kana: 'ヨ', romaji: 'yo', group: 'co_ban' },
                // ラ行 (r row)
                { kana: 'ラ', romaji: 'ra', group: 'co_ban' },
                { kana: 'リ', romaji: 'ri', group: 'co_ban' },
                { kana: 'ル', romaji: 'ru', group: 'co_ban' },
                { kana: 'レ', romaji: 're', group: 'co_ban' },
                { kana: 'ロ', romaji: 'ro', group: 'co_ban' },
                // ワ行 (w row) - with gaps, plus ン
                { kana: 'ワ', romaji: 'wa', group: 'co_ban' },
                { kana: null, romaji: null, group: 'gap' }, // wi gap
                { kana: null, romaji: null, group: 'gap' }, // wu gap
                { kana: null, romaji: null, group: 'gap' }, // we gap
                { kana: 'ヲ', romaji: 'wo', group: 'co_ban' },
                { kana: 'ン', romaji: 'n', group: 'co_ban' }
            ],
            dakuten: [
                // ガ行 (ga row)
                { kana: 'ガ', romaji: 'ga', group: 'dakuten' },
                { kana: 'ギ', romaji: 'gi', group: 'dakuten' },
                { kana: 'グ', romaji: 'gu', group: 'dakuten' },
                { kana: 'ゲ', romaji: 'ge', group: 'dakuten' },
                { kana: 'ゴ', romaji: 'go', group: 'dakuten' },
                // ザ行 (za row)
                { kana: 'ザ', romaji: 'za', group: 'dakuten' },
                { kana: 'ジ', romaji: 'ji', group: 'dakuten' },
                { kana: 'ズ', romaji: 'zu', group: 'dakuten' },
                { kana: 'ゼ', romaji: 'ze', group: 'dakuten' },
                { kana: 'ゾ', romaji: 'zo', group: 'dakuten' },
                // ダ行 (da row)
                { kana: 'ダ', romaji: 'da', group: 'dakuten' },
                { kana: 'ヂ', romaji: 'ji', group: 'dakuten' },
                { kana: 'ヅ', romaji: 'zu', group: 'dakuten' },
                { kana: 'デ', romaji: 'de', group: 'dakuten' },
                { kana: 'ド', romaji: 'do', group: 'dakuten' },
                // バ行 (ba row)
                { kana: 'バ', romaji: 'ba', group: 'dakuten' },
                { kana: 'ビ', romaji: 'bi', group: 'dakuten' },
                { kana: 'ブ', romaji: 'bu', group: 'dakuten' },
                { kana: 'ベ', romaji: 'be', group: 'dakuten' },
                { kana: 'ボ', romaji: 'bo', group: 'dakuten' },
                // パ行 (pa row - handakuten)
                { kana: 'パ', romaji: 'pa', group: 'dakuten' },
                { kana: 'ピ', romaji: 'pi', group: 'dakuten' },
                { kana: 'プ', romaji: 'pu', group: 'dakuten' },
                { kana: 'ペ', romaji: 'pe', group: 'dakuten' },
                { kana: 'ポ', romaji: 'po', group: 'dakuten' }
            ],
            youon: [
                // キャ行 (kya row)
                { kana: 'キャ', romaji: 'kya', group: 'youon' },
                { kana: 'キュ', romaji: 'kyu', group: 'youon' },
                { kana: 'キョ', romaji: 'kyo', group: 'youon' },
                // シャ行 (sha row)
                { kana: 'シャ', romaji: 'sha', group: 'youon' },
                { kana: 'シュ', romaji: 'shu', group: 'youon' },
                { kana: 'ショ', romaji: 'sho', group: 'youon' },
                // チャ行 (cha row)
                { kana: 'チャ', romaji: 'cha', group: 'youon' },
                { kana: 'チュ', romaji: 'chu', group: 'youon' },
                { kana: 'チョ', romaji: 'cho', group: 'youon' },
                // ニャ行 (nya row)
                { kana: 'ニャ', romaji: 'nya', group: 'youon' },
                { kana: 'ニュ', romaji: 'nyu', group: 'youon' },
                { kana: 'ニョ', romaji: 'nyo', group: 'youon' },
                // ヒャ行 (hya row)
                { kana: 'ヒャ', romaji: 'hya', group: 'youon' },
                { kana: 'ヒュ', romaji: 'hyu', group: 'youon' },
                { kana: 'ヒョ', romaji: 'hyo', group: 'youon' },
                // ミャ行 (mya row)
                { kana: 'ミャ', romaji: 'mya', group: 'youon' },
                { kana: 'ミュ', romaji: 'myu', group: 'youon' },
                { kana: 'ミョ', romaji: 'myo', group: 'youon' },
                // リャ行 (rya row)
                { kana: 'リャ', romaji: 'rya', group: 'youon' },
                { kana: 'リュ', romaji: 'ryu', group: 'youon' },
                { kana: 'リョ', romaji: 'ryo', group: 'youon' },
                // ギャ行 (gya row)
                { kana: 'ギャ', romaji: 'gya', group: 'youon' },
                { kana: 'ギュ', romaji: 'gyu', group: 'youon' },
                { kana: 'ギョ', romaji: 'gyo', group: 'youon' },
                // ジャ行 (ja row)
                { kana: 'ジャ', romaji: 'ja', group: 'youon' },
                { kana: 'ジュ', romaji: 'ju', group: 'youon' },
                { kana: 'ジョ', romaji: 'jo', group: 'youon' },
                // ビャ行 (bya row)
                { kana: 'ビャ', romaji: 'bya', group: 'youon' },
                { kana: 'ビュ', romaji: 'byu', group: 'youon' },
                { kana: 'ビョ', romaji: 'byo', group: 'youon' },
                // ピャ行 (pya row)
                { kana: 'ピャ', romaji: 'pya', group: 'youon' },
                { kana: 'ピュ', romaji: 'pyu', group: 'youon' },
                { kana: 'ピョ', romaji: 'pyo', group: 'youon' }
            ]
        }
    };

    // Computed totals for validation
    window.KANA_DATA.totals = {
        hiragana: {
            basic: window.KANA_DATA.hiragana.basic.filter(function(item) { return item.kana !== null; }).length,
            dakuten: window.KANA_DATA.hiragana.dakuten.length,
            youon: window.KANA_DATA.hiragana.youon.length,
            total: function() {
                return this.basic + this.dakuten + this.youon;
            }
        },
        katakana: {
            basic: window.KANA_DATA.katakana.basic.filter(function(item) { return item.kana !== null; }).length,
            dakuten: window.KANA_DATA.katakana.dakuten.length,
            youon: window.KANA_DATA.katakana.youon.length,
            total: function() {
                return this.basic + this.dakuten + this.youon;
            }
        }
    };
})();
