(function($) {
    $(document).ready(function($) {

        window.onload = function() {
            document.body.classList.add('ready');
        }

// --- sticky header START ---

        let startScroll = 1;

        $(window).scroll(function(){
            if ($(this).scrollTop() > startScroll) {
                $('.header').addClass('_js-sticky');
            } else {
                $('.header').removeClass('_js-sticky');
            }

        });
// --- sticky header END ---

// --- mobile menu START ---
        let menuBtn = $('.menu-trigger'),
            mobMenu = $('.navbar'),
            mobHeader = $('.header'),
            body = $('body');

        function toggleMobileMenu(){
            menuBtn.toggleClass('_js-active');
            mobMenu.toggleClass('_js-open');
            mobHeader.toggleClass('_js-menu-open');
            body.toggleClass('_js-overflow-hidden');
        }

        menuBtn.on('click', ()=>{
            toggleMobileMenu();
        });

        /* dropdowns in mobile menu START */

        if ($(window).width() < 1200) {

            $('.navbar li').on('click', ()=>{
                toggleMobileMenu();
            });
        }
        /* dropdowns in mobile menu END */
// --- mobile menu END ---

// --- GALLERY FIRST ITEM ON MOBILE START ---
        $('.box').click(function() {
            $(this).siblings().removeClass('box__mobile');
        });

// --- GALLERY FIRST ITEM ON MOBILE END ---

        lightbox.option({
            'resizeDuration': 300,
            'wrapAround': true
        })

// --- VIDEO PLAY ON HOVER START ---
        const videos = document.querySelectorAll('video');

        videos.forEach(video => {
            video.addEventListener('mouseenter', () => {
                video.play();
            });

            video.addEventListener('mouseleave', () => {
                video.pause();
            });
        });

// --- VIDEO PLAY ON HOVER END ---

    });
})(jQuery);