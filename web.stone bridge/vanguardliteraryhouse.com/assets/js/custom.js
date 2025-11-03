$(document).ready(function() {

    $('[href="#"]').attr("href", "javascript:;");

    $('.menu-Bar').click(function() {
        $(this).toggleClass('open');
        $('.menuWrap').toggleClass('open');
        $('body').toggleClass('ovr-hiddn');
    });

    $('.quality-sec-slider').slick({
      dots: false,
      arrows: true,
      infinite: true,
      autoplay: true,
      speed: 300,
      slidesToShow: 5,
      responsive: [
    {
      breakpoint: 767,
      settings: {
        slidesToShow: 1,
      }
    }
  ]
    });

    $('.testi-slider').slick({
      dots: true,
      arrows: false,
      infinite: true,
      speed: 300,
      slidesToShow: 2,

      responsive: [
    {
      breakpoint: 767,
      settings: {
        slidesToShow: 1,
      }
    },

    {
      breakpoint: 1199,
      settings: {
        slidesToShow: 1,
      }
    }
  ]
    });

// service tab slider
    $(".services-slider").slick({
        dots: false,
        arrows: true,
        infinite: true,
        speed: 1000,
        slidesToShow: 6,
        slidesToScroll: 1,
        autoplay: false,
        centerMode: false,
        autoplaySpeed: 1000,
        responsive: [
        {
          breakpoint: 1440,
          settings: {
            slidesToShow: 5
          }
        },
        {
          breakpoint: 1000,
          settings: {
            slidesToShow: 3
          }
        }
    ]
    });
// inner service tab slider
    $(".inner-slider").slick({
        dots: true,
        arrows: false,
        infinite: true,
        speed: 1000,
        slidesToShow: 5,
        slidesToScroll: 1,
        autoplay: false,
        centerMode: false,
        autoplaySpeed: 1000,
        responsive: [
        {
          breakpoint: 1440,
          settings: {
            slidesToShow: 4
          }
        },
        {
          breakpoint: 1000,
          settings: {
            slidesToShow: 3
          }
        },
        {
          breakpoint: 700,
          settings: {
            slidesToShow: 1
          }
        }
    ]
    });    
  
});

$('[data-targetit]').on('click', function(e) {
  $(this).addClass('active');
  $(this).siblings().removeClass('active');
  var target = $(this).data('targetit');
  $('.' + target).siblings('[class^="box-"]').hide();
  $('.' + target).fadeIn();
  $('.price-slider').slick('setPosition');
});



$(".rev.s8_testi").slick("unslick"), $(".close").click(function () {
            $(".modal").hide(), $(".rev-modal").hide()
        }), $(".popup-btn").click(function () {
            $(".modal").show()
        }), $(".btn_2 mYpOpUp").click(function () {
            $(".modal").show()
        }), $(".signUpOpen").click(function () {
            $(".modal").show()
        }), $(".black_friday").click(function () {
            $(".modal").show()
        }), $(".lp-popp").click(function () {
            $(".modal").show()
        }), $(".mYpOpUp").click(function () {
            $(".modal").show()
        }), $(".mYpOpUp22").click(function () {
            $(".rev-modal").show()
        }), $(".timersss").click(function () {
            $(".modal").show()
        }),


$(document).on("click",".popup-btn",function() { 
$('.popupform-main').addClass('active');
// $('body').addClass('o-hidden');
$('.overlay-bg').fadeIn(500);
$('.close-btn').on('click', function(){
$('.popupform-main').removeClass('active');
// $('body').removeClass('o-hidden');
$('.overlay-bg').fadeOut(500);
});
$('.overlay-bg').click(function() {
$('popupform-main').removeClass('active');
// $('body').removeClass('o-hidden');
$('.overlay-bg').fadeOut(500);
});
});

     
     


/* RESPONSIVE JS */
if ($(window).width() < 760) {
 $('.process-box-slider').slick({
      dots: true,
      arrows: false,
      infinite: true,
      speed: 300,
      slidesToShow: 1,
    });

  $('.client-logo-list').slick({
     dots: false,
infinite: true,
autoplay:true,
arrows: false,
autoplaySpeed:0,
speed:8000,
cssEase: 'linear',
Swiping: true,
slidesToShow: 1,
pauseOnHover:false,
slidesToScroll: 1,
    });
}



$('[data-targeti]').on('click', function() {
    $(this).siblings().removeClass('current');
    $(this).addClass('current');
    var target = $(this).data('targeti');
    $('.' + target).siblings('[class*="my-tabs"]').removeClass('current');
    $('.' + target).addClass('current');
    $('.services-slider').slick('setPosition', 0);

});



// review slider
 $('.slider-for').slick({
   slidesToShow: 5,
   slidesToScroll: 1,
   arrows: true,
   dots: false,
   autoplay:true,
   asNavFor: '.slider-nav',
   focusOnSelect: true,
   responsive: [        
        {
          breakpoint: 700,
          settings: {
            slidesToShow: 3
          }
        }
    ]
 });
 $('.slider-nav').slick({
   slidesToShow: 1   ,
   slidesToScroll: 1,
   asNavFor: '.slider-for',
   dots: false,
   arrows: false,
   autoplay:true,
   focusOnSelect: true
 });



 
const navbarMenu = document.getElementById("navbar");
const burgerMenu = document.getElementById("burger");
const overlayMenu = document.querySelector(".overlay");

// Show and Hide Navbar Function
const toggleMenu = () => {
   navbarMenu.classList.toggle("active");
   overlayMenu.classList.toggle("active");
};

// Collapsible Mobile Submenu Function
const collapseSubMenu = () => {
   navbarMenu
      .querySelector(".menu-dropdown.active .submenu")
      .removeAttribute("style");
   navbarMenu.querySelector(".menu-dropdown.active").classList.remove("active");
};

// Toggle Mobile Submenu Function
const toggleSubMenu = (e) => {
   if (e.target.hasAttribute("data-toggle") && window.innerWidth <= 992) {
      e.preventDefault();
      const menuDropdown = e.target.parentElement;

      // If Dropdown is Expanded, then Collapse It
      if (menuDropdown.classList.contains("active")) {
         collapseSubMenu();
      } else {
         // Collapse Existing Expanded Dropdown
         if (navbarMenu.querySelector(".menu-dropdown.active")) {
            collapseSubMenu();
         }

         // Expanded the New Dropdown
         menuDropdown.classList.add("active");
         const subMenu = menuDropdown.querySelector(".submenu");
         subMenu.style.maxHeight = subMenu.scrollHeight + "px";
      }
   }
};

// Fixed Resize Window Function
const resizeWindow = () => {
   if (window.innerWidth > 992) {
      if (navbarMenu.classList.contains("active")) {
         toggleMenu();
      }
      if (navbarMenu.querySelector(".menu-dropdown.active")) {
         collapseSubMenu();
      }
   }
};

// Initialize Event Listeners
burgerMenu.addEventListener("click", toggleMenu);
overlayMenu.addEventListener("click", toggleMenu);
navbarMenu.addEventListener("click", toggleSubMenu);
window.addEventListener("resize", resizeWindow);




if (screen.width < 768) {
    document.getElementById('services-menu').setAttribute('href', "javascript:;");
}
