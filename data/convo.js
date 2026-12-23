(function () {
    'use strict';

    var topics = [
        { key: 'self', name_jp: '自己紹介', name_vi: 'Giới thiệu bản thân', data: window.CONVO_SELF || [] },
        { key: 'family', name_jp: '家族', name_vi: 'Gia đình', data: window.CONVO_FAMILY || [] },
        { key: 'hobby', name_jp: '趣味', name_vi: 'Sở thích', data: window.CONVO_HOBBY || [] },
        { key: 'shopping', name_jp: '買い物', name_vi: 'Mua sắm', data: window.CONVO_SHOPPING || [] },
        { key: 'food', name_jp: '食べ物', name_vi: 'Ăn uống', data: window.CONVO_FOOD || [] },
        { key: 'daily', name_jp: '毎日の生活', name_vi: 'Sinh hoạt hàng ngày', data: window.CONVO_DAILY || [] }
    ];

    var total = topics.reduce(function (sum, t) {
        return sum + t.data.length;
    }, 0);

    window.CONVO_DATA = {
        topics: topics,
        total: total
    };
})();
