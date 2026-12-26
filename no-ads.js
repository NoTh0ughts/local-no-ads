/**
 * Lampa: запуск видео без рекламы.
 *
 * Lampa не показывает рекламу, если видео - продолжение просмотра:
 * у него стоит continue_play и оно есть в текущем плейлисте.
 * Плагин создаёт это условие только на момент запуска видео,
 * затем возвращает всё как было. Сетевых запросов не делает.
 */
(function () {
    'use strict';

    if (window.no_ads_plugin) return;
    window.no_ads_plugin = true;

    var pending = null;
    var original = Lampa.PlayerPlaylist.get;

    Lampa.PlayerPlaylist.get = function () {
        var list = original.apply(this, arguments);

        if (pending && list.indexOf(pending) === -1) return list.concat([pending]);

        return list;
    };

    Lampa.Player.listener.follow('create', function (e) {
        var data = e.data;

        if (!data) return;

        // Реклама, которую добавляют сами онлайн-плагины
        delete data.vast_url;
        delete data.vast_msg;
        delete data.vast_banner;

        if (data.iptv || data.torrent_hash || data.continue_play) return;

        data.continue_play = true;
        pending = data;

        // Проверка рекламы идёт сразу после этого события, в том же вызове
        setTimeout(function () {
            delete data.continue_play;
            if (pending === data) pending = null;
        }, 0);
    });

    console.log('NoAds', 'plugin started');
})();
