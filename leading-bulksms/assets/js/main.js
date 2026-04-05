"use strict";
document.addEventListener("DOMContentLoaded", function () {

    $(function ($) {

       // pre_loader
       $(".preloader").delay(300).animate({
        "opacity": "0"
    }, 500, function () {
        $(".preloader").css("display", "none");
    });

    // active
    $(window).scroll(function() {
        var windscroll = $(window).scrollTop();
        if (windscroll >= 100) {
            $('.section_part').each(function(i) {
                if ($(this).position().top <= windscroll + 280) {
                    $('.navbar-nav li a.active').removeClass('active');
                    $('.navbar-nav li a').eq(i).addClass('active');
                }
            });
        } else {
            $('.navbar-nav li a.active').removeClass('active');
            $('.navbar-nav li a:first').addClass('active');
        }
    }).scroll();

        // Click to Scroll Top
        var ScrollTop = $(".scrollToTop");
        $('.scrollToTop').on('click', function () {
            $('html, body').animate({
                scrollTop: 0
            }, 600);
            return false;
        });

        // window on scroll function
        $(window).on("scroll", function () {

            // Sticky Header
            var fixed_top = $(".header-menu");
            $(window).on("scroll", function () {
                if ($(window).scrollTop() > 50) {
                    fixed_top.addClass("animated fadeInDown header-fixed");
                }
                else {
                    fixed_top.removeClass("animated fadeInDown header-fixed");
                }
            });

            // Check Scroll 
            if ($(this).scrollTop() < 600) {
                ScrollTop.removeClass("active");
            } else {
                ScrollTop.addClass("active");
            }

            // Odometer Init 
            let windowHeight = $(window).height();
            $('.odometer').children().each(function () {
                if ($(this).isInViewport({ "tolerance": windowHeight, "toleranceForLast": windowHeight, "debug": false })) {
                    var section = $(this).closest(".counters");
                    section.find(".odometer").each(function () {
                        $(this).html($(this).attr("data-odometer-final"));
                    });
                }
            });

            // circle img rotation
            var images = document.querySelectorAll(".circle-area img");
            images.forEach(function (image) {
                var rotation = window.scrollY / 4;
                image.style.transform = "rotate(" + rotation + "deg)";
            });

        });

        // mobile menubar
        const mobileSize = window.matchMedia("(max-width: 991px)");
        function handleMediaScreen(e) {
            if (e.matches) {
                $(".navbar-nav .sub").addClass("dropdown-menu");

                $(".navbar-nav .dropdown-menu").parent("li").on('click', function (e) {
                    if (e.target.className !== "dropdown-item") {
                        $(this).find(">.dropdown-menu").toggle(300);
                        e.stopPropagation();
                    }
                });
            } else {
                $(".navbar-nav .dropdown-menu").parent("li").off("click");
                $("sub-dropdown").off("click");

                $(".navbar-nav .dropdown-menu").show();
                $(".navbar-nav .dropdown").addClass("show-dropdown");
                $(".navbar-nav .sub").addClass("sub-menu");
                $(".navbar-nav .sub").removeClass("dropdown-menu");
            }
        }
        handleMediaScreen(mobileSize);
        mobileSize.addEventListener("change", handleMediaScreen);

        // Navbar Custom Menu Button 
        $('.navbar-toggler').on('click', function () {
            $(this).toggleClass('open');
        });

        // Box Style 
        const targetBtn = document.querySelectorAll('.box-style')
        if (targetBtn) {
            targetBtn.forEach((element) => {
                element.addEventListener('mousemove', (e) => {
                    const x = e.offsetX + 'px';
                    const y = e.offsetY + 'px';
                    element.style.setProperty('--x', x);
                    element.style.setProperty('--y', y);
                })
            })
        }


    // cmn-btn effect
    $(function () {
        $('.cmn-btn')
            .on('mousemove', function (e) {
                var parentOffset = $(this).offset(),
                    relX = e.pageX - parentOffset.left,
                    relY = e.pageY - parentOffset.top;
                $(this).css({ '--top': relY + 'px', '--left': relX + 'px' });
            });
    });
    $(function () {
        $('.btn_box')
            .on('mousemove', function (e) {
                var parentOffset = $(this).offset(),
                    relX = e.pageX - parentOffset.left,
                    relY = e.pageY - parentOffset.top;
                $(this).css({ '--top': relY + 'px', '--left': relX + 'px' });
            });
    });


        // Circle Text
        const text = document.querySelector(".circle-text p");
        function applyCircleText(textElement, rotationStep) {
            if (textElement) {
                textElement.innerHTML = textElement.innerText.split('').map(
                    (char, i) =>
                        `<span style="transform:rotate(${i * rotationStep}deg)">${char}</span>`
                ).join('');
            }
        }
        const totalCharacters = 30; // Replace with the actual number of characters
        const rotationStep = 360 / totalCharacters;
        applyCircleText(text, rotationStep);

        // Password Show Hide
        $('.password-eye-icon').on('click', function () {
            var passwordInput = $($(this).siblings(".input-pass input"));
            
            if (passwordInput.attr("type") == "password") {
                passwordInput.attr("type", "text");
            } else {
                passwordInput.attr("type", "password");
            }
            $(this).toggleClass('visible');
        });

        // progress bar
        $('.progress-done').each(function () {
            var $progress = $(this);
            var donePercentage = $progress.data('done') + '%';
            $progress.css('width', donePercentage);
            $progress.css('opacity', 1);
        });

        // sidebar-toggler
        $('.sidebar_toggler_btn').on('click', function (event) {
            var $sidebarSection = $(this).closest('.sidebar-section');
            $sidebarSection.css('position', 'relative');
            $sidebarSection.find('.sidebar-xxl-section, .sidebar-xl-section, .sidebar-lg-section, .sidebar-md-section').toggleClass('show');
            event.stopPropagation();
        });
        $(document).on('click', function (event) {
            if (!$(event.target).closest('.sidebar_toggler_btn, .sidebar-xxl-section, .sidebar-xl-section, .sidebar-lg-section, .sidebar-md-section').length) {
                $('.sidebar-xxl-section, .sidebar-xl-section, .sidebar-lg-section, .sidebar-md-section').removeClass('show');
            }
        });

        // comments-area
        $('.reply-btn').on('click', function () {
            $(this).closest(".author__content").find(".reply-form").slideToggle();
        });

        // fill strok text 
        $('.fill-stroke-text').on('mouseenter mouseleave', function () {
            $(this).toggleClass('dataContent');
            const strokeData = $('.fill-stroke-text.dataContent')[0].innerText;
            $(this).attr('data-content', strokeData);
        });

        // Current Year
        $(".currentYear").text(new Date().getFullYear());

        // Custom Tabs
        $(".tablinks .nav-links").each(function () {
            var targetTab = $(this).closest(".singletab");
            targetTab.find(".tablinks .nav-links").each(function () {
                var navBtn = targetTab.find(".tablinks .nav-links");
                navBtn.click(function () {
                    navBtn.removeClass('active');
                    $(this).addClass('active');
                    var indexNum = $(this).closest("li").index();
                    var tabcontent = targetTab.find(".tabcontents .tabitem");
                    $(tabcontent).removeClass('active');
                    $(tabcontent).eq(indexNum).addClass('active');
                });
            });
        });

        // tabLinks add active 
        $('.tabLinks .nav-links').on('mouseenter', function () {
            $(this).addClass('active');
            $('.tabLinks .nav-links').not(this).removeClass('active');
        }
        );

        // custom Accordion
        $('.accordion-single .accordion_header').on('click', function () {
            if ($(this).closest(".accordion-single").hasClass("active")) {
                $(this).closest(".accordion-single").removeClass("active");
                $(this).next(".accordion_content").slideUp();
            } else {
                $(".accordion-single").removeClass("active");
                $(this).closest(".accordion-single").addClass("active");
                $(".accordion_content").not($(this).next(".accordion_content")).slideUp();
                $(this).next(".accordion_content").slideToggle();
            }
        });

        // Navbar Active Class Only for HTML
        var curUrl = $(location).attr('href');
        var terSegments = curUrl.split("https://softivuspro.com/");
        var desired_segment = terSegments[terSegments.length - 1];
        var removeGarbage = desired_segment.split(".html")[0] + ".html";
        var checkLink = $('.navbar-nav a[href="' + removeGarbage + '"]');
        var targetClass = checkLink.addClass('active');
        targetClass.parents(".sub-dropdown").find("button").first().addClass('active');
        targetClass.parents(".show-dropdown").find("button").first().addClass('active');

    });

});




