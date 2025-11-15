// ==UserScript==
// @name         GitBook Ctrl+Arrow 導航
// @namespace    https://github.com/wayne-dev/tampermonkey-scripts
// @version      1.2
// @description  按下 Ctrl + → 或 Ctrl + ← 在 GitBook.tw 切換頁面
// @match        https://gitbook.tw/*
// @icon	 https://www.google.com/s2/favicons?sz=64&domain=gitbook.tw
// @updateURL    https://raw.githubusercontent.com/wayne-dev/tampermonkey-scripts/main/gitbook-navigator.user.js
// @downloadURL  https://raw.githubusercontent.com/wayne-dev/tampermonkey-scripts/main/gitbook-navigator.user.js
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    document.addEventListener('keydown', function(e) {
        if (!e.ctrlKey) return;

        const content = document.querySelector('.page__content');
        if (!content) return console.warn('[TM] 找不到 .page__content');

        if (e.key === 'ArrowRight') {
            const next = content.lastElementChild?.lastElementChild;
            next?.click?.();
            console.log('[TM] 下一頁');
            e.preventDefault();
        }

        if (e.key === 'ArrowLeft') {
            const prev = content.lastElementChild?.firstElementChild;
            prev?.click?.();
            console.log('[TM] 上一頁');
            e.preventDefault();
        }
    });
})();
