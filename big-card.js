/**
 * Lampa: большая карточка фильма.
 *
 * Фон на весь экран, крупное название, описание и кнопки внизу слева.
 * Плагин только добавляет стили: шаблон карточки и кнопки не меняются.
 * Сетевых запросов не делает.
 */
(function () {
    'use strict';

    if (window.big_card_plugin) return;
    window.big_card_plugin = true;

    var css = [
        // Фон: на всю ширину, плавно затухает слева и снизу
        '.full-start__background{',
        '  left:0;',
        '  -webkit-mask-image:linear-gradient(to right,rgba(0,0,0,.3) 0%,#000 60%),linear-gradient(to bottom,#000 45%,transparent 100%);',
        '  -webkit-mask-size:100% 100%;',
        '  -webkit-mask-repeat:no-repeat;',
        '  -webkit-mask-composite:source-in;',
        '  mask-image:linear-gradient(to right,rgba(0,0,0,.3) 0%,#000 60%),linear-gradient(to bottom,#000 45%,transparent 100%);',
        '  mask-size:100% 100%;',
        '  mask-repeat:no-repeat;',
        '  mask-composite:intersect;',
        '}',
        '.full-start__background.loaded:not(.dim){opacity:.9}',

        // Постер не нужен: вместо него большой фон
        '.full-start-new__left{display:none}',

        // Содержимое прижато к низу, под ним остаётся видно начало описания
        '.full-start-new__body{min-height:74vh;-webkit-align-items:flex-end;align-items:flex-end}',
        '.full-start-new__right{padding-left:0;max-width:75%}',

        // Текст читается и на светлых кадрах
        // Длинное название переносится на вторую строку
        '.full-start-new__title{-webkit-line-clamp:2;line-clamp:2;line-height:1.15;margin-bottom:.15em;text-shadow:0 .03em .15em rgba(0,0,0,.6)}',
        '.full-start-new__head,.full-start-new__tagline,.full-start-new__details,.full-start-new__rate-line{text-shadow:0 .05em .3em rgba(0,0,0,.8)}'
    ].join('\n');

    function start() {
        if (!Lampa.Platform.screen('tv')) return;

        var style = document.createElement('style');

        style.id = 'big-card-style';
        style.textContent = css;

        document.head.appendChild(style);

        console.log('BigCard', 'plugin started');
    }

    if (window.appready) start();
    else {
        Lampa.Listener.follow('app', function (e) {
            if (e.type === 'ready') start();
        });
    }
})();
