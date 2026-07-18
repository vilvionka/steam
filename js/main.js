(() => {
  const swiper = new Swiper('.swiper', {
    slidesPerView: '1',
    spaceBetween: 0,
    pagination: {
      el: '.main-pagination',
      clickable: true,
    },
    effect: 'fade',
    fadeEffect: { crossFade: true },
    speed: 600,
    navigation: {
      nextEl: ".main-arrows__right",
      prevEl: ".main-arrows__left",
    },

    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
      pauseOnMouseEnter: true,
    },
    breakpoints: {
      450: {
        spaceBetween: 15,
        slidesPerView: '1',
      },
    },
  });
})();



// catalog pop open
(() => {
  let btnCatalog = document.querySelector('.js-header__catalog-btn');
  let popCatalog = document.querySelector('.js_pop_catalog');


  btnCatalog.addEventListener('click', function () {
    popCatalog.classList.toggle('active');
  })


  document.addEventListener('click', (e) => {
    const btn = e.composedPath().includes(btnCatalog);
    let tab = document.querySelector('.pop_catalog_tab');
    const menuT = e.composedPath().includes(tab);
    let body = document.querySelector('.pop_catalog_body');
    const menuB = e.composedPath().includes(body);
    if (!btn && !menuT && !menuB) {
      popCatalog.classList.remove('active');
    }
  })

})();

// catalog tab
(() => {
  let tabBtn = document.querySelectorAll('.js_pop_catalog_tab_wrap_item');
  let tabBody = document.querySelectorAll('.js_pop_catalog_body_wrap');

  for (let i = 0; i < tabBtn.length; i++) {
    tabBtn[i].addEventListener('click', function () {
      tabBtn.forEach(el => {
        el.classList.remove('active');
      });
      this.classList.add('active');
      tabBody.forEach(el => {
        el.classList.remove('active');
      })
      tabBody[i].classList.add('active');
    })
  }

})();
