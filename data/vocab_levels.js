(function () {
    'use strict';

    var LEVELS = ['N5', 'N4', 'N3', 'N2', 'N1'];
    var data = {
        N5: window.VOCAB_DATA || [],
        N4: window.VOCAB_LEVEL_N4 || [],
        N3: window.VOCAB_LEVEL_N3 || [],
        N2: window.VOCAB_LEVEL_N2 || [],
        N1: window.VOCAB_LEVEL_N1 || []
    };
    var themes = {
        N5: (window.VOCAB_DATA && window.VOCAB_DATA.themes) || {},
        N4: window.VOCAB_THEMES_N4 || {},
        N3: window.VOCAB_THEMES_N3 || {},
        N2: window.VOCAB_THEMES_N2 || {},
        N1: window.VOCAB_THEMES_N1 || {}
    };
    var totals = {};

    LEVELS.forEach(function (level) {
        totals[level] = data[level].length;
    });

    window.VOCAB_ALL = {
        levels: LEVELS,
        data: data,
        themes: themes,
        totals: totals,
        total: LEVELS.reduce(function (sum, level) {
            return sum + totals[level];
        }, 0)
    };
})();
