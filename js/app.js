/**
 * Japanese Learning App - Main Application
 * Vanilla JS, no frameworks, no build step
 */
(function() {
    'use strict';

    // ===== Storage Keys =====
    var STORAGE_PREFIX = 'jpapp_v1_';
    var STORAGE_HIRAGANA_LEARNED = STORAGE_PREFIX + 'hiragana_learned';
    var STORAGE_KATAKANA_LEARNED = STORAGE_PREFIX + 'katakana_learned';
    var STORAGE_VOCAB_LEARNED = STORAGE_PREFIX + 'vocab_learned';
    var STORAGE_KANJI_LEARNED = STORAGE_PREFIX + 'kanji_learned';
    var STORAGE_GRAMMAR_LEARNED = STORAGE_PREFIX + 'grammar_learned';
    var STORAGE_READING_BEST = STORAGE_PREFIX + 'reading_best';
    var STORAGE_LISTENING_CORRECT = STORAGE_PREFIX + 'listening_correct';
    var STORAGE_SENTENCE_DONE = STORAGE_PREFIX + 'sentence_done';
    var STORAGE_MOCK_BEST = STORAGE_PREFIX + 'mock_best';
    var STORAGE_CONVO_DONE = STORAGE_PREFIX + 'convo_done';
    var STORAGE_QUIZ_BEST = STORAGE_PREFIX + 'quiz_best';
    var STORAGE_PLACEMENT = STORAGE_PREFIX + 'placement_result';
    var STORAGE_ROADMAP_PACE = STORAGE_PREFIX + 'roadmap_pace';
    var STORAGE_ROADMAP_LEVEL = STORAGE_PREFIX + 'roadmap_level';
    var STORAGE_ROADMAP_LESSONS = STORAGE_PREFIX + 'roadmap_lessons';

    // ===== State =====
    var state = {
        currentTab: 'home',
        kanaScript: 'hiragana',
        kanaFilter: 'all',
        kanaView: 'table',
        kanaWriteSection: 'basic',
        kanaWriteIndex: 0,
        kanaGuideVisible: true,
        kanaPenSize: 6,
        kanjiLevel: 'N5',
        kanjiFilter: 'all',
        kanjiSearch: '',
        vocabLevel: 'N5',
        quizVocabLevel: 'N5',
        grammarLevel: 'N5',
        grammarSearch: '',
        expandedGrammarId: null,
        quizGrammarLevel: 'N5',
        practiceMode: 'reading',
        readingLevel: 'N5',
        listeningLevel: 'N5',
        practiceItemId: null,
        readingAnswers: {},
        practiceSubmitted: false,
        listeningRevealed: false,
        listeningSpeed: 0.9,
        revealKana: false,
        revealTranslation: false,
        sentenceLevel: 'N5',
        sentenceItemId: null,
        orderSelection: [],
        sentenceChecked: false,
        sentenceAnswerIndex: null,
        mockLevel: 'N5',
        mockRunning: false,
        mockQuestions: [],
        mockIndex: 0,
        mockAnswers: [],
        mockSubmitted: false,
        mockSecondsLeft: 900,
        mockTimerId: null,
        mockSelected: null,
        mockRevealScript: false,
        convoTopic: 'self',
        convoDialogueId: null,
        convoHideB: false,
        convoShowVi: true,
        convoQuizAnswers: {},
        convoQuizChecked: false,
        currentTheme: 'greetings',
        currentVocabIndex: 0,
        vocabShuffled: false,
        vocabList: [],
        quizMode: 'kana',
        quizKanjiLevel: 'N5',
        quizQuestionIndex: 0,
        quizScore: 0,
        quizQuestions: [],
        quizAnswered: false,
        quizAnswers: [],
        placementPhase: 'intro',
        placementIndex: 0,
        placementAnswers: {},
        placementResult: null,
        placementSecondsLeft: 900,
        placementTimerId: null,
        gameMode: 'memory',
        gameLevel: 'N5',
        gamePairType: 'kana_kanji',
        gameMemory: {},
        gameMatch: {},
        gameOrder: {},
        roadmapPace: 60,
        roadmapLevel: 'N5',
        roadmapLessonId: null,
        roadmapPractice: null
    };

    // ===== Storage Helpers =====
    function storageGet(key, defaultValue) {
        try {
            var item = localStorage.getItem(key);
            return item ? JSON.parse(item) : defaultValue;
        } catch (e) {
            return defaultValue;
        }
    }

    function storageSet(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            if (window.CloudSync && window.CloudSync.onLocalSave) {
                try {
                    window.CloudSync.onLocalSave(key);
                } catch (e) {}
            }
        } catch (e) {
            console.warn('Storage error:', e);
        }
    }

    function getLearnedKana(script) {
        return storageGet(script === 'hiragana' ? STORAGE_HIRAGANA_LEARNED : STORAGE_KATAKANA_LEARNED, []);
    }

    function toggleLearnedKana(script, kana) {
        var key = script === 'hiragana' ? STORAGE_HIRAGANA_LEARNED : STORAGE_KATAKANA_LEARNED;
        var learned = getLearnedKana(script);
        var index = learned.indexOf(kana);
        if (index === -1) {
            learned.push(kana);
        } else {
            learned.splice(index, 1);
        }
        storageSet(key, learned);
        return learned;
    }

    function getLearnedVocab() {
        return storageGet(STORAGE_VOCAB_LEARNED, []);
    }

    function toggleLearnedVocab(id) {
        var learned = getLearnedVocab();
        var index = learned.indexOf(id);
        if (index === -1) {
            learned.push(id);
        } else {
            learned.splice(index, 1);
        }
        storageSet(STORAGE_VOCAB_LEARNED, learned);
        return learned;
    }

    function getLearnedKanji() {
        return storageGet(STORAGE_KANJI_LEARNED, []);
    }

    function toggleLearnedKanji(id) {
        var learned = getLearnedKanji();
        var index = learned.indexOf(id);
        if (index === -1) {
            learned.push(id);
        } else {
            learned.splice(index, 1);
        }
        storageSet(STORAGE_KANJI_LEARNED, learned);
        return learned;
    }

    function getVocabDB() {
        if (window.VOCAB_ALL && window.VOCAB_ALL.levels) {
            return window.VOCAB_ALL;
        }
        return {
            levels: ['N5'],
            data: { N5: window.VOCAB_DATA || [] },
            themes: { N5: (window.VOCAB_DATA && window.VOCAB_DATA.themes) || {} },
            totals: { N5: (window.VOCAB_DATA && window.VOCAB_DATA.length) || 0 },
            total: (window.VOCAB_DATA && window.VOCAB_DATA.length) || 0
        };
    }

    function getGrammarDB() {
        if (window.GRAMMAR_DATA && window.GRAMMAR_DATA.levels) {
            return window.GRAMMAR_DATA;
        }
        return {
            levels: ['N5'],
            data: { N5: [] },
            totals: { N5: 0 },
            total: 0
        };
    }

    function getReadingDB() {
        if (window.READING_DATA && window.READING_DATA.levels) {
            return window.READING_DATA;
        }
        return {
            levels: ['N5'],
            data: { N5: [] },
            totals: { N5: 0 },
            total: 0
        };
    }

    function getListeningDB() {
        if (window.LISTENING_DATA && window.LISTENING_DATA.levels) {
            return window.LISTENING_DATA;
        }
        return {
            levels: ['N5'],
            data: { N5: [] },
            totals: { N5: 0 },
            total: 0
        };
    }

    function getSentenceDB() {
        if (window.SENTENCE_DATA && window.SENTENCE_DATA.levels) {
            return window.SENTENCE_DATA;
        }
        return {
            levels: ['N5'],
            data: { N5: [] },
            totals: { N5: 0 },
            total: 0
        };
    }

    function getSentenceDone() {
        return storageGet(STORAGE_SENTENCE_DONE, []);
    }

    function markSentenceDone(id) {
        var done = getSentenceDone();
        if (done.indexOf(id) === -1) {
            done.push(id);
            storageSet(STORAGE_SENTENCE_DONE, done);
        }
    }

    function getMockBest(level) {
        var bests = storageGet(STORAGE_MOCK_BEST, {});
        return bests[level] || null;
    }

    function setMockBest(level, score, total) {
        var bests = storageGet(STORAGE_MOCK_BEST, {});
        var current = bests[level];
        if (!current || score > current.score) {
            bests[level] = { score: score, total: total };
            storageSet(STORAGE_MOCK_BEST, bests);
        }
    }

    function getConvoDone() {
        return storageGet(STORAGE_CONVO_DONE, []);
    }

    function markConvoDone(id) {
        var done = getConvoDone();
        if (done.indexOf(id) === -1) {
            done.push(id);
            storageSet(STORAGE_CONVO_DONE, done);
        }
    }

    function getConvoDB() {
        if (window.CONVO_DATA && window.CONVO_DATA.topics) {
            return window.CONVO_DATA;
        }
        return { topics: [], total: 0 };
    }

    function getReadingBest(passageId) {
        var bests = storageGet(STORAGE_READING_BEST, {});
        return bests[passageId] || null;
    }

    function setReadingBest(passageId, score, total) {
        var bests = storageGet(STORAGE_READING_BEST, {});
        var current = bests[passageId];
        if (!current || score > current.score) {
            bests[passageId] = { score: score, total: total };
            storageSet(STORAGE_READING_BEST, bests);
        }
    }

    function getListeningCorrect(level) {
        var correct = storageGet(STORAGE_LISTENING_CORRECT, {});
        return correct[level] || [];
    }

    function addListeningCorrect(level, itemId) {
        var correct = storageGet(STORAGE_LISTENING_CORRECT, {});
        if (!correct[level]) correct[level] = [];
        if (correct[level].indexOf(itemId) === -1) {
            correct[level].push(itemId);
            storageSet(STORAGE_LISTENING_CORRECT, correct);
        }
    }

    function getLearnedGrammar() {
        return storageGet(STORAGE_GRAMMAR_LEARNED, []);
    }

    function toggleLearnedGrammar(id) {
        var learned = getLearnedGrammar();
        var index = learned.indexOf(id);
        if (index === -1) {
            learned.push(id);
        } else {
            learned.splice(index, 1);
        }
        storageSet(STORAGE_GRAMMAR_LEARNED, learned);
        return learned;
    }

    function getQuizBest(mode) {
        var best = storageGet(STORAGE_QUIZ_BEST, {});
        return best[mode] || 0;
    }

    function setQuizBest(mode, score) {
        var best = storageGet(STORAGE_QUIZ_BEST, {});
        if (score > (best[mode] || 0)) {
            best[mode] = score;
            storageSet(STORAGE_QUIZ_BEST, best);
        }
    }

    function getPlacementDB() {
        if (window.PLACEMENT_DATA && window.PLACEMENT_LEVELS) {
            return { data: window.PLACEMENT_DATA, levels: window.PLACEMENT_LEVELS };
        }
        return { data: [], levels: ['N5', 'N4', 'N3', 'N2', 'N1'] };
    }

    function getSavedPlacement() {
        return storageGet(STORAGE_PLACEMENT, null);
    }

    function savePlacement(result) {
        storageSet(STORAGE_PLACEMENT, result);
    }

    function computePlacementResult() {
        var placementDB = getPlacementDB();
        var levels = placementDB.levels;
        var data = placementDB.data;
        var scores = {};
        var levelStart = 0;
        var review = [];
        
        levels.forEach(function(level) {
            var levelCorrect = 0;
            for (var i = 0; i < 6; i++) {
                var qIndex = levelStart + i;
                var userAnswer = state.placementAnswers[qIndex];
                if (userAnswer !== undefined) {
                    var q = data[qIndex];
                    if (q && userAnswer === q.answer) {
                        levelCorrect++;
                    } else if (q) {
                        review.push({
                            index: qIndex,
                            level: level,
                            prompt: q.prompt,
                            passage: q.passage || null,
                            options: q.options,
                            answer: q.answer,
                            userAnswer: userAnswer,
                            explanation: q.explanation || ''
                        });
                    }
                } else {
                    var q = data[qIndex];
                    if (q) {
                        review.push({
                            index: qIndex,
                            level: level,
                            prompt: q.prompt,
                            passage: q.passage || null,
                            options: q.options,
                            answer: q.answer,
                            userAnswer: null,
                            explanation: q.explanation || ''
                        });
                    }
                }
            }
            scores[level] = levelCorrect;
            levelStart += 6;
        });
        
        var total = 0;
        levels.forEach(function(level) { total += scores[level]; });
        
        var determinedLevel = 'Dưới N5';
        if (scores['N5'] >= 4) {
            determinedLevel = 'N5';
            if (scores['N4'] >= 4) {
                determinedLevel = 'N4';
                if (scores['N3'] >= 4) {
                    determinedLevel = 'N3';
                    if (scores['N2'] >= 4) {
                        determinedLevel = 'N2';
                        if (scores['N1'] >= 4) {
                            determinedLevel = 'N1';
                        }
                    }
                }
            }
        }
        
        var now = new Date();
        var dateStr = (now.getDate() < 10 ? '0' : '') + now.getDate() + '/' + 
                      ((now.getMonth() + 1) < 10 ? '0' : '') + (now.getMonth() + 1) + '/' + 
                      now.getFullYear();
        
        return {
            level: determinedLevel,
            scores: scores,
            total: total,
            date: dateStr,
            review: review
        };
    }

    // ===== DOM Helpers =====
    function $(selector) {
        return document.querySelector(selector);
    }

    function $$(selector) {
        return document.querySelectorAll(selector);
    }

    function createElement(tag, className, html) {
        var el = document.createElement(tag);
        if (className) el.className = className;
        if (html) el.innerHTML = html;
        return el;
    }

    function setClass(el, className, active) {
        if (active) {
            el.classList.add(className);
        } else {
            el.classList.remove(className);
        }
    }

    // ===== Roadmap Lesson Model =====
    var roadmapLessonsCache = {};

    function getRoadmapLessonsForLevel(level) {
        if (roadmapLessonsCache[level]) return roadmapLessonsCache[level];
        var vocabDB = getVocabDB();
        var themes = vocabDB.themes[level] || {};
        var themeKeys = Object.keys(themes);
        var lessons = [];

        themeKeys.forEach(function(themeKey, idx) {
            var themeObj = themes[themeKey];
            var vocabList = (vocabDB.data[level] || []).filter(function(w) { return w.theme === themeKey; });

            var grammarDB = getGrammarDB();
            var levelGrammar = grammarDB.data[level] || [];
            var totalGrammar = levelGrammar.length;
            var gStart = Math.round(idx * totalGrammar / 8);
            var gEnd = Math.round((idx + 1) * totalGrammar / 8);
            var grammarList = levelGrammar.slice(gStart, gEnd);

            var kanjiData = (window.KANJI_DATA && KANJI_DATA.data) ? (KANJI_DATA.data[level] || []) : [];
            var totalKanji = kanjiData.length;
            var kStart = Math.round(idx * totalKanji / 8);
            var kEnd = Math.round((idx + 1) * totalKanji / 8);
            var kanjiList = kanjiData.slice(kStart, kEnd);

            lessons.push({
                id: 'lesson_' + level + '_' + idx,
                level: level,
                themeKey: themeKey,
                index: idx,
                title: themeObj.vi || themeKey,
                subtitle: themeObj.name || '',
                vocab: vocabList,
                grammar: grammarList,
                kanji: kanjiList,
                questions: generateLessonQuestions(vocabList, grammarList, kanjiList, level),
                totalQuestions: 8
            });
        });

        roadmapLessonsCache[level] = lessons;
        return lessons;
    }

    function generateLessonQuestions(vocab, grammar, kanji, level) {
        var questions = [];
        var shuffledVocab = vocab.slice().sort(function() { return Math.random() - 0.5; });
        var shuffledKanji = kanji.slice().sort(function() { return Math.random() - 0.5; });
        var shuffledGrammar = grammar.slice().sort(function() { return Math.random() - 0.5; });

        shuffledVocab.slice(0, 4).forEach(function(w) {
            var others = vocab.filter(function(x) { return x.id !== w.id; }).slice(0, 3);
            var options = [w.vi].concat(others.map(function(o) { return o.vi; }));
            options.sort(function() { return Math.random() - 0.5; });
            questions.push({
                type: 'vocab',
                prompt: t('Từ {0} có nghĩa là gì?', [w.kanji || w.kana]),
                options: options,
                answer: options.indexOf(w.vi),
                explanation: '「' + (w.kanji || w.kana) + '」: ' + w.vi,
                itemId: w.id
            });
        });

        shuffledKanji.slice(0, 2).forEach(function(k) {
            var others = kanji.filter(function(x) { return x.id !== k.id; }).slice(0, 3);
            var options = [k.vi].concat(others.map(function(o) { return o.vi; }));
            options.sort(function() { return Math.random() - 0.5; });
            questions.push({
                type: 'kanji',
                prompt: t('Kanji {0} có nghĩa là gì?', [k.kanji]),
                options: options,
                answer: options.indexOf(k.vi),
                explanation: k.kanji + (k.vi ? ' — ' + k.vi : ''),
                itemId: k.id
            });
        });

        shuffledGrammar.slice(0, 2).forEach(function(g) {
            var others = grammar.filter(function(x) { return x.id !== g.id; }).slice(0, 3);
            var options = [g.meaning].concat(others.map(function(o) { return o.meaning; }));
            options.sort(function() { return Math.random() - 0.5; });
            questions.push({
                type: 'grammar',
                prompt: t('Chọn nghĩa đúng cho: {0}', [g.pattern]),
                options: options,
                answer: options.indexOf(g.meaning),
                explanation: g.pattern + (g.structure ? ' (' + g.structure + ')' : '') + (g.meaning ? ' — ' + g.meaning : ''),
                itemId: g.id
            });
        });

        questions.sort(function() { return Math.random() - 0.5; });
        return questions;
    }

    function getLessonProgress(lessonId) {
        var all = storageGet(STORAGE_ROADMAP_LESSONS, {});
        return all[lessonId] || null;
    }

    function saveLessonProgress(lessonId, score, total) {
        var all = storageGet(STORAGE_ROADMAP_LESSONS, {});
        var ratio = total > 0 ? score / total : 0;
        var newStars = ratio >= 0.9 ? 3 : (ratio >= 0.7 ? 2 : (ratio >= 0.5 ? 1 : 0));
        var existing = all[lessonId];
        if (!existing || newStars > existing.stars || (newStars === existing.stars && score > existing.score)) {
            all[lessonId] = { stars: newStars, score: score, total: total };
            storageSet(STORAGE_ROADMAP_LESSONS, all);
        }
        return all[lessonId];
    }

    // ===== Tab Navigation =====
    function switchTab(tabId) {
        state.currentTab = tabId;
        
        $$('.tab-btn').forEach(function(btn) {
            setClass(btn, 'active', btn.dataset.tab === tabId);
        });
        
        $$('.tab-panel').forEach(function(panel) {
            setClass(panel, 'active', panel.id === tabId);
        });
        
        if (tabId !== 'placement' && state.placementTimerId) {
            stopPlacementTimer();
        }
        
        if (tabId === 'home') {
            renderDashboard();
        } else if (tabId === 'roadmap') {
            renderRoadmapTab();
        } else if (tabId === 'kana') {
            renderKanaTab();
        } else if (tabId === 'kanji') {
            renderKanjiTab();
        } else if (tabId === 'grammar') {
            renderGrammarTab();
        } else if (tabId === 'practice') {
            renderPracticeTab();
        } else if (tabId === 'vocab') {
            renderVocabTab();
        } else if (tabId === 'quiz') {
            renderQuizTab();
        } else if (tabId === 'placement') {
            renderPlacementTab();
        } else if (tabId === 'games') {
            renderGamesTab();
        }
    }

    // ===== Dashboard =====
    function kanaSectionProgress(script) {
        var data = KANA_DATA[script];
        var learned = getLearnedKana(script);
        var basicItems = data.basic.filter(function (k) { return k.kana; });
        function count(items) {
            return items.filter(function (k) { return learned.indexOf(k.kana) !== -1; }).length;
        }
        return {
            basic: count(basicItems) + '/' + basicItems.length,
            dakuten: count(data.dakuten) + '/' + data.dakuten.length,
            youon: count(data.youon) + '/' + data.youon.length
        };
    }

    function updateKanaCard(card, script) {
        var progress = kanaSectionProgress(script);
        card.querySelectorAll('.kana-bd-row').forEach(function (row) {
            var val = row.querySelector('.bd-val');
            if (val) val.textContent = progress[row.dataset.section];
        });
    }

    function renderDashboard() {
        var kanjiLearned = getLearnedKanji().length;
        var kanjiTotal = (window.KANJI_DATA && KANJI_DATA.total) || 500;
        var vocabDB = getVocabDB();
        var grammarDB = getGrammarDB();
        
        var hiraCard = $('#dash-hiragana');
        var kataCard = $('#dash-katakana');
        var vocabCard = $('#dash-vocab');
        var kanjiCard = $('#dash-kanji');
        var grammarCard = $('#dash-grammar');
        
        if (hiraCard) updateKanaCard(hiraCard, 'hiragana');
        if (kataCard) updateKanaCard(kataCard, 'katakana');
        
        if (vocabCard) {
            var learned = getLearnedVocab();
            vocabDB.levels.forEach(function(level) {
                var row = vocabCard.querySelector('.kana-bd-row[data-vlevel="' + level + '"]');
                if (row) {
                    var levelData = vocabDB.data[level] || [];
                    var levelTotal = vocabDB.totals[level] || levelData.length;
                    var levelLearned = levelData.filter(function(v) { return learned.indexOf(v.id) !== -1; }).length;
                    row.querySelector('.bd-val').textContent = levelLearned + '/' + levelTotal;
                }
            });
        }
        
        if (kanjiCard) {
            kanjiCard.querySelector('.progress-value').textContent = kanjiLearned + '/' + kanjiTotal;
            kanjiCard.querySelector('.progress-fill').style.width = (kanjiLearned / kanjiTotal * 100) + '%';
        }
        
        if (grammarCard) {
            var learned = getLearnedGrammar();
            grammarDB.levels.forEach(function(level) {
                var row = grammarCard.querySelector('.kana-bd-row[data-glevel="' + level + '"]');
                if (row) {
                    var levelData = grammarDB.data[level] || [];
                    var levelTotal = grammarDB.totals[level] || levelData.length;
                    var levelLearned = levelData.filter(function(g) { return learned.indexOf(g.id) !== -1; }).length;
                    row.querySelector('.bd-val').textContent = levelLearned + '/' + levelTotal;
                }
            });
        }
        
        var bestKana = getQuizBest('kana');
        var bestVocabN5 = getQuizBest('vocab:N5');
        var bestVocabN4 = getQuizBest('vocab:N4');
        var bestVocabN3 = getQuizBest('vocab:N3');
        var bestVocabN2 = getQuizBest('vocab:N2');
        var bestVocabN1 = getQuizBest('vocab:N1');
        var bestVocabLegacy = getQuizBest('vocab');
        var bestMixed = getQuizBest('mixed');
        var bestKanjiN5 = getQuizBest('kanji:N5');
        var bestKanjiN4 = getQuizBest('kanji:N4');
        var bestKanjiN3 = getQuizBest('kanji:N3');
        var bestKanjiN2 = getQuizBest('kanji:N2');
        var bestKanjiN1 = getQuizBest('kanji:N1');
        var bestGrammarN5 = getQuizBest('grammar:N5');
        var bestGrammarN4 = getQuizBest('grammar:N4');
        var bestGrammarN3 = getQuizBest('grammar:N3');
        var bestGrammarN2 = getQuizBest('grammar:N2');
        var bestGrammarN1 = getQuizBest('grammar:N1');
        
        var readingDB = getReadingDB();
        var listeningDB = getListeningDB();
        var readingBests = {};
        readingDB.levels.forEach(function(level) {
            var levelData = readingDB.data[level] || [];
            var bestScore = 0;
            var bestTotal = 0;
            levelData.forEach(function(passage) {
                var best = getReadingBest(passage.id);
                if (best && best.score > bestScore) {
                    bestScore = best.score;
                    bestTotal = best.total;
                }
            });
            if (bestTotal > 0) {
                readingBests[level] = bestScore + '/' + bestTotal;
            }
        });
        
        var listeningBests = {};
        listeningDB.levels.forEach(function(level) {
            var levelData = listeningDB.data[level] || [];
            var correctItems = getListeningCorrect(level);
            if (correctItems.length > 0) {
                listeningBests[level] = correctItems.length + '/' + levelData.length;
            }
        });
        
        var scoresEl = $('#dash-scores');
        if (scoresEl) {
            var parts = [];
            if (bestKana > 0) parts.push(t('Kana: {0}/10', [bestKana]));
            if (bestVocabN5 > 0) parts.push(t('Từ vựng N5: {0}/10', [bestVocabN5]));
                        else if (bestVocabLegacy > 0) parts.push(t('Từ vựng N5: {0}/10', [bestVocabLegacy]));
            if (bestVocabN4 > 0) parts.push(t('Từ vựng N4: {0}/10', [bestVocabN4]));
            if (bestVocabN3 > 0) parts.push(t('Từ vựng N3: {0}/10', [bestVocabN3]));
            if (bestVocabN2 > 0) parts.push(t('Từ vựng N2: {0}/10', [bestVocabN2]));
            if (bestVocabN1 > 0) parts.push(t('Từ vựng N1: {0}/10', [bestVocabN1]));
            if (bestMixed > 0) parts.push(t('Tổng hợp: {0}/10', [bestMixed]));
            if (bestKanjiN5 > 0) parts.push(t('Kanji N5: {0}/10', [bestKanjiN5]));
            if (bestKanjiN4 > 0) parts.push(t('Kanji N4: {0}/10', [bestKanjiN4]));
            if (bestKanjiN3 > 0) parts.push(t('Kanji N3: {0}/10', [bestKanjiN3]));
            if (bestKanjiN2 > 0) parts.push(t('Kanji N2: {0}/10', [bestKanjiN2]));
            if (bestKanjiN1 > 0) parts.push(t('Kanji N1: {0}/10', [bestKanjiN1]));
            if (bestGrammarN5 > 0) parts.push(t('Ngữ pháp N5: {0}/10', [bestGrammarN5]));
            if (bestGrammarN4 > 0) parts.push(t('Ngữ pháp N4: {0}/10', [bestGrammarN4]));
            if (bestGrammarN3 > 0) parts.push(t('Ngữ pháp N3: {0}/10', [bestGrammarN3]));
            if (bestGrammarN2 > 0) parts.push(t('Ngữ pháp N2: {0}/10', [bestGrammarN2]));
            if (bestGrammarN1 > 0) parts.push(t('Ngữ pháp N1: {0}/10', [bestGrammarN1]));
            if (readingBests.N5) parts.push(t('Đọc hiểu N5: {0}', [readingBests.N5]));
            if (readingBests.N4) parts.push(t('Đọc hiểu N4: {0}', [readingBests.N4]));
            if (readingBests.N3) parts.push(t('Đọc hiểu N3: {0}', [readingBests.N3]));
            if (readingBests.N2) parts.push(t('Đọc hiểu N2: {0}', [readingBests.N2]));
            if (readingBests.N1) parts.push(t('Đọc hiểu N1: {0}', [readingBests.N1]));
            if (listeningBests.N5) parts.push(t('Nghe hiểu N5: {0}', [listeningBests.N5]));
            if (listeningBests.N4) parts.push(t('Nghe hiểu N4: {0}', [listeningBests.N4]));
            if (listeningBests.N3) parts.push(t('Nghe hiểu N3: {0}', [listeningBests.N3]));
            if (listeningBests.N2) parts.push(t('Nghe hiểu N2: {0}', [listeningBests.N2]));
            if (listeningBests.N1) parts.push(t('Nghe hiểu N1: {0}', [listeningBests.N1]));
            if (parts.length > 0) {
                scoresEl.innerHTML = t('Điểm cao nhất') + '<br><strong>' + parts.join(' | ') + '</strong>';
            } else {
                scoresEl.innerHTML = t('Chưa có kỷ lục') + '<br><small style="color: var(--color-muted); display: block; margin-top: 4px;">' + t('Hoàn thành một lượt quiz để lưu kỷ lục.') + '</small>';
            }
        }
    }

    // ===== Roadmap Tab =====
    var JLPT_LEVELS = ['N5', 'N4', 'N3', 'N2', 'N1'];
    var JLPT_HOURS = { N5: 150, N4: 300, N3: 600, N2: 1000, N1: 1800 };
    var JLPT_DESCRIPTIONS = {
        N5: 'Nền tảng: bảng chữ cái, kanji cơ bản, mẫu câu đơn giản',
        N4: 'Giao tiếp cơ bản: thể て/ない, so sánh, đời sống hằng ngày',
        N3: 'Trung cấp: câu điều kiện, bị động, đọc hiểu đoạn vừa',
        N2: 'Trung cao cấp: kính ngữ, đọc báo, nghe hội thoại dài',
        N1: 'Cao cấp: thành ngữ, văn viết, đọc hiểu chuyên sâu'
    };
    var PACE_OPTIONS = [
        { minutes: 15, label: '15 phút/ngày' },
        { minutes: 30, label: '30 phút/ngày' },
        { minutes: 60, label: '1 giờ/ngày' },
        { minutes: 120, label: '2 giờ/ngày' }
    ];

    function formatRoadmapDuration(hours, minutesPerDay) {
        var days = hours / (minutesPerDay / 60);
        if (days < 1) return t('~vài giờ');
        if (days < 14) return t('~{0} ngày', [Math.round(days)]);
        if (days < 60) return t('~{0} tuần', [Math.round(days / 7)]);
        var months = days / 30;
        if (months < 12) return t('~{0} tháng', [Math.round(months)]);
        var years = months / 12;
        return t('~{0} năm', [years >= 2 ? Math.round(years) : Math.round(years * 10) / 10]);
    }

    function roadmapHash(str) {
        var h = 2166136261;
        for (var i = 0; i < str.length; i++) {
            h ^= str.charCodeAt(i);
            h = Math.imul(h, 16777619);
        }
        return h >>> 0;
    }

    function roadmapRng(seed) {
        var a = seed >>> 0;
        return function() {
            a = (a + 0x6D2B79F5) | 0;
            var t = Math.imul(a ^ (a >>> 15), 1 | a);
            t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
            return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
    }

    var SCENERY_TYPES = [
        'treeRound', 'treeRound', 'treeRound',
        'pine', 'pine',
        'teal', 'teal',
        'bush', 'bush', 'bush',
        'flowers', 'flowers', 'flowers', 'flowers',
        'grass', 'grass', 'grass',
        'sprout', 'sprout',
        'mushroom', 'rock'
    ];
    var SCENERY_PETALS = ['#ff9ec4', '#c9b3f5', '#ffe08a', '#ff9b85', '#ffc2d9'];

    function scenerySvg(type, rnd) {
        if (type === 'treeRound') {
            return '<ellipse cx="0" cy="1" rx="25" ry="7" fill="#d8efd8"/>' +
                '<rect x="-3.5" y="-20" width="7" height="21" rx="3" fill="#8b5e3c"/>' +
                '<circle cx="-11" cy="-30" r="13" fill="#7fc47f"/>' +
                '<circle cx="11" cy="-29" r="13" fill="#8fcb8f"/>' +
                '<circle cx="0" cy="-41" r="15" fill="#9ad49a"/>' +
                '<circle cx="-5" cy="-45" r="5" fill="#c2e7c2" opacity="0.75"/>' +
                '<circle cx="11" cy="-39" r="3.2" fill="#c2e7c2" opacity="0.7"/>';
        }
        if (type === 'pine') {
            return '<ellipse cx="0" cy="1" rx="21" ry="6" fill="#d8efd8"/>' +
                '<rect x="-3" y="-15" width="6" height="16" rx="2.5" fill="#8b5e3c"/>' +
                '<polygon points="0,-62 17,-30 -17,-30" fill="#7cc48a"/>' +
                '<polygon points="0,-50 21,-15 -21,-15" fill="#96d3a4"/>' +
                '<polygon points="0,-43 12,-23 -12,-23" fill="#b2e3bd" opacity="0.55"/>';
        }
        if (type === 'teal') {
            return '<ellipse cx="0" cy="1" rx="20" ry="6" fill="#d8efd8"/>' +
                '<rect x="-3" y="-16" width="6" height="17" rx="2.5" fill="#8b5e3c"/>' +
                '<circle cx="0" cy="-34" r="18" fill="#2f8f8f"/>' +
                '<circle cx="-8" cy="-42" r="10" fill="#3fa3a3"/>' +
                '<circle cx="9" cy="-25" r="6.5" fill="#277c7c" opacity="0.75"/>';
        }
        if (type === 'bush') {
            return '<ellipse cx="0" cy="1" rx="23" ry="6" fill="#d8efd8"/>' +
                '<circle cx="-12" cy="-9" r="10" fill="#7fc47f"/>' +
                '<circle cx="1" cy="-12" r="13" fill="#95d194"/>' +
                '<circle cx="13" cy="-8" r="9" fill="#6bb877"/>' +
                '<circle cx="-4" cy="-16" r="3.4" fill="#c6ecc6" opacity="0.8"/>' +
                '<circle cx="7" cy="-17" r="2.2" fill="#ff9ec4"/>' +
                '<circle cx="-10" cy="-5" r="2" fill="#ffd166"/>';
        }
        if (type === 'flowers') {
            var petal = SCENERY_PETALS[Math.floor(rnd() * SCENERY_PETALS.length) % SCENERY_PETALS.length];
            return '<path d="M0 0 Q -1.5 -8 0 -15" stroke="#5aa860" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
                '<ellipse cx="-5" cy="-7" rx="4.5" ry="2.4" fill="#7fc47f" transform="rotate(-30 -5 -7)"/>' +
                '<ellipse cx="5" cy="-9" rx="4.5" ry="2.4" fill="#7fc47f" transform="rotate(30 5 -9)"/>' +
                '<g transform="translate(0 -19)">' +
                    '<circle cx="0" cy="-5" r="4" fill="' + petal + '"/>' +
                    '<circle cx="4.8" cy="-1.5" r="4" fill="' + petal + '"/>' +
                    '<circle cx="3" cy="4.2" r="4" fill="' + petal + '"/>' +
                    '<circle cx="-3" cy="4.2" r="4" fill="' + petal + '"/>' +
                    '<circle cx="-4.8" cy="-1.5" r="4" fill="' + petal + '"/>' +
                    '<circle cx="0" cy="0" r="3" fill="#ffd166"/>' +
                '</g>';
        }
        if (type === 'grass') {
            return '<path d="M-10 0 Q -8 -11 -12 -17 M-2 0 Q -2 -13 -1 -20 M6 0 Q 7 -11 11 -15 M13 0 Q 15 -5 18 -7" stroke="#6fbf73" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
        }
        if (type === 'sprout') {
            return '<path d="M0 0 Q -1 -7 0 -13" stroke="#5aa860" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
                '<ellipse cx="-5" cy="-13" rx="5" ry="2.6" fill="#8fd196" transform="rotate(-28 -5 -13)"/>' +
                '<ellipse cx="5" cy="-15" rx="5" ry="2.6" fill="#7fc47f" transform="rotate(28 5 -15)"/>';
        }
        if (type === 'mushroom') {
            return '<ellipse cx="0" cy="1" rx="11" ry="3.5" fill="#d8efd8"/>' +
                '<rect x="-2.5" y="-9" width="5" height="10" rx="2" fill="#f3e3d3"/>' +
                '<path d="M-11 -8 Q -11 -20 0 -20 Q 11 -20 11 -8 Z" fill="#e8604c"/>' +
                '<circle cx="-5" cy="-14" r="1.8" fill="#fff"/>' +
                '<circle cx="3" cy="-16" r="1.5" fill="#fff"/>' +
                '<circle cx="6" cy="-11" r="1.4" fill="#fff"/>';
        }
        return '<ellipse cx="0" cy="1" rx="14" ry="4" fill="#e3e8e3"/>' +
            '<path d="M-12 0 Q -13 -8 -6 -12 Q 2 -17 9 -10 Q 14 -5 11 0 Z" fill="#cbd5d0"/>' +
            '<path d="M-8 -9 Q -1 -14 5 -9 Q -1 -5 -8 -9 Z" fill="#e6ede9"/>';
    }

    function butterflySvg() {
        return '<ellipse cx="-4.6" cy="-2" rx="5" ry="3.6" fill="#ffd166" transform="rotate(-24 -4.6 -2)"/>' +
            '<ellipse cx="4.6" cy="-2" rx="5" ry="3.6" fill="#ff9ec4" transform="rotate(24 4.6 -2)"/>' +
            '<ellipse cx="-4" cy="2.2" rx="3.6" ry="2.6" fill="#ffb26b" transform="rotate(20 -4 2.2)"/>' +
            '<ellipse cx="4" cy="2.2" rx="3.6" ry="2.6" fill="#ffb26b" transform="rotate(-20 4 2.2)"/>' +
            '<rect x="-0.9" y="-4" width="1.8" height="8" rx="0.9" fill="#4a4640"/>';
    }

    function drawRoadmapScenery(pathWrap, svg, pr, pts) {
        var old = svg.querySelector('.roadmap-scenery');
        if (old && old.parentNode) old.parentNode.removeChild(old);
        var oldFg = svg.querySelector('.roadmap-scenery-fg');
        if (oldFg && oldFg.parentNode) oldFg.parentNode.removeChild(oldFg);
        var g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        g.setAttribute('class', 'roadmap-scenery');
        var fg = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        fg.setAttribute('class', 'roadmap-scenery-fg');
        var w = pr.width;
        var h = pr.height;
        if (w < 60 || h < 120) {
            svg.insertBefore(g, svg.firstChild);
            svg.appendChild(fg);
            return;
        }
        var rnd = roadmapRng(roadmapHash(String(state.roadmapLevel || 'N5')));
        var scale = Math.max(0.6, Math.min(1.2, w / 760));
        var band = Math.max(34, Math.min(150, w * 0.16));
        var step = 122 * scale;
        var html = '';

        function addItem(type, x, yy, sc, rot) {
            var cls = '';
            var style = '';
            if (type === 'treeRound' || type === 'pine' || type === 'teal') {
                cls = 'sc-sway';
                style = 'animation:scSway ' + (4.6 + rnd() * 2.2).toFixed(2) + 's ease-in-out -' + (rnd() * 6).toFixed(2) + 's infinite alternate;--sc-sway:' + (1.9 + rnd() * 1.1).toFixed(2) + 'deg';
            } else if (type === 'bush') {
                cls = 'sc-sway';
                style = 'animation:scSway ' + (4 + rnd() * 1.6).toFixed(2) + 's ease-in-out -' + (rnd() * 5).toFixed(2) + 's infinite alternate;--sc-sway:' + (1 + rnd() * 0.7).toFixed(2) + 'deg';
            } else if (type === 'flowers' || type === 'grass' || type === 'sprout') {
                cls = 'sc-bob';
                style = 'animation:scBob ' + (3 + rnd() * 1.6).toFixed(2) + 's ease-in-out -' + (rnd() * 4).toFixed(2) + 's infinite alternate';
            }
            html += '<g transform="translate(' + x.toFixed(1) + ' ' + yy.toFixed(1) + ') rotate(' + rot.toFixed(2) + ') scale(' + sc.toFixed(3) + ')">' +
                '<g class="sc-item' + (cls ? ' ' + cls : '') + '"' + (style ? ' style="' + style + '"' : '') + '>' + scenerySvg(type, rnd) + '</g></g>';
        }

        for (var side = 0; side < 2; side++) {
            var y = (70 + rnd() * 46) * scale;
            var placed = 0;
            while (y <= h - 24 * scale && placed < 60) {
                placed++;
                var type = SCENERY_TYPES[Math.floor(rnd() * SCENERY_TYPES.length) % SCENERY_TYPES.length];
                var ax = band * (0.3 + rnd() * 0.62);
                var x = side === 0 ? ax : w - ax;
                var yy = y + (rnd() - 0.5) * 26 * scale;
                if (yy < 66 * scale) yy = 66 * scale;
                if (yy > h - 22 * scale) yy = h - 22 * scale;
                var sc = scale * (0.88 + rnd() * 0.3);
                if (w < 420 && (type === 'treeRound' || type === 'pine' || type === 'teal')) sc *= 0.85;
                addItem(type, x, yy, sc, (rnd() - 0.5) * 8);
                if (rnd() < 0.5) {
                    var smallTypes = ['flowers', 'grass', 'sprout', 'bush', 'mushroom'];
                    var st = smallTypes[Math.floor(rnd() * smallTypes.length) % smallTypes.length];
                    var dx = (side === 0 ? 1 : -1) * (16 + rnd() * 12) * scale;
                    var dy = (rnd() * 10) * scale;
                    addItem(st, x + dx, yy + dy, sc * (0.8 + rnd() * 0.2), (rnd() - 0.5) * 10);
                }
                y += step * (0.5 + rnd() * 0.95);
            }
        }

        var pathSideTypes = ['flowers', 'grass', 'sprout', 'mushroom', 'rock', 'flowers'];
        if (pts && pts.length) {
            for (var pi = 0; pi < pts.length; pi++) {
                if (Math.abs(pts[pi].x - w / 2) > 6) continue;
                for (var sd = 0; sd < 2; sd++) {
                    var pt = pathSideTypes[Math.floor(rnd() * pathSideTypes.length) % pathSideTypes.length];
                    var off = (60 + rnd() * 16) * Math.max(0.8, scale);
                    var px = pts[pi].x + (sd === 0 ? -off : off);
                    var py = pts[pi].y + (18 + rnd() * 12) * Math.max(0.8, scale);
                    if (px < 14 || px > w - 14) continue;
                    addItem(pt, px, py, scale * (0.62 + rnd() * 0.16), (rnd() - 0.5) * 10);
                }
            }
        }

        var bflyCount = w < 500 ? 2 : 3;
        for (var bi = 0; bi < bflyCount; bi++) {
            var leftSide = rnd() < 0.5;
            var bxo = band * (0.2 + rnd() * 0.6);
            var bx = leftSide ? bxo : w - bxo;
            var by = (70 + rnd() * Math.max(60, h / scale - 140)) * scale;
            var bdur = 6 + rnd() * 3;
            var bdel = rnd() * bdur;
            var bsc = scale * (0.72 + rnd() * 0.25);
            html += '<g transform="translate(' + bx.toFixed(1) + ' ' + by.toFixed(1) + ') scale(' + bsc.toFixed(3) + ')">' +
                '<g class="sc-butterfly" style="animation:scButterfly ' + bdur.toFixed(2) + 's ease-in-out -' + bdel.toFixed(2) + 's infinite">' + butterflySvg() + '</g></g>';
        }

        var fgHtml = '';
        var petalCount = w < 500 ? 3 : 6;
        for (var f = 0; f < petalCount; f++) {
            var fx = 14 + rnd() * (w - 28);
            var fdur = 7.5 + rnd() * 5;
            var fdel = rnd() * fdur;
            var fsc = scale * (0.75 + rnd() * 0.5);
            var drift = ((rnd() - 0.5) * 110).toFixed(0);
            var fallH = ((h + 60) / fsc).toFixed(0);
            var pcol = SCENERY_PETALS[Math.floor(rnd() * SCENERY_PETALS.length) % SCENERY_PETALS.length];
            fgHtml += '<g transform="translate(' + fx.toFixed(1) + ' 0) scale(' + fsc.toFixed(3) + ')">' +
                '<g class="sc-petal" style="animation:scPetalFall ' + fdur.toFixed(2) + 's linear -' + fdel.toFixed(2) + 's infinite;--fall-h:' + fallH + 'px;--drift:' + drift + 'px">' +
                '<ellipse cx="0" cy="0" rx="4.2" ry="2.3" fill="' + pcol + '"/>' +
                '<ellipse cx="-1" cy="-0.8" rx="2" ry="1" fill="#fff" opacity="0.55"/>' +
                '</g></g>';
        }

        g.innerHTML = html;
        fg.innerHTML = fgHtml;
        svg.insertBefore(g, svg.firstChild);
        svg.appendChild(fg);
    }

    function drawRoadmapRoads() {
        var paths = document.querySelectorAll('.roadmap-unit-path');
        for (var p = 0; p < paths.length; p++) {
            var pathWrap = paths[p];
            var svg = pathWrap.querySelector('.roadmap-road-svg');
            if (!svg) continue;
            var pr = pathWrap.getBoundingClientRect();
            if (pr.width < 20 || pr.height < 20) continue;
            var hexes = pathWrap.querySelectorAll('.roadmap-hex');
            if (hexes.length < 2) continue;
            var pts = [];
            for (var i = 0; i < hexes.length; i++) {
                var hr = hexes[i].getBoundingClientRect();
                pts.push({ x: hr.left + hr.width / 2 - pr.left, y: hr.top + hr.height / 2 - pr.top });
            }
            var first = pts[0];
            var last = pts[pts.length - 1];
            var d = 'M ' + first.x.toFixed(1) + ' ' + (first.y - 14).toFixed(1) + ' L ' + first.x.toFixed(1) + ' ' + first.y.toFixed(1);
            for (var j = 1; j < pts.length; j++) {
                var a = pts[j - 1];
                var bb = pts[j];
                var my = ((a.y + bb.y) / 2).toFixed(1);
                d += ' C ' + a.x.toFixed(1) + ' ' + my + ' ' + bb.x.toFixed(1) + ' ' + my + ' ' + bb.x.toFixed(1) + ' ' + bb.y.toFixed(1);
            }
            d += ' L ' + last.x.toFixed(1) + ' ' + (last.y + 14).toFixed(1);
            svg.setAttribute('width', Math.round(pr.width));
            svg.setAttribute('height', Math.round(pr.height));
            svg.setAttribute('viewBox', '0 0 ' + pr.width.toFixed(1) + ' ' + pr.height.toFixed(1));
            var bg = svg.querySelector('.roadmap-road-bg');
            var dash = svg.querySelector('.roadmap-road-dash');
            if (bg) bg.setAttribute('d', d);
            if (dash) dash.setAttribute('d', d);
            drawRoadmapScenery(pathWrap, svg, pr, pts);
        }
    }

    function renderRoadmapTab() {
        var container = $('#roadmap-content');
        if (!container) return;
        container.innerHTML = '';

        state.roadmapPace = storageGet(STORAGE_ROADMAP_PACE, 60);
        var savedRoadmapLevel = storageGet(STORAGE_ROADMAP_LEVEL, 'N5');
        state.roadmapLevel = JLPT_LEVELS.indexOf(savedRoadmapLevel) !== -1 ? savedRoadmapLevel : 'N5';

        if (!state.roadmapLessonId) {
            renderRoadmapMap(container);
        } else {
            var lessons = getRoadmapLessonsForLevel(state.roadmapLevel);
            var lesson = lessons.find(function(l) { return l.id === state.roadmapLessonId; });
            if (!lesson) {
                state.roadmapLessonId = null;
                state.roadmapPractice = null;
                renderRoadmapMap(container);
                return;
            }
            if (!state.roadmapPractice) {
                renderRoadmapLesson(container, lesson);
            } else if (!state.roadmapPractice.checked) {
                renderRoadmapPractice(container, lesson);
            } else {
                renderRoadmapResult(container, lesson);
            }
        }
    }

    function renderRoadmapMap(container) {
        var savedPlacement = getSavedPlacement();

        var headerEl = createElement('div', 'roadmap-header mb-6');
        headerEl.innerHTML =
            '<h2 class="roadmap-title">' + t('Lộ trình học N5 → N1') + '</h2>' +
            '<p class="roadmap-subtitle">' + t('Ước tính thời gian dựa trên chuẩn JLPT cho người tự học từ đầu; thực tế nhanh/chậm tùy mỗi người.') + '</p>';
        if (savedPlacement) {
            var chipEl = createElement('div', 'roadmap-current-chip', t('Trình độ hiện tại (bài test): {0}', [savedPlacement.level]));
            headerEl.appendChild(chipEl);
        }
        container.appendChild(headerEl);

        var levelTabsEl = createElement('div', 'roadmap-level-tabs mb-6');
        JLPT_LEVELS.forEach(function(level) {
            var tabBtn = createElement('button', 'roadmap-level-tab' + (state.roadmapLevel === level ? ' active' : ''), level);
            tabBtn.addEventListener('click', function() {
                state.roadmapLevel = level;
                storageSet(STORAGE_ROADMAP_LEVEL, level);
                state.roadmapLessonId = null;
                state.roadmapPractice = null;
                renderRoadmapTab();
            });
            levelTabsEl.appendChild(tabBtn);
        });
        container.appendChild(levelTabsEl);

        var paceSectionEl = createElement('div', 'roadmap-pace mb-6');
        var paceLabelEl = createElement('div', 'roadmap-pace-label', t('Nhịp học'));
        paceSectionEl.appendChild(paceLabelEl);
        var paceBtnsEl = createElement('div', 'roadmap-pace-btns');
        PACE_OPTIONS.forEach(function(opt) {
            var btn = createElement('button', 'roadmap-pace-btn' + (state.roadmapPace === opt.minutes ? ' active' : ''));
            btn.textContent = t(opt.label);
            btn.addEventListener('click', function() {
                state.roadmapPace = opt.minutes;
                storageSet(STORAGE_ROADMAP_PACE, opt.minutes);
                renderRoadmapTab();
            });
            paceBtnsEl.appendChild(btn);
        });
        paceSectionEl.appendChild(paceBtnsEl);
        container.appendChild(paceSectionEl);

        var summaryEl = createElement('div', 'roadmap-summary mb-6');
        var summaryList = createElement('div', 'roadmap-summary-list');
        var totalHours = JLPT_HOURS.N1;
        JLPT_LEVELS.forEach(function(level) {
            var levelHours = JLPT_HOURS[level];
            var duration = formatRoadmapDuration(levelHours, state.roadmapPace);
            var itemEl = createElement('div', 'roadmap-summary-item', level + ' ' + duration);
            summaryList.appendChild(itemEl);
        });
        summaryEl.appendChild(summaryList);
        var totalDuration = formatRoadmapDuration(totalHours, state.roadmapPace);
        var totalEl = createElement('div', 'roadmap-summary-total', t('Đạt N1: {0} giờ ({1})', [totalHours, totalDuration]));
        summaryEl.appendChild(totalEl);
        container.appendChild(summaryEl);

        var UNIT_NAMES = {
            N5: t('Nền tảng'),
            N4: t('Sơ cấp'),
            N3: t('Trung cấp'),
            N2: t('Trung cao cấp'),
            N1: t('Cao cấp')
        };

        var lessons = getRoadmapLessonsForLevel(state.roadmapLevel);
        var levelIdx = JLPT_LEVELS.indexOf(state.roadmapLevel);

        var topBarEl = createElement('div', 'roadmap-top mb-4');
        var lessonsDoneCount = 0;
        lessons.forEach(function(lesson) {
            var prog = getLessonProgress(lesson.id);
            if (prog && prog.stars >= 1) lessonsDoneCount++;
        });
        topBarEl.innerHTML =
            '<div class="roadmap-top-left">' +
                '<h3 class="roadmap-top-title">' + t('Danh sách bài học') + '</h3>' +
            '</div>' +
            '<div class="roadmap-top-right">' +
                '<span class="roadmap-done-count">' + t('Đã học {0}/{1} bài học', [lessonsDoneCount, lessons.length]) + '</span>' +
            '</div>';
        container.appendChild(topBarEl);

        var unitsEl = createElement('div', 'roadmap-units');
        var unitEl = createElement('div', 'roadmap-unit');

        var unitHeadEl = createElement('div', 'roadmap-unit-head');
        var trophiesEl = createElement('div', 'roadmap-trophies');
        var totalPossible = lessons.length * 3;
        var earnedStars = 0;
        lessons.forEach(function(lesson) {
            var prog = getLessonProgress(lesson.id);
            if (prog) earnedStars += prog.stars;
        });
        var unitPct = totalPossible > 0 ? (earnedStars / totalPossible) * 100 : 0;
        var unitStars = unitPct >= 80 ? 3 : (unitPct >= 50 ? 2 : (unitPct > 0 ? 1 : 0));
        for (var ti = 0; ti < 3; ti++) {
            var trophyEl = createElement('div', 'roadmap-trophy' + (ti < unitStars ? ' filled' : ''));
            trophyEl.innerHTML = '<svg viewBox="0 0 24 24" width="28" height="28"><path d="M12 2C13.1 2 14 2.9 14 4V5H19C20.1 5 21 5.9 21 7V9C21 11.21 19.21 13 17 13H16.9C16.44 14.19 15.4 15.14 14.13 15.58L13 19H15V21H9V19H11L9.87 15.58C8.6 15.14 7.56 14.19 7.1 13H7C4.79 13 3 11.21 3 9V7C3 5.9 3.9 5 5 5H10V4C10 2.9 10.9 2 12 2ZM5 7V9C5 10.1 5.9 11 7 11V7H5ZM17 7V11C18.1 11 19 10.1 19 9V7H17Z" fill="currentColor"/></svg>';
            trophiesEl.appendChild(trophyEl);
        }
        unitHeadEl.appendChild(trophiesEl);

        var pillEl = createElement('div', 'roadmap-unit-pill', t('Bài {0}', [levelIdx + 1]) + ' · ' + state.roadmapLevel);
        unitHeadEl.appendChild(pillEl);

        var titleEl = createElement('h4', 'roadmap-unit-title', state.roadmapLevel + ' — ' + UNIT_NAMES[state.roadmapLevel]);
        unitHeadEl.appendChild(titleEl);

        var descEl = createElement('p', 'roadmap-unit-desc', t(JLPT_DESCRIPTIONS[state.roadmapLevel]));
        unitHeadEl.appendChild(descEl);

        var timeEl = createElement('div', 'roadmap-unit-time', '~' + JLPT_HOURS[state.roadmapLevel] + ' giờ · ' + formatRoadmapDuration(JLPT_HOURS[state.roadmapLevel], state.roadmapPace));
        unitHeadEl.appendChild(timeEl);

        unitEl.appendChild(unitHeadEl);

        var pathEl = createElement('div', 'roadmap-unit-path');
        var svgEl = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svgEl.setAttribute('class', 'roadmap-road-svg');
        svgEl.setAttribute('aria-hidden', 'true');
        var roadBg = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        roadBg.setAttribute('class', 'roadmap-road-bg');
        var roadDash = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        roadDash.setAttribute('class', 'roadmap-road-dash');
        svgEl.appendChild(roadBg);
        svgEl.appendChild(roadDash);
        pathEl.appendChild(svgEl);

        var lessonsEl = createElement('div', 'roadmap-lessons');
        lessons.forEach(function(lesson) {
            var prog = getLessonProgress(lesson.id);
            var stars = prog ? prog.stars : 0;
            var isComplete = stars >= 3;
            var lessonEl = createElement('button', 'roadmap-lesson');
            lessonEl.setAttribute('aria-label', lesson.title);

            var hexEl = createElement('div', 'roadmap-hex stars-' + stars + (isComplete ? ' complete' : ''), String(lesson.index + 1));
            lessonEl.appendChild(hexEl);

            var starsEl = createElement('div', 'roadmap-stars');
            for (var si = 0; si < 3; si++) {
                var starEl = createElement('span', 'roadmap-star' + (si < stars ? ' on' : ' off'), si < stars ? '★' : '☆');
                starsEl.appendChild(starEl);
            }
            lessonEl.appendChild(starsEl);

            var labelEl = createElement('div', 'roadmap-lesson-label', lesson.title);
            lessonEl.appendChild(labelEl);

            lessonEl.addEventListener('click', function() {
                state.roadmapLessonId = lesson.id;
                state.roadmapPractice = null;
                renderRoadmapTab();
            });
            lessonsEl.appendChild(lessonEl);
        });
        pathEl.appendChild(lessonsEl);
        unitEl.appendChild(pathEl);
        unitsEl.appendChild(unitEl);
        container.appendChild(unitsEl);

        if (!window.__roadmapResizeBound) {
            window.__roadmapResizeBound = true;
            window.addEventListener('resize', function() {
                if (document.querySelector('.roadmap-unit-path')) {
                    drawRoadmapRoads();
                }
            });
        }
        if (typeof requestAnimationFrame === 'function') {
            requestAnimationFrame(drawRoadmapRoads);
        } else {
            drawRoadmapRoads();
        }
        setTimeout(drawRoadmapRoads, 200);

        var legendEl = createElement('div', 'roadmap-legend text-center', t('★ ≥50% · ★★ ≥70% · ★★★ ≥90%'));
        container.insertBefore(legendEl, unitsEl);
    }

    function renderRoadmapLesson(container, lesson) {
        var prog = getLessonProgress(lesson.id);
        var stars = prog ? prog.stars : 0;

        var backBtn = createElement('button', 'btn btn-outline rm-back-btn');
        backBtn.innerHTML = '← ' + t('Danh sách bài học');
        backBtn.addEventListener('click', function() {
            state.roadmapLessonId = null;
            state.roadmapPractice = null;
            renderRoadmapTab();
        });
        container.appendChild(backBtn);

        var headEl = createElement('div', 'rm-lesson-header');
        headEl.innerHTML =
            '<div class="rm-lesson-title">' + t('Bài {0} · {1} — {2}', [lesson.index + 1, lesson.level, lesson.title]) + '</div>' +
            (lesson.subtitle ? '<div class="rm-lesson-subtitle jp-text">' + lesson.subtitle + '</div>' : '') +
            '<div class="rm-lesson-stars">' +
                '<span class="rm-lesson-star' + (stars >= 1 ? ' on' : '') + '">★</span>' +
                '<span class="rm-lesson-star' + (stars >= 2 ? ' on' : '') + '">★</span>' +
                '<span class="rm-lesson-star' + (stars >= 3 ? ' on' : '') + '">★</span>' +
            '</div>';
        container.appendChild(headEl);

        var theoryEl = createElement('div', 'rm-theory');
        theoryEl.innerHTML = '<h3 class="rm-theory-title">' + t('Lý thuyết') + '</h3>';

        theoryEl.innerHTML += '<div class="rm-block-title">' + t('Từ vựng') + '</div>';
        if (lesson.vocab.length === 0) {
            theoryEl.innerHTML += '<p style="color:var(--color-muted);font-size:var(--text-sm);">' + t('Chưa có dữ liệu cho phần này.') + '</p>';
        } else {
            var vocabGrid = createElement('div', 'rm-word-grid');
            lesson.vocab.forEach(function(w) {
                var card = createElement('div', 'rm-word-card');
                card.innerHTML =
                    '<div class="rm-word-jp jp-text">' + (w.kanji || w.kana) + '</div>' +
                    '<div class="rm-word-kana jp-text">' + (w.kana || '') + '</div>' +
                    '<div class="rm-word-romaji">' + (w.romaji || '') + '</div>' +
                    '<div class="rm-word-vi">' + (w.vi || '') + '</div>';
                vocabGrid.appendChild(card);
            });
            theoryEl.appendChild(vocabGrid);
        }

        theoryEl.innerHTML += '<div class="rm-block-title">' + t('Ngữ pháp') + '</div>';
        if (lesson.grammar.length === 0) {
            theoryEl.innerHTML += '<p style="color:var(--color-muted);font-size:var(--text-sm);">' + t('Chưa có dữ liệu cho phần này.') + '</p>';
        } else {
            var grammarList = createElement('div', 'rm-grammar-list');
            lesson.grammar.forEach(function(g) {
                var card = createElement('div', 'rm-grammar-card');
                card.innerHTML =
                    '<div class="rm-grammar-pattern jp-text">' + g.pattern + '</div>' +
                    '<div class="rm-grammar-meaning">' + g.meaning + '</div>';
                if (g.structure) {
                    card.innerHTML += '<div class="rm-grammar-structure" style="font-size:var(--text-xs);color:var(--color-muted);margin-bottom:var(--space-2);">' + g.structure + '</div>';
                }
                if (g.explanation) {
                    card.innerHTML += '<div class="rm-grammar-example">' + g.explanation + '</div>';
                }
                (g.examples || []).forEach(function(ex) {
                    card.innerHTML += '<div class="rm-grammar-example"><div class="jp-text" style="font-weight:500;">' + ex.jp + '</div><div style="color:var(--color-muted);font-size:var(--text-xs);">' + ex.vi + '</div></div>';
                });
                grammarList.appendChild(card);
            });
            theoryEl.appendChild(grammarList);
        }

        theoryEl.innerHTML += '<div class="rm-block-title">' + t('Kanji') + '</div>';
        if (lesson.kanji.length === 0) {
            theoryEl.innerHTML += '<p style="color:var(--color-muted);font-size:var(--text-sm);">' + t('Chưa có dữ liệu cho phần này.') + '</p>';
        } else {
            var kanjiGrid = createElement('div', 'rm-kanji-grid');
            lesson.kanji.forEach(function(k) {
                var reading = (k.on && k.on[0]) || (k.kun && k.kun[0]) || '';
                var chip = createElement('div', 'rm-kanji-chip');
                chip.innerHTML =
                    '<div class="rm-kanji-char">' + k.kanji + '</div>' +
                    '<div class="rm-kanji-vi">' + (k.vi || '') + '</div>' +
                    (reading ? '<div class="rm-kanji-vi" style="font-size:var(--text-xs);color:var(--color-muted);">' + reading + '</div>' : '');
                kanjiGrid.appendChild(chip);
            });
            theoryEl.appendChild(kanjiGrid);
        }

        container.appendChild(theoryEl);

        var startBtn = createElement('button', 'btn btn-primary rm-cta-btn', t('Luyện tập →'));
        startBtn.addEventListener('click', function() {
            state.roadmapPractice = { index: 0, answers: {}, checked: false };
            renderRoadmapTab();
        });
        container.appendChild(startBtn);
    }

    function renderRoadmapPractice(container, lesson) {
        var practice = state.roadmapPractice;
        var q = lesson.questions[practice.index];
        if (!q) {
            state.roadmapPractice = null;
            renderRoadmapTab();
            return;
        }

        var backBtn = createElement('button', 'btn btn-outline rm-back-btn', '← ' + t('Lý thuyết'));
        backBtn.addEventListener('click', function() {
            state.roadmapPractice = null;
            renderRoadmapTab();
        });
        container.appendChild(backBtn);

        var practiceEl = createElement('div', 'rm-practice');
        practiceEl.innerHTML =
            '<div class="rm-practice-header">' +
                '<div class="rm-practice-title">' + t('Bài tập vận dụng') + '</div>' +
                '<div class="rm-practice-count">' + t('Câu {0}/{1}', [practice.index + 1, lesson.questions.length]) + '</div>' +
            '</div>' +
            '<div class="rm-practice-progress"><div class="rm-practice-fill" style="width:' + (((practice.index) / lesson.questions.length) * 100) + '%"></div></div>' +
            '<div class="rm-practice-prompt jp-text">' + q.prompt + '</div>';
        container.appendChild(practiceEl);

        var optionsEl = createElement('div', 'rm-practice-options');
        q.options.forEach(function(opt, idx) {
            var btn = createElement('button', 'rm-practice-option');
            btn.textContent = opt;
            if (practice.answers[practice.index] === idx) {
                btn.classList.add('selected');
            }
            btn.addEventListener('click', function() {
                practice.answers[practice.index] = idx;
                optionsEl.querySelectorAll('.rm-practice-option').forEach(function(b, bIdx) {
                    b.classList.toggle('selected', bIdx === idx);
                });
                var navBtn = practiceEl.querySelector('.rm-practice-nav button');
                if (navBtn) navBtn.disabled = false;
            });
            optionsEl.appendChild(btn);
        });
        practiceEl.appendChild(optionsEl);

        var navEl = createElement('div', 'rm-practice-nav');
        var isLast = practice.index === lesson.questions.length - 1;
        var nextBtn = createElement('button', 'btn btn-primary', isLast ? t('Xem kết quả') : t('Tiếp theo →'));
        nextBtn.disabled = (practice.answers[practice.index] === undefined);
        nextBtn.addEventListener('click', function() {
            if (isLast) {
                finishPractice(lesson);
            } else {
                practice.index++;
                renderRoadmapTab();
            }
        });
        navEl.appendChild(nextBtn);
        practiceEl.appendChild(navEl);
    }

    function finishPractice(lesson) {
        var practice = state.roadmapPractice;
        if (!practice) return;
        var score = 0;
        lesson.questions.forEach(function(q, i) {
            if (practice.answers[i] === q.answer) score++;
        });
        var total = lesson.questions.length;
        lesson.savedProgress = saveLessonProgress(lesson.id, score, total);
        practice.checked = true;
        renderRoadmapTab();
    }

    function renderRoadmapResult(container, lesson) {
        var practice = state.roadmapPractice;
        var prog = getLessonProgress(lesson.id);
        var stars = prog ? prog.stars : 0;
        var score = 0;
        if (practice && practice.answers) {
            lesson.questions.forEach(function(q, i) {
                if (practice.answers[i] === q.answer) score++;
            });
        }
        var total = lesson.questions.length;

        var backBtn = createElement('button', 'btn btn-outline rm-back-btn', '← ' + t('Danh sách bài học'));
        backBtn.addEventListener('click', function() {
            state.roadmapLessonId = null;
            state.roadmapPractice = null;
            renderRoadmapTab();
        });
        container.appendChild(backBtn);

        var resultEl = createElement('div', 'rm-result');
        resultEl.innerHTML =
            '<div class="rm-result-score">' + t('Đúng {0}/{1} câu', [score, total]) + '</div>' +
            '<div class="rm-result-stars">' +
                '<span class="rm-result-star' + (stars >= 1 ? ' on' : '') + '">★</span>' +
                '<span class="rm-result-star' + (stars >= 2 ? ' on' : '') + '">★</span>' +
                '<span class="rm-result-star' + (stars >= 3 ? ' on' : '') + '">★</span>' +
            '</div>' +
            '<div class="rm-result-message">' + t('Hoàn thành!') + ' ' + t('Chấm điểm') + '</div>';

        var actionsEl = createElement('div', 'rm-result-actions');

        var theoryBtn = createElement('button', 'btn btn-outline', t('Học lại lý thuyết'));
        theoryBtn.addEventListener('click', function() {
            state.roadmapPractice = null;
            renderRoadmapTab();
        });
        actionsEl.appendChild(theoryBtn);

        var retryBtn = createElement('button', 'btn btn-outline', t('Làm lại bài tập'));
        retryBtn.addEventListener('click', function() {
            state.roadmapPractice = { index: 0, answers: {}, checked: false };
            renderRoadmapTab();
        });
        actionsEl.appendChild(retryBtn);

        var nextLesson = null;
        var levelLessons = getRoadmapLessonsForLevel(lesson.level);
        var idx = levelLessons.findIndex(function(l) { return l.id === lesson.id; });
        if (idx >= 0 && idx < levelLessons.length - 1) {
            nextLesson = levelLessons[idx + 1];
        }
        if (nextLesson) {
            var nextBtn = createElement('button', 'btn btn-primary', t('Bài tiếp theo →'));
            nextBtn.addEventListener('click', function() {
                state.roadmapLessonId = nextLesson.id;
                state.roadmapPractice = null;
                renderRoadmapTab();
            });
            actionsEl.appendChild(nextBtn);
        }

        var backToListBtn = createElement('button', 'btn btn-secondary', '← ' + t('Danh sách bài học'));
        backToListBtn.addEventListener('click', function() {
            state.roadmapLessonId = null;
            state.roadmapPractice = null;
            renderRoadmapTab();
        });
        actionsEl.appendChild(backToListBtn);

        resultEl.appendChild(actionsEl);
        container.appendChild(resultEl);

        var reviewEl = createElement('div', 'rm-review');
        reviewEl.innerHTML = '<h3 class="rm-review-title">' + t('Xem lại bài làm') + '</h3>';
        lesson.questions.forEach(function(q, i) {
            var userIdx = (practice && practice.answers) ? practice.answers[i] : undefined;
            var isCorrect = userIdx === q.answer;
            var userText = (userIdx !== undefined && q.options[userIdx] !== undefined) ? q.options[userIdx] : t('Bỏ trống');
            var itemEl = createElement('div', 'rm-review-item ' + (isCorrect ? 'correct' : 'incorrect'));
            itemEl.innerHTML =
                '<div class="rm-review-head">' +
                    '<span class="rm-review-num">' + t('Câu {0}', [i + 1]) + '</span>' +
                    '<span class="rm-review-status">' + (isCorrect ? t('✓ Đúng') : t('✗ Sai')) + '</span>' +
                '</div>' +
                '<div class="rm-review-prompt jp-text">' + q.prompt + '</div>' +
                '<div class="rm-review-line user">' + t('Bạn chọn: {0}', [userText]) + '</div>' +
                (isCorrect ? '' : '<div class="rm-review-line answer">' + t('Đáp án đúng: {0}', [q.options[q.answer]]) + '</div>') +
                (q.explanation ? '<div class="rm-review-explain">' + q.explanation + '</div>' : '');
            reviewEl.appendChild(itemEl);
        });
        container.appendChild(reviewEl);
    }

    // ===== Kana Tab =====
    function renderKanaTab() {
        var container = $('#kana-content');
        if (!container) return;
        
        container.innerHTML = '';
        
        var subTabs = createElement('div', 'sub-tabs');
        subTabs.innerHTML = 
            '<button class="sub-tab-btn' + (state.kanaScript === 'hiragana' ? ' active' : '') + '" data-script="hiragana">Hiragana</button>' +
            '<button class="sub-tab-btn' + (state.kanaScript === 'katakana' ? ' active' : '') + '" data-script="katakana">Katakana</button>';
        container.appendChild(subTabs);
        
        var viewToggle = createElement('div', 'kana-view-toggle mb-4');
        viewToggle.innerHTML = 
            '<button class="kana-view-btn' + (state.kanaView === 'table' ? ' active' : '') + '" data-view="table">' + t('Bảng chữ') + '</button>' +
            '<button class="kana-view-btn' + (state.kanaView === 'writing' ? ' active' : '') + '" data-view="writing">' + t('Tập viết') + '</button>';
        container.appendChild(viewToggle);
        
        if (state.kanaView === 'writing') {
            renderKanaWriting(container);
        } else {
            var filters = createElement('div', 'filter-chips');
            filters.innerHTML = 
                '<button class="filter-chip' + (state.kanaFilter === 'all' ? ' active' : '') + '" data-filter="all">' + t('Tất cả') + '</button>' +
                '<button class="filter-chip' + (state.kanaFilter === 'unlearned' ? ' active' : '') + '" data-filter="unlearned">' + t('Chưa học') + '</button>' +
                '<button class="filter-chip' + (state.kanaFilter === 'learned' ? ' active' : '') + '" data-filter="learned">' + t('Đã học') + '</button>';
            container.appendChild(filters);
            
            var scriptData = KANA_DATA[state.kanaScript];
            
            renderKanaSection(container, t('Cơ bản'), scriptData.basic, state.kanaScript, state.kanaFilter);
            renderKanaSection(container, t('Dakuten & Handakuten'), scriptData.dakuten, state.kanaScript, state.kanaFilter);
            renderKanaSection(container, t('Âm ghép (yōon)'), scriptData.youon, state.kanaScript, state.kanaFilter);
            
            container.querySelectorAll('.filter-chip').forEach(function(btn) {
                btn.addEventListener('click', function() {
                    state.kanaFilter = this.dataset.filter;
                    renderKanaTab();
                });
            });
            
            container.querySelectorAll('.kana-cell:not(.gap)').forEach(function(cell) {
                cell.addEventListener('click', function() {
                    var kana = this.dataset.kana;
                    if (kana) {
                        speakKana(kana);
                    }
                });
            });
        }
        
        container.querySelectorAll('.sub-tab-btn').forEach(function(btn) {
            btn.addEventListener('click', function() {
                state.kanaScript = this.dataset.script;
                if (state.kanaView === 'writing') {
                    state.kanaWriteIndex = 0;
                }
                renderKanaTab();
            });
        });
        
        viewToggle.querySelectorAll('.kana-view-btn').forEach(function(btn) {
            btn.addEventListener('click', function() {
                state.kanaView = this.dataset.view;
                renderKanaTab();
            });
        });
    }

    function renderKanaWriting(container) {
        Array.prototype.slice.call(container.children).forEach(function (child) {
            if (!child.classList.contains('sub-tabs') && !child.classList.contains('kana-view-toggle')) {
                container.removeChild(child);
            }
        });
        
        var scriptData = KANA_DATA[state.kanaScript];
        var sections = {
            'basic': { name: t('Cơ bản'), items: scriptData.basic.filter(function(k) { return k.kana; }) },
            'dakuten': { name: t('Dakuten & Handakuten'), items: scriptData.dakuten.filter(function(k) { return k.kana; }) },
            'youon': { name: t('Âm ghép (yōon)'), items: scriptData.youon.filter(function(k) { return k.kana; }) }
        };
        
        var sectionSelector = createElement('div', 'kana-write-section mb-4');
        ['basic', 'dakuten', 'youon'].forEach(function(sec) {
            var btn = createElement('button', 'kana-write-chip' + (state.kanaWriteSection === sec ? ' active' : ''));
            btn.textContent = sections[sec].name;
            btn.dataset.section = sec;
            btn.addEventListener('click', function() {
                state.kanaWriteSection = sec;
                state.kanaWriteIndex = 0;
                renderKanaWriting(container);
            });
            sectionSelector.appendChild(btn);
        });
        container.appendChild(sectionSelector);
        
        var currentItems = sections[state.kanaWriteSection].items;
        if (currentItems.length === 0) {
            container.innerHTML += '<p class="text-center" style="color:var(--color-muted);padding:40px;">' + t('Chưa có dữ liệu cho phần này.') + '</p>';
            return;
        }
        
        var currentIndex = Math.min(state.kanaWriteIndex, currentItems.length - 1);
        var currentKana = currentItems[currentIndex];
        
        var navigator = createElement('div', 'kana-write-nav mb-4');
        var prevBtn = createElement('button', 'btn btn-outline', '←');
        prevBtn.disabled = currentIndex === 0;
        prevBtn.addEventListener('click', function() {
            if (currentIndex > 0) {
                state.kanaWriteIndex--;
                renderKanaWriting(container);
            }
        });
        
        var countEl = createElement('div', 'kana-write-count', (currentIndex + 1) + ' / ' + currentItems.length);
        var romajiEl = createElement('div', 'kana-write-romaji', currentKana.romaji);
        
        var nextBtn = createElement('button', 'btn btn-outline', '→');
        nextBtn.disabled = currentIndex === currentItems.length - 1;
        nextBtn.addEventListener('click', function() {
            if (currentIndex < currentItems.length - 1) {
                state.kanaWriteIndex++;
                renderKanaWriting(container);
            }
        });
        
        navigator.appendChild(prevBtn);
        navigator.appendChild(countEl);
        navigator.appendChild(romajiEl);
        navigator.appendChild(nextBtn);
        container.appendChild(navigator);
        
        var picker = createElement('div', 'kana-picker mb-4');
        currentItems.forEach(function(k, idx) {
            var btn = createElement('button', 'kana-picker-btn' + (idx === currentIndex ? ' active' : ''));
            btn.textContent = k.kana;
            btn.dataset.index = idx;
            btn.addEventListener('click', function() {
                state.kanaWriteIndex = idx;
                renderKanaWriting(container);
            });
            picker.appendChild(btn);
        });
        container.appendChild(picker);
        
        var stage = createElement('div', 'kana-write-stage');
        var gridBg = createElement('div', 'kana-write-grid');
        stage.appendChild(gridBg);
        
        var guideLayer = createElement('div', 'kana-write-guide');
        var strokes = (window.KANA_STROKES && window.KANA_STROKES[currentKana.kana]) || null;
        var expectedStrokes = (strokes && strokes.length > 0) ? strokes.length : 2;
        var writeProgressEl = null;
        var finishBtn = null;
        var doneEl = null;
        var idleTimer = null;
        
        var isDrawing = false;
        var currentStroke = null;
        var strokes_data = [];
        
        if (strokes && strokes.length > 0) {
            var svgNS = 'http://www.w3.org/2000/svg';
            var svg = document.createElementNS(svgNS, 'svg');
            svg.setAttribute('viewBox', '0 0 109 109');
            svg.setAttribute('class', 'kana-stroke-svg');
            strokes.forEach(function(pathD, sIdx) {
                var path = document.createElementNS(svgNS, 'path');
                path.setAttribute('d', pathD);
                path.setAttribute('fill', 'none');
                path.setAttribute('stroke', '#c9c4bb');
                path.setAttribute('stroke-width', '4.5');
                path.setAttribute('stroke-linecap', 'round');
                path.setAttribute('stroke-linejoin', 'round');
                path.setAttribute('class', 'kana-stroke-path');
                path.setAttribute('data-stroke-idx', sIdx);
                svg.appendChild(path);
                
                var mMatch = pathD.match(/[Mm]\s*(-?[\d.]+)[,\s]+(-?[\d.]+)/);
                if (mMatch) {
                    var numX = Math.min(101, Math.max(8, parseFloat(mMatch[1])));
                    var numY = Math.min(103, Math.max(12, parseFloat(mMatch[2]) + 8));
                    var numBadge = document.createElementNS(svgNS, 'text');
                    numBadge.setAttribute('x', numX);
                    numBadge.setAttribute('y', numY);
                    numBadge.setAttribute('text-anchor', 'middle');
                    numBadge.setAttribute('dominant-baseline', 'middle');
                    numBadge.setAttribute('font-size', '9');
                    numBadge.setAttribute('font-weight', '700');
                    numBadge.setAttribute('fill', '#b09a8e');
                    numBadge.setAttribute('font-family', 'sans-serif');
                    numBadge.setAttribute('class', 'kana-stroke-num');
                    numBadge.textContent = (sIdx + 1).toString();
                    svg.appendChild(numBadge);
                }
            });
            guideLayer.appendChild(svg);
            var orderList = createElement('div', 'kana-stroke-order');
            orderList.textContent = 'Thứ tự nét: ' + strokes.map(function(_, i) { return i + 1; }).join(' → ');
            guideLayer.appendChild(orderList);
        } else {
            var fallback = createElement('div', 'kana-write-fallback');
            fallback.innerHTML = '<div class="kana-write-glyph">' + currentKana.kana + '</div><p class="kana-write-note">' + t('Chữ ghép — tô theo mẫu') + '</p>';
            guideLayer.appendChild(fallback);
        }
        stage.appendChild(guideLayer);
        
        var canvas = document.createElement('canvas');
        canvas.className = 'kana-write-canvas';
        canvas.setAttribute('aria-label', 'Canvas tập viết');
        var size = Math.min(88 * window.innerWidth / 100, 380);
        canvas.style.width = size + 'px';
        canvas.style.height = size + 'px';
        var dpr = window.devicePixelRatio || 1;
        canvas.width = size * dpr;
        canvas.height = size * dpr;
        stage.appendChild(canvas);
        container.appendChild(stage);
        
        writeProgressEl = createElement('div', 'kana-write-stroke-progress', t('Bạn đã vẽ: 0/{0} nét', [expectedStrokes]));
        container.appendChild(writeProgressEl);
        
        var ctx = canvas.getContext('2d');
        ctx.scale(dpr, dpr);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.strokeStyle = '#22201d';
        ctx.lineWidth = state.kanaPenSize;
        
        function updateWriteProgress() {
            if (writeProgressEl && writeProgressEl.parentNode) {
                writeProgressEl.textContent = t('Bạn đã vẽ: {0}/{1} nét', [strokes_data.length, expectedStrokes]);
            }
        }
        
        function clearDoneFeedback() {
            if (idleTimer) {
                clearTimeout(idleTimer);
                idleTimer = null;
            }
            if (doneEl && doneEl.parentNode) {
                doneEl.parentNode.removeChild(doneEl);
            }
            doneEl = null;
        }
        
        function showDoneFeedback(force) {
            if (!canvas.isConnected || doneEl) return;
            var totalPoints = 0;
            strokes_data.forEach(function (s) { totalPoints += s.length; });
            if (strokes_data.length === 0 || totalPoints < 4) return;
            if (!force && strokes_data.length < expectedStrokes) return;
            
            if (getLearnedKana(state.kanaScript).indexOf(currentKana.kana) === -1) {
                toggleLearnedKana(state.kanaScript, currentKana.kana);
                learnedBtn.textContent = t('Đã học ✓');
            }
            
            doneEl = createElement('div', 'kana-write-done');
            var msgEl = createElement('div', 'kana-write-done-msg', t('✓ Đã tô xong {0} ({1} nét) — {2}', [currentKana.kana, strokes_data.length, currentKana.romaji]));
            var actionsEl = createElement('div', 'kana-write-done-actions');
            
            var retryBtn = createElement('button', 'btn btn-outline', t('Tập lại'));
            retryBtn.style.minHeight = '44px';
            retryBtn.addEventListener('click', function () {
                ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);
                strokes_data = [];
                clearDoneFeedback();
                if (finishBtn) finishBtn.disabled = true;
                updateWriteProgress();
            });
            
            var nextBtn = createElement('button', 'btn btn-primary', t('Chữ tiếp theo →'));
            nextBtn.style.minHeight = '44px';
            nextBtn.addEventListener('click', function () {
                state.kanaWriteIndex = (currentIndex + 1) % currentItems.length;
                renderKanaWriting(container);
            });
            
            actionsEl.appendChild(retryBtn);
            actionsEl.appendChild(nextBtn);
            doneEl.appendChild(msgEl);
            doneEl.appendChild(actionsEl);
            container.appendChild(doneEl);
        }
        
        function getPointerPos(e) {
            var rect = canvas.getBoundingClientRect();
            return {
                x: (e.clientX - rect.left) * (canvas.width / rect.width / dpr),
                y: (e.clientY - rect.top) * (canvas.height / rect.height / dpr)
            };
        }
        
        function startDraw(e) {
            e.preventDefault();
            clearDoneFeedback();
            isDrawing = true;
            currentStroke = [];
            strokes_data.push(currentStroke);
            var pos = getPointerPos(e);
            currentStroke.push(pos);
            ctx.beginPath();
            ctx.moveTo(pos.x, pos.y);
            if (finishBtn) finishBtn.disabled = false;
            updateWriteProgress();
        }
        
        function moveDraw(e) {
            if (!isDrawing) return;
            e.preventDefault();
            var pos = getPointerPos(e);
            currentStroke.push(pos);
            ctx.lineTo(pos.x, pos.y);
            ctx.stroke();
        }
        
        function endDraw(e) {
            if (!isDrawing) return;
            if (e) e.preventDefault();
            isDrawing = false;
            ctx.closePath();
            updateWriteProgress();
            if (idleTimer) clearTimeout(idleTimer);
            idleTimer = setTimeout(showDoneFeedback, 1200);
        }
        
        canvas.addEventListener('pointerdown', startDraw);
        canvas.addEventListener('pointermove', moveDraw);
        canvas.addEventListener('pointerup', endDraw);
        canvas.addEventListener('pointerleave', endDraw);
        canvas.addEventListener('pointercancel', endDraw);
        
        var toolbar = createElement('div', 'kana-write-toolbar');
        
        var clearBtn = createElement('button', 'btn btn-outline', t('Xóa'));
        clearBtn.style.minHeight = '44px';
        clearBtn.addEventListener('click', function() {
            ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);
            strokes_data = [];
            clearDoneFeedback();
            if (finishBtn) finishBtn.disabled = true;
            updateWriteProgress();
        });
        toolbar.appendChild(clearBtn);
        
        var toggleGuideBtn = createElement('button', 'btn btn-outline', state.kanaGuideVisible ? t('Ẩn mẫu') : t('Hiện mẫu'));
        toggleGuideBtn.style.minHeight = '44px';
        toggleGuideBtn.addEventListener('click', function() {
            state.kanaGuideVisible = !state.kanaGuideVisible;
            guideLayer.style.display = state.kanaGuideVisible ? 'block' : 'none';
            toggleGuideBtn.textContent = state.kanaGuideVisible ? t('Ẩn mẫu') : t('Hiện mẫu');
        });
        toolbar.appendChild(toggleGuideBtn);
        
        var penSizes = createElement('div', 'pen-size-selector');
        [3, 6, 10].forEach(function(sz) {
            var szBtn = createElement('button', 'pen-size-btn' + (state.kanaPenSize === sz ? ' active' : ''));
            szBtn.textContent = sz;
            szBtn.addEventListener('click', function() {
                state.kanaPenSize = sz;
                ctx.lineWidth = sz;
                penSizes.querySelectorAll('.pen-size-btn').forEach(function(b) { b.classList.remove('active'); });
                szBtn.classList.add('active');
            });
            penSizes.appendChild(szBtn);
        });
        toolbar.appendChild(penSizes);
        
        if (strokes && strokes.length > 0) {
            var animateBtn = createElement('button', 'btn btn-outline', t('Xem thứ tự nét'));
            animateBtn.style.minHeight = '44px';
            animateBtn.addEventListener('click', function() {
                var paths = guideLayer.querySelectorAll('.kana-stroke-path');
                paths.forEach(function(p, i) {
                    p.style.transition = 'stroke-dashoffset ' + (0.45 * (i + 1)) + 's ease-in-out';
                    var len = p.getTotalLength();
                    p.style.strokeDasharray = len + ' ' + len;
                    p.style.strokeDashoffset = len;
                    setTimeout(function() {
                        p.style.strokeDashoffset = '0';
                    }, 50 * i);
                });
            });
            toolbar.appendChild(animateBtn);
        }
        
        finishBtn = createElement('button', 'btn btn-primary', t('Xong ✓'));
        finishBtn.style.minHeight = '44px';
        finishBtn.disabled = true;
        finishBtn.addEventListener('click', function() {
            if (strokes_data.length > 0) {
                showDoneFeedback(true);
            }
        });
        toolbar.appendChild(finishBtn);
        
        var learnedSet = getLearnedKana(state.kanaScript);
        var isLearned = learnedSet.indexOf(currentKana.kana) !== -1;
        var learnedBtn = createElement('button', 'btn btn-outline', isLearned ? t('Đã học ✓') : t('Đánh dấu đã học'));
        learnedBtn.style.minHeight = '44px';
        learnedBtn.addEventListener('click', function() {
            toggleLearnedKana(state.kanaScript, currentKana.kana);
            learnedBtn.textContent = getLearnedKana(state.kanaScript).indexOf(currentKana.kana) !== -1 ? t('Đã học ✓') : t('Đánh dấu đã học');
        });
        toolbar.appendChild(learnedBtn);
        
        container.appendChild(toolbar);
        
        if (currentIndex < currentItems.length - 1) {
            stage.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }

    function renderKanaSection(container, sectionName, items, script, filter) {
        var section = createElement('div', 'kana-section');
        var headingRow = createElement('div', 'section-heading-row');
        var heading = createElement('h3', 'section-heading', sectionName);
        var learnedSet = getLearnedKana(script);
        var realItems = items.filter(function (k) { return k.kana; });
        var learnedCount = realItems.filter(function (k) { return learnedSet.indexOf(k.kana) !== -1; }).length;
        var sectionCounter = createElement('span', 'section-progress', t('{0}/{1} đã học', [learnedCount, realItems.length]));
        headingRow.appendChild(heading);
        headingRow.appendChild(sectionCounter);
        section.appendChild(headingRow);
        
        var grid = createElement('div', 'kana-grid');
        var learned = getLearnedKana(script);
        
        items.forEach(function(item) {
            if (item.group === 'gap' || !item.kana) {
                if (filter !== 'all') return;
                var gapCell = createElement('div', 'kana-cell gap');
                grid.appendChild(gapCell);
                return;
            }
            
            var isLearned = learned.indexOf(item.kana) !== -1;
            
            if (filter === 'unlearned' && isLearned) return;
            if (filter === 'learned' && !isLearned) return;
            
            var cell = createElement('div', 'kana-cell' + (isLearned ? ' learned' : ''));
            cell.dataset.kana = item.kana;
            cell.setAttribute('role', 'button');
            cell.setAttribute('tabindex', '0');
            cell.setAttribute('aria-label', item.kana + ' (' + item.romaji + ')');
            
            var charEl = createElement('div', 'kana-char jp-text', item.kana);
            var romajiEl = createElement('div', 'kana-romaji', item.romaji);
            cell.appendChild(charEl);
            cell.appendChild(romajiEl);
            
            var checkBtn = createElement('button', 'kana-check', '<svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>');
            checkBtn.setAttribute('aria-label', isLearned ? t('Bỏ đánh dấu đã học') : t('Đánh dấu đã học'));
            checkBtn.setAttribute('title', isLearned ? t('Bỏ đánh dấu đã học') : t('Đánh dấu đã học'));
            checkBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                toggleLearnedKana(script, item.kana);
                renderKanaTab();
            });
            cell.appendChild(checkBtn);
            
            cell.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    speakKana(item.kana);
                }
            });
            
            grid.appendChild(cell);
        });
        
        section.appendChild(grid);
        container.appendChild(section);
    }

    function speakKana(kana) {
        if ('speechSynthesis' in window) {
            var utterance = new SpeechSynthesisUtterance(kana);
            utterance.lang = 'ja-JP';
            utterance.rate = 0.8;
            window.speechSynthesis.speak(utterance);
        }
    }

    // ===== Vocab Tab =====
    function renderVocabTab() {
        var container = $('#vocab-content');
        if (!container) return;
        
        container.innerHTML = '';
        
        var vocabDB = getVocabDB();
        var levelData = vocabDB.data[state.vocabLevel] || [];
        var levelThemes = vocabDB.themes[state.vocabLevel] || {};
        var levelTotal = vocabDB.totals[state.vocabLevel] || levelData.length;
        
        var levelSelector = createElement('div', 'level-chips vocab-level-chips');
        vocabDB.levels.forEach(function(level) {
            var total = vocabDB.totals[level] || 0;
            var chip = createElement('button', 'level-chip' + (state.vocabLevel === level ? ' active' : ''));
            chip.textContent = level + ' · ' + total;
            chip.dataset.level = level;
            chip.addEventListener('click', function() {
                state.vocabLevel = level;
                state.currentVocabIndex = 0;
                state.vocabShuffled = false;
                state.vocabList = null;
                state.vocabListTheme = null;
                var levelThemesKeys = Object.keys(vocabDB.themes[level] || {});
                state.currentTheme = levelThemesKeys[0] || 'greetings';
                renderVocabTab();
            });
            levelSelector.appendChild(chip);
        });
        container.appendChild(levelSelector);
        
        var learned = getLearnedVocab();
        var levelLearned = levelData.filter(function(v) { return learned.indexOf(v.id) !== -1; }).length;
        var progressEl = createElement('div', 'text-center mb-6');
        progressEl.innerHTML = '<strong>' + levelLearned + '/' + levelTotal + '</strong> ' + t('đã thuộc');
        container.appendChild(progressEl);
        
        var themeKeys = Object.keys(levelThemes);
        if (themeKeys.length === 0) {
            container.innerHTML += '<p class="text-center" style="color:var(--color-muted);padding:40px;">' + t('Chưa có dữ liệu cho cấp này.') + '</p>';
            return;
        }
        
        if (state.currentTheme && themeKeys.indexOf(state.currentTheme) === -1) {
            state.currentTheme = themeKeys[0];
            state.currentVocabIndex = 0;
        }
        
        var themeSelector = createElement('div', 'theme-selector');
        themeKeys.forEach(function(themeKey) {
            var theme = levelThemes[themeKey];
            var card = createElement('div', 'theme-card' + (state.currentTheme === themeKey ? ' active' : ''));
            card.dataset.theme = themeKey;
            card.innerHTML = 
                '<div class="theme-card-jp jp-text">' + theme.name + '</div>' +
                '<div class="theme-card-vi">' + theme.vi + '</div>' +
                '<span class="theme-card-count">' + theme.count + ' ' + t('từ') + '</span>';
            themeSelector.appendChild(card);
        });
        container.appendChild(themeSelector);
        
        if (!state.vocabList || state.vocabListTheme !== state.currentTheme || state.vocabListLevel !== state.vocabLevel) {
            var themeVocab = levelData.filter(function(item) { return item.theme === state.currentTheme; });
            state.vocabList = themeVocab;
            if (state.vocabShuffled) {
                state.vocabList = themeVocab.slice();
                for (var i = state.vocabList.length - 1; i > 0; i--) {
                    var j = Math.floor(Math.random() * (i + 1));
                    var temp = state.vocabList[i];
                    state.vocabList[i] = state.vocabList[j];
                    state.vocabList[j] = temp;
                }
            }
            state.vocabListTheme = state.currentTheme;
            state.vocabListLevel = state.vocabLevel;
        }
        var vocabList = state.vocabList;
        
        if (vocabList.length === 0) {
            container.innerHTML += '<p class="text-center" style="color:var(--color-muted);padding:40px;">' + t('Không có từ vựng trong chủ đề này.') + '</p>';
            return;
        }
        
        var currentItem = vocabList[state.currentVocabIndex];
        var isLearned = learned.indexOf(currentItem.id) !== -1;
        
        var flashcardContainer = createElement('div', 'flashcard-container');
        var flashcard = createElement('div', 'flashcard');
        flashcard.id = 'flashcard';
        
        var front = createElement('div', 'flashcard-face flashcard-front');
        var kanjiEl = createElement('div', 'flashcard-kanji jp-text', currentItem.kanji || currentItem.kana);
        front.appendChild(kanjiEl);
        
        if (currentItem.level) {
            var levelBadge = createElement('div', 'vocab-level-badge', currentItem.level);
            front.appendChild(levelBadge);
        }
        
        if (currentItem.kanji && currentItem.kanji !== currentItem.kana) {
            var kanaEl = createElement('div', 'flashcard-kana jp-text', currentItem.kana);
            front.appendChild(kanaEl);
        }
        
        var audioBtn = createElement('button', 'flashcard-audio-btn', 
            '<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>'
        );
        audioBtn.setAttribute('aria-label', t('Phát âm'));
        audioBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            speakVocab(currentItem.kana);
        });
        front.appendChild(audioBtn);
        
        var back = createElement('div', 'flashcard-face flashcard-back');
        var romajiEl = createElement('div', 'flashcard-romaji', currentItem.romaji);
        var viEl = createElement('div', 'flashcard-vi', currentItem.vi);
        back.appendChild(romajiEl);
        back.appendChild(viEl);
        
        flashcard.appendChild(front);
        flashcard.appendChild(back);
        flashcardContainer.appendChild(flashcard);
        flashcardContainer.appendChild(createElement('div', 'flashcard-hint', t('Nhấn vào thẻ để lật · Phím Space / ← → để điều hướng')));
        container.appendChild(flashcardContainer);
        
        var controls = createElement('div', 'flashcard-controls');
        controls.innerHTML = 
            '<button class="btn btn-outline btn-icon" id="vocab-prev" aria-label="' + t('Trước') + '">←</button>' +
            '<span class="flashcard-counter">' + (state.currentVocabIndex + 1) + ' / ' + vocabList.length + '</span>' +
            '<button class="btn btn-outline btn-icon" id="vocab-next" aria-label="' + t('Sau') + '">→</button>' +
            '<button class="btn btn-ghost" id="vocab-shuffle">' + t('Xáo trộn') + '</button>' +
            '<button class="btn' + (isLearned ? ' btn-primary' : ' btn-outline') + '" id="vocab-learned">' + (isLearned ? t('✓ Đã thuộc') : t('Đã thuộc')) + '</button>';
        container.appendChild(controls);
        
        themeSelector.querySelectorAll('.theme-card').forEach(function(card) {
            card.addEventListener('click', function() {
                state.currentTheme = this.dataset.theme;
                state.currentVocabIndex = 0;
                state.vocabShuffled = false;
                state.vocabList = null;
                state.vocabListTheme = null;
                renderVocabTab();
            });
        });
        
        flashcard.addEventListener('click', function() {
            this.classList.toggle('flipped');
        });
        
        $('#vocab-prev').addEventListener('click', function() {
            state.currentVocabIndex = Math.max(0, state.currentVocabIndex - 1);
            renderVocabTab();
        });
        
        $('#vocab-next').addEventListener('click', function() {
            state.currentVocabIndex = Math.min(vocabList.length - 1, state.currentVocabIndex + 1);
            renderVocabTab();
        });
        
        $('#vocab-shuffle').addEventListener('click', function() {
            state.vocabShuffled = true;
            state.vocabList = null;
            state.currentVocabIndex = 0;
            renderVocabTab();
        });
        
        $('#vocab-learned').addEventListener('click', function() {
            toggleLearnedVocab(currentItem.id);
            renderVocabTab();
        });
    }

    function handleVocabKey(e) {
        if (state.currentTab !== 'vocab') return;
        var vocabList = state.vocabList || getVocabList(state.currentTheme);
        if (e.key === 'ArrowLeft') {
            state.currentVocabIndex = Math.max(0, state.currentVocabIndex - 1);
            renderVocabTab();
        } else if (e.key === 'ArrowRight') {
            state.currentVocabIndex = Math.min(vocabList.length - 1, state.currentVocabIndex + 1);
            renderVocabTab();
        } else if (e.key === ' ') {
            e.preventDefault();
            var card = $('#flashcard');
            if (card) card.classList.toggle('flipped');
        }
    }

    function getVocabList(theme, forceShuffle) {
        var list = VOCAB_DATA.filter(function(item) {
            return item.theme === theme;
        });
        
        if (forceShuffle) {
            list = list.slice();
            for (var i = list.length - 1; i > 0; i--) {
                var j = Math.floor(Math.random() * (i + 1));
                var temp = list[i];
                list[i] = list[j];
                list[j] = temp;
            }
        }
        
        return list;
    }

    function speakVocab(text) {
        if ('speechSynthesis' in window) {
            var utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = 'ja-JP';
            utterance.rate = 0.7;
            window.speechSynthesis.speak(utterance);
        }
    }

    var KANA_ROMAJI = {
        'あ': 'a', 'い': 'i', 'う': 'u', 'え': 'e', 'お': 'o',
        'か': 'ka', 'き': 'ki', 'く': 'ku', 'け': 'ke', 'こ': 'ko',
        'さ': 'sa', 'し': 'shi', 'す': 'su', 'せ': 'se', 'そ': 'so',
        'た': 'ta', 'ち': 'chi', 'つ': 'tsu', 'て': 'te', 'と': 'to',
        'な': 'na', 'に': 'ni', 'ぬ': 'nu', 'ね': 'ne', 'の': 'no',
        'は': 'ha', 'ひ': 'hi', 'ふ': 'fu', 'へ': 'he', 'ほ': 'ho',
        'ま': 'ma', 'み': 'mi', 'む': 'mu', 'め': 'me', 'も': 'mo',
        'や': 'ya', 'ゆ': 'yu', 'よ': 'yo',
        'ら': 'ra', 'り': 'ri', 'る': 'ru', 'れ': 're', 'ろ': 'ro',
        'わ': 'wa', 'を': 'o', 'ん': 'n', 'ゔ': 'vu',
        'が': 'ga', 'ぎ': 'gi', 'ぐ': 'gu', 'げ': 'ge', 'ご': 'go',
        'ざ': 'za', 'じ': 'ji', 'ず': 'zu', 'ぜ': 'ze', 'ぞ': 'zo',
        'だ': 'da', 'ぢ': 'ji', 'づ': 'zu', 'で': 'de', 'ど': 'do',
        'ば': 'ba', 'び': 'bi', 'ぶ': 'bu', 'べ': 'be', 'ぼ': 'bo',
        'ぱ': 'pa', 'ぴ': 'pi', 'ぷ': 'pu', 'ぺ': 'pe', 'ぽ': 'po',
        'ぁ': 'a', 'ぃ': 'i', 'ぅ': 'u', 'ぇ': 'e', 'ぉ': 'o',
        'ゎ': 'wa', 'ゕ': 'ka', 'ゖ': 'ke'
    };

    var DIGRAPH_ROMAJI = {
        'きゃ': 'kya', 'きゅ': 'kyu', 'きょ': 'kyo',
        'しゃ': 'sha', 'しゅ': 'shu', 'しょ': 'sho',
        'ちゃ': 'cha', 'ちゅ': 'chu', 'ちょ': 'cho',
        'にゃ': 'nya', 'にゅ': 'nyu', 'にょ': 'nyo',
        'ひゃ': 'hya', 'ひゅ': 'hyu', 'ひょ': 'hyo',
        'みゃ': 'mya', 'みゅ': 'myu', 'みょ': 'myo',
        'りゃ': 'rya', 'りゅ': 'ryu', 'りょ': 'ryo',
        'ぎゃ': 'gya', 'ぎゅ': 'gyu', 'ぎょ': 'gyo',
        'じゃ': 'ja', 'じゅ': 'ju', 'じょ': 'jo',
        'ぢゃ': 'ja', 'ぢゅ': 'ju', 'ぢょ': 'jo',
        'びゃ': 'bya', 'びゅ': 'byu', 'びょ': 'byo',
        'ぴゃ': 'pya', 'ぴゅ': 'pyu', 'ぴょ': 'pyo'
    };

    function kanaToRomaji(text) {
        if (!text) return '';
        var s = text.replace(/\./g, '');
        s = s.replace(/[\u30A1-\u30F6]/g, function (ch) {
            return String.fromCharCode(ch.charCodeAt(0) - 0x60);
        });
        var out = '';
        for (var i = 0; i < s.length; i++) {
            var ch = s.charAt(i);
            if (ch === 'っ') {
                var nextTwo = s.substr(i + 1, 2);
                var nextOne = s.charAt(i + 1);
                var nextRomaji = DIGRAPH_ROMAJI[nextTwo] || KANA_ROMAJI[nextOne] || '';
                if (nextRomaji) {
                    out += nextRomaji.indexOf('ch') === 0 ? 't' : nextRomaji.charAt(0);
                }
                continue;
            }
            if (ch === 'ー') {
                var vowelMatch = out.match(/[aeiou](?!.*[aeiou])/);
                if (vowelMatch) out += vowelMatch[0];
                continue;
            }
            var two = s.substr(i, 2);
            if (DIGRAPH_ROMAJI[two]) {
                out += DIGRAPH_ROMAJI[two];
                i++;
                continue;
            }
            if (KANA_ROMAJI[ch]) {
                out += KANA_ROMAJI[ch];
            }
        }
        return out;
    }

    // ===== Kanji Tab =====
    function renderKanjiTab() {
        var container = $('#kanji-content');
        if (!container) return;
        
        container.innerHTML = '';
        
        var levels = window.KANJI_DATA ? KANJI_DATA.levels : ['N5','N4','N3','N2','N1'];
        var kanjiData = window.KANJI_DATA ? KANJI_DATA.data : {};
        
        var levelSelector = createElement('div', 'level-chips');
        levels.forEach(function(level) {
            var total = (window.KANJI_DATA && KANJI_DATA.totals && KANJI_DATA.totals[level]) || 0;
            var chip = createElement('button', 'level-chip' + (state.kanjiLevel === level ? ' active' : ''));
            chip.textContent = level + ' / ' + total;
            chip.dataset.level = level;
            chip.addEventListener('click', function() {
                state.kanjiLevel = level;
                state.kanjiFilter = 'all';
                state.kanjiSearch = '';
                renderKanjiTab();
            });
            levelSelector.appendChild(chip);
        });
        container.appendChild(levelSelector);
        
        // Progress
        var levelData = kanjiData[state.kanjiLevel] || [];
        var learned = getLearnedKanji();
        var levelLearned = levelData.filter(function(k) { return learned.indexOf(k.id) !== -1; }).length;
        var levelTotal = levelData.length;
        
        var progressEl = createElement('div', 'kanji-progress mb-6');
        progressEl.innerHTML = 
            '<div style="display:flex;justify-content:space-between;margin-bottom:8px;">' +
                '<strong>' + levelLearned + '/' + levelTotal + '</strong> ' + t('đã học') + ' ' + state.kanjiLevel +
            '</div>' +
            '<div class="progress-bar"><div class="progress-fill" style="width:' + (levelTotal > 0 ? levelLearned / levelTotal * 100 : 0) + '%"></div></div>';
        container.appendChild(progressEl);
        
        // Toolbar
        var toolbar = createElement('div', 'kanji-toolbar');
        var searchInput = createElement('input', 'search-input');
        searchInput.type = 'search';
        searchInput.placeholder = t('Tìm kanji hoặc nghĩa...');
        searchInput.value = state.kanjiSearch;
        searchInput.id = 'kanji-search';
        searchInput.addEventListener('input', function() {
            state.kanjiSearch = this.value.toLowerCase();
            renderKanjiTab();
        });
        toolbar.appendChild(searchInput);
        container.appendChild(toolbar);
        
        var filters = createElement('div', 'filter-chips');
        filters.innerHTML = 
            '<button class="filter-chip' + (state.kanjiFilter === 'all' ? ' active' : '') + '" data-filter="all">' + t('Tất cả') + '</button>' +
            '<button class="filter-chip' + (state.kanjiFilter === 'unlearned' ? ' active' : '') + '" data-filter="unlearned">' + t('Chưa học') + '</button>' +
            '<button class="filter-chip' + (state.kanjiFilter === 'learned' ? ' active' : '') + '" data-filter="learned">' + t('Đã học') + '</button>';
        container.appendChild(filters);
        
        filters.querySelectorAll('.filter-chip').forEach(function(btn) {
            btn.addEventListener('click', function() {
                state.kanjiFilter = this.dataset.filter;
                renderKanjiTab();
            });
        });
        
        // Grid
        var grid = createElement('div', 'kanji-grid');
        
        var filtered = levelData.filter(function(k) {
            if (state.kanjiSearch && k.kanji.indexOf(state.kanjiSearch) === -1 && k.vi.toLowerCase().indexOf(state.kanjiSearch) === -1) {
                return false;
            }
            var isLearned = learned.indexOf(k.id) !== -1;
            if (state.kanjiFilter === 'unlearned' && isLearned) return false;
            if (state.kanjiFilter === 'learned' && !isLearned) return false;
            return true;
        });
        
        if (filtered.length === 0) {
            grid.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:var(--color-muted);padding:40px;">' + (state.kanjiSearch ? t('Không tìm thấy kết quả.') : levelData.length === 0 ? t('Chưa có dữ liệu kanji cho cấp này.') : t('Chưa có kanji nào.')) + '</p>';
        } else {
            filtered.forEach(function(k) {
                var isLearned = learned.indexOf(k.id) !== -1;
                var card = createElement('div', 'kanji-card' + (isLearned ? ' learned' : ''));
                card.setAttribute('tabindex', '0');
                card.setAttribute('role', 'button');
                card.setAttribute('aria-label', k.kanji + ' - ' + k.vi);
                
                var charEl = createElement('div', 'kanji-char jp-text', k.kanji);
                var viEl = createElement('div', 'kanji-vi', k.vi);
                card.appendChild(charEl);
                card.appendChild(viEl);
                
                var checkBtn = createElement('button', 'kanji-check', '<svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>');
                checkBtn.setAttribute('aria-label', isLearned ? t('Bỏ đánh dấu đã học') : t('Đánh dấu đã học'));
                checkBtn.setAttribute('title', isLearned ? t('Bỏ đánh dấu đã học') : t('Đánh dấu đã học'));
                checkBtn.addEventListener('click', function(e) {
                    e.stopPropagation();
                    toggleLearnedKanji(k.id);
                    renderKanjiTab();
                });
                card.appendChild(checkBtn);
                
                card.addEventListener('click', function() {
                    openKanjiModal(k);
                });
                
                card.addEventListener('keydown', function(e) {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        openKanjiModal(k);
                    }
                });
                
                grid.appendChild(card);
            });
        }
        
        container.appendChild(grid);
    }

    function renderGrammarTab() {
        var container = $('#grammar-content');
        if (!container) return;
        
        container.innerHTML = '';
        
        var grammarDB = getGrammarDB();
        var levelData = grammarDB.data[state.grammarLevel] || [];
        var levelTotal = grammarDB.totals[state.grammarLevel] || levelData.length;
        
        var levelSelector = createElement('div', 'level-chips grammar-level-chips');
        grammarDB.levels.forEach(function(level) {
            var total = grammarDB.totals[level] || 0;
            var chip = createElement('button', 'level-chip' + (state.grammarLevel === level ? ' active' : ''));
            chip.textContent = level + ' · ' + total;
            chip.dataset.level = level;
            chip.addEventListener('click', function() {
                state.grammarLevel = level;
                state.grammarSearch = '';
                state.expandedGrammarId = null;
                renderGrammarTab();
            });
            levelSelector.appendChild(chip);
        });
        container.appendChild(levelSelector);
        
        var learned = getLearnedGrammar();
        var levelLearned = levelData.filter(function(g) { return learned.indexOf(g.id) !== -1; }).length;
        var progressEl = createElement('div', 'section-progress text-center mb-6');
        progressEl.innerHTML = '<strong>' + levelLearned + '/' + levelTotal + '</strong> ' + t('đã học');
        container.appendChild(progressEl);
        
        var searchInput = createElement('input', 'search-input');
        searchInput.type = 'search';
        searchInput.placeholder = t('Tìm mẫu ngữ pháp hoặc nghĩa...');
        searchInput.value = state.grammarSearch;
        searchInput.id = 'grammar-search';
        searchInput.addEventListener('input', function() {
            state.grammarSearch = this.value.toLowerCase();
            state.expandedGrammarId = null;
            renderGrammarTab();
        });
        container.appendChild(searchInput);
        
        var filtered = levelData.filter(function(g) {
            if (state.grammarSearch && g.pattern.toLowerCase().indexOf(state.grammarSearch) === -1 && g.meaning.toLowerCase().indexOf(state.grammarSearch) === -1) {
                return false;
            }
            return true;
        });
        
        var list = createElement('div', 'grammar-list');
        
        if (levelData.length === 0) {
            list.innerHTML = '<p class="text-center" style="color:var(--color-muted);padding:40px;">' + t('Chưa có dữ liệu cho cấp này.') + '</p>';
        } else if (filtered.length === 0) {
            list.innerHTML = '<p class="text-center" style="color:var(--color-muted);padding:40px;">' + t('Không tìm thấy mẫu phù hợp.') + '</p>';
        } else {
            filtered.forEach(function(g) {
                var isLearned = learned.indexOf(g.id) !== -1;
                var isExpanded = state.expandedGrammarId === g.id;
                
                var item = createElement('div', 'grammar-item' + (isLearned ? ' learned' : '') + (isExpanded ? ' expanded' : ''));
                
                var header = createElement('div', 'grammar-header');
                header.setAttribute('tabindex', '0');
                header.setAttribute('role', 'button');
                header.setAttribute('aria-expanded', isExpanded ? 'true' : 'false');
                
                var headerContent = createElement('div', 'grammar-header-content');
                var patternEl = createElement('div', 'grammar-pattern jp-text', g.pattern);
                var meaningEl = createElement('div', 'grammar-meaning', g.meaning);
                headerContent.appendChild(patternEl);
                headerContent.appendChild(meaningEl);
                
                var chevron = createElement('div', 'grammar-chevron', '›');
                
                header.appendChild(headerContent);
                header.appendChild(chevron);
                
                header.addEventListener('click', function() {
                    state.expandedGrammarId = isExpanded ? null : g.id;
                    renderGrammarTab();
                });
                
                header.addEventListener('keydown', function(e) {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        state.expandedGrammarId = isExpanded ? null : g.id;
                        renderGrammarTab();
                    }
                });
                
                item.appendChild(header);
                
                if (isExpanded) {
                    var body = createElement('div', 'grammar-body');
                    
                    if (g.structure) {
                        var structRow = createElement('div', 'grammar-detail-row');
                        structRow.innerHTML = '<strong>' + t('Cấu trúc:') + '</strong> <code class="grammar-structure">' + g.structure + '</code>';
                        body.appendChild(structRow);
                    }
                    
                    if (g.explanation) {
                        var expRow = createElement('div', 'grammar-detail-row');
                        expRow.innerHTML = '<strong>' + t('Giải thích:') + '</strong> <p class="grammar-explanation">' + g.explanation + '</p>';
                        body.appendChild(expRow);
                    }
                    
                    if (g.examples && g.examples.length > 0) {
                        var examplesTitle = createElement('div', 'grammar-detail-row');
                        examplesTitle.innerHTML = '<strong>' + t('Ví dụ:') + '</strong>';
                        body.appendChild(examplesTitle);
                        
                        g.examples.forEach(function(ex) {
                            var exBlock = createElement('div', 'grammar-example');
                            var exJp = createElement('div', 'example-jp jp-text', ex.jp);
                            var exKana = createElement('div', 'example-kana', ex.kana || '');
                            var exRomaji = createElement('div', 'example-romaji', ex.romaji || '');
                            var exVi = createElement('div', 'example-vi', ex.vi);
                            
                            var speakerBtn = createElement('button', 'grammar-speaker', '<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>');
                            speakerBtn.setAttribute('aria-label', t('Phát âm'));
                            speakerBtn.setAttribute('title', t('Phát âm'));
                            speakerBtn.addEventListener('click', function(e) {
                                e.stopPropagation();
                                if (!('speechSynthesis' in window)) return;
                                var utterance = new SpeechSynthesisUtterance(ex.kana || ex.jp);
                                utterance.lang = 'ja-JP';
                                utterance.rate = 0.7;
                                window.speechSynthesis.speak(utterance);
                            });
                            
                            exBlock.appendChild(exJp);
                            if (ex.kana) exBlock.appendChild(exKana);
                            if (ex.romaji) exBlock.appendChild(exRomaji);
                            exBlock.appendChild(exVi);
                            exBlock.appendChild(speakerBtn);
                            body.appendChild(exBlock);
                        });
                    }
                    
                    var toggleBtn = createElement('button', 'btn btn-outline grammar-learn-toggle', isLearned ? t('Bỏ đánh dấu') : t('Đã học'));
                    toggleBtn.style.minHeight = '44px';
                    toggleBtn.addEventListener('click', function() {
                        toggleLearnedGrammar(g.id);
                        renderGrammarTab();
                    });
                    body.appendChild(toggleBtn);
                    
                    item.appendChild(body);
                }
                
                list.appendChild(item);
            });
        }
        
        container.appendChild(list);
    }

    function renderPracticeTab() {
        var container = $('#practice-content');
        if (!container) return;
        
        container.innerHTML = '';
        
        var readingDB = getReadingDB();
        var listeningDB = getListeningDB();
        var sentenceDB = getSentenceDB();
        
        var modeSelector = createElement('div', 'practice-modes mb-6');
        ['reading', 'listening', 'sentence', 'convo', 'mock'].forEach(function(mode) {
            var btn = createElement('button', 'practice-mode-btn' + (state.practiceMode === mode ? ' active' : ''));
            btn.textContent = mode === 'reading' ? t('Đọc hiểu') : mode === 'listening' ? t('Nghe hiểu') : mode === 'sentence' ? t('Đặt câu') : mode === 'convo' ? t('Hội thoại') : t('Luyện đề');
            btn.dataset.mode = mode;
            btn.addEventListener('click', function() {
                state.practiceMode = mode;
                state.practiceItemId = null;
                state.readingAnswers = {};
                state.practiceSubmitted = false;
                state.listeningRevealed = false;
                state.revealKana = false;
                state.revealTranslation = false;
                state.sentenceItemId = null;
                state.orderSelection = [];
                state.sentenceChecked = false;
                state.sentenceAnswerIndex = null;
                state.convoDialogueId = null;
                state.convoQuizAnswers = {};
                state.convoQuizChecked = false;
                if (mode !== 'mock') {
                    state.mockRunning = false;
                    if (state.mockTimerId) {
                        clearInterval(state.mockTimerId);
                        state.mockTimerId = null;
                    }
                }
                renderPracticeTab();
            });
            modeSelector.appendChild(btn);
        });
        container.appendChild(modeSelector);
        
        var currentDB = state.practiceMode === 'reading' ? readingDB : state.practiceMode === 'listening' ? listeningDB : state.practiceMode === 'sentence' ? sentenceDB : { data: {}, totals: {}, levels: ['N5', 'N4', 'N3', 'N2', 'N1'] };
        var currentLevel = state.practiceMode === 'reading' ? state.readingLevel : state.practiceMode === 'listening' ? state.listeningLevel : state.practiceMode === 'sentence' ? state.sentenceLevel : state.mockLevel;
        var levelData = currentDB.data[currentLevel] || [];
        var levelTotal = currentDB.totals[currentLevel] || levelData.length;
        
        if (state.practiceMode !== 'convo') {
        var levelSelector = createElement('div', 'level-chips practice-level-chips mb-6');
        var levelDB = state.practiceMode === 'mock' ? getReadingDB() : currentDB;
        levelDB.levels.forEach(function(level) {
            var total = 0;
            if (state.practiceMode === 'mock') {
                total = 12;
            } else {
                total = currentDB.totals[level] || 0;
            }
            var isActive = (state.practiceMode === 'reading' && state.readingLevel === level) ||
                           (state.practiceMode === 'listening' && state.listeningLevel === level) ||
                           (state.practiceMode === 'sentence' && state.sentenceLevel === level) ||
                           (state.practiceMode === 'mock' && state.mockLevel === level);
            var chip = createElement('button', 'level-chip' + (isActive ? ' active' : ''));
            chip.textContent = level + ' · ' + total;
            chip.dataset.level = level;
            chip.addEventListener('click', function() {
                if (state.practiceMode === 'reading') {
                    state.readingLevel = level;
                } else if (state.practiceMode === 'listening') {
                    state.listeningLevel = level;
                } else if (state.practiceMode === 'sentence') {
                    state.sentenceLevel = level;
                } else {
                    state.mockLevel = level;
                }
                state.practiceItemId = null;
                state.readingAnswers = {};
                state.practiceSubmitted = false;
                state.listeningRevealed = false;
                state.sentenceItemId = null;
                state.orderSelection = [];
                state.sentenceChecked = false;
                renderPracticeTab();
            });
            levelSelector.appendChild(chip);
        });
        container.appendChild(levelSelector);
        
        var summaryEl = createElement('div', 'section-progress text-center mb-6');
        if (state.practiceMode === 'reading') {
            var bestScore = 0;
            var bestTotal = 0;
            levelData.forEach(function(passage) {
                var best = getReadingBest(passage.id);
                if (best && best.score > bestScore) {
                    bestScore = best.score;
                    bestTotal = best.total;
                }
            });
            if (bestTotal > 0) {
                summaryEl.innerHTML = '<strong>' + t('Tốt nhất: {0}/{1} câu đúng', [bestScore, bestTotal]) + '</strong>';
            } else {
                summaryEl.innerHTML = '<strong>' + t('Chưa có kết quả') + '</strong>';
            }
        } else if (state.practiceMode === 'listening') {
            var correctItems = getListeningCorrect(currentLevel);
            summaryEl.innerHTML = '<strong>' + t('Đã làm đúng {0}/{1} bài', [correctItems.length, levelTotal]) + '</strong>';
        } else if (state.practiceMode === 'sentence') {
            var doneItems = getSentenceDone();
            var levelDone = levelData.filter(function(ex) { return doneItems.indexOf(ex.id) !== -1; }).length;
            summaryEl.innerHTML = '<strong>' + t('Đã hoàn thành {0}/{1} bài', [levelDone, levelTotal]) + '</strong>';
        } else {
            var mockBest = getMockBest(state.mockLevel);
            if (mockBest) {
                summaryEl.innerHTML = '<strong>' + t('Kỷ lục: {0}/{1}', [mockBest.score, mockBest.total]) + '</strong>';
            } else {
                summaryEl.innerHTML = '<strong>' + t('Chưa có kỷ lục') + '</strong>';
            }
        }
        container.appendChild(summaryEl);
        }
        
        if (state.practiceMode === 'reading') {
            if (state.practiceItemId) {
                renderReadingPractice(container, readingDB, currentLevel);
            } else {
                renderReadingList(container, levelData);
            }
        } else if (state.practiceMode === 'listening') {
            if (state.practiceItemId) {
                renderListeningPractice(container, listeningDB, currentLevel);
            } else {
                renderListeningList(container, levelData);
            }
        } else if (state.practiceMode === 'sentence') {
            if (state.sentenceItemId) {
                renderSentenceExercise(container, levelData);
            } else {
                renderSentenceOverview(container, levelData);
            }
        } else if (state.practiceMode === 'convo') {
            if (state.convoDialogueId) {
                renderConvoDialogue(container);
            } else {
                renderConvoOverview(container);
            }
        } else {
            if (state.mockRunning) {
                renderMockExam(container);
            } else {
                renderMockOverview(container);
            }
        }
    }

    function renderReadingList(container, levelData) {
        var list = createElement('div', 'practice-list');
        
        if (levelData.length === 0) {
            list.innerHTML = '<p class="text-center" style="color:var(--color-muted);padding:40px;">' + t('Chưa có dữ liệu cho cấp này.') + '</p>';
        } else {
            levelData.forEach(function(passage) {
                var card = createElement('div', 'practice-item-card');
                var best = getReadingBest(passage.id);
                var bestHtml = best ? '<span class="practice-item-best">' + best.score + '/' + best.total + '</span>' : '';
                
                card.innerHTML = 
                    '<div class="practice-item-header">' +
                        '<span class="practice-item-badge">' + passage.level + '</span>' +
                        '<h4 class="practice-item-title">' + passage.title + '</h4>' +
                        '<span class="practice-item-questions">' + passage.questions.length + ' ' + t('câu hỏi') + '</span>' +
                    '</div>' +
                    '<div class="practice-item-footer">' +
                        '<span class="practice-item-detail">' + t('Chi tiết →') + '</span>' +
                        bestHtml +
                    '</div>';
                
                card.addEventListener('click', function() {
                    state.practiceItemId = passage.id;
                    state.readingAnswers = {};
                    state.practiceSubmitted = false;
                    state.revealTranslation = false;
                    renderPracticeTab();
                });
                
                card.addEventListener('keydown', function(e) {
                    if (e.key === 'Enter') {
                        state.practiceItemId = passage.id;
                        state.readingAnswers = {};
                        state.practiceSubmitted = false;
                        state.revealTranslation = false;
                        renderPracticeTab();
                    }
                });
                
                list.appendChild(card);
            });
        }
        
        container.appendChild(list);
    }

    function renderReadingPractice(container, readingDB, level) {
        var passage = null;
        var levelData = readingDB.data[level] || [];
        for (var i = 0; i < levelData.length; i++) {
            if (levelData[i].id === state.practiceItemId) {
                passage = levelData[i];
                break;
            }
        }
        
        if (!passage) {
            container.innerHTML = '<p class="text-center" style="color:var(--color-muted);padding:40px;">' + t('Không tìm thấy bài đọc.') + '</p>';
            return;
        }
        
        var backBtn = createElement('button', 'btn btn-outline practice-back mb-4', '← ' + t('Danh sách'));
        backBtn.addEventListener('click', function() {
            state.practiceItemId = null;
            state.readingAnswers = {};
            state.practiceSubmitted = false;
            renderPracticeTab();
        });
        container.appendChild(backBtn);
        
        var header = createElement('div', 'practice-item-header mb-4');
        var titleEl = createElement('h3', 'practice-item-title', passage.title);
        var badgeEl = createElement('span', 'practice-item-badge', passage.level);
        header.appendChild(badgeEl);
        header.appendChild(titleEl);
        container.appendChild(header);
        
        var passageEl = createElement('div', 'reading-text jp-text mb-6');
        passageEl.innerHTML = passage.text;
        container.appendChild(passageEl);
        
        var kanaEl = createElement('div', 'reading-kana mb-4');
        kanaEl.textContent = passage.kana || '';
        kanaEl.style.display = state.revealKana ? 'block' : 'none';
        container.appendChild(kanaEl);
        
        var transEl = createElement('div', 'reading-translation mb-6');
        transEl.textContent = passage.translation || '';
        transEl.style.display = state.revealTranslation ? 'block' : 'none';
        container.appendChild(transEl);
        
        var toggles = createElement('div', 'practice-toggles mb-6');
        var kanaToggle = createElement('button', 'btn btn-outline', state.revealKana ? t('Ẩn kana') : t('Hiện kana'));
        kanaToggle.style.minHeight = '44px';
        kanaToggle.addEventListener('click', function() {
            state.revealKana = !state.revealKana;
            renderPracticeTab();
        });
        var transToggle = createElement('button', 'btn btn-outline', state.revealTranslation ? t('Ẩn bản dịch') : t('Hiện bản dịch'));
        transToggle.style.minHeight = '44px';
        transToggle.addEventListener('click', function() {
            state.revealTranslation = !state.revealTranslation;
            renderPracticeTab();
        });
        toggles.appendChild(kanaToggle);
        toggles.appendChild(transToggle);
        container.appendChild(toggles);
        
        var questionsEl = createElement('div', 'practice-questions');
        passage.questions.forEach(function(q, qIdx) {
            var qEl = createElement('div', 'practice-question mb-6');
            var qNum = createElement('div', 'practice-question-num', t('Câu {0}', [qIdx + 1]));
            var qText = createElement('div', 'practice-question-text', q.q);
            qEl.appendChild(qNum);
            qEl.appendChild(qText);
            
            var optionsEl = createElement('div', 'practice-options');
            q.options.forEach(function(opt, oIdx) {
                var optLabel = createElement('label', 'practice-option');
                var radio = document.createElement('input');
                radio.type = 'radio';
                radio.name = 'q' + qIdx;
                radio.value = oIdx;
                radio.checked = state.readingAnswers[qIdx] === oIdx;
                radio.disabled = state.practiceSubmitted;
                
                radio.addEventListener('change', function() {
                    state.readingAnswers[qIdx] = oIdx;
                });
                
                var optText = document.createElement('span');
                optText.textContent = opt;
                
                optLabel.appendChild(radio);
                optLabel.appendChild(optText);
                optionsEl.appendChild(optLabel);
            });
            qEl.appendChild(optionsEl);
            
            if (state.practiceSubmitted) {
                var isCorrect = state.readingAnswers[qIdx] === q.answer;
                var resultEl = createElement('div', 'practice-result' + (isCorrect ? ' correct' : ' incorrect'));
                resultEl.textContent = isCorrect ? t('✓ Đúng') : t('✗ Sai');
                qEl.appendChild(resultEl);
                
                if (!isCorrect) {
                    var correctEl = createElement('div', 'practice-correct-answer');
                    correctEl.textContent = t('Đáp án: {0}', [q.options[q.answer]]);
                    qEl.appendChild(correctEl);
                }
                
                if (q.explanation) {
                    var expEl = createElement('div', 'practice-explanation');
                    expEl.textContent = q.explanation;
                    qEl.appendChild(expEl);
                }
            }
            
            questionsEl.appendChild(qEl);
        });
        container.appendChild(questionsEl);
        
        if (!state.practiceSubmitted) {
            var submitBtn = createElement('button', 'btn btn-primary practice-submit', t('Nộp bài'));
            submitBtn.style.minHeight = '44px';
            submitBtn.addEventListener('click', function() {
                var score = 0;
                passage.questions.forEach(function(q, qIdx) {
                    if (state.readingAnswers[qIdx] === q.answer) {
                        score++;
                    }
                });
                state.practiceSubmitted = true;
                setReadingBest(passage.id, score, passage.questions.length);
                state.revealTranslation = true;
                renderPracticeTab();
            });
            container.appendChild(submitBtn);
        } else {
            var best = getReadingBest(passage.id);
            var resultEl = createElement('div', 'practice-result-panel mb-6');
            resultEl.innerHTML = '<div class="practice-score">' + best.score + '/' + best.total + '</div>';
            container.appendChild(resultEl);
            
            var actions = createElement('div', 'quiz-actions');
            var retryBtn = createElement('button', 'btn btn-primary', t('Làm lại'));
            retryBtn.addEventListener('click', function() {
                state.readingAnswers = {};
                state.practiceSubmitted = false;
                state.revealTranslation = false;
                renderPracticeTab();
            });
            var backToListBtn = createElement('button', 'btn btn-outline', t('Quay lại danh sách'));
            backToListBtn.addEventListener('click', function() {
                state.practiceItemId = null;
                state.readingAnswers = {};
                state.practiceSubmitted = false;
                renderPracticeTab();
            });
            actions.appendChild(retryBtn);
            actions.appendChild(backToListBtn);
            container.appendChild(actions);
        }
    }

    function renderListeningList(container, levelData) {
        var list = createElement('div', 'practice-list');
        var correctItems = getListeningCorrect(state.listeningLevel);
        
        if (levelData.length === 0) {
            list.innerHTML = '<p class="text-center" style="color:var(--color-muted);padding:40px;">' + t('Chưa có dữ liệu cho cấp này.') + '</p>';
        } else {
            levelData.forEach(function(item, idx) {
                var card = createElement('div', 'practice-item-card');
                var isCorrect = correctItems.indexOf(item.id) !== -1;
                var checkHtml = isCorrect ? '<span class="practice-item-check">✓</span>' : '';
                
                card.innerHTML = 
                    '<div class="practice-item-header">' +
                        '<span class="practice-item-badge">' + item.level + '</span>' +
                        '<h4 class="practice-item-title">' + t('Bài nghe {0}', [idx + 1]) + '</h4>' +
                        '<span class="practice-item-questions">' + item.questions.length + ' ' + t('câu hỏi') + '</span>' +
                    '</div>' +
                    '<div class="practice-item-footer">' +
                        '<span class="practice-item-detail">' + t('Nghe →') + '</span>' +
                        checkHtml +
                    '</div>';
                
                card.addEventListener('click', function() {
                    state.practiceItemId = item.id;
                    state.listeningRevealed = false;
                    state.revealKana = false;
                    state.revealTranslation = false;
                    renderPracticeTab();
                });
                
                list.appendChild(card);
            });
        }
        
        container.appendChild(list);
    }

    function renderListeningPractice(container, listeningDB, level) {
        var item = null;
        var levelData = listeningDB.data[level] || [];
        for (var i = 0; i < levelData.length; i++) {
            if (levelData[i].id === state.practiceItemId) {
                item = levelData[i];
                break;
            }
        }
        
        if (!item) {
            container.innerHTML = '<p class="text-center" style="color:var(--color-muted);padding:40px;">' + t('Không tìm thấy bài nghe.') + '</p>';
            return;
        }
        
        var backBtn = createElement('button', 'btn btn-outline practice-back mb-4', '← ' + t('Danh sách'));
        backBtn.addEventListener('click', function() {
            state.practiceItemId = null;
            state.listeningRevealed = false;
            renderPracticeTab();
        });
        container.appendChild(backBtn);
        
        var header = createElement('div', 'practice-item-header mb-4');
        var titleEl = createElement('h3', 'practice-item-title', t('Bài nghe {0}', [levelData.indexOf(item) + 1]));
        var badgeEl = createElement('span', 'practice-item-badge', item.level);
        header.appendChild(badgeEl);
        header.appendChild(titleEl);
        container.appendChild(header);
        
        var playerEl = createElement('div', 'listening-player text-center mb-6');
        var playBtn = createElement('button', 'listening-play', '');
        playBtn.setAttribute('aria-label', t('Nghe'));
        playBtn.setAttribute('title', t('Nghe'));
        playBtn.innerHTML = 
            '<svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor" stroke="none">' +
                '<path d="M8 5v14l11-7z"/>' +
            '</svg>';
        playBtn.addEventListener('click', function() {
            if (!('speechSynthesis' in window)) return;
            window.speechSynthesis.cancel();
            var utterance = new SpeechSynthesisUtterance(item.kana || item.script);
            utterance.lang = 'ja-JP';
            var voices = window.speechSynthesis.getVoices();
            var jaVoice = voices.find(function(v) { return v.lang.indexOf('ja') === 0; });
            if (jaVoice) utterance.voice = jaVoice;
            utterance.rate = state.listeningSpeed;
            window.speechSynthesis.speak(utterance);
        });
        
        var speechSupported = 'speechSynthesis' in window;
        if (!speechSupported) {
            playBtn.disabled = true;
            playBtn.style.opacity = '0.5';
        }
        
        playerEl.appendChild(playBtn);
        
        if (!speechSupported) {
            var unsupportedMsg = createElement('p', 'speech-unsupported', t('Trình duyệt không hỗ trợ phát âm.'));
            playerEl.appendChild(unsupportedMsg);
        }
        
        container.appendChild(playerEl);
        
        var speedEl = createElement('div', 'speed-buttons mb-6');
        [0.7, 0.85, 1.0].forEach(function(speed) {
            var speedBtn = createElement('button', 'btn btn-outline' + (state.listeningSpeed === speed ? ' active' : ''));
            speedBtn.textContent = speed + 'x';
            speedBtn.style.minHeight = '44px';
            speedBtn.addEventListener('click', function() {
                state.listeningSpeed = speed;
                renderPracticeTab();
            });
            speedEl.appendChild(speedBtn);
        });
        container.appendChild(speedEl);
        
        var q = item.questions[0];
        var qEl = createElement('div', 'practice-question mb-6');
        var qNum = createElement('div', 'practice-question-num', t('Câu hỏi'));
        var qText = createElement('div', 'practice-question-text', q.q);
        qEl.appendChild(qNum);
        qEl.appendChild(qText);
        
        var optionsEl = createElement('div', 'practice-options');
        q.options.forEach(function(opt, oIdx) {
            var optLabel = createElement('label', 'practice-option');
            var radio = document.createElement('input');
            radio.type = 'radio';
            radio.name = 'listening-q';
            radio.value = oIdx;
            radio.disabled = state.listeningRevealed;
            
            var optText = document.createElement('span');
            optText.textContent = opt;
            
            optLabel.appendChild(radio);
            optLabel.appendChild(optText);
            optionsEl.appendChild(optLabel);
        });
        qEl.appendChild(optionsEl);
        
        if (state.listeningRevealed) {
            var isCorrect = false;
            var selectedRadio = optionsEl.querySelector('input[type="radio"]:checked');
            if (selectedRadio) {
                isCorrect = parseInt(selectedRadio.value) === q.answer;
            }
            
            var resultEl = createElement('div', 'practice-result' + (isCorrect ? ' correct' : ' incorrect'));
            resultEl.textContent = isCorrect ? t('✓ Đúng') : t('✗ Sai');
            qEl.appendChild(resultEl);
            
            if (!isCorrect) {
                var correctEl = createElement('div', 'practice-correct-answer');
                correctEl.textContent = t('Đáp án: {0}', [q.options[q.answer]]);
                qEl.appendChild(correctEl);
            }
            
            if (q.explanation) {
                var expEl = createElement('div', 'practice-explanation');
                expEl.textContent = q.explanation;
                qEl.appendChild(expEl);
            }
        }
        
        container.appendChild(qEl);
        
        if (state.listeningRevealed) {
            var scriptEl = createElement('div', 'listening-script jp-text mb-6');
            scriptEl.innerHTML = '<strong>' + t('Nội dung:') + '</strong><br>' + item.script;
            container.appendChild(scriptEl);
            
            var kanaEl = createElement('div', 'listening-kana mb-4');
            kanaEl.textContent = item.kana || '';
            kanaEl.style.display = state.revealKana ? 'block' : 'none';
            container.appendChild(kanaEl);
            
            var transEl = createElement('div', 'listening-translation mb-6');
            transEl.textContent = item.translation || '';
            transEl.style.display = state.revealTranslation ? 'block' : 'none';
            container.appendChild(transEl);
            
            var toggles = createElement('div', 'practice-toggles mb-6');
            var kanaToggle = createElement('button', 'btn btn-outline', state.revealKana ? t('Ẩn kana') : t('Hiện kana'));
            kanaToggle.style.minHeight = '44px';
            kanaToggle.addEventListener('click', function() {
                state.revealKana = !state.revealKana;
                renderPracticeTab();
            });
            var transToggle = createElement('button', 'btn btn-outline', state.revealTranslation ? t('Ẩn bản dịch') : t('Hiện bản dịch'));
            transToggle.style.minHeight = '44px';
            transToggle.addEventListener('click', function() {
                state.revealTranslation = !state.revealTranslation;
                renderPracticeTab();
            });
            toggles.appendChild(kanaToggle);
            toggles.appendChild(transToggle);
            container.appendChild(toggles);
        }
        
        if (!state.listeningRevealed) {
            var submitBtn = createElement('button', 'btn btn-primary practice-submit', t('Kiểm tra'));
            submitBtn.style.minHeight = '44px';
            submitBtn.addEventListener('click', function() {
                var selectedRadio = optionsEl.querySelector('input[type="radio"]:checked');
                if (selectedRadio && parseInt(selectedRadio.value) === q.answer) {
                    addListeningCorrect(level, item.id);
                }
                state.listeningRevealed = true;
                state.revealTranslation = true;
                renderPracticeTab();
            });
            container.appendChild(submitBtn);
        } else {
            var actions = createElement('div', 'quiz-actions');
            var replayBtn = createElement('button', 'btn btn-primary', t('Nghe lại'));
            replayBtn.addEventListener('click', function() {
                if (!('speechSynthesis' in window)) return;
                window.speechSynthesis.cancel();
                var utterance = new SpeechSynthesisUtterance(item.kana || item.script);
                utterance.lang = 'ja-JP';
                var voices = window.speechSynthesis.getVoices();
                var jaVoice = voices.find(function(v) { return v.lang.indexOf('ja') === 0; });
                if (jaVoice) utterance.voice = jaVoice;
                utterance.rate = state.listeningSpeed;
                window.speechSynthesis.speak(utterance);
            });
            var backToListBtn = createElement('button', 'btn btn-outline', t('Quay lại danh sách'));
            backToListBtn.addEventListener('click', function() {
                state.practiceItemId = null;
                state.listeningRevealed = false;
                renderPracticeTab();
            });
            actions.appendChild(replayBtn);
            actions.appendChild(backToListBtn);
            container.appendChild(actions);
        }
    }

    function renderSentenceOverview(container, levelData) {
        var doneItems = getSentenceDone();
        
        if (levelData.length === 0) {
            var emptyEl = createElement('p', 'text-center', t('Chưa có dữ liệu cho cấp này.'));
            emptyEl.style.cssText = 'color:var(--color-muted);padding:40px;';
            container.appendChild(emptyEl);
            return;
        }
        
        var guideEl = createElement('details', 'sentence-guide mb-6');
        var summaryEl = createElement('summary', '', t('Hướng dẫn nhanh: đặt câu & ghép câu'));
        guideEl.appendChild(summaryEl);
        
        var guideContent = createElement('div', 'sentence-guide-content');
        guideContent.innerHTML = 
            '<div class="sentence-guide-section">' +
                '<strong>1. Trật tự câu SOV:</strong> Chủ ngữ + bổ ngữ + động từ cuối câu. Thời gian/địa điểm thường đứng trước tân ngữ.' +
            '</div>' +
            '<div class="sentence-guide-section">' +
                '<strong>2. Trợ từ cơ bản:</strong> は (chủ đề), が (chủ ngữ), を (tân ngữ), に (thời điểm/đích), で (nơi/phương tiện), へ (hướng), と (cùng với), も (cũng).' +
            '</div>' +
            '<div class="sentence-guide-section">' +
                '<strong>3. Ghép câu:</strong> て形 (nối hành động), から/ので (nguyên nhân), が/けど (tương phản), ながら (song song), と/たら/ば/なら (điều kiện).' +
            '</div>' +
            '<div class="sentence-guide-section">' +
                '<strong>4. Mẹo giao tiếp:</strong> Xác định tình huống → chọn cấu trúc phù hợp → chú ý mức độ lịch sự (です/ます vs thân mật).' +
            '</div>';
        guideEl.appendChild(guideContent);
        container.appendChild(guideEl);
        
        var list = createElement('div', 'practice-list');
        levelData.forEach(function(ex) {
            var isDone = doneItems.indexOf(ex.id) !== -1;
            var typeLabel = ex.type === 'order' ? t('Sắp xếp câu') : ex.type === 'combine' ? t('Ghép câu') : t('Giao tiếp');
            var promptSnippet = '';
            if (ex.type === 'order') {
                promptSnippet = ex.prompt_vi || '';
            } else if (ex.type === 'combine') {
                promptSnippet = (ex.sentence1 || '') + ' + ' + (ex.sentence2 || '');
                if (promptSnippet.length > 60) promptSnippet = promptSnippet.substring(0, 60) + '...';
            } else {
                promptSnippet = ex.situation_vi || '';
                if (promptSnippet.length > 60) promptSnippet = promptSnippet.substring(0, 60) + '...';
            }
            
            var card = createElement('div', 'practice-item-card');
            card.innerHTML = 
                '<div class="practice-item-header">' +
                    '<span class="practice-item-badge">' + ex.level + '</span>' +
                    '<span class="sentence-type-badge">' + typeLabel + '</span>' +
                    '<h4 class="practice-item-title">' + promptSnippet + '</h4>' +
                '</div>' +
                '<div class="practice-item-footer">' +
                    '<span class="practice-item-detail">' + t('Làm bài →') + '</span>' +
                    (isDone ? '<span class="practice-item-check">✓</span>' : '') +
                '</div>';
            
            card.addEventListener('click', function() {
                state.sentenceItemId = ex.id;
                state.orderSelection = [];
                state.sentenceChecked = false;
                state.sentenceAnswerIndex = null;
                renderPracticeTab();
            });
            
            list.appendChild(card);
        });
        
        container.appendChild(list);
    }

    function renderSentenceExercise(container, levelData) {
        var ex = null;
        for (var i = 0; i < levelData.length; i++) {
            if (levelData[i].id === state.sentenceItemId) {
                ex = levelData[i];
                break;
            }
        }
        
        if (!ex) {
            container.innerHTML = '<p class="text-center" style="color:var(--color-muted);padding:40px;">' + t('Không tìm thấy bài tập.') + '</p>';
            return;
        }
        
        var backBtn = createElement('button', 'btn btn-outline practice-back mb-4', '← ' + t('Danh sách'));
        backBtn.addEventListener('click', function() {
            state.sentenceItemId = null;
            state.orderSelection = [];
            state.sentenceChecked = false;
            state.sentenceAnswerIndex = null;
            renderPracticeTab();
        });
        container.appendChild(backBtn);
        
        var header = createElement('div', 'practice-item-header mb-4');
        var typeLabel = ex.type === 'order' ? t('Sắp xếp câu') : ex.type === 'combine' ? t('Ghép câu') : t('Giao tiếp');
        var badgeEl = createElement('span', 'sentence-type-badge', typeLabel);
        var titleEl = createElement('h4', 'practice-item-title', ex.type === 'order' ? t('Sắp xếp từ thành câu') : ex.type === 'combine' ? t('Ghép câu') : t('Tình huống giao tiếp'));
        header.appendChild(badgeEl);
        header.appendChild(titleEl);
        container.appendChild(header);
        
        if (ex.type === 'order') {
            renderOrderExercise(container, ex);
        } else if (ex.type === 'combine') {
            renderCombineExercise(container, ex);
        } else {
            renderCommunicateExercise(container, ex);
        }
    }

    function getSentenceLevelList() {
        var db = getSentenceDB();
        return db.data[state.sentenceLevel] || [];
    }

    function getSentenceIndex() {
        var list = getSentenceLevelList();
        for (var i = 0; i < list.length; i++) {
            if (list[i].id === state.sentenceItemId) return i;
        }
        return -1;
    }

    function hasNextSentenceExercise() {
        var idx = getSentenceIndex();
        return idx !== -1 && idx + 1 < getSentenceLevelList().length;
    }

    function goToNextSentenceExercise() {
        var list = getSentenceLevelList();
        var idx = getSentenceIndex();
        if (idx === -1 || idx + 1 >= list.length) return;
        state.sentenceItemId = list[idx + 1].id;
        state.orderSelection = [];
        state.sentenceChecked = false;
        state.sentenceAnswerIndex = null;
        renderPracticeTab();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function renderOrderExercise(container, ex) {
        var shuffledTokens = shuffleArray(ex.tokens.slice());
        
        var promptEl = createElement('div', 'sentence-prompt mb-4');
        promptEl.innerHTML = '<strong>' + t('Nghĩa:') + '</strong> ' + ex.prompt_vi;
        container.appendChild(promptEl);
        
        var tokensEl = createElement('div', 'sentence-tokens mb-4');
        shuffledTokens.forEach(function(token, idx) {
            var originalIdx = ex.tokens.indexOf(token);
            var isSelected = state.orderSelection.indexOf(originalIdx) !== -1;
            var tokenBtn = createElement('button', 'sentence-token' + (isSelected ? ' disabled' : ''));
            tokenBtn.textContent = token;
            tokenBtn.disabled = isSelected;
            tokenBtn.addEventListener('click', function() {
                if (state.orderSelection.indexOf(originalIdx) === -1) {
                    state.orderSelection.push(originalIdx);
                }
                state.sentenceChecked = false;
                renderPracticeTab();
            });
            tokensEl.appendChild(tokenBtn);
        });
        container.appendChild(tokensEl);
        
        var buildEl = createElement('div', 'sentence-build mb-4');
        buildEl.innerHTML = '<strong>' + t('Câu của bạn:') + '</strong>';
        var builtSentence = state.orderSelection.map(function(idx) { return ex.tokens[idx]; }).join(' ');
        var builtEl = createElement('div', 'sentence-built', builtSentence || t('(Chưa chọn)'));
        buildEl.appendChild(builtEl);
        container.appendChild(buildEl);
        
        var actions = createElement('div', 'sentence-actions mb-4');
        var clearBtn = createElement('button', 'btn btn-outline', t('Xóa'));
        clearBtn.style.minHeight = '44px';
        clearBtn.addEventListener('click', function() {
            state.orderSelection = [];
            state.sentenceChecked = false;
            renderPracticeTab();
        });
        actions.appendChild(clearBtn);
        
        if (!state.sentenceChecked) {
            var checkBtn = createElement('button', 'btn btn-primary', t('Kiểm tra'));
            checkBtn.style.minHeight = '44px';
            checkBtn.addEventListener('click', function() {
                state.sentenceChecked = true;
                var isCorrect = true;
                for (var i = 0; i < ex.tokens.length; i++) {
                    if (state.orderSelection[i] !== i) {
                        isCorrect = false;
                        break;
                    }
                }
                if (isCorrect) {
                    markSentenceDone(ex.id);
                }
                renderPracticeTab();
            });
            actions.appendChild(checkBtn);
        } else {
            var isCorrect = true;
            for (var i = 0; i < ex.tokens.length; i++) {
                if (state.orderSelection[i] !== i) {
                    isCorrect = false;
                    break;
                }
            }
            
            var feedbackEl = createElement('div', 'sentence-feedback' + (isCorrect ? ' correct' : ' incorrect'));
            feedbackEl.textContent = isCorrect ? t('✓ Đúng!') : t('✗ Sai');
            container.appendChild(feedbackEl);
            
            var correctEl = createElement('div', 'sentence-correct mb-4');
            correctEl.innerHTML = '<strong>' + t('Câu đúng:') + '</strong> ' + ex.tokens.join(' ');
            if (ex.romaji) {
                correctEl.innerHTML += '<br><small class="sentence-romaji">' + ex.romaji + '</small>';
            }
            container.appendChild(correctEl);
            
            if (ex.explanation) {
                var expEl = createElement('div', 'sentence-explanation mb-4');
                expEl.textContent = ex.explanation;
                container.appendChild(expEl);
            }
            
            var retryBtn = createElement('button', 'btn btn-outline', t('Làm lại'));
            retryBtn.addEventListener('click', function() {
                state.orderSelection = [];
                state.sentenceChecked = false;
                renderPracticeTab();
            });
            actions.appendChild(retryBtn);
            if (hasNextSentenceExercise()) {
                var nextBtn = createElement('button', 'btn btn-primary', t('Bài tiếp theo →'));
                nextBtn.style.minHeight = '44px';
                nextBtn.addEventListener('click', goToNextSentenceExercise);
                actions.appendChild(nextBtn);
            }
        }
        
        container.appendChild(actions);
    }

    function renderCombineExercise(container, ex) {
        var s1El = createElement('div', 'sentence-pair mb-4');
        s1El.innerHTML = '<strong>' + t('Câu 1:') + '</strong><br>' + ex.sentence1;
        container.appendChild(s1El);
        
        var s2El = createElement('div', 'sentence-pair mb-4');
        s2El.innerHTML = '<strong>' + t('Câu 2:') + '</strong><br>' + ex.sentence2;
        container.appendChild(s2El);
        
        var patternEl = createElement('div', 'sentence-pattern mb-4');
        patternEl.innerHTML = '<strong>' + t('Mẫu câu:') + '</strong> <span class="sentence-pattern-text">' + ex.pattern + '</span>';
        container.appendChild(patternEl);
        
        var optionsEl = createElement('div', 'practice-options mb-4');
        ex.options.forEach(function(opt, idx) {
            var stateClass = '';
            if (state.sentenceChecked) {
                if (idx === ex.answer) stateClass = ' correct';
                else if (idx === state.sentenceAnswerIndex) stateClass = ' incorrect';
            }
            var optLabel = createElement('label', 'practice-option' + stateClass);
            var radio = document.createElement('input');
            radio.type = 'radio';
            radio.name = 'combine-q';
            radio.value = idx;
            radio.checked = state.sentenceChecked && idx === state.sentenceAnswerIndex;
            radio.disabled = state.sentenceChecked;
            
            var optText = document.createElement('span');
            optText.className = 'jp-text';
            optText.textContent = opt;
            
            optLabel.appendChild(radio);
            optLabel.appendChild(optText);
            optionsEl.appendChild(optLabel);
        });
        container.appendChild(optionsEl);
        
        var actions = createElement('div', 'sentence-actions mb-4');
        
        if (!state.sentenceChecked) {
            var checkBtn = createElement('button', 'btn btn-primary', t('Kiểm tra'));
            checkBtn.style.minHeight = '44px';
            checkBtn.addEventListener('click', function() {
                var selectedRadio = optionsEl.querySelector('input[type="radio"]:checked');
                if (selectedRadio) {
                    state.sentenceAnswerIndex = parseInt(selectedRadio.value);
                    state.sentenceChecked = true;
                    if (state.sentenceAnswerIndex === ex.answer) {
                        markSentenceDone(ex.id);
                    }
                }
                renderPracticeTab();
            });
            actions.appendChild(checkBtn);
        } else {
            var isCorrect = state.sentenceAnswerIndex === ex.answer;
            var feedbackEl = createElement('div', 'sentence-feedback' + (isCorrect ? ' correct' : ' incorrect'));
            feedbackEl.textContent = isCorrect ? t('✓ Đúng') : t('✗ Sai');
            container.appendChild(feedbackEl);
            
            if (!isCorrect) {
                var correctEl = createElement('div', 'sentence-correct-answer mb-4');
                correctEl.textContent = t('Đáp án: {0}', [ex.options[ex.answer]]);
                container.appendChild(correctEl);
            }
            
            if (ex.romaji) {
                var romajiEl = createElement('div', 'sentence-romaji mb-4');
                romajiEl.textContent = ex.romaji;
                container.appendChild(romajiEl);
            }
            
            if (ex.translation) {
                var transEl = createElement('div', 'sentence-translation mb-4');
                transEl.textContent = ex.translation;
                container.appendChild(transEl);
            }
            
            if (ex.explanation) {
                var expEl = createElement('div', 'sentence-explanation mb-4');
                expEl.textContent = ex.explanation;
                container.appendChild(expEl);
            }
            
            var retryBtn = createElement('button', 'btn btn-outline', t('Làm lại'));
            retryBtn.addEventListener('click', function() {
                state.orderSelection = [];
                state.sentenceChecked = false;
                state.sentenceAnswerIndex = null;
                renderPracticeTab();
            });
            actions.appendChild(retryBtn);
            if (hasNextSentenceExercise()) {
                var nextBtn = createElement('button', 'btn btn-primary', t('Bài tiếp theo →'));
                nextBtn.style.minHeight = '44px';
                nextBtn.addEventListener('click', goToNextSentenceExercise);
                actions.appendChild(nextBtn);
            }
        }
        
        container.appendChild(actions);
    }

    function renderCommunicateExercise(container, ex) {
        var situationEl = createElement('div', 'sentence-situation mb-4');
        situationEl.innerHTML = '<strong>' + t('Tình huống:') + '</strong><br>' + ex.situation_vi;
        container.appendChild(situationEl);
        
        var optionsEl = createElement('div', 'practice-options mb-4');
        ex.options.forEach(function(opt, idx) {
            var stateClass = '';
            if (state.sentenceChecked) {
                if (idx === ex.answer) stateClass = ' correct';
                else if (idx === state.sentenceAnswerIndex) stateClass = ' incorrect';
            }
            var optLabel = createElement('label', 'practice-option' + stateClass);
            var radio = document.createElement('input');
            radio.type = 'radio';
            radio.name = 'communicate-q';
            radio.value = idx;
            radio.checked = state.sentenceChecked && idx === state.sentenceAnswerIndex;
            radio.disabled = state.sentenceChecked;
            
            var optText = document.createElement('span');
            optText.className = 'jp-text';
            optText.textContent = opt;
            
            optLabel.appendChild(radio);
            optLabel.appendChild(optText);
            optionsEl.appendChild(optLabel);
        });
        container.appendChild(optionsEl);
        
        var actions = createElement('div', 'sentence-actions mb-4');
        
        if (!state.sentenceChecked) {
            var checkBtn = createElement('button', 'btn btn-primary', t('Kiểm tra'));
            checkBtn.style.minHeight = '44px';
            checkBtn.addEventListener('click', function() {
                var selectedRadio = optionsEl.querySelector('input[type="radio"]:checked');
                if (selectedRadio) {
                    state.sentenceAnswerIndex = parseInt(selectedRadio.value);
                    state.sentenceChecked = true;
                    if (state.sentenceAnswerIndex === ex.answer) {
                        markSentenceDone(ex.id);
                    }
                }
                renderPracticeTab();
            });
            actions.appendChild(checkBtn);
        } else {
            var isCorrect = state.sentenceAnswerIndex === ex.answer;
            var feedbackEl = createElement('div', 'sentence-feedback' + (isCorrect ? ' correct' : ' incorrect'));
            feedbackEl.textContent = isCorrect ? t('✓ Đúng') : t('✗ Sai');
            container.appendChild(feedbackEl);
            
            if (!isCorrect) {
                var correctEl = createElement('div', 'sentence-correct-answer mb-4');
                correctEl.textContent = t('Đáp án: {0}', [ex.options[ex.answer]]);
                container.appendChild(correctEl);
            }
            
            if (ex.romaji) {
                var romajiEl = createElement('div', 'sentence-romaji mb-4');
                romajiEl.textContent = ex.romaji;
                container.appendChild(romajiEl);
            }
            
            if (ex.translation) {
                var transEl = createElement('div', 'sentence-translation mb-4');
                transEl.textContent = ex.translation;
                container.appendChild(transEl);
            }
            
            if (ex.explanation) {
                var expEl = createElement('div', 'sentence-explanation mb-4');
                expEl.textContent = ex.explanation;
                container.appendChild(expEl);
            }
            
            var retryBtn = createElement('button', 'btn btn-outline', t('Làm lại'));
            retryBtn.addEventListener('click', function() {
                state.orderSelection = [];
                state.sentenceChecked = false;
                state.sentenceAnswerIndex = null;
                renderPracticeTab();
            });
            actions.appendChild(retryBtn);
            if (hasNextSentenceExercise()) {
                var nextBtn = createElement('button', 'btn btn-primary', t('Bài tiếp theo →'));
                nextBtn.style.minHeight = '44px';
                nextBtn.addEventListener('click', goToNextSentenceExercise);
                actions.appendChild(nextBtn);
            }
        }
        
        container.appendChild(actions);
    }

    function buildMockExam(level) {
        var questions = [];
        var usedKanjiIds = {};
        var usedVocabIds = {};
        var usedGrammarIds = {};
        
        var kanjiData = (window.KANJI_DATA && KANJI_DATA.data) ? (KANJI_DATA.data[level] || []) : [];
        var vocabDB = getVocabDB();
        var vocabData = vocabDB.data[level] || [];
        var grammarDB = getGrammarDB();
        var grammarData = grammarDB.data[level] || [];
        var readingDB = getReadingDB();
        var readingData = readingDB.data[level] || [];
        var listeningDB = getListeningDB();
        var listeningData = listeningDB.data[level] || [];
        
        for (var i = 0; i < 3 && kanjiData.length > 0; i++) {
            var attempts = 0;
            while (attempts < 20) {
                attempts++;
                var correct = kanjiData[Math.floor(Math.random() * kanjiData.length)];
                if (usedKanjiIds[correct.id]) continue;
                usedKanjiIds[correct.id] = true;
                
                var reading = (correct.kun && correct.kun.length > 0) ? correct.kun[0].replace(/\./g, '') : ((correct.on && correct.on.length > 0) ? correct.on[0] : correct.kanji);
                var optionVi = [correct.vi];
                var distractors = kanjiData.filter(function(k) { return k.id !== correct.id && k.vi !== correct.vi; });
                while (optionVi.length < 4 && distractors.length > 0) {
                    var idx = Math.floor(Math.random() * distractors.length);
                    var d = distractors[idx];
                    if (optionVi.indexOf(d.vi) === -1) optionVi.push(d.vi);
                    distractors.splice(idx, 1);
                }
                while (optionVi.length < 4) {
                    var other = kanjiData.filter(function(k) { return optionVi.indexOf(k.vi) === -1 && k.id !== correct.id; });
                    if (other.length === 0) break;
                    optionVi.push(other[Math.floor(Math.random() * other.length)].vi);
                }
                
                questions.push({
                    section: '語彙',
                    question: correct.kanji,
                    options: shuffleArray(optionVi),
                    correct: correct.vi,
                    romaji: kanaToRomaji(reading)
                });
                break;
            }
        }
        
        for (var i = 0; i < 2 && vocabData.length > 0; i++) {
            var attempts = 0;
            while (attempts < 20) {
                attempts++;
                var correct = vocabData[Math.floor(Math.random() * vocabData.length)];
                if (usedVocabIds[correct.id]) continue;
                usedVocabIds[correct.id] = true;
                
                var optionVi = [correct.vi];
                var distractors = vocabData.filter(function(v) { return v.id !== correct.id && v.vi !== correct.vi; });
                while (optionVi.length < 4 && distractors.length > 0) {
                    var idx = Math.floor(Math.random() * distractors.length);
                    var d = distractors[idx];
                    if (optionVi.indexOf(d.vi) === -1) optionVi.push(d.vi);
                    distractors.splice(idx, 1);
                }
                while (optionVi.length < 4) {
                    var other = vocabData.filter(function(v) { return optionVi.indexOf(v.vi) === -1 && v.id !== correct.id; });
                    if (other.length === 0) break;
                    optionVi.push(other[Math.floor(Math.random() * other.length)].vi);
                }
                
                questions.push({
                    section: '語彙',
                    question: correct.kanji || correct.kana,
                    options: shuffleArray(optionVi),
                    correct: correct.vi,
                    romaji: correct.romaji
                });
                break;
            }
        }
        
        for (var i = 0; i < 4 && grammarData.length > 0; i++) {
            var attempts = 0;
            while (attempts < 20) {
                attempts++;
                var correct = grammarData[Math.floor(Math.random() * grammarData.length)];
                if (usedGrammarIds[correct.id]) continue;
                usedGrammarIds[correct.id] = true;
                
                var optionVi = [correct.meaning];
                var distractors = grammarData.filter(function(g) { return g.id !== correct.id && g.meaning !== correct.meaning; });
                while (optionVi.length < 4 && distractors.length > 0) {
                    var idx = Math.floor(Math.random() * distractors.length);
                    var d = distractors[idx];
                    if (optionVi.indexOf(d.meaning) === -1) optionVi.push(d.meaning);
                    distractors.splice(idx, 1);
                }
                while (optionVi.length < 4) {
                    var other = grammarData.filter(function(g) { return optionVi.indexOf(g.meaning) === -1 && g.id !== correct.id; });
                    if (other.length === 0) break;
                    optionVi.push(other[Math.floor(Math.random() * other.length)].meaning);
                }
                
                questions.push({
                    section: '文法',
                    question: correct.pattern,
                    options: shuffleArray(optionVi),
                    correct: correct.meaning,
                    explanation: correct.explanation
                });
                break;
            }
        }
        
        if (readingData.length > 0) {
            var passage = readingData[Math.floor(Math.random() * readingData.length)];
            if (passage.questions && passage.questions.length >= 2) {
                for (var i = 0; i < 2 && i < passage.questions.length; i++) {
                    var q = passage.questions[i];
                    questions.push({
                        section: '読解',
                        passage: passage.title + '\n\n' + passage.text,
                        question: q.q,
                        options: shuffleArray(q.options.slice()),
                        correct: q.options[q.answer],
                        explanation: q.explanation
                    });
                }
            }
        }
        
        if (listeningData.length > 0) {
            var item = listeningData[Math.floor(Math.random() * listeningData.length)];
            if (item.questions && item.questions.length > 0) {
                var q = item.questions[0];
                questions.push({
                    section: '聴解',
                    script: item.script,
                    kana: item.kana,
                    question: q.q,
                    options: shuffleArray(q.options.slice()),
                    correct: q.options[q.answer],
                    explanation: q.explanation
                });
            }
        }
        
        return questions;
    }

    function renderMockOverview(container) {
        var examCard = createElement('div', 'mock-exam-card mb-6');
        examCard.innerHTML = 
            '<h3 class="mock-exam-title">' + t('Đề thi thử {0}', [state.mockLevel]) + '</h3>' +
            '<p class="mock-exam-desc">' + t('12 câu · 15 phút · gồm 文字・語彙 / 文法 / 読解 / 聴解') + '</p>';
        
        var mockBest = getMockBest(state.mockLevel);
        if (mockBest) {
            examCard.innerHTML += '<div class="mock-best-score">' + t('Kỷ lục: {0}/{1}', [mockBest.score, mockBest.total]) + '</div>';
        }
        
        var startBtn = createElement('button', 'btn btn-primary', t('Bắt đầu làm đề'));
        startBtn.style.minHeight = '48px';
        startBtn.style.width = '100%';
        startBtn.style.marginTop = 'var(--space-4)';
        startBtn.addEventListener('click', function() {
            state.mockRunning = true;
            state.mockQuestions = buildMockExam(state.mockLevel);
            state.mockIndex = 0;
            state.mockAnswers = [];
            state.mockSubmitted = false;
            state.mockSecondsLeft = 900;
            state.mockSelected = null;
            state.mockRevealScript = false;
            startMockTimer();
            renderPracticeTab();
        });
        examCard.appendChild(startBtn);
        container.appendChild(examCard);
        
        var guideEl = createElement('details', 'mock-guide mb-6');
        var summaryEl = createElement('summary', '', t('Chiến lược làm bài & mẹo thi JLPT'));
        guideEl.appendChild(summaryEl);
        
        var guideContent = createElement('div', 'mock-guide-content');
        guideContent.innerHTML = 
            '<div class="mock-guide-section">' +
                '<strong>' + t('1. Cấu trúc đề & phân bổ thời gian:') + '</strong><br>' +
                t('文字・語彙 (3–4 phút) · 文法 (3–4 phút) · 読解 (4–5 phút) · 聴解 (2–3 phút).') + '<br>' +
                t('Tổng 15 phút cho 12 câu. Không dừng quá lâu ở 1 câu.') +
            '</div>' +
            '<div class="mock-guide-section">' +
                '<strong>' + t('2. Cách xử lý từng dạng:') + '</strong><br>' +
                t('• Loại trừ đáp án sai trước.') + '<br>' +
                t('• Chú ý trợ từ (は，が，を，に，で) và thể động từ.') + '<br>' +
                t('• Đọc câu hỏi trước khi đọc bài đọc.') + '<br>' +
                t('• Gạch chân keyword (tuy nhiên, vì vậy, nhưng...).') + '<br>' +
                t('• Nghe keyword khi audio phát (tên, địa điểm, thời gian, lý do).') +
            '</div>' +
            '<div class="mock-guide-section">' +
                '<strong>' + t('3. Mẹo phòng thi:') + '</strong><br>' +
                t('• Đánh dấu câu khó, quay lại sau nếu còn thời gian.') + '<br>' +
                t('• Kiểm tra lại đáp án trước khi nộp.') + '<br>' +
                t('• Giữ bình tĩnh, hít sâu khi gặp câu khó.') +
            '</div>';
        guideEl.appendChild(guideContent);
        container.appendChild(guideEl);
        
        var drillGrid = createElement('div', 'mock-drill-grid mb-6');
        var drills = [
            { label: t('Từ vựng'), action: function() { state.quizMode = 'vocab'; state.quizVocabLevel = state.mockLevel; switchTab('quiz'); } },
            { label: t('Kanji'), action: function() { state.quizMode = 'kanji'; state.quizKanjiLevel = state.mockLevel; switchTab('quiz'); } },
            { label: t('Ngữ pháp'), action: function() { state.quizMode = 'grammar'; state.quizGrammarLevel = state.mockLevel; switchTab('quiz'); } },
            { label: t('Sắp xếp câu'), action: function() { state.practiceMode = 'sentence'; state.sentenceLevel = state.mockLevel; state.sentenceItemId = null; renderPracticeTab(); } },
            { label: t('Đọc hiểu'), action: function() { state.practiceMode = 'reading'; state.readingLevel = state.mockLevel; state.practiceItemId = null; renderPracticeTab(); } },
            { label: t('Nghe hiểu'), action: function() { state.practiceMode = 'listening'; state.listeningLevel = state.mockLevel; state.practiceItemId = null; renderPracticeTab(); } }
        ];
        drills.forEach(function(drill) {
            var drillBtn = createElement('button', 'mock-drill-btn', drill.label);
            drillBtn.addEventListener('click', drill.action);
            drillGrid.appendChild(drillBtn);
        });
        container.appendChild(drillGrid);
    }

    function startMockTimer() {
        if (state.mockTimerId) clearInterval(state.mockTimerId);
        state.mockTimerId = setInterval(function() {
            state.mockSecondsLeft--;
            var timerEl = document.querySelector('#practice-content .mock-timer');
            if (timerEl) {
                timerEl.textContent = formatMockTime(state.mockSecondsLeft);
                if (state.mockSecondsLeft < 60) {
                    timerEl.classList.add('warning');
                }
            }
            if (state.mockSecondsLeft <= 0) {
                submitMockExam();
            }
        }, 1000);
    }

    function stopMockTimer() {
        if (state.mockTimerId) {
            clearInterval(state.mockTimerId);
            state.mockTimerId = null;
        }
    }

    function submitMockExam() {
        stopMockTimer();
        state.mockSubmitted = true;
        state.mockRevealScript = true;
        
        var container = $('#practice-content');
        if (!container) return;
        var body = container.querySelector('#mock-exam-body');
        if (body) body.innerHTML = '';
        
        var score = 0;
        var sectionScores = { '語彙': { correct: 0, total: 0 }, '文法': { correct: 0, total: 0 }, '読解': { correct: 0, total: 0 }, '聴解': { correct: 0, total: 0 } };
        
        state.mockQuestions.forEach(function(q, idx) {
            if (state.mockAnswers[idx] !== undefined) {
                sectionScores[q.section].total++;
                if (state.mockAnswers[idx] === q.correct) {
                    score++;
                    sectionScores[q.section].correct++;
                }
            }
        });
        
        setMockBest(state.mockLevel, score, state.mockQuestions.length);
        renderMockResults(container, score, sectionScores);
    }

    function renderMockExam(container) {
        if (state.mockQuestions.length === 0) {
            container.innerHTML = '<p class="text-center" style="color:var(--color-muted);padding:40px;">' + t('Không thể tạo đề. Vui lòng chọn cấp khác.') + '</p>';
            return;
        }
        
        var body = container.querySelector('#mock-exam-body');
        if (!body) {
            body = createElement('div', 'mock-exam-body');
            body.id = 'mock-exam-body';
            container.appendChild(body);
        }
        body.innerHTML = '';
        
        var header = createElement('div', 'mock-exam-header mb-4');
        var titleEl = createElement('h3', 'mock-exam-title', t('Đề thi thử {0}', [state.mockLevel]));
        var timerEl = createElement('div', 'mock-timer' + (state.mockSecondsLeft < 60 ? ' warning' : ''), formatMockTime(state.mockSecondsLeft));
        var exitBtn = createElement('button', 'btn btn-outline', t('Thoát'));
        exitBtn.addEventListener('click', function() {
            if (confirm(t('Thoát sẽ mất bài làm hiện tại. Bạn có chắc?'))) {
                stopMockTimer();
                state.mockRunning = false;
                renderPracticeTab();
            }
        });
        header.appendChild(titleEl);
        header.appendChild(timerEl);
        header.appendChild(exitBtn);
        body.appendChild(header);
        
        var q = state.mockQuestions[state.mockIndex];
        var progressEl = createElement('div', 'mock-progress mb-4');
        progressEl.innerHTML = '<span class="mock-section-badge">' + q.section + '</span> ' + t('Câu {0}/{1}', [state.mockIndex + 1, state.mockQuestions.length]);
        body.appendChild(progressEl);
        
        if (q.section === '読解' && q.passage) {
            var passageEl = createElement('div', 'mock-passage mb-4');
            passageEl.innerHTML = q.passage.replace(/\n\n/g, '<br><br>');
            body.appendChild(passageEl);
        }
        
        if (q.section === '聴解') {
            var playerEl = createElement('div', 'listening-player mb-4');
            var playBtn = createElement('button', 'listening-play', '');
            playBtn.setAttribute('aria-label', t('Nghe'));
            playBtn.innerHTML = '<svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M8 5v14l11-7z"/></svg>';
            playBtn.addEventListener('click', function() {
                if (!('speechSynthesis' in window)) return;
                window.speechSynthesis.cancel();
                var utterance = new SpeechSynthesisUtterance(q.kana || q.script);
                utterance.lang = 'ja-JP';
                var voices = window.speechSynthesis.getVoices();
                var jaVoice = voices.find(function(v) { return v.lang.indexOf('ja') === 0; });
                if (jaVoice) utterance.voice = jaVoice;
                utterance.rate = 0.9;
                window.speechSynthesis.speak(utterance);
            });
            playerEl.appendChild(playBtn);
            body.appendChild(playerEl);
        }
        
        var questionEl = createElement('div', 'mock-question-text mb-4 jp-text');
        questionEl.textContent = q.question;
        body.appendChild(questionEl);
        
        var optionsEl = createElement('div', 'practice-options mb-4');
        q.options.forEach(function(opt, idx) {
            var optLabel = createElement('label', 'practice-option');
            var radio = document.createElement('input');
            radio.type = 'radio';
            radio.name = 'mock-q';
            radio.value = idx;
            radio.checked = state.mockSelected === idx;
            
            var optText = document.createElement('span');
            optText.className = 'jp-text';
            optText.textContent = opt;
            
            optLabel.appendChild(radio);
            optLabel.appendChild(optText);
            optionsEl.appendChild(optLabel);
        });
        body.appendChild(optionsEl);
        
        optionsEl.querySelectorAll('input[type="radio"]').forEach(function(radio) {
            radio.addEventListener('change', function() {
                state.mockSelected = parseInt(this.value);
                nextBtn.disabled = false;
            });
        });
        
        var actions = createElement('div', 'mock-actions');
        var nextBtn = createElement('button', 'btn btn-primary', state.mockIndex === state.mockQuestions.length - 1 ? t('Nộp bài') : t('Câu tiếp theo →'));
        nextBtn.disabled = state.mockSelected === null;
        nextBtn.style.minHeight = '44px';
        nextBtn.addEventListener('click', function() {
            if (state.mockSelected === null) return;
            
            state.mockAnswers[state.mockIndex] = q.options[state.mockSelected];
            
            if (state.mockIndex < state.mockQuestions.length - 1) {
                state.mockIndex++;
                state.mockSelected = null;
                renderMockExam(container);
            } else {
                submitMockExam();
            }
        });
        actions.appendChild(nextBtn);
        body.appendChild(actions);
    }

    function formatMockTime(seconds) {
        var m = Math.floor(seconds / 60);
        var s = seconds % 60;
        return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
    }

    function renderMockResults(container, score, sectionScores) {
        var total = state.mockQuestions.length;
        var percent = Math.round(score / total * 100);
        var tier = score >= 11 ? '素晴らしい！' : score >= 9 ? 'いい調子！' : score >= 7 ? t('Cố lên nhé!') : t('Đừng bỏ cuộc!');
        
        var resultsEl = createElement('div', 'mock-results mb-6');
        resultsEl.innerHTML = 
            '<div class="mock-score">' + score + '/' + total + '</div>' +
            '<div class="mock-percent">' + percent + '%</div>' +
            '<div class="mock-tier jp-text">' + tier + '</div>';
        
        var mockBest = getMockBest(state.mockLevel);
        if (mockBest) {
            resultsEl.innerHTML += '<div class="mock-best">' + t('Kỷ lục: {0}/{1}', [mockBest.score, mockBest.total]) + '</div>';
        }
        container.appendChild(resultsEl);
        
        var breakdownEl = createElement('div', 'mock-breakdown mb-6');
        breakdownEl.innerHTML = '<strong>' + t('Chi tiết:') + '</strong>';
        var breakdownGrid = createElement('div', 'mock-breakdown-grid');
        ['語彙', '文法', '読解', '聴解'].forEach(function(section) {
            var s = sectionScores[section];
            if (s.total > 0) {
                var cell = createElement('div', 'mock-breakdown-cell');
                cell.innerHTML = '<span class="mock-section-badge">' + section + '</span> ' + s.correct + '/' + s.total;
                breakdownGrid.appendChild(cell);
            }
        });
        breakdownEl.appendChild(breakdownGrid);
        container.appendChild(breakdownEl);
        
        var reviewEl = createElement('div', 'quiz-review mb-6');
        reviewEl.innerHTML = '<h4>' + t('Ôn tập:') + '</h4>';
        state.mockQuestions.forEach(function(q, idx) {
            var userAnswer = state.mockAnswers[idx];
            var isCorrect = userAnswer === q.correct;
            var reviewItem = createElement('div', 'quiz-review-item');
            reviewItem.innerHTML = 
                '<div class="quiz-review-section"><span class="mock-section-badge">' + q.section + '</span> Câu ' + (idx + 1) + '</div>' +
                '<div class="quiz-review-question jp-text">' + q.question + '</div>';
            if (q.romaji) {
                reviewItem.innerHTML += '<div class="quiz-review-romaji">' + q.romaji + '</div>';
            }
            reviewItem.innerHTML += 
                '<div class="quiz-review-answer' + (isCorrect ? ' correct' : ' incorrect') + '">' +
                    t('Bạn: {0}', [userAnswer || t('(Bỏ qua)')]) +
                '</div>' +
                '<div class="quiz-review-correct">' + t('Đáp án: {0}', [q.correct]) + '</div>';
            if (q.explanation) {
                reviewItem.innerHTML += '<div class="quiz-review-explanation">' + q.explanation + '</div>';
            }
            if (q.section === '聴解' && q.script && state.mockRevealScript) {
                reviewItem.innerHTML += '<div class="listening-script jp-text"><strong>' + t('Nội dung:') + '</strong><br>' + q.script + '</div>';
                if (q.kana) {
                    reviewItem.innerHTML += '<div class="listening-kana">' + q.kana + '</div>';
                }
            }
            reviewEl.appendChild(reviewItem);
        });
        container.appendChild(reviewEl);
        
        var actions = createElement('div', 'quiz-actions');
        var retryBtn = createElement('button', 'btn btn-primary', t('Làm đề mới'));
        retryBtn.addEventListener('click', function() {
            state.mockRunning = true;
            state.mockQuestions = buildMockExam(state.mockLevel);
            state.mockIndex = 0;
            state.mockAnswers = [];
            state.mockSubmitted = false;
            state.mockSecondsLeft = 900;
            state.mockSelected = null;
            state.mockRevealScript = false;
            startMockTimer();
            renderPracticeTab();
        });
        var backBtn = createElement('button', 'btn btn-outline', t('Quay lại'));
        backBtn.addEventListener('click', function() {
            stopMockTimer();
            state.mockRunning = false;
            renderPracticeTab();
        });
        actions.appendChild(retryBtn);
        actions.appendChild(backBtn);
        container.appendChild(actions);
    }

    var convoTTSQueue = [];
    var convoTTSIndex = 0;

    function renderConvoOverview(container) {
        var convoDB = getConvoDB();
        var doneItems = getConvoDone();
        
        var topicsEl = createElement('div', 'convo-topics mb-6');
        convoDB.topics.forEach(function(topic) {
            var card = createElement('div', 'convo-topic-card' + (state.convoTopic === topic.key ? ' active' : ''));
            var dialogueCount = topic.data ? topic.data.length : 0;
            card.innerHTML = 
                '<div class="convo-topic-jp jp-text">' + topic.name_jp + '</div>' +
                '<div class="convo-topic-vi">' + topic.name_vi + '</div>' +
                '<div class="convo-topic-count">' + dialogueCount + ' đoạn</div>';
            card.addEventListener('click', function() {
                state.convoTopic = topic.key;
                state.convoDialogueId = null;
                state.convoQuizAnswers = {};
                state.convoQuizChecked = false;
                renderPracticeTab();
            });
            topicsEl.appendChild(card);
        });
        container.appendChild(topicsEl);
        
        var totalDialogues = convoDB.total || 0;
        var doneCount = 0;
        convoDB.topics.forEach(function(topic) {
            if (topic.data) {
                doneCount += topic.data.filter(function(d) { return doneItems.indexOf(d.id) !== -1; }).length;
            }
        });
        
        var summaryEl = createElement('div', 'section-progress text-center mb-6');
        summaryEl.innerHTML = '<strong>' + t('Đã hoàn thành {0}/{1} đoạn hội thoại', [doneCount, totalDialogues]) + '</strong>';
        container.appendChild(summaryEl);
        
        var currentTopic = convoDB.topics.find(function(t) { return t.key === state.convoTopic; });
        if (!currentTopic || !currentTopic.data || currentTopic.data.length === 0) {
            container.innerHTML += '<p class="text-center" style="color:var(--color-muted);padding:40px;">' + t('Chưa có dữ liệu cho chủ đề này.') + '</p>';
            return;
        }
        
        var list = createElement('div', 'convo-list');
        currentTopic.data.forEach(function(dialogue) {
            var isDone = doneItems.indexOf(dialogue.id) !== -1;
            var lineCount = dialogue.lines ? dialogue.lines.length : 0;
            var quizCount = dialogue.quiz ? dialogue.quiz.length : 0;
            
            var item = createElement('div', 'convo-item');
            item.innerHTML = 
                '<div class="convo-item-header">' +
                    '<span class="practice-item-badge">' + dialogue.level + '</span>' +
                    '<h4 class="practice-item-title">' + dialogue.title + '</h4>' +
                '</div>' +
                '<div class="convo-meta">' + lineCount + ' dòng · ' + quizCount + ' câu hỏi</div>' +
                (isDone ? '<div class="practice-item-check">✓</div>' : '');
            
            item.addEventListener('click', function() {
                state.convoDialogueId = dialogue.id;
                state.convoQuizAnswers = {};
                state.convoQuizChecked = false;
                renderPracticeTab();
            });
            
            list.appendChild(item);
        });
        container.appendChild(list);
    }

    function renderConvoDialogue(container) {
        var convoDB = getConvoDB();
        var dialogue = null;
        var currentTopic = convoDB.topics.find(function(t) { return t.key === state.convoTopic; });
        
        if (currentTopic && currentTopic.data) {
            for (var i = 0; i < currentTopic.data.length; i++) {
                if (currentTopic.data[i].id === state.convoDialogueId) {
                    dialogue = currentTopic.data[i];
                    break;
                }
            }
        }
        
        if (!dialogue) {
            container.innerHTML = '<p class="text-center" style="color:var(--color-muted);padding:40px;">Không tìm thấy hội thoại.</p>';
            return;
        }
        
        var backBtn = createElement('button', 'btn btn-outline practice-back mb-4', '← ' + t('Danh sách'));
        backBtn.addEventListener('click', function() {
            state.convoDialogueId = null;
            state.convoQuizAnswers = {};
            state.convoQuizChecked = false;
            if (convoTTSQueue.length > 0) {
                window.speechSynthesis.cancel();
                convoTTSQueue = [];
                convoTTSIndex = 0;
            }
            renderPracticeTab();
        });
        container.appendChild(backBtn);
        
        var header = createElement('div', 'convo-dialogue-header mb-4');
        header.innerHTML = 
            '<h3 class="practice-item-title">' + dialogue.title + '</h3>' +
            '<span class="practice-item-badge">' + dialogue.level + '</span>' +
            '<div class="convo-role-legend">A: ' + dialogue.roleA + ' · B: ' + dialogue.roleB + '</div>';
        container.appendChild(header);
        
        var controls = createElement('div', 'convo-controls mb-4');
        
        var playAllBtn = createElement('button', 'btn btn-outline', t('Phát cả bài'));
        playAllBtn.style.minHeight = '44px';
        playAllBtn.addEventListener('click', function() {
            if (convoTTSQueue.length > 0) {
                window.speechSynthesis.cancel();
            }
            convoTTSQueue = [];
            dialogue.lines.forEach(function(line) {
                convoTTSQueue.push(line);
            });
            convoTTSIndex = 0;
            playNextConvoLine();
        });
        controls.appendChild(playAllBtn);
        
        var stopBtn = createElement('button', 'btn btn-outline', t('Dừng'));
        stopBtn.style.minHeight = '44px';
        stopBtn.addEventListener('click', function() {
            window.speechSynthesis.cancel();
            convoTTSQueue = [];
            convoTTSIndex = 0;
        });
        controls.appendChild(stopBtn);
        
        var hideBBtn = createElement('button', 'btn btn-outline', state.convoHideB ? t('Hiện lời của {0}', [dialogue.roleB]) : t('Ẩn lời của {0}', [dialogue.roleB]));
        hideBBtn.style.minHeight = '44px';
        hideBBtn.addEventListener('click', function() {
            state.convoHideB = !state.convoHideB;
            renderPracticeTab();
        });
        controls.appendChild(hideBBtn);
        
        var showViBtn = createElement('button', 'btn btn-outline', state.convoShowVi ? t('Ẩn bản dịch') : t('Hiện bản dịch'));
        showViBtn.style.minHeight = '44px';
        showViBtn.addEventListener('click', function() {
            state.convoShowVi = !state.convoShowVi;
            renderPracticeTab();
        });
        controls.appendChild(showViBtn);
        
        container.appendChild(controls);
        
        var dialogueEl = createElement('div', 'convo-dialogue mb-6');
        dialogue.lines.forEach(function(line, idx) {
            var isB = line.speaker === 'B';
            var isHidden = state.convoHideB && isB;
            
            var lineEl = createElement('div', 'convo-line' + (isB ? ' is-b' : '') + (isHidden ? ' convo-hidden' : ''));
            
            var avatar = createElement('div', 'convo-avatar', isB ? dialogue.roleB : dialogue.roleA);
            lineEl.appendChild(avatar);
            
            var bubble = createElement('div', 'convo-bubble');
            
            var jpEl = createElement('div', 'convo-jp jp-text', line.jp);
            bubble.appendChild(jpEl);
            
            if (line.kana) {
                var kanaEl = createElement('div', 'convo-kana', line.kana);
                bubble.appendChild(kanaEl);
            }
            
            if (line.romaji) {
                var romajiEl = createElement('div', 'convo-romaji', line.romaji);
                bubble.appendChild(romajiEl);
            }
            
            if (state.convoShowVi && line.vi) {
                var viEl = createElement('div', 'convo-vi', line.vi);
                bubble.appendChild(viEl);
            }
            
            var speakerBtn = createElement('button', 'convo-speaker', '');
            speakerBtn.setAttribute('aria-label', 'Phát âm');
            speakerBtn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>';
            speakerBtn.addEventListener('click', function() {
                window.speechSynthesis.cancel();
                var utterance = new SpeechSynthesisUtterance(line.kana || line.jp);
                utterance.lang = 'ja-JP';
                var voices = window.speechSynthesis.getVoices();
                var jaVoice = voices.find(function(v) { return v.lang.indexOf('ja') === 0; });
                if (jaVoice) utterance.voice = jaVoice;
                utterance.rate = 0.9;
                window.speechSynthesis.speak(utterance);
            });
            bubble.appendChild(speakerBtn);
            
            if (isHidden) {
                var placeholder = createElement('div', 'convo-placeholder', t('Lời của {0} — thử nói theo tình huống', [dialogue.roleB]));
                bubble.appendChild(placeholder);
            }
            
            lineEl.appendChild(bubble);
            dialogueEl.appendChild(lineEl);
        });
        container.appendChild(dialogueEl);
        
        var quizEl = createElement('div', 'convo-quiz mb-6');
        quizEl.innerHTML = '<h4 class="convo-quiz-title">' + t('Luyện phản hồi') + '</h4>';
        
        if (dialogue.quiz && dialogue.quiz.length > 0) {
            dialogue.quiz.forEach(function(q, qIdx) {
                var qEl = createElement('div', 'convo-quiz-question mb-4');
                qEl.innerHTML = '<div class="convo-quiz-q-text">' + q.q_vi + '</div>';
                
                var optionsEl = createElement('div', 'practice-options');
                q.options.forEach(function(opt, oIdx) {
                    var optLabel = createElement('label', 'practice-option');
                    var radio = document.createElement('input');
                    radio.type = 'radio';
                    radio.name = 'convo-q' + qIdx;
                    radio.value = oIdx;
                    radio.disabled = state.convoQuizChecked;
                    
                    var optText = document.createElement('span');
                    optText.className = 'jp-text';
                    optText.textContent = opt;
                    
                    optLabel.appendChild(radio);
                    optLabel.appendChild(optText);
                    optionsEl.appendChild(optLabel);
                });
                qEl.appendChild(optionsEl);
                
                if (state.convoQuizChecked) {
                    var userAnswer = state.convoQuizAnswers[qIdx];
                    var isCorrect = userAnswer === q.answer;
                    var resultEl = createElement('div', 'practice-result' + (isCorrect ? ' correct' : ' incorrect'));
                    resultEl.textContent = isCorrect ? t('✓ Đúng') : t('✗ Sai');
                    qEl.appendChild(resultEl);
                    
                    if (!isCorrect) {
                        var correctEl = createElement('div', 'practice-correct-answer');
                        correctEl.textContent = t('Đáp án: {0}', [q.options[q.answer]]);
                        qEl.appendChild(correctEl);
                    }
                    
                    if (q.explanation) {
                        var expEl = createElement('div', 'practice-explanation');
                        expEl.textContent = q.explanation;
                        qEl.appendChild(expEl);
                    }
                }
                
                quizEl.appendChild(qEl);
            });
            
            var quizActions = createElement('div', 'convo-quiz-actions');
            
            if (!state.convoQuizChecked) {
                var checkBtn = createElement('button', 'btn btn-primary', t('Kiểm tra'));
                checkBtn.style.minHeight = '44px';
                checkBtn.addEventListener('click', function() {
                    var allAnswered = true;
                    dialogue.quiz.forEach(function(q, qIdx) {
                        var selected = quizEl.querySelector('input[name="convo-q' + qIdx + '"]:checked');
                        if (selected) {
                            state.convoQuizAnswers[qIdx] = parseInt(selected.value);
                        } else {
                            allAnswered = false;
                        }
                    });
                    
                    if (!allAnswered) {
                        alert(t('Vui lòng chọn đáp án cho tất cả câu hỏi.'));
                        return;
                    }
                    
                    state.convoQuizChecked = true;
                    var score = 0;
                    dialogue.quiz.forEach(function(q, qIdx) {
                        if (state.convoQuizAnswers[qIdx] === q.answer) {
                            score++;
                        }
                    });
                    
                    if (score === dialogue.quiz.length) {
                        markConvoDone(dialogue.id);
                    }
                    
                    renderPracticeTab();
                });
                quizActions.appendChild(checkBtn);
            } else {
                var score = 0;
                dialogue.quiz.forEach(function(q, qIdx) {
                    if (state.convoQuizAnswers[qIdx] === q.answer) {
                        score++;
                    }
                });
                
                var scoreEl = createElement('div', 'convo-quiz-score', t('Điểm: {0}/{1}', [score, dialogue.quiz.length]));
                quizActions.appendChild(scoreEl);
                
                var retryBtn = createElement('button', 'btn btn-outline', t('Làm lại'));
                retryBtn.addEventListener('click', function() {
                    state.convoQuizAnswers = {};
                    state.convoQuizChecked = false;
                    renderPracticeTab();
                });
                quizActions.appendChild(retryBtn);
                
                var nextDialogueIdx = -1;
                if (currentTopic && currentTopic.data) {
                    for (var i = 0; i < currentTopic.data.length; i++) {
                        if (currentTopic.data[i].id === dialogue.id) {
                            nextDialogueIdx = i + 1;
                            break;
                        }
                    }
                }
                
                if (nextDialogueIdx >= 0 && nextDialogueIdx < currentTopic.data.length) {
                    var nextBtn = createElement('button', 'btn btn-primary', t('Đoạn tiếp theo →'));
                    nextBtn.addEventListener('click', function() {
                        state.convoDialogueId = currentTopic.data[nextDialogueIdx].id;
                        state.convoQuizAnswers = {};
                        state.convoQuizChecked = false;
                        renderPracticeTab();
                    });
                    quizActions.appendChild(nextBtn);
                }
                
                var backToListBtn = createElement('button', 'btn btn-outline', t('Quay lại danh sách'));
                backToListBtn.addEventListener('click', function() {
                    state.convoDialogueId = null;
                    state.convoQuizAnswers = {};
                    state.convoQuizChecked = false;
                    renderPracticeTab();
                });
                quizActions.appendChild(backToListBtn);
            }
            
            quizEl.appendChild(quizActions);
        }
        
        container.appendChild(quizEl);
    }

    function playNextConvoLine() {
        if (convoTTSIndex >= convoTTSQueue.length) {
            convoTTSQueue = [];
            convoTTSIndex = 0;
            return;
        }
        
        var line = convoTTSQueue[convoTTSIndex];
        var utterance = new SpeechSynthesisUtterance(line.kana || line.jp);
        utterance.lang = 'ja-JP';
        var voices = window.speechSynthesis.getVoices();
        var jaVoice = voices.find(function(v) { return v.lang.indexOf('ja') === 0; });
        if (jaVoice) utterance.voice = jaVoice;
        utterance.rate = 0.9;
        
        utterance.onend = function() {
            convoTTSIndex++;
            playNextConvoLine();
        };
        
        window.speechSynthesis.speak(utterance);
    }

    function openKanjiModal(kanji) {
        var overlay = createElement('div', 'kanji-modal-overlay');
        var modal = createElement('div', 'kanji-modal');
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.setAttribute('aria-label', 'Chi tiết kanji');
        
        var levels = window.KANJI_DATA ? KANJI_DATA.levels : ['N5','N4','N3','N2','N1'];
        
        var reading = '';
        if (kanji.kun && kanji.kun.length > 0) {
            reading = kanji.kun[0].replace(/\./g, '');
        } else if (kanji.on && kanji.on.length > 0) {
            reading = kanji.on[0];
        } else {
            reading = kanji.kanji;
        }
        
        var onRomaji = (kanji.on || []).map(kanaToRomaji).join(', ');
        var kunRomaji = (kanji.kun || []).map(kanaToRomaji).join(', ');
        var exampleRomaji = kanji.example ? kanaToRomaji(kanji.example.kana) : '';
        
        modal.innerHTML = 
            '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">' +
                '<span class="level-badge">' + kanji.id.split('_')[0] + '</span>' +
                '<button class="btn btn-ghost btn-icon" id="kanji-modal-close" aria-label="Đóng" style="min-width:44px;height:44px;">×</button>' +
            '</div>' +
            '<div class="kanji-modal-kanji jp-text">' + kanji.kanji + '</div>' +
            '<div class="kanji-modal-vi">' + kanji.vi + '</div>' +
            '<div class="kanji-detail-row"><strong>Âm On:</strong> ' + (kanji.on && kanji.on.length > 0 ? kanji.on.join('、') : '—') + (onRomaji ? ' <span class="reading-romaji">(' + onRomaji + ')</span>' : '') + '</div>' +
            '<div class="kanji-detail-row"><strong>Âm Kun:</strong> ' + (kanji.kun && kanji.kun.length > 0 ? kanji.kun.join('、') : '—') + (kunRomaji ? ' <span class="reading-romaji">(' + kunRomaji + ')</span>' : '') + '</div>' +
            '<div class="kanji-detail-row"><strong>Số nét:</strong> ' + (kanji.strokes || '—') + '</div>' +
            '<div class="kanji-detail-example">' +
                '<div class="example-word jp-text">' + (kanji.example ? kanji.example.word : '—') + '</div>' +
                '<div class="example-kana">' + (kanji.example ? kanji.example.kana : '') + '</div>' +
                '<div class="example-romaji">' + exampleRomaji + '</div>' +
                '<div class="example-vi">' + (kanji.example ? kanji.example.vi : '') + '</div>' +
            '</div>' +
            '<div style="display:flex;gap:8px;margin-top:24px;">' +
                '<button class="btn btn-primary" id="kanji-modal-speak" style="flex:1;min-height:44px;">Phát âm</button>' +
                '<button class="btn btn-outline" id="kanji-modal-toggle" style="flex:1;min-height:44px;">' + (getLearnedKanji().indexOf(kanji.id) !== -1 ? 'Bỏ đánh dấu' : 'Đã học') + '</button>' +
            '</div>';
        
        overlay.appendChild(modal);
        document.body.appendChild(overlay);
        
        var closeBtn = $('#kanji-modal-close');
        var speakBtn = $('#kanji-modal-speak');
        var toggleBtn = $('#kanji-modal-toggle');
        
        closeBtn.focus();
        
        function closeModal() {
            document.removeEventListener('keydown', handleModalKey);
            if (overlay.parentNode) {
                overlay.parentNode.removeChild(overlay);
            }
        }
        
        closeBtn.addEventListener('click', closeModal);
        
        overlay.addEventListener('click', function(e) {
            if (e.target === overlay) {
                closeModal();
            }
        });
        
        function handleModalKey(e) {
            if (e.key === 'Escape') {
                closeModal();
            }
        }
        
        document.addEventListener('keydown', handleModalKey);
        
        speakBtn.addEventListener('click', function() {
            if (!('speechSynthesis' in window)) return;
            var utterance = new SpeechSynthesisUtterance(reading);
            utterance.lang = 'ja-JP';
            utterance.rate = 0.7;
            window.speechSynthesis.speak(utterance);
        });
        
        toggleBtn.addEventListener('click', function() {
            toggleLearnedKanji(kanji.id);
            toggleBtn.textContent = getLearnedKanji().indexOf(kanji.id) !== -1 ? 'Bỏ đánh dấu' : 'Đã học';
            renderKanjiTab();
        });
    }

    // ===== Quiz Tab =====
    function renderQuizTab() {
        var container = $('#quiz-content');
        if (!container) return;
        
        container.innerHTML = '';
        
        var modeSelector = createElement('div', 'theme-selector mb-6');
        var modes = [
            { key: 'kana', label: t('Kana'), desc: t('Nhật → Romaji') },
            { key: 'vocab', label: t('Từ vựng'), desc: t('Nhật → Việt') },
            { key: 'kanji', label: t('Kanji'), desc: t('Nhật → Nghĩa') },
            { key: 'grammar', label: t('Ngữ pháp'), desc: t('Mẫu câu → Nghĩa') },
            { key: 'mixed', label: t('Tổng hợp'), desc: t('Kana + Từ vựng') }
        ];
        
        modes.forEach(function(mode) {
            var card = createElement('div', 'theme-card' + (state.quizMode === mode.key ? ' active' : ''));
            card.dataset.mode = mode.key;
            card.innerHTML = 
                '<div class="theme-card-jp">' + mode.label + '</div>' +
                '<div class="theme-card-vi">' + mode.desc + '</div>';
            modeSelector.appendChild(card);
        });
        container.appendChild(modeSelector);
        
        if (state.quizMode === 'kanji') {
            var levelSelector = createElement('div', 'quiz-level-chips mb-6');
            ['N5','N4','N3','N2','N1'].forEach(function(level) {
                var chip = createElement('button', 'level-chip' + (state.quizKanjiLevel === level ? ' active' : ''));
                chip.textContent = level;
                chip.dataset.level = level;
                chip.addEventListener('click', function() {
                    state.quizKanjiLevel = level;
                    this.parentNode.querySelectorAll('.level-chip').forEach(function (c) {
                        c.classList.remove('active');
                    });
                    this.classList.add('active');
                    startQuiz();
                });
                levelSelector.appendChild(chip);
            });
            container.appendChild(levelSelector);
        }
        
        if (state.quizMode === 'vocab') {
            var levelSelector = createElement('div', 'quiz-level-chips mb-6');
            ['N5','N4','N3','N2','N1'].forEach(function(level) {
                var chip = createElement('button', 'level-chip' + (state.quizVocabLevel === level ? ' active' : ''));
                chip.textContent = level;
                chip.dataset.level = level;
                chip.addEventListener('click', function() {
                    state.quizVocabLevel = level;
                    this.parentNode.querySelectorAll('.level-chip').forEach(function (c) {
                        c.classList.remove('active');
                    });
                    this.classList.add('active');
                    startQuiz();
                });
                levelSelector.appendChild(chip);
            });
            container.appendChild(levelSelector);
        }
        
        if (state.quizMode === 'grammar') {
            var levelSelector = createElement('div', 'quiz-level-chips mb-6');
            ['N5','N4','N3','N2','N1'].forEach(function(level) {
                var chip = createElement('button', 'level-chip' + (state.quizGrammarLevel === level ? ' active' : ''));
                chip.textContent = level;
                chip.dataset.level = level;
                chip.addEventListener('click', function() {
                    state.quizGrammarLevel = level;
                    this.parentNode.querySelectorAll('.level-chip').forEach(function (c) {
                        c.classList.remove('active');
                    });
                    this.classList.add('active');
                    startQuiz();
                });
                levelSelector.appendChild(chip);
            });
            container.appendChild(levelSelector);
        }
        
        var quizContainer = createElement('div', 'quiz-container');
        quizContainer.id = 'quiz-container';
        container.appendChild(quizContainer);
        
        modeSelector.querySelectorAll('.theme-card').forEach(function(card) {
            card.addEventListener('click', function() {
                state.quizMode = this.dataset.mode;
                renderQuizTab();
            });
        });
        
        startQuiz();
    }

    function startQuiz() {
        var container = $('#quiz-container');
        if (!container) return;
        
        state.quizQuestionIndex = 0;
        state.quizScore = 0;
        state.quizAnswered = false;
        state.quizAnswers = [];
        state.quizQuestions = generateQuizQuestions(state.quizMode, 10);
        
        renderQuizQuestion();
    }

    function generateQuizQuestions(mode, count) {
        var questions = [];
        var usedKanaKeys = {};
        var usedVocabIds = {};
        var usedKanjiIds = {};
        var usedGrammarIds = {};
        var attempts = 0;
        var maxAttempts = count * 10;
        
        while (questions.length < count && attempts < maxAttempts) {
            attempts++;
            var question;
            
            if (mode === 'kana' || (mode === 'mixed' && Math.random() > 0.5)) {
                var kanaScripts = ['hiragana', 'katakana'];
                var script = kanaScripts[Math.floor(Math.random() * 2)];
                var allKana = [].concat(
                    KANA_DATA[script].basic.filter(function(k) { return k.kana; }),
                    KANA_DATA[script].dakuten,
                    KANA_DATA[script].youon
                );
                
                var correct = allKana[Math.floor(Math.random() * allKana.length)];
                var key = script + ':' + correct.kana;
                
                if (usedKanaKeys[key]) continue;
                usedKanaKeys[key] = true;
                
                var optionRomaji = [correct.romaji];
                var distractors = allKana.filter(function(k) {
                    return k.romaji !== correct.romaji && k.kana !== correct.kana;
                });
                
                while (optionRomaji.length < 4 && distractors.length > 0) {
                    var idx = Math.floor(Math.random() * distractors.length);
                    var d = distractors[idx];
                    if (optionRomaji.indexOf(d.romaji) === -1) {
                        optionRomaji.push(d.romaji);
                    }
                    distractors.splice(idx, 1);
                }
                
                while (optionRomaji.length < 4) {
                    var otherKana = allKana.filter(function(k) {
                        return optionRomaji.indexOf(k.romaji) === -1 && k.kana !== correct.kana;
                    });
                    if (otherKana.length === 0) break;
                    optionRomaji.push(otherKana[Math.floor(Math.random() * otherKana.length)].romaji);
                }
                
                question = {
                    type: 'kana',
                    question: correct.kana,
                    correct: correct.romaji,
                    romaji: correct.romaji,
                    options: shuffleArray(optionRomaji)
                };
            } else if (mode === 'kanji') {
                var kanjiData = (window.KANJI_DATA && KANJI_DATA.data) ? KANJI_DATA.data[state.quizKanjiLevel] : [];
                
                if (kanjiData.length === 0) {
                    return [];
                }
                
                var usedKanjiIdsInner = usedKanjiIds;
                var correct = kanjiData[Math.floor(Math.random() * kanjiData.length)];
                
                if (usedKanjiIdsInner[correct.id]) continue;
                usedKanjiIdsInner[correct.id] = true;
                
                var optionVi = [correct.vi];
                var distractors = kanjiData.filter(function(k) { 
                    return k.id !== correct.id && k.vi !== correct.vi;
                });
                
                while (optionVi.length < 4 && distractors.length > 0) {
                    var idx = Math.floor(Math.random() * distractors.length);
                    var d = distractors[idx];
                    if (optionVi.indexOf(d.vi) === -1) {
                        optionVi.push(d.vi);
                    }
                    distractors.splice(idx, 1);
                }
                
                while (optionVi.length < 4) {
                    var otherKanji = kanjiData.filter(function(k) {
                        return optionVi.indexOf(k.vi) === -1 && k.id !== correct.id;
                    });
                    if (otherKanji.length === 0) break;
                    optionVi.push(otherKanji[Math.floor(Math.random() * otherKanji.length)].vi);
                }
                
                var kanjiReading = (correct.kun && correct.kun.length > 0) ? correct.kun[0] : ((correct.on && correct.on.length > 0) ? correct.on[0] : '');
                question = {
                    type: 'kanji',
                    question: correct.kanji,
                    correct: correct.vi,
                    romaji: kanaToRomaji(kanjiReading),
                    correctId: correct.id,
                    options: shuffleArray(optionVi)
                };
            } else if (mode === 'vocab') {
                var vocabDB = getVocabDB();
                var vocabData = vocabDB.data[state.quizVocabLevel] || [];
                
                if (vocabData.length === 0) {
                    return [];
                }
                
                var correct = vocabData[Math.floor(Math.random() * vocabData.length)];
                
                if (usedVocabIds[correct.id]) continue;
                usedVocabIds[correct.id] = true;
                
                var optionVi = [correct.vi];
                var distractors = vocabData.filter(function(v) { 
                    return v.id !== correct.id && v.vi !== correct.vi;
                });
                
                while (optionVi.length < 4 && distractors.length > 0) {
                    var idx = Math.floor(Math.random() * distractors.length);
                    var d = distractors[idx];
                    if (optionVi.indexOf(d.vi) === -1) {
                        optionVi.push(d.vi);
                    }
                    distractors.splice(idx, 1);
                }
                
                while (optionVi.length < 4) {
                    var otherVocab = vocabData.filter(function(v) {
                        return optionVi.indexOf(v.vi) === -1 && v.id !== correct.id;
                    });
                    if (otherVocab.length === 0) break;
                    optionVi.push(otherVocab[Math.floor(Math.random() * otherVocab.length)].vi);
                }
                
                question = {
                    type: 'vocab',
                    question: correct.kanji || correct.kana,
                    correct: correct.vi,
                    romaji: correct.romaji,
                    correctId: correct.id,
                    options: shuffleArray(optionVi)
                };
            } else if (mode === 'grammar') {
                var grammarDB = getGrammarDB();
                var grammarData = grammarDB.data[state.quizGrammarLevel] || [];
                
                if (grammarData.length === 0) {
                    return [];
                }
                
                var usedGrammarIdsLocal = usedGrammarIds;
                var correct = grammarData[Math.floor(Math.random() * grammarData.length)];
                
                if (usedGrammarIdsLocal[correct.id]) continue;
                usedGrammarIdsLocal[correct.id] = true;
                
                var optionVi = [correct.meaning];
                var distractors = grammarData.filter(function(g) { 
                    return g.id !== correct.id && g.meaning !== correct.meaning;
                });
                
                while (optionVi.length < 4 && distractors.length > 0) {
                    var idx = Math.floor(Math.random() * distractors.length);
                    var d = distractors[idx];
                    if (optionVi.indexOf(d.meaning) === -1) {
                        optionVi.push(d.meaning);
                    }
                    distractors.splice(idx, 1);
                }
                
                while (optionVi.length < 4) {
                    var otherGrammar = grammarData.filter(function(g) {
                        return optionVi.indexOf(g.meaning) === -1 && g.id !== correct.id;
                    });
                    if (otherGrammar.length === 0) break;
                    optionVi.push(otherGrammar[Math.floor(Math.random() * otherGrammar.length)].meaning);
                }
                
                question = {
                    type: 'grammar',
                    question: correct.pattern,
                    correct: correct.meaning,
                    correctId: correct.id,
                    options: shuffleArray(optionVi)
                };
            } else if (mode === 'mixed') {
                var vocabDB = getVocabDB();
                var allVocab = [];
                vocabDB.levels.forEach(function(level) {
                    allVocab = allVocab.concat(vocabDB.data[level] || []);
                });
                
                if (allVocab.length === 0) {
                    return [];
                }
                
                var correct = allVocab[Math.floor(Math.random() * allVocab.length)];
                
                if (usedVocabIds[correct.id]) continue;
                usedVocabIds[correct.id] = true;
                
                var optionVi = [correct.vi];
                var distractors = allVocab.filter(function(v) { 
                    return v.id !== correct.id && v.vi !== correct.vi;
                });
                
                while (optionVi.length < 4 && distractors.length > 0) {
                    var idx = Math.floor(Math.random() * distractors.length);
                    var d = distractors[idx];
                    if (optionVi.indexOf(d.vi) === -1) {
                        optionVi.push(d.vi);
                    }
                    distractors.splice(idx, 1);
                }
                
                while (optionVi.length < 4) {
                    var otherVocab = allVocab.filter(function(v) {
                        return optionVi.indexOf(v.vi) === -1 && v.id !== correct.id;
                    });
                    if (otherVocab.length === 0) break;
                    optionVi.push(otherVocab[Math.floor(Math.random() * otherVocab.length)].vi);
                }
                
                question = {
                    type: 'vocab',
                    question: correct.kanji || correct.kana,
                    correct: correct.vi,
                    romaji: correct.romaji,
                    correctId: correct.id,
                    options: shuffleArray(optionVi)
                };
            }
            
            questions.push(question);
        }
        
        return questions;
    }

    function shuffleArray(array) {
        var arr = array.slice();
        for (var i = arr.length - 1; i > 0; i--) {
            var j = Math.floor(Math.random() * (i + 1));
            var temp = arr[i];
            arr[i] = arr[j];
            arr[j] = temp;
        }
        return arr;
    }

    function renderQuizQuestion() {
        var container = $('#quiz-container');
        if (!container) return;
        
        if (state.quizQuestions.length === 0) {
            container.innerHTML = '<p style="text-align:center;color:var(--color-muted);padding:40px;">' + t('Chưa có dữ liệu cho cấp này.') + '</p>';
            return;
        }
        
        var q = state.quizQuestions[state.quizQuestionIndex];
        
        var html = 
            '<div class="quiz-progress">' +
                '<div class="quiz-progress-bar">' +
                    '<div class="quiz-progress-fill" style="width:' + ((state.quizQuestionIndex) / state.quizQuestions.length * 100) + '%"></div>' +
                '</div>' +
                '<div class="quiz-progress-text">' + t('Câu {0}/{1}', [state.quizQuestionIndex + 1, state.quizQuestions.length]) + '</div>' +
            '</div>' +
            '<div class="quiz-question">' +
                '<div class="quiz-question-type">' + (q.type === 'kana' ? t('Kana → Romaji') : q.type === 'kanji' ? t('Kanji → Nghĩa') : q.type === 'grammar' ? t('Ngữ pháp → Nghĩa') : t('Từ vựng')) + '</div>' +
                '<div class="quiz-question-text jp-text">' + q.question + '</div>' +
            '</div>' +
            '<div class="quiz-options" id="quiz-options">';
        
        q.options.forEach(function(opt, idx) {
            html += '<button class="quiz-option" data-idx="' + idx + '">' + opt + '</button>';
        });
        
        html += '</div>';
        
        container.innerHTML = html;
        
        // Bind option events
        container.querySelectorAll('.quiz-option').forEach(function(btn) {
            btn.addEventListener('click', function() {
                if (state.quizAnswered) return;
                
                state.quizAnswered = true;
                var selectedIdx = parseInt(this.dataset.idx);
                var selected = q.options[selectedIdx];
                var isCorrect = (selected === q.correct);
                state.quizAnswers[state.quizQuestionIndex] = { selected: selected, correct: isCorrect };
                
                this.classList.add(isCorrect ? 'correct' : 'incorrect');
                
                if (!isCorrect) {
                    var correctBtn = container.querySelector('.quiz-option[data-idx="' + q.options.indexOf(q.correct) + '"]');
                    if (correctBtn) correctBtn.classList.add('correct');
                }
                
                container.querySelectorAll('.quiz-option').forEach(function(b) {
                    b.classList.add('disabled');
                });
                
                if (isCorrect) {
                    state.quizScore++;
                }
                
                var nextBtn = createElement('button', 'btn btn-primary quiz-next-btn', t('Câu tiếp theo →'));
                nextBtn.id = 'quiz-next';
                container.appendChild(nextBtn);
                
                nextBtn.addEventListener('click', function() {
                    state.quizQuestionIndex++;
                    state.quizAnswered = false;
                    
                    if (state.quizQuestionIndex >= state.quizQuestions.length) {
                        renderQuizResults();
                    } else {
                        renderQuizQuestion();
                    }
                });
            });
        });
    }

    function renderQuizResults() {
        var container = $('#quiz-container');
        if (!container) return;
        
        var total = state.quizQuestions.length;
        var percent = Math.round(state.quizScore / total * 100);
        var tier = '';
        
        if (state.quizScore >= 9) {
            tier = '素晴らしい！';
        } else if (state.quizScore >= 7) {
            tier = 'いい調子！';
        } else if (state.quizScore >= 5) {
            tier = 'Cố lên nhé!';
        } else {
            tier = 'Đừng bỏ cuộc!';
        }
        
        var quizModeKey = state.quizMode;
        if (state.quizMode === 'kanji') {
            quizModeKey = 'kanji:' + state.quizKanjiLevel;
        } else if (state.quizMode === 'vocab') {
            quizModeKey = 'vocab:' + state.quizVocabLevel;
        } else if (state.quizMode === 'grammar') {
            quizModeKey = 'grammar:' + state.quizGrammarLevel;
        }
        
        setQuizBest(quizModeKey, state.quizScore);
        var best = getQuizBest(quizModeKey);
        
        var modeLabels = {
            kana: t('Kana'),
            vocab: t('Từ vựng {0}', [state.quizVocabLevel]),
            kanji: t('Kanji {0}', [state.quizKanjiLevel]),
            grammar: t('Ngữ pháp {0}', [state.quizGrammarLevel]),
            mixed: t('Tổng hợp')
        };
        
        var reviewHtml = '<h3 class="quiz-review-title">' + t('Xem lại bài làm') + '</h3>';
        for (var i = 0; i < state.quizQuestions.length; i++) {
            var rq = state.quizQuestions[i];
            var ra = state.quizAnswers[i] || {};
            var rok = ra.correct === true;
            reviewHtml +=
                '<div class="quiz-review-item ' + (rok ? 'is-correct' : 'is-wrong') + '">' +
                    '<div class="quiz-review-head"><span class="quiz-review-num">Câu ' + (i + 1) + '</span>' +
                    '<span class="quiz-review-status">' + (rok ? t('✓ Đúng') : t('✗ Sai')) + '</span></div>' +
                    '<div class="quiz-review-q jp-text">' + rq.question + '</div>' +
                    (rq.romaji && rq.type !== 'kana' ? '<div class="quiz-review-romaji">' + rq.romaji + '</div>' : '') +
                    (rok ? '' : '<div class="quiz-review-line">' + t('Bạn chọn: {0}', [ra.selected || '—']) + '</div>') +
                    '<div class="quiz-review-line quiz-review-answer">' + t('Đáp án đúng: {0}', [rq.correct]) + '</div>' +
                '</div>';
        }
        
        container.innerHTML = 
            '<div class="quiz-results">' +
                '<div class="quiz-score">' + state.quizScore + '/10</div>' +
                '<div class="quiz-percent">' + percent + '%</div>' +
                '<div class="quiz-tier jp-text">' + tier + '</div>' +
                '<div class="quiz-best">' + t('Kỷ lục của bạn ({0}): {1}/10', [modeLabels[state.quizMode], best]) + '</div>' +
                '<div class="quiz-review">' + reviewHtml + '</div>' +
                '<div class="quiz-actions">' +
                    '<button class="btn btn-primary" id="quiz-retry">' + t('Làm lại') + '</button>' +
                    '<button class="btn btn-outline" id="quiz-home">' + t('Về trang chủ') + '</button>' +
                '</div>' +
            '</div>';
        
        $('#quiz-retry').addEventListener('click', startQuiz);
        $('#quiz-home').addEventListener('click', function() {
            switchTab('home');
        });
    }

    // ===== Placement Test Tab =====
    function renderPlacementTab() {
        var container = $('#placement-content');
        if (!container) return;
        
        container.innerHTML = '';
        
        var placementDB = getPlacementDB();
        var hasData = placementDB.data.length > 0;
        var savedResult = getSavedPlacement();
        
        if (state.placementPhase === 'intro') {
            renderPlacementIntro(container, hasData, savedResult);
        } else if (state.placementPhase === 'quiz') {
            renderPlacementQuiz(container, placementDB);
        } else if (state.placementPhase === 'result') {
            renderPlacementResult(container, state.placementResult);
        }
    }
    
    function startPlacementTimer() {
        if (state.placementTimerId) clearInterval(state.placementTimerId);
        state.placementSecondsLeft = 900;
        state.placementTimerId = setInterval(function() {
            state.placementSecondsLeft--;
            var timerEl = document.querySelector('#placement-content .placement-timer');
            if (timerEl) {
                timerEl.textContent = formatMockTime(state.placementSecondsLeft);
                if (state.placementSecondsLeft < 60) {
                    timerEl.classList.add('warning');
                } else {
                    timerEl.classList.remove('warning');
                }
            }
            if (state.placementSecondsLeft <= 0) {
                clearInterval(state.placementTimerId);
                state.placementTimerId = null;
                if (state.placementPhase === 'quiz') {
                    state.placementResult = computePlacementResult();
                    savePlacement(state.placementResult);
                    state.placementPhase = 'result';
                    renderPlacementTab();
                    window.scrollTo(0, 0);
                }
            }
        }, 1000);
    }

    function stopPlacementTimer() {
        if (state.placementTimerId) {
            clearInterval(state.placementTimerId);
            state.placementTimerId = null;
        }
    }

    function renderPlacementIntro(container, hasData, savedResult) {
        var introEl = createElement('div', 'placement-intro');
        
        var titleEl = createElement('h2', 'card-title text-center mb-6', t('Test trình độ tiếng Nhật'));
        introEl.appendChild(titleEl);
        
        var descEl = createElement('div', 'card mb-6');
        descEl.innerHTML = 
            '<p class="text-center" style="color:var(--color-muted);line-height:1.8;">' +
                t('30 câu trắc nghiệm trải đều N5→N1 (6 câu mỗi cấp), chọn 1 đáp án đúng, không tính giờ, khoảng 10–15 phút.') +
            '</p>';
        introEl.appendChild(descEl);
        
        if (savedResult) {
            var savedCard = createElement('div', 'card mb-6');
            savedCard.innerHTML = 
                '<p class="text-center"><strong>' + t('Lần trước:') + '</strong> <span class="placement-badge" style="font-size:var(--text-2xl);">' + savedResult.level + '</span> · ' + savedResult.date + '</p>';
            introEl.appendChild(savedCard);
        }
        
        if (hasData) {
            var startBtn = createElement('button', 'btn btn-primary', t('Bắt đầu test'));
            startBtn.style.minHeight = '48px';
            startBtn.style.minWidth = '240px';
            startBtn.style.maxWidth = '360px';
            startBtn.style.margin = '0 auto';
            startBtn.style.display = 'block';
            startBtn.addEventListener('click', function() {
                state.placementPhase = 'quiz';
                state.placementIndex = 0;
                state.placementAnswers = {};
                state.placementSecondsLeft = 900;
                startPlacementTimer();
                renderPlacementTab();
                window.scrollTo(0, 0);
            });
            introEl.appendChild(startBtn);
        } else {
            var noDataEl = createElement('p', 'text-center', t('Chưa có dữ liệu bài test.'));
            noDataEl.style.cssText = 'color:var(--color-muted);padding:40px;';
            introEl.appendChild(noDataEl);
        }
        
        container.appendChild(introEl);
    }
    
    function renderPlacementQuiz(container, placementDB) {
        var data = placementDB.data;
        var total = data.length;
        var currentIndex = state.placementIndex;
        
        if (currentIndex >= total || currentIndex < 0) {
            container.innerHTML = '<p class="text-center" style="color:var(--color-muted);padding:40px;">' + t('Không tìm thấy câu hỏi.') + '</p>';
            return;
        }
        
        var q = data[currentIndex];
        var quizEl = createElement('div', 'placement-quiz');
        
        var progressEl = createElement('div', 'placement-progress mb-6');
        var progressPercent = ((currentIndex + 1) / total * 100);
        progressEl.innerHTML = 
            '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:var(--space-2);">' +
                '<div class="placement-progress-bar" style="flex:1;height:8px;background:var(--color-border);border-radius:var(--radius-full);overflow:hidden;">' +
                    '<div class="placement-progress-fill" style="height:100%;width:' + progressPercent + '%;background:var(--color-vermilion);border-radius:var(--radius-full);transition:width var(--transition-base);"></div>' +
                '</div>' +
                '<div class="placement-timer' + (state.placementSecondsLeft < 60 ? ' warning' : '') + '" style="margin-left:var(--space-4);font-weight:600;font-size:var(--text-lg);color:' + (state.placementSecondsLeft < 60 ? 'var(--color-error)' : 'var(--color-ink)') + ';">' + formatMockTime(state.placementSecondsLeft) + '</div>' +
            '</div>' +
            '<div class="placement-progress-text text-center" style="font-size:var(--text-sm);color:var(--color-muted);">' + t('Câu {0}/{1}', [currentIndex + 1, total]) + '</div>';
        quizEl.appendChild(progressEl);
        
        var questionCard = createElement('div', 'card mb-6');
        
        if (q.passage) {
            var passageEl = createElement('div', 'placement-passage jp-text mb-4');
            passageEl.textContent = q.passage;
            questionCard.appendChild(passageEl);
        }
        
        var promptEl = createElement('div', 'placement-prompt jp-text mb-6');
        promptEl.style.fontSize = 'var(--text-xl)';
        promptEl.style.fontWeight = '600';
        promptEl.textContent = q.prompt;
        questionCard.appendChild(promptEl);
        
        var optionsEl = createElement('div', 'placement-options');
        q.options.forEach(function(opt, idx) {
            var isSelected = state.placementAnswers[currentIndex] === idx;
            var optBtn = createElement('button', 'placement-option jp-text' + (isSelected ? ' selected' : ''));
            optBtn.textContent = opt;
            optBtn.style.minHeight = '44px';
            optBtn.addEventListener('click', function() {
                state.placementAnswers[currentIndex] = idx;
                renderPlacementTab();
            });
            optionsEl.appendChild(optBtn);
        });
        questionCard.appendChild(optionsEl);
        
        quizEl.appendChild(questionCard);
        
        var navEl = createElement('div', 'placement-nav');
        navEl.style.display = 'flex';
        navEl.style.gap = 'var(--space-3)';
        
        if (currentIndex > 0) {
            var prevBtn = createElement('button', 'btn btn-outline', '← ' + t('Câu trước'));
            prevBtn.style.minHeight = '44px';
            prevBtn.addEventListener('click', function() {
                state.placementIndex--;
                renderPlacementTab();
            });
            navEl.appendChild(prevBtn);
        }
        
        var isLast = currentIndex === total - 1;
        var selected = state.placementAnswers[currentIndex] !== undefined;
        var nextBtn = createElement('button', 'btn btn-primary', isLast ? t('Xem kết quả') : t('Tiếp theo →'));
        nextBtn.style.minHeight = '44px';
        nextBtn.style.marginLeft = 'auto';
        nextBtn.disabled = !selected;
        nextBtn.addEventListener('click', function() {
            if (!selected) return;
            
            if (isLast) {
                stopPlacementTimer();
                state.placementResult = computePlacementResult();
                savePlacement(state.placementResult);
                state.placementPhase = 'result';
                renderPlacementTab();
                window.scrollTo(0, 0);
            } else {
                state.placementIndex++;
                renderPlacementTab();
            }
        });
        navEl.appendChild(nextBtn);
        
        quizEl.appendChild(navEl);
        container.appendChild(quizEl);
    }
    
    function renderPlacementResult(container, result) {
        if (!result) {
            container.innerHTML = '<p class="text-center" style="color:var(--color-muted);padding:40px;">' + t('Không có kết quả.') + '</p>';
            return;
        }
        
        var resultEl = createElement('div', 'placement-result');
        
        var headerEl = createElement('div', 'text-center mb-6');
        headerEl.innerHTML = 
            '<div class="placement-badge" style="font-size:var(--text-5xl);font-weight:700;color:var(--color-vermilion);margin-bottom:var(--space-2);">' + result.level + '</div>' +
            '<h2 class="card-title">' + t('Trình độ hiện tại của bạn') + '</h2>' +
            '<p class="text-center" style="color:var(--color-muted);">' + t('Đúng {0}/30 câu', [result.total]) + '</p>';
        resultEl.appendChild(headerEl);
        
        var review = result.review;
        if (!review) {
            var legacyNote = createElement('div', 'card mb-6');
            legacyNote.innerHTML = '<p class="text-center" style="color:var(--color-muted);">' + t('Kết quả này chưa có dữ liệu xem lại — hãy làm lại test.') + '</p>';
            resultEl.appendChild(legacyNote);
        } else if (review.length > 0) {
            var reviewToggleEl = createElement('button', 'btn btn-outline mb-6', t('Xem lại câu sai ({0})', [review.length]));
            reviewToggleEl.style.minHeight = '44px';
            reviewToggleEl.style.width = '100%';
            var reviewExpanded = false;
            reviewToggleEl.addEventListener('click', function() {
                reviewExpanded = !reviewExpanded;
                var reviewSection = document.querySelector('.placement-review-section');
                if (reviewSection) {
                    reviewSection.style.display = reviewExpanded ? 'block' : 'none';
                    reviewToggleEl.textContent = reviewExpanded ? t('Ẩn câu sai') : t('Xem lại câu sai ({0})', [review.length]);
                }
            });
            resultEl.appendChild(reviewToggleEl);
            
            var reviewSection = createElement('div', 'placement-review-section mb-6');
            reviewSection.style.display = 'none';
            var reviewContainer = createElement('div', 'placement-review');
            
            review.forEach(function(item) {
                var reviewItem = createElement('div', 'placement-review-item');
                var headEl = createElement('div', 'placement-review-head');
                headEl.textContent = t('Câu {0} · {1}', [item.index + 1, item.level]);
                reviewItem.appendChild(headEl);
                
                if (item.passage) {
                    var passageEl = createElement('div', 'placement-review-passage jp-text');
                    passageEl.textContent = item.passage;
                    reviewItem.appendChild(passageEl);
                }
                
                var promptEl = createElement('div', 'placement-review-prompt jp-text');
                promptEl.textContent = item.prompt;
                reviewItem.appendChild(promptEl);
                
                var userText = item.userAnswer === null ? t('Bỏ trống') : (item.options[item.userAnswer] || '');
                var correctText = item.options[item.answer] || '';
                
                var userLine = createElement('div', 'placement-review-line wrong');
                userLine.innerHTML = '<strong>' + t('Bạn chọn:') + '</strong> ' + userText;
                reviewItem.appendChild(userLine);
                
                var correctLine = createElement('div', 'placement-review-line correct');
                correctLine.innerHTML = '<strong>' + t('Đáp án đúng:') + '</strong> ' + correctText;
                reviewItem.appendChild(correctLine);
                
                if (item.explanation) {
                    var explainEl = createElement('div', 'placement-review-explain');
                    explainEl.textContent = item.explanation;
                    reviewItem.appendChild(explainEl);
                }
                
                reviewContainer.appendChild(reviewItem);
            });
            
            reviewSection.appendChild(reviewContainer);
            resultEl.appendChild(reviewSection);
        } else {
            var perfectNote = createElement('div', 'card mb-6');
            perfectNote.innerHTML = '<p class="text-center" style="color:var(--color-success,#4a7c59);font-weight:600;">' + t('Bạn trả lời đúng tất cả các câu.') + '</p>';
            resultEl.appendChild(perfectNote);
        }
        
        var roadmapSection = createElement('div', 'placement-roadmap card mb-6');
        var roadmapTitle = createElement('h3', 'card-title', t('Lộ trình học tiếp theo'));
        roadmapSection.appendChild(roadmapTitle);
        
        var roadmapMap = {
            'Dưới N5': { target: 'N5', label: t('Bắt đầu từ N5') },
            'N5': { target: 'N4', label: t('Tiếp tục N4') },
            'N4': { target: 'N3', label: t('Tiếp tục N3') },
            'N3': { target: 'N2', label: t('Tiếp tục N2') },
            'N2': { target: 'N1', label: t('Tiếp tục N1') },
            'N1': { target: 'N1', label: t('Ôn luyện nâng cao N1') }
        };
        
        var roadmapInfo = roadmapMap[result.level] || roadmapMap['Dưới N5'];
        var targetLevel = roadmapInfo.target;
        
        var guidanceEl = createElement('p', 'text-center mb-6');
        guidanceEl.style.cssText = 'color:var(--color-muted);line-height:1.8;';
        if (result.level === 'Dưới N5') {
            guidanceEl.textContent = t('Bạn nên bắt đầu từ N5 để xây dựng nền tảng vững chắc.');
        } else if (result.level === 'N1') {
            guidanceEl.textContent = t('Chúc mừng! Hãy tiếp tục ôn luyện nâng cao để thành thạo N1.');
        } else {
            guidanceEl.textContent = t('Bạn đã sẵn sàng để học lên cấp độ {0}.', [targetLevel]);
        }
        roadmapSection.appendChild(guidanceEl);
        
        var actionsEl = createElement('div', 'placement-roadmap-actions');
        actionsEl.style.cssText = 'display:flex;flex-wrap:wrap;gap:var(--space-3);justify-content:center;';
        
        var kanjiBtn = createElement('button', 'btn btn-primary', t('Kanji {0}', [targetLevel]));
        kanjiBtn.style.minHeight = '44px';
        kanjiBtn.addEventListener('click', function() {
            state.kanjiLevel = targetLevel;
            switchTab('kanji');
        });
        actionsEl.appendChild(kanjiBtn);
        
        var vocabBtn = createElement('button', 'btn btn-primary', t('Từ vựng {0}', [targetLevel]));
        vocabBtn.style.minHeight = '44px';
        vocabBtn.addEventListener('click', function() {
            state.vocabLevel = targetLevel;
            state.currentTheme = null;
            state.vocabList = null;
            switchTab('vocab');
        });
        actionsEl.appendChild(vocabBtn);
        
        var grammarBtn = createElement('button', 'btn btn-primary', t('Ngữ pháp {0}', [targetLevel]));
        grammarBtn.style.minHeight = '44px';
        grammarBtn.addEventListener('click', function() {
            state.grammarLevel = targetLevel;
            switchTab('grammar');
        });
        actionsEl.appendChild(grammarBtn);
        
        roadmapSection.appendChild(actionsEl);
        resultEl.appendChild(roadmapSection);
        
        var breakdownEl = createElement('div', 'placement-breakdown card mb-6');
        breakdownEl.innerHTML = '<h3 class="card-title" style="margin-bottom:var(--space-4);">' + t('Chi tiết từng cấp độ') + '</h3>';
        
        var levels = ['N5', 'N4', 'N3', 'N2', 'N1'];
        levels.forEach(function(level) {
            var correct = result.scores[level] || 0;
            var isCleared = correct >= 4;
            var fillPercent = (correct / 6 * 100);
            
            var rowEl = createElement('div', 'placement-row' + (isCleared ? ' cleared' : ''));
            rowEl.style.cssText = 'display:flex;align-items:center;gap:var(--space-3);margin-bottom:var(--space-3);padding:var(--space-2);border-radius:var(--radius-md);' + (isCleared ? 'background:rgba(74,124,89,0.08);' : '');
            
            var labelEl = createElement('div', 'placement-row-label');
            labelEl.style.cssText = 'font-weight:600;color:var(--color-ink);min-width:40px;';
            labelEl.textContent = level;
            rowEl.appendChild(labelEl);
            
            var barEl = createElement('div', 'placement-row-bar');
            barEl.style.cssText = 'flex:1;height:10px;background:var(--color-border);border-radius:var(--radius-full);overflow:hidden;';
            var fillEl = createElement('div', 'placement-row-fill');
            fillEl.style.cssText = 'height:100%;width:' + fillPercent + '%;background:' + (isCleared ? 'var(--color-success)' : 'var(--color-vermilion)') + ';border-radius:var(--radius-full);transition:width var(--transition-slow);';
            barEl.appendChild(fillEl);
            rowEl.appendChild(barEl);
            
            var countEl = createElement('div', 'placement-row-count');
            countEl.style.cssText = 'font-weight:600;color:var(--color-ink);min-width:50px;text-align:right;';
            countEl.textContent = correct + '/6';
            rowEl.appendChild(countEl);
            
            breakdownEl.appendChild(rowEl);
        });
        
        resultEl.appendChild(breakdownEl);
        
        var interpretationEl = createElement('div', 'card mb-6');
        var interpretation = '';
        if (result.level === 'Dưới N5') {
            interpretation = t('Bạn đang ở giai đoạn nhập môn — hãy bắt đầu với N5.');
        } else if (result.level === 'N5') {
            interpretation = t('Chúc mừng! Bạn đã nắm vững N5. Hãy tiếp tục với N4.');
        } else if (result.level === 'N4') {
            interpretation = t('Tốt lắm! Bạn đã hoàn thành N4. Mục tiêu tiếp theo: N3.');
        } else if (result.level === 'N3') {
            interpretation = t('Xuất sắc! Bạn đã đạt N3. Hãy thử sức với N2.');
        } else if (result.level === 'N2') {
            interpretation = t('Rất giỏi! Bạn đã chinh phục N2. Cấp độ cao nhất: N1.');
        } else {
            interpretation = t('Tuyệt vời! Bạn đã đạt cấp độ cao nhất N1.');
        }
        interpretationEl.innerHTML = 
            '<h3 class="card-title">' + t('Nhận xét') + '</h3>' +
            '<p class="text-center" style="font-size:var(--text-lg);color:var(--color-ink);line-height:1.8;">' + interpretation + '</p>';
        resultEl.appendChild(interpretationEl);
        
        var actionsEl = createElement('div', 'quiz-actions');
        var retryBtn = createElement('button', 'btn btn-outline', t('Làm lại test'));
        retryBtn.addEventListener('click', function() {
            stopPlacementTimer();
            state.placementPhase = 'intro';
            state.placementIndex = 0;
            state.placementAnswers = {};
            state.placementSecondsLeft = 900;
            renderPlacementTab();
            window.scrollTo(0, 0);
        });
        var homeBtn = createElement('button', 'btn btn-primary', t('Về trang chủ'));
        homeBtn.addEventListener('click', function() {
            switchTab('home');
        });
        actionsEl.appendChild(retryBtn);
        actionsEl.appendChild(homeBtn);
        resultEl.appendChild(actionsEl);
        
        container.appendChild(resultEl);
    }

    // ===== Games Tab =====
    function renderGamesTab() {
        var container = $('#games-content');
        if (!container) return;
        
        container.innerHTML = '';
        
        var modesEl = createElement('div', 'games-modes');
        modesEl.innerHTML = 
            '<button class="game-mode-btn' + (state.gameMode === 'memory' ? ' active' : '') + '" data-mode="memory">' + t('Ghép thẻ') + '</button>' +
            '<button class="game-mode-btn' + (state.gameMode === 'match' ? ' active' : '') + '" data-mode="match">' + t('Nối từ') + '</button>' +
            '<button class="game-mode-btn' + (state.gameMode === 'order' ? ' active' : '') + '" data-mode="order">' + t('Sắp xếp câu') + '</button>';
        container.appendChild(modesEl);
        
        modesEl.querySelectorAll('.game-mode-btn').forEach(function(btn) {
            btn.addEventListener('click', function() {
                state.gameMode = this.dataset.mode;
                state.gameMemory = {};
                state.gameMatch = {};
                state.gameOrder = { index: 0, selection: [], checked: false };
                renderGamesTab();
            });
        });
        
        var vocabDB = getVocabDB();
        var levelsEl = createElement('div', 'games-levels');
        vocabDB.levels.forEach(function(level) {
            var chip = createElement('button', 'game-level-chip' + (state.gameLevel === level ? ' active' : ''));
            chip.textContent = level;
            chip.dataset.level = level;
            chip.addEventListener('click', function() {
                state.gameLevel = level;
                state.gameMemory = {};
                state.gameMatch = {};
                state.gameOrder = { index: 0, selection: [], checked: false };
                renderGamesTab();
            });
            levelsEl.appendChild(chip);
        });
        container.appendChild(levelsEl);
        
        if (state.gameMode === 'memory') {
            var pairTypeEl = createElement('div', 'pairtype-toggle');
            pairTypeEl.innerHTML = 
                '<button class="pairtype-btn' + (state.gamePairType === 'kana_kanji' ? ' active' : '') + '" data-pairtype="kana_kanji">Kana ↔ Kanji</button>' +
                '<button class="pairtype-btn' + (state.gamePairType === 'jp_vi' ? ' active' : '') + '" data-pairtype="jp_vi">' + t('Nhật ↔ Việt') + '</button>';
            container.appendChild(pairTypeEl);
            
            pairTypeEl.querySelectorAll('.pairtype-btn').forEach(function(btn) {
                btn.addEventListener('click', function() {
                    state.gamePairType = this.dataset.pairtype;
                    state.gameMemory = {};
                    renderGamesTab();
                });
            });
        }
        
        var statsEl = createElement('div', 'game-stats');
        var statLabel = state.gameMode === 'memory' ? t('Lỗi') : state.gameMode === 'match' ? t('Lỗi') : t('Đúng');
        var statValue = state.gameMode === 'memory' ? (state.gameMemory.mistakes || 0) : state.gameMode === 'match' ? (state.gameMatch.mistakes || 0) : ((state.gameOrder.correct || 0) + '/' + (state.gameOrder.attempts || 0));
        statsEl.innerHTML = 
            '<span class="game-stat">' + statLabel + ': ' + statValue + '</span>';
        container.appendChild(statsEl);
        
        if (state.gameMode === 'memory') {
            renderMemoryGame(container);
        } else if (state.gameMode === 'match') {
            renderMatchGame(container);
        } else if (state.gameMode === 'order') {
            renderOrderGame(container);
        }
    }

    function renderMemoryGame(container) {
        var vocabDB = getVocabDB();
        var levelData = vocabDB.data[state.gameLevel] || [];
        
        if (levelData.length === 0) {
            container.innerHTML += '<p class="text-center" style="color:var(--color-muted);padding:40px;">' + t('Chưa có dữ liệu cho cấp này.') + '</p>';
            return;
        }
        
        var words;
        if (state.gamePairType === 'kana_kanji') {
            var candidates = levelData.filter(function(w) { return w.kanji && w.kana && w.kanji !== w.kana; });
            if (candidates.length < 6) {
                candidates = levelData.filter(function(w) { return w.kanji && w.kana; });
            }
            if (candidates.length < 6) {
                candidates = levelData.slice();
            }
            words = shuffleArray(candidates).slice(0, 6);
        } else {
            words = shuffleArray(levelData).slice(0, 6);
        }
        
        if (words.length === 0) {
            container.innerHTML += '<p class="text-center" style="color:var(--color-muted);padding:40px;">' + t('Chưa có dữ liệu cho cấp này.') + '</p>';
            return;
        }
        
        if (!state.gameMemory.left) {
            var left, right;
            if (state.gamePairType === 'kana_kanji') {
                left = words.map(function(w) { return { pairId: w.id, text: w.kana }; });
                right = words.map(function(w) { return { pairId: w.id, text: w.kanji }; });
            } else {
                left = words.map(function(w) { return { pairId: w.id, text: w.kanji || w.kana }; });
                right = words.map(function(w) { return { pairId: w.id, text: w.vi }; });
            }
            state.gameMemory.left = shuffleArray(left);
            state.gameMemory.right = shuffleArray(right);
            state.gameMemory.selected = null;
            state.gameMemory.matched = [];
            state.gameMemory.mistakes = 0;
            state.gameMemory.wrong = null;
            state.gameMemory.won = false;
        }
        
        function pairMatched(pid) {
            return state.gameMemory.matched.indexOf(pid) !== -1;
        }
        
        function pick(side, pairId) {
            if (state.gameMemory.won || pairMatched(pairId)) return;
            
            if (!state.gameMemory.selected) {
                state.gameMemory.selected = { side: side, pairId: pairId };
                renderGamesTab();
                return;
            }
            
            var sel = state.gameMemory.selected;
            if (sel.side === side) {
                if (sel.pairId === pairId) {
                    state.gameMemory.selected = null;
                } else {
                    state.gameMemory.selected = { side: side, pairId: pairId };
                }
                renderGamesTab();
                return;
            }
            
            if (sel.pairId === pairId) {
                if (!pairMatched(pairId)) {
                    state.gameMemory.matched.push(pairId);
                }
                state.gameMemory.selected = null;
                
                if (state.gameMemory.matched.length === words.length) {
                    state.gameMemory.won = true;
                    renderGamesTab();
                    
                    var winEl = createElement('div', 'game-win');
                    winEl.innerHTML = 
                        '<p>' + t('Hoàn thành! {0} lỗi', [state.gameMemory.mistakes]) + '</p>' +
                        '<button class="btn btn-primary">' + t('Chơi lại') + '</button>';
                    winEl.querySelector('button').addEventListener('click', function() {
                        state.gameMemory = {};
                        renderGamesTab();
                    });
                    container.appendChild(winEl);
                } else {
                    renderGamesTab();
                }
            } else {
                state.gameMemory.mistakes++;
                state.gameMemory.wrong = { a: sel.pairId, b: pairId };
                state.gameMemory.selected = null;
                renderGamesTab();
                
                setTimeout(function() {
                    if (state.gameMemory.wrong && state.gameMemory.wrong.a === sel.pairId && state.gameMemory.wrong.b === pairId) {
                        state.gameMemory.wrong = null;
                        renderGamesTab();
                    }
                }, 450);
            }
        }
        
        var colsEl = createElement('div', 'card-cols');
        var leftCol = createElement('div', 'card-col');
        var rightCol = createElement('div', 'card-col');
        
        state.gameMemory.left.forEach(function(item) {
            var isMatched = pairMatched(item.pairId);
            var isSelected = state.gameMemory.selected && state.gameMemory.selected.side === 'left' && state.gameMemory.selected.pairId === item.pairId;
            var isWrong = state.gameMemory.wrong && (state.gameMemory.wrong.a === item.pairId || state.gameMemory.wrong.b === item.pairId);
            
            var classes = 'card-item';
            if (isMatched) classes += ' matched';
            if (isSelected) classes += ' selected';
            if (isWrong) classes += ' wrong';
            
            var btn = createElement('button', classes);
            btn.dataset.pair = item.pairId;
            btn.dataset.side = 'left';
            btn.textContent = item.text;
            btn.disabled = isMatched;
            btn.addEventListener('click', function() {
                pick('left', item.pairId);
            });
            leftCol.appendChild(btn);
        });
        
        state.gameMemory.right.forEach(function(item) {
            var isMatched = pairMatched(item.pairId);
            var isSelected = state.gameMemory.selected && state.gameMemory.selected.side === 'right' && state.gameMemory.selected.pairId === item.pairId;
            var isWrong = state.gameMemory.wrong && (state.gameMemory.wrong.a === item.pairId || state.gameMemory.wrong.b === item.pairId);
            
            var classes = 'card-item';
            if (isMatched) classes += ' matched';
            if (isSelected) classes += ' selected';
            if (isWrong) classes += ' wrong';
            
            var btn = createElement('button', classes);
            btn.dataset.pair = item.pairId;
            btn.dataset.side = 'right';
            btn.textContent = item.text;
            btn.disabled = isMatched;
            btn.addEventListener('click', function() {
                pick('right', item.pairId);
            });
            rightCol.appendChild(btn);
        });
        
        colsEl.appendChild(leftCol);
        colsEl.appendChild(rightCol);
        container.appendChild(colsEl);
    }

    function renderMatchGame(container) {
        var vocabDB = getVocabDB();
        var levelData = vocabDB.data[state.gameLevel] || [];
        
        if (levelData.length === 0) {
            container.innerHTML += '<p class="text-center" style="color:var(--color-muted);padding:40px;">' + t('Chưa có dữ liệu cho cấp này.') + '</p>';
            return;
        }
        
        var words = levelData.slice(0, 6);
        if (words.length === 0) {
            container.innerHTML += '<p class="text-center" style="color:var(--color-muted);padding:40px;">' + t('Chưa có dữ liệu cho cấp này.') + '</p>';
            return;
        }
        
        if (!state.gameMatch.left) {
            var left = words.map(function(w) { return { pairId: w.id, text: w.kanji || w.kana }; });
            var right = words.map(function(w) { return { pairId: w.id, text: w.vi }; });
            state.gameMatch.left = shuffleArray(left);
            state.gameMatch.right = shuffleArray(right);
            state.gameMatch.selected = null;
            state.gameMatch.matched = [];
            state.gameMatch.mistakes = 0;
            state.gameMatch.wrong = null;
            state.gameMatch.won = false;
        }
        
        function pairMatched(pid) {
            return state.gameMatch.matched.indexOf(pid) !== -1;
        }
        
        function pick(side, pairId) {
            if (state.gameMatch.won || pairMatched(pairId)) return;
            
            if (!state.gameMatch.selected) {
                state.gameMatch.selected = { side: side, pairId: pairId };
                renderGamesTab();
                return;
            }
            
            var sel = state.gameMatch.selected;
            if (sel.side === side) {
                if (sel.pairId === pairId) {
                    state.gameMatch.selected = null;
                } else {
                    state.gameMatch.selected = { side: side, pairId: pairId };
                }
                renderGamesTab();
                return;
            }
            
            if (sel.pairId === pairId) {
                if (!pairMatched(pairId)) {
                    state.gameMatch.matched.push(pairId);
                }
                state.gameMatch.selected = null;
                
                if (state.gameMatch.matched.length === words.length) {
                    state.gameMatch.won = true;
                    renderGamesTab();
                    
                    var winEl = createElement('div', 'game-win');
                    winEl.innerHTML = 
                        '<p>' + t('Hoàn thành! {0} lỗi', [state.gameMatch.mistakes]) + '</p>' +
                        '<button class="btn btn-primary">' + t('Chơi lại') + '</button>';
                    winEl.querySelector('button').addEventListener('click', function() {
                        state.gameMatch = {};
                        renderGamesTab();
                    });
                    container.appendChild(winEl);
                } else {
                    renderGamesTab();
                }
            } else {
                state.gameMatch.mistakes++;
                state.gameMatch.wrong = { a: sel.pairId, b: pairId };
                state.gameMatch.selected = null;
                renderGamesTab();
                
                setTimeout(function() {
                    if (state.gameMatch.wrong && state.gameMatch.wrong.a === sel.pairId && state.gameMatch.wrong.b === pairId) {
                        state.gameMatch.wrong = null;
                        renderGamesTab();
                    }
                }, 450);
            }
        }
        
        var colsEl = createElement('div', 'match-cols');
        var leftCol = createElement('div', 'match-col');
        var rightCol = createElement('div', 'match-col');
        
        state.gameMatch.left.forEach(function(item) {
            var isMatched = pairMatched(item.pairId);
            var isSelected = state.gameMatch.selected && state.gameMatch.selected.side === 'left' && state.gameMatch.selected.pairId === item.pairId;
            var isWrong = state.gameMatch.wrong && (state.gameMatch.wrong.a === item.pairId || state.gameMatch.wrong.b === item.pairId);
            
            var classes = 'match-item';
            if (isMatched) classes += ' matched';
            if (isSelected) classes += ' selected';
            if (isWrong) classes += ' wrong';
            
            var btn = createElement('button', classes);
            btn.dataset.pair = item.pairId;
            btn.dataset.side = 'left';
            btn.textContent = item.text;
            btn.disabled = isMatched;
            btn.addEventListener('click', function() {
                pick('left', item.pairId);
            });
            leftCol.appendChild(btn);
        });
        
        state.gameMatch.right.forEach(function(item) {
            var isMatched = pairMatched(item.pairId);
            var isSelected = state.gameMatch.selected && state.gameMatch.selected.side === 'right' && state.gameMatch.selected.pairId === item.pairId;
            var isWrong = state.gameMatch.wrong && (state.gameMatch.wrong.a === item.pairId || state.gameMatch.wrong.b === item.pairId);
            
            var classes = 'match-item';
            if (isMatched) classes += ' matched';
            if (isSelected) classes += ' selected';
            if (isWrong) classes += ' wrong';
            
            var btn = createElement('button', classes);
            btn.dataset.pair = item.pairId;
            btn.dataset.side = 'right';
            btn.textContent = item.text;
            btn.disabled = isMatched;
            btn.addEventListener('click', function() {
                pick('right', item.pairId);
            });
            rightCol.appendChild(btn);
        });
        
        colsEl.appendChild(leftCol);
        colsEl.appendChild(rightCol);
        container.appendChild(colsEl);
    }

    function renderOrderGame(container) {
        var sentenceDB = getSentenceDB();
        var levelData = sentenceDB.data[state.gameLevel] || [];
        var pool = levelData.filter(function(x) { return x.type === 'order' && x.tokens && x.tokens.length > 1; });
        
        if (pool.length === 0) {
            var allLevels = sentenceDB.levels || [];
            allLevels.forEach(function(lvl) {
                var lvlData = sentenceDB.data[lvl] || [];
                pool = pool.concat(lvlData.filter(function(x) { return x.type === 'order' && x.tokens && x.tokens.length > 1; }));
            });
        }
        
        if (pool.length === 0) {
            container.innerHTML += '<p class="text-center" style="color:var(--color-muted);padding:40px;">' + t('Chưa có dữ liệu cho cấp này.') + '</p>';
            return;
        }
        
        if (!state.gameOrder.pool) {
            state.gameOrder.pool = pool;
            state.gameOrder.index = 0;
            state.gameOrder.selection = [];
            state.gameOrder.checked = false;
            state.gameOrder.correct = 0;
            state.gameOrder.attempts = 0;
            state.gameOrder.feedback = null;
        }
        
        var currentIndex = state.gameOrder.index % state.gameOrder.pool.length;
        var item = state.gameOrder.pool[currentIndex];
        
        if (!state.gameOrder.shuffled) {
            state.gameOrder.shuffled = item.tokens.map(function(t, i) { return { text: t, oi: i }; });
            state.gameOrder.shuffled = shuffleArray(state.gameOrder.shuffled);
        }
        
        var promptEl = createElement('div', 'order-prompt');
        promptEl.textContent = t('Sắp xếp thành câu: ') + item.prompt_vi;
        container.appendChild(promptEl);
        
        var tokensEl = createElement('div', 'order-tokens');
        state.gameOrder.shuffled.forEach(function(tok) {
            var btn = createElement('button', 'order-token');
            btn.dataset.oi = tok.oi;
            btn.textContent = tok.text;
            btn.disabled = state.gameOrder.checked;
            btn.addEventListener('click', function() {
                if (state.gameOrder.checked) return;
                state.gameOrder.selection.push(tok.oi);
                state.gameOrder.shuffled = state.gameOrder.shuffled.filter(function(t) { return t.oi !== tok.oi; });
                renderGamesTab();
            });
            tokensEl.appendChild(btn);
        });
        container.appendChild(tokensEl);
        
        var builtEl = createElement('div', 'order-built');
        state.gameOrder.selection.forEach(function(oi) {
            var tok = item.tokens[oi];
            var btn = createElement('button', 'order-built-token');
            btn.dataset.oi = oi;
            btn.textContent = tok;
            btn.disabled = state.gameOrder.checked;
            btn.addEventListener('click', function() {
                if (state.gameOrder.checked) return;
                state.gameOrder.selection = state.gameOrder.selection.filter(function(x) { return x !== oi; });
                state.gameOrder.shuffled.push({ text: tok, oi: oi });
                renderGamesTab();
            });
            builtEl.appendChild(btn);
        });
        if (state.gameOrder.selection.length === 0) {
            builtEl.appendChild(createElement('span', 'order-built-hint', t('Chạm vào các từ bên dưới để ghép câu')));
        }
        container.appendChild(builtEl);
        
        var actionsEl = createElement('div', 'order-actions');
        
        if (state.gameOrder.checked && state.gameOrder.feedback) {
            var nextBtn = createElement('button', 'btn btn-primary', t('Câu tiếp theo'));
            nextBtn.style.minHeight = '44px';
            nextBtn.addEventListener('click', function() {
                state.gameOrder.index++;
                state.gameOrder.selection = [];
                state.gameOrder.checked = false;
                state.gameOrder.shuffled = null;
                state.gameOrder.feedback = null;
                renderGamesTab();
            });
            actionsEl.appendChild(nextBtn);
        } else {
        var clearBtn = createElement('button', 'btn btn-outline', t('Xóa'));
            clearBtn.style.minHeight = '44px';
            clearBtn.addEventListener('click', function() {
                state.gameOrder.selection = [];
                state.gameOrder.shuffled = item.tokens.map(function(t, i) { return { text: t, oi: i }; });
                state.gameOrder.shuffled = shuffleArray(state.gameOrder.shuffled);
                renderGamesTab();
            });
            actionsEl.appendChild(clearBtn);
            
            var isCorrect = state.gameOrder.selection.length === item.tokens.length;
            var checkBtn = createElement('button', 'btn btn-primary', t('Kiểm tra'));
            checkBtn.style.minHeight = '44px';
            checkBtn.disabled = !isCorrect;
            checkBtn.addEventListener('click', function() {
                state.gameOrder.checked = true;
                state.gameOrder.attempts++;
                
                var correct = true;
                for (var i = 0; i < state.gameOrder.selection.length; i++) {
                    if (state.gameOrder.selection[i] !== i) {
                        correct = false;
                        break;
                    }
                }
                
                if (correct) {
                    state.gameOrder.correct++;
                }
                
                state.gameOrder.feedback = {
                    correct: correct,
                    tokensText: item.tokens.join(' '),
                    romaji: item.romaji,
                    explanation: item.explanation
                };
                renderGamesTab();
            });
            actionsEl.appendChild(checkBtn);
        }
        container.appendChild(actionsEl);
        
        if (state.gameOrder.checked && state.gameOrder.feedback) {
            var feedbackEl = createElement('div', 'order-feedback' + (state.gameOrder.feedback.correct ? ' order-correct' : ''));
            feedbackEl.innerHTML = 
                '<p>' + (state.gameOrder.feedback.correct ? t('✓ Chính xác') : t('✗ Chưa đúng')) + '</p>' +
                '<p>' + t('Câu đúng: ') + state.gameOrder.feedback.tokensText + '</p>' +
                (state.gameOrder.feedback.romaji ? '<p>' + state.gameOrder.feedback.romaji + '</p>' : '') +
                (state.gameOrder.feedback.explanation ? '<p>' + state.gameOrder.feedback.explanation + '</p>' : '');
            container.appendChild(feedbackEl);
        }
    }

    // ===== Initialization =====
    function init() {
        $$('.tab-btn').forEach(function(btn) {
            btn.addEventListener('click', function() {
                switchTab(this.dataset.tab);
            });
        });
        
        document.addEventListener('keydown', handleVocabKey);
        
        if (window.VOCAB_DATA) {
            VOCAB_DATA.forEach(function(v) {
                if (!v.level) v.level = 'N5';
            });
        }
        
        switchTab('home');
        
        createSakura();
    }

    function createSakura() {
        var container = $('.sakura-container');
        if (!container) return;
        
        for (var i = 0; i < 8; i++) {
            var sakura = createElement('div', 'sakura');
            sakura.style.left = Math.random() * 100 + '%';
            sakura.style.animationDelay = Math.random() * 5 + 's';
            sakura.style.animationDuration = (8 + Math.random() * 7) + 's';
            container.appendChild(sakura);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
    
    window.switchTab = switchTab;
    window.rerenderApp = function() {
        switchTab(state.currentTab || 'home');
    };
})();
