
$(document).ready(function(){
	"use strict";

	var window_width 	 = $(window).width(),
	window_height 		 = window.innerHeight,
	header_height 		 = $(".default-header").height(),
	header_height_static = $(".site-header.static").outerHeight(),
	fitscreen 			 = window_height - header_height;

	// Banner Slides Transition
	function initBannerSlides() {
		var slides = $('.banner-slides .slide');
		var currentSlide = 0;
		var slideInterval = 5000; // 5 seconds per slide

		function nextSlide() {
			slides.removeClass('active');
			currentSlide = (currentSlide + 1) % slides.length;
			slides.eq(currentSlide).addClass('active');
		}

		// Start the slideshow
		setInterval(nextSlide, slideInterval);
	}

	// Initialize banner slides
	initBannerSlides();


	$(".fullscreen").css("height", window_height)
	$(".fitscreen").css("height", fitscreen);

   //-------- Active Sticky Js ----------//
  $(".default-header").sticky({topSpacing:0});


     if(document.getElementById("default-select")){
          $('select').niceSelect();
    };

    $('.img-pop-up').magnificPopup({
        type: 'image',
        gallery:{
        enabled:true
        }
    });

    $('.play-btn').magnificPopup({
        type: 'iframe',
        mainClass: 'mfp-fade',
        removalDelay: 160,
        preloader: false,
        fixedContentPos: false
    });
 

    // Select all links with hashes
    $('.navbar-nav a[href*="#"]')
    // Remove links that don't actually link to anything
    .not('[href="#"]')
    .not('[href="#0"]')
    .on('click',function(event) {
    // On-page links
    if (
      location.pathname.replace(/^\//, '') == this.pathname.replace(/^\//, '') 
      && 
      location.hostname == this.hostname
    ) {
      // Figure out element to scroll to
      var target = $(this.hash);
      target = target.length ? target : $('[name=' + this.hash.slice(1) + ']');
      // Does a scroll target exist?
      if (target.length) {
        // Only prevent default if animation is actually gonna happen
        event.preventDefault();
        $('html, body').animate({
          scrollTop: target.offset().top-50
        }, 1000, function() {
          // Callback after animation
          // Must change focus!
          var $target = $(target);
          $target.focus();
          if ($target.is(":focus")) { // Checking if the target was focused
            return false;
          } else {
            $target.attr('tabindex','-1'); // Adding tabindex for elements not focusable
            $target.focus(); // Set focus again
          };
        });
      }
    }
    });

    // Smooth scroll for "Explore Our Experiences" button
    $('.scroll-to-experiences').on('click', function(event) {
      event.preventDefault();
      var target = $('#experiences');
      if (target.length) {
        $('html, body').animate({
          scrollTop: target.offset().top - 80
        }, 1200, 'easeInOutCubic');
      }
    });


    $(document).ready(function() {

    $('html, body').hide();

        if (window.location.hash) {

        setTimeout(function() {

        $('html, body').scrollTop(0).show();

        $('html, body').animate({

        scrollTop: $(window.location.hash).offset().top

        }, 1000)

        }, 0);

        }

        else {

        $('html, body').show();

        }

    });
  


    $(document).ready(function() {
        $('#mc_embed_signup').find('form').ajaxChimp();
    });      

  // Initialize Isotope for filtering
  if(document.getElementById("experiences")){
        var $grid = $(".grid").isotope({
          itemSelector: ".single-portfolio",
          percentPosition: true,
          masonry: {
            columnWidth: ".single-portfolio"
          }
        });

        // Filter items on button click
        $('.filters ul li').click(function(){
          $('.filters ul li').removeClass('active');
          $(this).addClass('active');
          
          var data = $(this).attr('data-filter');
          // For the "all" filter, show only items with the "all" class
          if(data === '.popular') {
            $grid.isotope({
              filter: '.popular'
            });
          } else {
            $grid.isotope({
              filter: data
            });
          }
        });
  };

  // Initialize Owl Carousel for testimonials
  function initTestimonialsCarousel() {
    if(document.getElementById("testimonials")){
      var $carousel = $('.testimonials-carousel');
      
      // Destroy existing carousel if it exists
      if($carousel.hasClass('owl-loaded')) {
        $carousel.trigger('destroy.owl.carousel');
      }
      
      // Initialize new carousel
      $carousel.owlCarousel({
        loop: true,
        margin: 30,
        nav: true,
        dots: true,
        autoplay: true,
        autoplayTimeout: 5000,
        autoplayHoverPause: true,
        navText: ['<i class="fa fa-angle-left"></i>', '<i class="fa fa-angle-right"></i>'],
        responsive: {
          0: {
            items: 1
          },
          768: {
            items: 1
          },
          992: {
            items: 1
          }
        }
      });
    }
  }

  // Initialize carousel with delay to ensure DOM is ready
  setTimeout(initTestimonialsCarousel, 200);
  
  // Reinitialize on window resize
  $(window).on('resize', function() {
    setTimeout(initTestimonialsCarousel, 100);
  });

 });
