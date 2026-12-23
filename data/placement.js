(function () {
    'use strict';

    var order = ['N5', 'N4', 'N3', 'N2', 'N1'];
    var sources = {
        N5: window.PLACEMENT_N5 || [],
        N4: window.PLACEMENT_N4 || [],
        N3: window.PLACEMENT_N3 || [],
        N2: window.PLACEMENT_N2 || [],
        N1: window.PLACEMENT_N1 || []
    };

    var data = [];
    order.forEach(function (level) {
        data = data.concat(sources[level]);
    });

    window.PLACEMENT_LEVELS = order;
    window.PLACEMENT_DATA = data;
})();
