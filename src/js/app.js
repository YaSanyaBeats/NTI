function init3dCards() {
    $('.card-3d').each(function() {
        let height = $(this).height();
        let width = $(this).width();
        let velocity = 0.05;

        let front = $(this).find('.card-3d__front');
        let frontBG = $(this).find('.card-3d__front-bg');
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
            }
        }

        let handleMouseMove = (event) => {
            if(isAnimate) {
                return;
            }
            let css = getCSS(event);
            $(front).css(css.front);
            $(frontBG).css(css.frontBG);
        }

        $(this).on('mousemove', handleMouseMove);
    });
}

function initTechnologyTabs() {
    let images = $('.technology__img');
    let text = $('.technology__right-text');

    function handleTechnologyClick(event) {
        let parentGroup;
        let currentSlide;
        if(event?.target) {
            parentGroup = $(event.target).parents('.group');

            if(!parentGroup.length) {
                return;
            }

            $('.technology__svg .group').attr('filter', 'url(#grayscale)');
            $('.technology__svg .group').attr('transform', 'translate(0,0)');

            $('.technology__left .active').removeClass('active');
            parentGroup.addClass('active');
            parentGroup.attr('filter', '');
            parentGroup.attr('transform', 'translate(0,0)');

            $('.technology__img.active').removeClass('active');
            

            currentSlide = parentGroup.data('slide');
        }
        else {
            currentSlide = 0;
        }
        
        let imageNode = images[currentSlide];
        $(imageNode).addClass('active');
        text.removeClass('technology__right-text_active');
        setTimeout(() => {
            text.html($(imageNode).data('text'));
            text.addClass('technology__right-text_active');
        }, 300)
    }
    $('.technology__left').on('click', handleTechnologyClick);
    handleTechnologyClick();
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