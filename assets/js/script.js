$(document).ready(function () {
    $(".phone").mask('+7 (999)-999-99-99');
});

$('.menu>li a').click(function() {
    if (location.pathname.replace(/^\//,'') == this.pathname.replace(/^\//,'')
        && location.hostname == this.hostname) {
        var $target = $(this.hash);
        $target = $target.length && $target
            || $('[name=' + this.hash.slice(1) +']');
        if ($target.length) {
            var targetOffset = $target.offset().top-85;
            $('html,body')
                .animate({scrollTop: targetOffset}, 1000);
            return false;
        }
    }
});


$(document).ready(function () {
    window.onscroll = function () {
        myFunction()
    };

    var nav = document.querySelector("header");
    var header = document.querySelector(".for-fixed");

    var prt = nav.parentElement;

    var sticky = nav.offsetTop+150;

    function myFunction() {
        var wdth = window.innerWidth
        if (wdth < 257) {
            if (window.pageYOffset > sticky) {
                nav.classList.add("sticky");
                prt.classList.add('menu-change');
                header.style.paddingTop = '0';

            } else {
                nav.classList.remove("sticky");
                prt.classList.remove('menu-change');
                header.style.paddingTop = '0';
            }
        } else {
            if (window.pageYOffset > sticky) {
                nav.classList.add("sticky");
                prt.classList.add('menu-change');
                $('body').css({'margin-top': '0'})
            } else {
                nav.classList.remove("sticky");
                prt.classList.remove('menu-change');
                $('body').css({'margin-top': '0'})

            }
        }
    }

});

//  ================ -menu-click-start- ================
$(document).ready(function () {
    var time = 0;
    $('.open-menu').on('click', function () {
        $(this).toggleClass('close-menu');
        if (window.innerHeight < 380) {
        }
        if ($(this).hasClass('close-menu')) {
            $('.menu-cnt').addClass('transition-menu');
            $('.menu-header-mobile').css({'width': '100%', transition: '0.3s'});
            $('body').addClass('body_fix');
        } else {
            $('.menu-cnt').addClass('menu-width');
            $('body').removeClass('body_fix');
            $('.menu-cnt').removeClass('transition-menu');
            time = 0;
        }

    });
    $('.for-mobile-bg').on('click', function () {
        if ($('.open-menu').hasClass('close-menu')) {
            $('.open-menu').removeClass('close-menu')
        }
        $('.menu-cnt').removeClass('transition-menu');
        $('.menu-cnt').css({width: '0%!important'});
        $('body').removeClass('body_fix');
        time = 0;
    })
    $('.sidenav ul li a').on('click', function () {
        if ($('.open-menu').hasClass('close-menu')) {
            $('.open-menu').removeClass('close-menu')
        }
        $('.menu-cnt').removeClass('transition-menu');
        $('.menu-cnt').css({width: '0%!important'});
        $('body').removeClass('body_fix');
        time = 0;
    })
});

//  ================ -menu-click-end- ================

$('.open_modal').on('click', function () {
    var attr = $(this).attr('data-val');
    var modal = $('#' + attr);
    let isCopyText = $(this).attr('data-is-copy-text');
    if (isCopyText) {
        $('.add-text-btn')[0].innerText = $(this)[0].innerText;
    }
    modal.removeClass('out');
    modal.fadeIn();
    var swipermodal3 = new Swiper(".modal-slider-small", {
        spaceBetween: 5,
        slidesPerView: 5,
        freeMode: true,
        watchSlidesProgress: true,
        breakpoints: {
            '1190': {
                slidesPerView: 5,
                slidesPerGroup: 1,
                spaceBetween: 20,
            },
            '993': {
                slidesPerView: 5,
                slidesPerGroup: 1,
                spaceBetween: 10,

            },
            '760': {
                slidesPerView: 4,
                slidesPerGroup: 1,
                spaceBetween: 5,

            },
            '500': {
                slidesPerView: 3,
                slidesPerGroup: 1,
            },
            '320': {
                slidesPerView: 2,
                slidesPerGroup: 1,
            },
        },
        navigation: {
            nextEl: ".gallery-modal-next",
            prevEl: ".gallery-modal-prev",
        },
    });
    var swipermodal2 = new Swiper(".modal-slider-gal", {
        slidesPerView: 1,
        thumbs: {
            swiper: swipermodal3,
        },
        navigation: {
            nextEl: ".gallery-modal-next",
            prevEl: ".gallery-modal-prev",
        },
    });
});

$('.close').on('click', function () {
    var prt = $(this).parents('.modal');
    prt.addClass('out')
    setTimeout(function () {
        prt.fadeOut();
    }, 100);

});

$('.close_this').on('click', function () {
    var prt = $(this).parents('.modal');
    prt.addClass('out');
    setTimeout(function () {
        prt.fadeOut();
    }, 100)

});
$(window).on('click', function (event) {
    $('.modal').each(function () {
        var gtattr = $(this).attr('id');
        var new_mod = $('#' + gtattr);
        var md_cnt = $(new_mod).find('.modal-content');

        if (event.target === $(md_cnt)[0]) {
            setTimeout(function () {
                $(new_mod).addClass('out');
                $(new_mod).fadeOut()

            }, 100)
        }
        if (event.target === this) {
            setTimeout(function () {
                $(new_mod).addClass('out');
                $(new_mod).fadeOut()

            }, 100)

        }
    })
});


var swiper = new Swiper(".sheet-slide", {
    slidesPerView: 1,
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    }
});
