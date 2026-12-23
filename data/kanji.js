(function () {
    'use strict';

    var LEVELS = ['N5', 'N4', 'N3', 'N2', 'N1'];
    var source = {
        N5: window.KANJI_LEVEL_N5,
        N4: window.KANJI_LEVEL_N4,
        N3: window.KANJI_LEVEL_N3,
        N2: window.KANJI_LEVEL_N2,
        N1: window.KANJI_LEVEL_N1
    };
    var data = {};
    var totals = {};

    LEVELS.forEach(function (level) {
        data[level] = source[level] || [];
        totals[level] = data[level].length;
    });

    var grandTotal = LEVELS.reduce(function (sum, level) {
        return sum + totals[level];
    }, 0);

    window.KANJI_DATA = {
        levels: LEVELS,
        data: data,
        totals: totals,
        total: grandTotal
    };
})();
