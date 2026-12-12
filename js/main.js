(function ($) {
    "use strict";

    // Spinner
    var spinner = function () {
        setTimeout(function () {
            if ($('#spinner').length > 0) {
                $('#spinner').removeClass('show');
            }
        }, 1);
    };
    spinner(0);
    
    
    // Initiate the wowjs
    new WOW().init();


    // Sticky Navbar
    $(window).scroll(function () {
        if ($(this).scrollTop() > 45) {
            $('.nav-bar').addClass('sticky-top shadow-sm');
        } else {
            $('.nav-bar').removeClass('sticky-top shadow-sm');
        }
    });


    // Hero Header carousel
    $(".header-carousel").owlCarousel({
        items: 1,
        autoplay: true,
        smartSpeed: 2000,
        center: false,
        dots: false,
        loop: true,
        margin: 0,
        nav : true,
        navText : [
            '<i class="bi bi-arrow-left"></i>',
            '<i class="bi bi-arrow-right"></i>'
        ]
    });


    // ProductList carousel
    $(".productList-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 2000,
        dots: false,
        loop: true,
        margin: 25,
        nav : true,
        navText : [
            '<i class="fas fa-chevron-left"></i>',
            '<i class="fas fa-chevron-right"></i>'
        ],
        responsiveClass: true,
        responsive: {
            0:{
                items:1
            },
            576:{
                items:1
            },
            768:{
                items:2
            },
            992:{
                items:2
            },
            1200:{
                items:3
            }
        }
    });

    // Pattasu Auto-Slider Product List Carousel
    $(".pattasu-list-carousel").owlCarousel({
        autoplay: true,
        autoplayTimeout: 2600,
        autoplayHoverPause: true,
        smartSpeed: 900,
        dots: true,
        loop: true,
        margin: 20,
        nav: true,
        navText: [
            '<i class="fas fa-chevron-left"></i>',
            '<i class="fas fa-chevron-right"></i>'
        ],
        responsiveClass: true,
        responsive: {
            0: { items: 1 },
            576: { items: 2 },
            992: { items: 3 },
            1200: { items: 4 }
        }
    });

    // ProductList categories carousel
    $(".productImg-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1500,
        dots: false,
        loop: true,
        items: 1,
        margin: 25,
        nav : true,
        navText : [
            '<i class="bi bi-arrow-left"></i>',
            '<i class="bi bi-arrow-right"></i>'
        ]
    });


    // Single Products carousel
    $(".single-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1500,
        dots: true,
        dotsData: true,
        loop: true,
        items: 1,
        nav : true,
        navText : [
            '<i class="bi bi-arrow-left"></i>',
            '<i class="bi bi-arrow-right"></i>'
        ]
    });


    // ProductList carousel
    $(".related-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1500,
        dots: false,
        loop: true,
        margin: 25,
        nav : true,
        navText : [
            '<i class="fas fa-chevron-left"></i>',
            '<i class="fas fa-chevron-right"></i>'
        ],
        responsiveClass: true,
        responsive: {
            0:{
                items:1
            },
            576:{
                items:1
            },
            768:{
                items:2
            },
            992:{
                items:3
            },
            1200:{
                items:4
            }
        }
    });



    // Product Quantity
    $('.quantity button').on('click', function () {
        var button = $(this);
        var oldValue = button.parent().parent().find('input').val();
        if (button.hasClass('btn-plus')) {
            var newVal = parseFloat(oldValue) + 1;
        } else {
            if (oldValue > 0) {
                var newVal = parseFloat(oldValue) - 1;
            } else {
                newVal = 0;
            }
        }
        button.parent().parent().find('input').val(newVal);
    });


    
   // Back to top button
   $(window).scroll(function () {
    if ($(this).scrollTop() > 300) {
        $('.back-to-top').fadeIn('slow');
    } else {
        $('.back-to-top').fadeOut('slow');
    }
    });
    $('.back-to-top').click(function () {
        var easingMethod = $.easing && $.easing.easeInOutExpo ? 'easeInOutExpo' : 'swing';
        $('html, body').animate({scrollTop: 0}, 1200, easingMethod);
        return false;
    });

    // Dark Mode Only
    document.documentElement.classList.add('dark-theme');
    document.documentElement.setAttribute('data-theme', 'dark');

    // 1. Hero Fireworks & 7. Floating Festival Decorations
    $('.carousel, .page-header').each(function () {
        var $banner = $(this);
        if (!$banner.find('.hero-fireworks').length) {
            $banner.prepend(
                '<div class="hero-fireworks" aria-hidden="true">' +
                    '<span class="hero-fw hfw-1"></span>' +
                    '<span class="hero-fw hfw-2"></span>' +
                    '<span class="hero-fw hfw-3"></span>' +
                    '<span class="hero-fw hfw-4"></span>' +
                    '<span class="hero-fw hfw-5"></span>' +
                '</div>' +
                '<div class="festival-decorations" aria-hidden="true">' +
                    '<i class="fas fa-star festival-float fd-1"></i>' +
                    '<i class="fas fa-fire festival-float fd-2"></i>' +
                    '<i class="fas fa-rocket festival-float fd-3"></i>' +
                    '<i class="fas fa-certificate festival-float fd-4"></i>' +
                '</div>'
            );
        }
    });

    // 2. Full-Page Animated Aurora + Canvas Fireworks & Golden Sparkles (All Pages)
    if (!$('.pattasu-bg-aurora').length) {
        $('body').prepend(
            '<div class="pattasu-bg-aurora" aria-hidden="true">' +
                '<span class="pattasu-aurora-orb orb-1"></span>' +
                '<span class="pattasu-aurora-orb orb-2"></span>' +
                '<span class="pattasu-aurora-orb orb-3"></span>' +
            '</div>' +
            '<canvas id="pattasuBgCanvas" aria-hidden="true"></canvas>'
        );
    }

    (function initPattasuBgCanvas() {
        var canvas = document.getElementById('pattasuBgCanvas');
        if (!canvas || !canvas.getContext) return;
        if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        var ctx = canvas.getContext('2d');
        var w = 0, h = 0;
        var palette = ['#FDE047', '#D946EF', '#EF4444', '#FFFFFF', '#E879F9'];
        var stars = [];
        var sparks = [];

        function resize() {
            w = canvas.width = window.innerWidth;
            h = canvas.height = window.innerHeight;
        }
        resize();
        window.addEventListener('resize', resize);

        var starCount = Math.min(48, Math.max(24, Math.floor(window.innerWidth / 32)));
        for (var i = 0; i < starCount; i++) {
            stars.push({
                x: Math.random() * w,
                y: Math.random() * h,
                r: Math.random() * 1.9 + 0.7,
                vy: -(Math.random() * 0.35 + 0.12),
                vx: (Math.random() - 0.5) * 0.18,
                alpha: Math.random() * 0.6 + 0.25,
                twinkle: Math.random() * 0.03 + 0.01,
                color: i % 3 === 0 ? '#FDE047' : (i % 3 === 1 ? '#E879F9' : '#FFFFFF')
            });
        }

        function spawnBurst() {
            var cx = Math.random() * w * 0.8 + w * 0.1;
            var cy = Math.random() * h * 0.55 + h * 0.08;
            var color = palette[Math.floor(Math.random() * palette.length)];
            var count = 18;
            for (var j = 0; j < count; j++) {
                var angle = (Math.PI * 2 * j) / count + Math.random() * 0.2;
                var speed = Math.random() * 2.1 + 0.8;
                sparks.push({
                    x: cx,
                    y: cy,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed,
                    life: 1,
                    decay: Math.random() * 0.015 + 0.014,
                    r: Math.random() * 2 + 1,
                    color: color
                });
            }
        }

        var frameCount = 0;
        function tick() {
            if (!document.hidden) {
                ctx.clearRect(0, 0, w, h);

                for (var i = 0; i < stars.length; i++) {
                    var s = stars[i];
                    s.x += s.vx;
                    s.y += s.vy;
                    s.alpha += s.twinkle;
                    if (s.alpha > 0.9 || s.alpha < 0.2) s.twinkle *= -1;
                    if (s.y < -10) { s.y = h + 10; s.x = Math.random() * w; }
                    if (s.x < -10) s.x = w + 10;
                    if (s.x > w + 10) s.x = -10;

                    ctx.globalAlpha = Math.max(0.1, Math.min(1, s.alpha));
                    ctx.fillStyle = s.color;
                    ctx.beginPath();
                    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
                    ctx.fill();
                }

                frameCount++;
                if (frameCount % 95 === 0) {
                    spawnBurst();
                }

                for (var k = sparks.length - 1; k >= 0; k--) {
                    var p = sparks[k];
                    p.x += p.vx;
                    p.y += p.vy;
                    p.vy += 0.025;
                    p.vx *= 0.985;
                    p.life -= p.decay;
                    if (p.life <= 0) {
                        sparks.splice(k, 1);
                        continue;
                    }
                    ctx.globalAlpha = p.life * 0.75;
                    ctx.fillStyle = p.color;
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                    ctx.fill();
                }
                ctx.globalAlpha = 1;
            }
            requestAnimationFrame(tick);
        }
        spawnBurst();
        requestAnimationFrame(tick);
    })();

    // 5. Animated Add-to-Cart Button Feedback & Toast
    function showPattasuToast(msg) {
        var $toast = $('#pattasuToast');
        if (!$toast.length) {
            $toast = $('<div id="pattasuToast" class="pattasu-toast" role="status" aria-live="polite"></div>');
            $('body').append($toast);
        }
        $toast.html('<i class="fas fa-fire text-warning me-2"></i>' + msg).addClass('show');
        clearTimeout(window._pattasuToastTimer);
        window._pattasuToastTimer = setTimeout(function () {
            $toast.removeClass('show');
        }, 2200);
    }

    $(document).on('click', '.product-item-add .btn, .btn-add-cart, .pattasu-add-btn', function (e) {
        var $btn = $(this);
        if ($btn.attr('href') === '#!') {
            e.preventDefault();
        }
        var title = $btn.closest('.pattasu-prod-card, .pattasu-list-card').find('.pattasu-prod-title').text().trim() || 'Pattasu Pack';
        if (!$btn.data('orig-html')) {
            $btn.data('orig-html', $btn.html());
        }
        $btn.addClass('added-to-cart').html('<i class="fas fa-check me-1"></i> Added!');
        showPattasuToast('Added <strong>' + title + '</strong> to cart!');
        setTimeout(function () {
            $btn.removeClass('added-to-cart').html($btn.data('orig-html'));
        }, 1200);
    });

    // Wishlist Heart & Quick View Interactions
    $(document).on('click', '.pattasu-wishlist-btn', function () {
        var $btn = $(this);
        $btn.toggleClass('is-liked');
        var title = $btn.closest('.pattasu-prod-card, .pattasu-list-card').find('.pattasu-prod-title').text().trim() || 'Item';
        showPattasuToast($btn.hasClass('is-liked') ? 'Saved <strong>' + title + '</strong> to wishlist!' : 'Removed from wishlist');
    });

    // Quick View Popup Modal (Image & Price Only) - handles all product cards across all pages
    function ensureQuickViewModal() {
        var overlay = document.getElementById('pattasuQuickOverlay');
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.id = 'pattasuQuickOverlay';
            overlay.className = 'pattasu-qv-overlay';
            overlay.setAttribute('role', 'dialog');
            overlay.setAttribute('aria-modal', 'true');
            overlay.setAttribute('aria-label', 'Product Quick View');
            overlay.innerHTML =
                '<div class="pattasu-qv-modal">' +
                    '<button type="button" class="pattasu-qv-close" aria-label="Close popup"><i class="fas fa-times"></i></button>' +
                    '<div class="pattasu-qv-img-box"><img id="pattasuQvImg" src="" alt="Product Image"></div>' +
                    '<div class="pattasu-qv-price-wrap">' +
                        '<span id="pattasuQvPrice" class="pattasu-qv-price"></span>' +
                        '<span id="pattasuQvOld" class="pattasu-qv-old"></span>' +
                    '</div>' +
                '</div>';
            document.body.appendChild(overlay);
        }
        return overlay;
    }

    document.addEventListener('click', function (e) {
        var trigger = e.target.closest('.pattasu-quickview-btn, .product-details a, .products-mini-icon a');
        if (trigger) {
            e.preventDefault();
            e.stopPropagation();
            var card = trigger.closest('.pattasu-prod-card, .pattasu-list-card, .product-item, .products-mini-item');
            if (!card) return;

            var imgEl = card.querySelector('.pattasu-prod-media img, .pattasu-list-img img, .product-item-inner-item img, .products-mini-img img, img');
            var priceEl = card.querySelector('.pattasu-prod-price, span.text-primary.fs-5');
            var oldEl = card.querySelector('.pattasu-prod-old, del');

            var overlay = ensureQuickViewModal();
            var qvImg = document.getElementById('pattasuQvImg');
            var qvPrice = document.getElementById('pattasuQvPrice');
            var qvOld = document.getElementById('pattasuQvOld');

            if (imgEl && qvImg) {
                qvImg.src = imgEl.getAttribute('src') || '';
                qvImg.alt = imgEl.getAttribute('alt') || 'Pattasu Product';
            }
            if (qvPrice) {
                qvPrice.textContent = priceEl ? priceEl.textContent.trim() : '';
            }
            if (qvOld) {
                var oldText = oldEl ? oldEl.textContent.trim() : '';
                qvOld.textContent = oldText;
                qvOld.style.display = oldText ? 'inline' : 'none';
            }
            overlay.classList.add('open');
            return;
        }

        var overlayEl = document.getElementById('pattasuQuickOverlay');
        if (overlayEl && (e.target === overlayEl || e.target.closest('.pattasu-qv-close'))) {
            overlayEl.classList.remove('open');
        }
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            var overlayEl = document.getElementById('pattasuQuickOverlay');
            if (overlayEl) overlayEl.classList.remove('open');
        }
    });

    // Interactive Spotlight Follow on Product Cards
    $(document).on('mousemove', '.pattasu-prod-card', function (e) {
        var rect = this.getBoundingClientRect();
        var x = ((e.clientX - rect.left) / rect.width) * 100;
        var y = ((e.clientY - rect.top) / rect.height) * 100;
        this.style.setProperty('--mx', x.toFixed(1) + '%');
        this.style.setProperty('--my', y.toFixed(1) + '%');
    });

    // 10. Smooth Page Transitions for Internal Links
    $(document).on('click', 'a[href$=".html"]', function (e) {
        var href = $(this).attr('href');
        if (!href || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || $(this).attr('target') === '_blank') {
            return;
        }
        e.preventDefault();
        $('body').addClass('page-transition-out');
        setTimeout(function () {
            window.location.href = href;
        }, 220);
    });


    // Interactive Firework Video Reel Canvas (#pattasuReelCanvas)
    (function initPattasuReelCanvas() {
        var canvas = document.getElementById('pattasuReelCanvas');
        if (!canvas || !canvas.getContext) return;
        var ctx = canvas.getContext('2d');
        var cw = canvas.width = 480;
        var ch = canvas.height = 280;
        var bursts = [];
        var colors = ['#FDE047', '#D946EF', '#EF4444', '#FFFFFF', '#38BDF8'];

        function launch() {
            var x = Math.random() * (cw - 100) + 50;
            var y = Math.random() * (ch * 0.55) + 35;
            var col = colors[Math.floor(Math.random() * colors.length)];
            for (var i = 0; i < 32; i++) {
                var a = (Math.PI * 2 * i) / 32;
                var sp = Math.random() * 3.2 + 1.2;
                bursts.push({
                    x: x, y: y,
                    vx: Math.cos(a) * sp,
                    vy: Math.sin(a) * sp,
                    life: 1,
                    color: col
                });
            }
        }

        var f = 0;
        function draw() {
            if (!document.hidden) {
                ctx.fillStyle = 'rgba(16, 5, 22, 0.24)';
                ctx.fillRect(0, 0, cw, ch);
                f++;
                if (f % 45 === 0) launch();
                for (var i = bursts.length - 1; i >= 0; i--) {
                    var b = bursts[i];
                    b.x += b.vx;
                    b.y += b.vy;
                    b.vy += 0.04;
                    b.life -= 0.018;
                    if (b.life <= 0) {
                        bursts.splice(i, 1);
                        continue;
                    }
                    ctx.globalAlpha = b.life;
                    ctx.fillStyle = b.color;
                    ctx.beginPath();
                    ctx.arc(b.x, b.y, 2.3, 0, Math.PI * 2);
                    ctx.fill();
                }
                ctx.globalAlpha = 1;
            }
            requestAnimationFrame(draw);
        }
        launch();
        requestAnimationFrame(draw);
    })();

})(jQuery);

