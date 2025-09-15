
    function scrollToDiv() {
      event.preventDefault();
      const target = document.getElementById("scrollTarget");
      target.scrollIntoView({ behavior: 'smooth' });
    }




    function menuitemscrool(){
      event.preventDefault();
      const target=document.getElementById("menuscrol");
      target.scrollIntoView({behavior:'smooth'});
    }



function clintfun() {
      event.preventDefault();
      const tar = document.getElementById("clintscroll");
      tar.scrollIntoView({ behavior: 'smooth' });
    }


    function footerfun() {
      event.preventDefault();
      const tar = document.getElementById("footerscroll");
      tar.scrollIntoView({ behavior: 'smooth' });
    }



    // swipper

    const swiper = new Swiper('.swiper', {
      loop: true,
      spaceBetween: 30,
      slidesPerView: 1,
      autoplay: {
        delay: 3000,
        disableOnInteraction: false,
      },
      pagination: {
        el: '.swiper-pagination',
        clickable: true,
      },
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
      },
      breakpoints: {
        768: {
          slidesPerView: 2
        },
        1024: {
          slidesPerView: 3
        }
      }
    });


function hidedivshow(){
  let showbar=document.getElementById('showdiv');
showbar.style.display='block';

}

function hidedivhide(){
  let showbar=document.getElementById('showdiv');
showbar.style.display='none';

}



