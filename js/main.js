document.addEventListener("DOMContentLoaded", function () {
    const images = document.querySelectorAll(".block-20");

    images.forEach((img) => {
      const imageUrl = img.style.backgroundImage.slice(5, -2); // Ambil URL dari style
      compressImage(imageUrl, 0.7, 200 * 1024).then((compressedUrl) => {
        img.style.backgroundImage = `url('${compressedUrl}')`;
      });
    });
  });


  function compressImage(imageUrl, quality, maxSize) {
    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = "Anonymous"; 
      img.src = imageUrl;

      img.onload = function () {
        const canvas = document.createElement("canvas");
        let width = img.width;
        let height = img.height;

        const maxDimension = 800; // Maksimal ukuran panjang/lebar

        if (width > maxDimension || height > maxDimension) {
          if (width > height) {
            height *= maxDimension / width;
            width = maxDimension;
          } else {
            width *= maxDimension / height;
            height = maxDimension;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);

        function tryCompress(q) {
          return new Promise((resolve) => {
            canvas.toBlob((blob) => {
              if (blob.size <= maxSize || q <= 0.1) {
                resolve(URL.createObjectURL(blob));
              } else {
                resolve(tryCompress(q - 0.1));
              }
            }, "image/jpeg", q);
          });
        }

        tryCompress(quality).then(resolve);
      };
    });
  }
