function init3dCards() {
    $('.card-3d').each(function() {
        let height = $(this).height();
        let width = $(this).width();
        let velocity = 0.05;

        let front = $(this).find('.card-3d__front');
        let frontBG = $(this).find('.card-3d__front-bg');
        let back = $(this).find('.card-3d__back');
        let offset = 180;
        let isAnimate = false;

        let getCSS = (event) => {
            let pos = {
                x: -(event.offsetX - (width / 2)),
                y: event.offsetY - (height / 2)
            }

            let brightness = (height - pos.y) / height + 0.25;

            return {
                'front': {
                    'transform': `rotateX(${180 - offset + pos.y * velocity}deg) rotateY(${360 - pos.x * velocity}deg)`,
                    'filter': `drop-shadow(${pos.x * velocity}px ${-pos.y * velocity}px 10px rgba(0, 0, 0, 0.2))`,
                },
                'frontBG' : {
                    'transform': `scale(1.1) translate(${pos.x * velocity}px, ${pos.y * velocity}px)`
                },
                'back': {
                    'transform': `rotateX(${360 - offset - pos.y * velocity}deg) rotateY(${360 - pos.x * velocity}deg)`,
                    'filter': `drop-shadow(${pos.x * velocity}px ${-pos.y * velocity}px 10px rgba(0, 0, 0, 0.2))`,
                }
            }
        }

        let handleMouseMove = (event) => {
            if(isAnimate) {
                return;
            }
            let css = getCSS(event);
            $(front).css(css.front);
            $(frontBG).css(css.frontBG);
            $(back).css(css.back);
        }

        let handleClick = (event) => {
            offset == 180 ? offset = 0 : offset = 180;
            let css = getCSS(event);

            $(front).css({'transition': '.5s', 'pointer-events': 'none'});
            $(frontBG).css({'transition': '.5s', 'pointer-events': 'none'});
            $(back).css({'transition': '.5s', 'pointer-events': 'none'});
            $(front).css(css.front);
            $(frontBG).css(css.frontBG);
            $(back).css(css.back);
            isAnimate = true;

            setTimeout(() => {
                $(front).css({'transition': '0s', 'pointer-events': 'all'});
                $(frontBG).css({'transition': '0s', 'pointer-events': 'all'});
                $(back).css({'transition': '0s', 'pointer-events': 'all'});
                isAnimate = false;
            }, 500)
        }

        $(this).on('mousemove', handleMouseMove);
        $(this).on('click', handleClick);
    });
}

function initTechnologyTabs() {
    let images = $('.technology__img');
    $('.technology__left').on('click', function(event) {
        let parentGroup = $(event.target).parents('.group');
        if(!parentGroup.length) {
            return;
        }
        
        $('.technology__left .active').removeClass('active');
        parentGroup.addClass('active');

        $('.technology__img.active').removeClass('active');
        $(images[parentGroup.data('slide')]).addClass('active');
    })
}

function initPortals() {
    const isMobile = document.documentElement.clientWidth < 768;
    const isTablet = document.documentElement.clientWidth < 1140;

    if(!isMobile) {
        $('[data-pc-portal]').each(function() {
            let target = $(this).data('pc-portal');
            $(target).append($(this));
        })
    }
}

function initBurger() {
    $('.header__burger').on('click', function() {
        $(this).toggleClass('header__burger_active');
    })
}

let oldButtonContent;
function setLoad(button, isLoad) {
    if(isLoad) {
        oldButtonContent = $(button).html();
        $(button).html('<div class="loader"></div>');
    }
    else {
        $(button).html(oldButtonContent);
    }
    
}

function initForms() {
    $('.ajax-form').on('submit', function(event) {
        event.preventDefault();
        let form = $(this);
        let button = form.find('.feedback__btn');
        setLoad(button, true);
        setTimeout(() => {
            setLoad(button, false);
            alert('Заявка успешно отправлена');
        }, 2000);
        return false;
    })
}

document.addEventListener('DOMContentLoaded', (event) => {
    initPortals();
    init3dCards();
    initTechnologyTabs();
    initBurger();
    initForms();
})