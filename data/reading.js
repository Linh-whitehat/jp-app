(function () {
    'use strict';

    var LEVELS = ['N5', 'N4', 'N3', 'N2', 'N1'];
    var data = {
        N5: window.READING_LEVEL_N5 || [],
        N4: window.READING_LEVEL_N4 || [],
        N3: window.READING_LEVEL_N3 || [],
        N2: window.READING_LEVEL_N2 || [],
        N1: window.READING_LEVEL_N1 || []
    };
    var totals = {};

    LEVELS.forEach(function (level) {
        totals[level] = data[level].length;
    });

    window.READING_DATA = {
        levels: LEVELS,
        data: data,
        totals: totals,
        total: LEVELS.reduce(function (sum, level) {
            return sum + totals[level];
        }, 0)
    };
})();