(function($) {
	$(".carousel-properties").owlCarousel({
		loop: true,             // Loop agar slider terus berjalan
		margin: 30,             // Jarak antar item
		nav: true,              // Tombol navigasi
		dots: true,             // Menampilkan dots navigasi
		autoplay: true,         // Auto slide aktif
		autoplayTimeout: 2000,  // Waktu antar slide (3 detik)
		autoplayHoverPause: true, // Pause saat hover
		responsive:{
			0:{ items: 1 },
			768:{ items: 2 },
			1000:{ items: 3 }
		}
	});

	$(".carousel-testimony").owlCarousel({
		loop: true,            // Looping slide terus-menerus
		margin: 30,            // Jarak antar item
		nav: false,            // Sembunyikan navigasi manual
		dots: true,            // Tampilkan indikator titik
		autoplay: true,        // Aktifkan auto-play
		autoplayTimeout: 2000, // Delay antar slide (3 detik)
		autoplayHoverPause: true, // Pause jika mouse di atas
		responsive: {
			0: { items: 1 },   // 1 item di layar kecil
			768: { items: 2 }, // 2 item di tablet
			1024: { items: 3 } // 3 item di desktop
		}
	});

	const lightbox = GLightbox({
		selector: '.glightbox',
		descPosition: 'left', // Menempatkan deskripsi di kiri
		width:'80%',
		height:'auto',
	});

	AOS.init({
        duration: 1000, // Durasi animasi dalam ms
        once: true, // Animasi hanya berjalan sekali saat scroll
    });
	

	"use strict";


	$(window).stellar({
    responsive: true,
    parallaxBackgrounds: true,
    parallaxElements: true,
    horizontalScrolling: false,
    hideDistantElements: false,
    scrollProperty: 'scroll'
  });


	var fullHeight = function() {

		$('.js-fullheight').css('height', $(window).height());
		$(window).resize(function(){
			$('.js-fullheight').css('height', $(window).height());
		});

	};
	fullHeight();

	// loader
	var loader = function() {
		setTimeout(function() { 
			if($('#ftco-loader').length > 0) {
				$('#ftco-loader').removeClass('show');
			}
		}, 1);
	};
	loader();

	// Scrollax
   $.Scrollax();

	var carousel = function() {
		$('.carousel-testimony').owlCarousel({
			center: true,
			loop: true,
			items:1,
			margin: 30,
			stagePadding: 0,
			nav: false,
			navText: ['<span class="ion-ios-arrow-back">', '<span class="ion-ios-arrow-forward">'],
			responsive:{
				0:{
					items: 1
				},
				600:{
					items: 2
				},
				1000:{
					items: 3
				}
			}
		});
		$('.carousel-properties').owlCarousel({
			center: true,
			loop: true,
			items:1,
			margin: 30,
			stagePadding: 0,
			nav: false,
			navText: ['<span class="ion-ios-arrow-back">', '<span class="ion-ios-arrow-forward">'],
			responsive:{
				0:{
					items: 1
				},
				600:{
					items: 2
				},
				1000:{
					items: 3
				}
			}
		});

	};
	carousel();

	$('nav .dropdown').hover(function(){
		var $this = $(this);
		// 	 timer;
		// clearTimeout(timer);
		$this.addClass('show');
		$this.find('> a').attr('aria-expanded', true);
		// $this.find('.dropdown-menu').addClass('animated-fast fadeInUp show');
		$this.find('.dropdown-menu').addClass('show');
	}, function(){
		var $this = $(this);
			// timer;
		// timer = setTimeout(function(){
			$this.removeClass('show');
			$this.find('> a').attr('aria-expanded', false);
			// $this.find('.dropdown-menu').removeClass('animated-fast fadeInUp show');
			$this.find('.dropdown-menu').removeClass('show');
		// }, 100);
	});


	$('#dropdown04').on('show.bs.dropdown', function () {
	  console.log('show');
	});

	// scroll
	var scrollWindow = function() {
		$(window).scroll(function(){
			var $w = $(this),
					st = $w.scrollTop(),
					navbar = $('.ftco_navbar'),
					sd = $('.js-scroll-wrap');

			if (st > 150) {
				if ( !navbar.hasClass('scrolled') ) {
					navbar.addClass('scrolled');	
				}
			} 
			if (st < 150) {
				if ( navbar.hasClass('scrolled') ) {
					navbar.removeClass('scrolled sleep');
				}
			} 
			if ( st > 350 ) {
				if ( !navbar.hasClass('awake') ) {
					navbar.addClass('awake');	
				}
				
				if(sd.length > 0) {
					sd.addClass('sleep');
				}
			}
			if ( st < 350 ) {
				if ( navbar.hasClass('awake') ) {
					navbar.removeClass('awake');
					navbar.addClass('sleep');
				}
				if(sd.length > 0) {
					sd.removeClass('sleep');
				}
			}
		});
	};
	scrollWindow();


	var counter = function() {
		
		$('#section-counter, .hero-wrap, .ftco-counter').waypoint( function( direction ) {

			if( direction === 'down' && !$(this.element).hasClass('ftco-animated') ) {

				var comma_separator_number_step = $.animateNumber.numberStepFactories.separator(',')
				$('.number').each(function(){
					var $this = $(this),
						num = $this.data('number');
						console.log(num);
					$this.animateNumber(
					  {
					    number: num,
					    numberStep: comma_separator_number_step
					  }, 7000
					);
				});
				
			}

		} , { offset: '95%' } );

	}
	counter();


	var contentWayPoint = function() {
		var i = 0;
		$('.ftco-animate').waypoint( function( direction ) {

			if( direction === 'down' && !$(this.element).hasClass('ftco-animated') ) {
				
				i++;

				$(this.element).addClass('item-animate');
				setTimeout(function(){

					$('body .ftco-animate.item-animate').each(function(k){
						var el = $(this);
						setTimeout( function () {
							var effect = el.data('animate-effect');
							if ( effect === 'fadeIn') {
								el.addClass('fadeIn ftco-animated');
							} else if ( effect === 'fadeInLeft') {
								el.addClass('fadeInLeft ftco-animated');
							} else if ( effect === 'fadeInRight') {
								el.addClass('fadeInRight ftco-animated');
							} else {
								el.addClass('fadeInUp ftco-animated');
							}
							el.removeClass('item-animate');
						},  k * 50, 'easeInOutExpo' );
					});
					
				}, 100);
				
			}

		} , { offset: '95%' } );
	};
	contentWayPoint();


	// magnific popup
	$('.image-popup').magnificPopup({
    type: 'image',
    closeOnContentClick: true,
    closeBtnInside: false,
    fixedContentPos: true,
    mainClass: 'mfp-no-margins mfp-with-zoom', // class to remove default margin from left and right side
     gallery: {
      enabled: true,
      navigateByImgClick: true,
      preload: [0,1] // Will preload 0 - before current, and 1 after the current image
    },
    image: {
      verticalFit: true
    },
    zoom: {
      enabled: true,
      duration: 300 // don't foget to change the duration also in CSS
    }
  });

  $('.popup-youtube, .popup-vimeo, .popup-gmaps').magnificPopup({
    disableOn: 700,
    type: 'iframe',
    mainClass: 'mfp-fade',
    removalDelay: 160,
    preloader: false,

    fixedContentPos: false
  });

  const faqs = [
    { question: "What amenities are available in the villa?", answer: "Our villa offers a private pool, fully equipped kitchen, WiFi, air conditioning, and daily housekeeping service." },
    { question: "What is the maximum guest capacity?", answer: "The villa can accommodate up to 5 guests comfortably." },
    { question: "Does the villa have a private swimming pool?", answer: "Yes, the villa features a private pool exclusively for guests." },
    { question: "How can I make a reservation?", answer: "You can book directly through our website or contact us via WhatsApp for assistance." },
    { question: "Can I cancel or modify my booking?", answer: "Yes, cancellations and modifications are allowed, but terms may vary. Please check our cancellation policy." },
    { question: "How do I get the villa keys?", answer: "Our staff will meet you upon arrival to hand over the keys and show you around." },
    { question: "Is parking available for guests?", answer: "Yes, free parking is available for our guests." },
    { question: "Is the villa accessible by public transportation?", answer: "Yes, taxis and ride-sharing services are available in the area." },
    { question: "Can I host a party at the villa?", answer: "Parties are allowed. Please inform us in advance for special arrangements." }
  ];
  
  const itemsPerPage = 4;
  let currentPage = 1;

  function displayFAQs() {
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const paginatedItems = faqs.slice(start, end);
    
    const faqContainer = document.getElementById("faq-container");
    const existingFaqs = document.querySelectorAll(".faq-slide");
    
    existingFaqs.forEach((faq) => {
      faq.classList.add("hide");
      setTimeout(() => faq.remove(), 500);
    });

    setTimeout(() => {
      faqContainer.innerHTML = "";
      paginatedItems.forEach((faq, index) => {
        const faqCard = document.createElement("div");
        faqCard.className = "card faq-slide";
        faqCard.innerHTML = `
          <div class="card-header" id="heading${start + index}">
            <h5 class="mb-0">
              <button class="btn-faq collapsed" data-toggle="collapse" data-target="#collapse${start + index}" aria-expanded="false" aria-controls="collapse${start + index}">
                ${faq.question}
              </button>
            </h5>
          </div>
          <div id="collapse${start + index}" class="collapse" aria-labelledby="heading${start + index}" data-parent="#faq-container">
            <div class="card-body">${faq.answer}</div>
          </div>`;
        faqContainer.appendChild(faqCard);

        setTimeout(() => {
          faqCard.classList.add("show");
        }, index * 200);
      });
    }, 500);
  }

  function setupPagination() {
    const pageCount = Math.ceil(faqs.length / itemsPerPage);
    const pagination = document.getElementById("pagination");
    pagination.innerHTML = "";

    for (let i = 1; i <= pageCount; i++) {
      const pageItem = document.createElement("li");
      pageItem.className = `page-item ${i === currentPage ? "active" : ""}`;
      pageItem.innerHTML = `<a class="page-link" href="#">${i}</a>`;
      pageItem.addEventListener("click", function(event) {
        event.preventDefault();
        currentPage = i;
        displayFAQs();
        setupPagination();
      });
      pagination.appendChild(pageItem);
    }
  }

  displayFAQs();
  setupPagination();


})(jQuery);

