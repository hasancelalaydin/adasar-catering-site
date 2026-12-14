// Çerez izni ve Meta Pixel
// Pixel yalnızca ziyaretçi çerezleri kabul ederse yüklenir.
(function () {
    var PIXEL_ID = '1530354325819831';
    var STORAGE_KEY = 'cerez_izni';

    function readChoice() {
        try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
    }

    function saveChoice(value) {
        try { localStorage.setItem(STORAGE_KEY, value); } catch (e) {}
    }

    function loadPixel() {
        if (window.fbq) return;
        !function (f, b, e, v, n, t, s) {
            if (f.fbq) return; n = f.fbq = function () {
                n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
            };
            if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0';
            n.queue = []; t = b.createElement(e); t.async = !0;
            t.src = v; s = b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t, s);
        }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
        fbq('init', PIXEL_ID);
        fbq('track', 'PageView');
    }

    function hideBanner() {
        var banner = document.getElementById('cerez-bandi');
        if (banner) banner.remove();
    }

    function showBanner() {
        if (document.getElementById('cerez-bandi')) return;
        var banner = document.createElement('div');
        banner.id = 'cerez-bandi';
        banner.className = 'cookie-banner';
        banner.setAttribute('role', 'dialog');
        banner.setAttribute('aria-label', 'Çerez tercihleri');
        banner.innerHTML =
            '<p class="cookie-banner-text">Reklamlarımızın etkisini ölçmek için Meta (Facebook / Instagram) çerezlerini kullanmak istiyoruz. ' +
            'Kabul ederseniz bu çerezler etkinleşir; reddederseniz site aynı şekilde çalışmaya devam eder. ' +
            '<a href="/cerez-politikasi">Ayrıntılı bilgi</a></p>' +
            '<div class="cookie-banner-actions">' +
            '<button type="button" class="cookie-btn cookie-btn-reject">Reddet</button>' +
            '<button type="button" class="cookie-btn cookie-btn-accept">Kabul Et</button>' +
            '</div>';
        banner.querySelector('.cookie-btn-accept').addEventListener('click', function () {
            saveChoice('kabul');
            hideBanner();
            loadPixel();
        });
        banner.querySelector('.cookie-btn-reject').addEventListener('click', function () {
            var wasLoaded = !!window.fbq;
            saveChoice('red');
            hideBanner();
            // Daha önce kabul edilip pixel yüklendiyse sayfa yenilenerek durdurulur
            if (wasLoaded) location.reload();
        });
        document.body.appendChild(banner);
    }

    // Alt kısımdaki "Çerez Ayarları" bağlantısı tercihi yeniden sorar
    window.cerezAyarlari = function () {
        showBanner();
    };

    // WhatsApp ve telefon tıklamaları reklam raporlarında "iletişim" olarak görünür
    document.addEventListener('click', function (e) {
        var link = e.target.closest && e.target.closest('a[href^="tel:"], a[href*="wa.me"]');
        if (link && window.fbq) fbq('track', 'Contact');
    });

    document.addEventListener('DOMContentLoaded', function () {
        var choice = readChoice();
        if (choice === 'kabul') {
            loadPixel();
        } else if (choice !== 'red') {
            showBanner();
        }
    });
})();
