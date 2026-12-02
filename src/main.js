import './style.css'
import 'lenis/dist/lenis.css'
import './overrides.css'
import './mobile.css'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const dishes = [
  ['Antipasti', 'antipasti', [
    ['bruschetta.jpg', 'BRUSCHETTA CLASSICA', '€6.50', 'Grilled bread topped with marinated tomatoes, garlic, basil, and extra virgin olive oil.'],
    ['burrata.jpg', 'BURRATA E PROSCIUTTO', '€9.50', 'Creamy burrata served with thinly sliced prosciutto di Parma, aged parmesan flakes, and olive oil.'],
    ['carpaccio.jpg', 'CARPACCIO DI MANZO', '€11.00', 'Thinly sliced raw beef with tender arugula, aged parmesan shavings, lemon, and olive oil.'],
  ]],
  ['Primi Piatti', 'primi-piatti', [
    ['carbonara.jpg', 'SPAGHETTI ALLA CARBONARA', '€12.00', 'Spaghetti with crispy guanciale, egg yolk, pecorino romano, freshly ground black pepper.'],
    ['ragu.jpg', 'TAGLIATELLE AL RAGÙ', '€13.50', 'Fresh tagliatelle pasta with slow cooked beef and tomato ragù, traditional Italian recipe.'],
    ['risotto.jpg', 'RISOTTO AI FUNGHI PORCINI', '€14.00', 'Creamy risotto with porcini mushrooms and parmesan cheese, rich and comforting.'],
    ['arrabbiata.jpg', 'PENNE ALL’ARRABBIATA', '€11.00', 'Penne pasta with spicy tomato sauce, garlic, and chili flakes.'],
  ]],
  ['Secondi Piatti', 'secondi-piatti', [
    ['saltimbocca.jpg', 'SALTIMBOCCA ALLA ROMANA', '€18.50', 'Veal medallions with prosciutto and sage in white wine sauce.'],
    ['chicken.jpg', 'POLLO ALLA GRIGLIA', '€16.00', 'Grilled chicken breast with rosemary potatoes and seasonal vegetables, simply prepared.'],
    ['branzino.jpg', 'FILETTO DI BRANZINO', '€19.50', 'Pan seared sea bass filet with lemon, olive oil, and fresh herbs, light and flavorful.'],
  ]],
  ['Contorni', 'contorni', [
    ['potatoes.jpg', 'PATATE AL ROSMARINO', '€4.50', 'Oven roasted potatoes with rosemary and olive oil.'],
    ['vegetables.jpg', 'VERDURE GRIGLIATE', '€5.00', 'Grilled seasonal vegetables.'],
  ]],
  ['Dolci', 'dolci', [
    ['tiramisu.jpg', 'TIRAMISU', '€6.50', 'Classic Italian dessert with mascarpone cream, coffee, and cocoa, rich and creamy.'],
    ['pannacotta.jpg', 'PANNA COTTA ALLA VANIGLIA', '€6.00', 'Vanilla panna cotta served with berry coulis.'],
  ]],
  ['Bevande', 'bevande', [
    ['espresso.jpg', 'ESPRESSO ITALIANO', '€2.00', 'Rich, bold Italian espresso with a smooth crema'],
    ['water.jpg', 'ACQUA NATURALE / FRIZZANTE', '€2.50', 'Still or sparkling mineral water, served chilled'],
    ['wine.jpg', 'HOUSE RED OR WHITE WINE (0.2L)', '€5.00', 'Carefully selected house wine, red or white'],
  ]],
]

const icon = '<span class="mark">♨</span>'
const nav = () => `<header class="site-header"><a class="brand" href="/">${icon}<img src="/assets/logo.svg" alt="Ristorante"></a><nav><a href="/#about-us">ABOUT US</a><a href="/#reservation">RESERVATION</a><a href="/contact-us">CONTACT</a><a href="https://maps.google.com" target="_blank">LOCATION</a></nav><button class="menu-toggle" aria-label="Open menu" aria-expanded="false"><i></i><i></i></button></header>`
const divider = () => '<span class="ornament"><i></i>♧<i></i></span>'

function menuMarkup() {
  return `<div class="menu-motion-zone"><section class="menu-wrap" id="menu"><div class="menu-title"><h2>OUR MENU</h2></div><div class="category-tabs">${dishes.map(([name, id]) => `<a href="#${id}">${name}</a>`).join('')}</div><div class="menu-groups">${dishes.map(([name, id, rows]) => `<article class="menu-group" id="${id}"><h3>${divider()}<b>${name.toUpperCase()}</b>${divider()}</h3><div class="dish-list">${rows.map(([image, title, price, desc]) => `<div class="dish"><img src="/assets/${image}" alt="${title}" width="128" height="76" decoding="async"><div class="dish-copy"><div class="dish-top"><strong>${title}</strong><span></span><b>${price}</b></div><p>${desc}</p></div></div>`).join('')}</div></article>`).join('')}</div></section></div>`
}

function reservation() {
  return `<section class="reservation" id="reservation"><div class="reservation-bg"></div><div class="reservation-panel"><div class="reservation-copy"><h2>RESERVE A TABLE</h2><p>Book your table in advance and enjoy authentic Italian cuisine in a relaxed, welcoming atmosphere.</p></div><form class="booking"><h3>Make a Reservation</h3><div class="booking-row"><label><span>Date</span><input aria-label="Reservation date" type="date" value="2026-12-01" required></label><label><span>Time</span><select aria-label="Reservation time"><option>7:00 PM</option><option>7:30 PM</option><option>8:00 PM</option><option>8:30 PM</option></select></label><label><span>Guests</span><select aria-label="Number of guests"><option>2 people</option><option>3 people</option><option>4 people</option></select></label></div><button>Find a Table</button></form></div></section>`
}

function footer() { return `<footer class="site-footer"><a class="footer-brand" href="/"><img src="/assets/logo.svg" alt="Ristorante"></a><div class="footer-details"><address><span>Visit us</span>Via del Corso 24<br>00186 Roma, Italy</address><div><span>Opening hours</span>Mon–Sun · 12:00–23:00</div><div><span>Reservations</span><a href="tel:+390612345678">+39 06 1234 5678</a></div></div><div class="socials"><a href="#" aria-label="Facebook">f</a><a href="#" aria-label="Instagram">◎</a><a href="#" aria-label="TikTok">♪</a></div></footer>` }

function home() {
  return `${nav()}<main><section class="hero"><img class="hero-paper" src="/assets/hero-background.jpg" alt="" fetchpriority="high" decoding="async"><img class="hero-left" src="/assets/hero-right.png" alt="" decoding="async"><img class="hero-right" src="/assets/hero-left.png" alt="" decoding="async"><div class="hero-copy reveal"><p class="eyebrow">ITALIAN RESTAURANT</p><h1>TRADITION ON<br>EVERY PLATE</h1><p class="intro">Authentic Italian dishes prepared with care, tradition, and a passion for simple, honest flavors.</p><p class="rating">★ <b>4.8</b> <span>average rating on Tripadvisor</span></p></div></section>${menuMarkup()}<section class="about" id="about-us"><img src="/assets/about.jpg" alt="Dinner with a view over the historic city." loading="lazy" decoding="async"><div class="about-card reveal"><p class="eyebrow">ABOUT US</p><h2>TRADITION SINCE 1992</h2><p>Inspired by generations of Italian cooking, we celebrate classic flavors and a welcoming dining experience. Located at the heart of the city, we’re a favorite stop for locals and travelers alike.</p></div></section><section class="perks"><div><i>♨</i>Traditional Italian recipes<br>cooked using classic methods</div><div><i>♡</i>Loved by locals and travelers<br>from around the world wide</div><div><i>⌖</i>Located in the heart of the<br>historic city center area…</div></section><section class="reviews"><p class="rating">★ <b>4.8</b> <span>average rating on Tripadvisor</span></p><div class="review-grid"><article class="review tilt-left"><p>We found this place while visiting the city and came back twice. The pasta was excellent, and the atmosphere felt warm and welcoming.</p><strong>★★★★★</strong><small><img src="/assets/anna.jpg" alt="" width="42" height="42" loading="lazy" decoding="async"> Anna M.</small></article><article class="review tilt-right"><p>Great Italian food with generous portions and friendly service. Perfect stop after a day of sightseeing. Highly recommended.</p><strong>★★★★★</strong><small><img src="/assets/marco.jpg" alt="" width="42" height="42" loading="lazy" decoding="async"> Marco R.</small></article></div></section>${reservation()}</main>${footer()}<a class="float-book" href="#reservation">RESERVE A TABLE</a>`
}

function contact() {
  return `${nav()}<main class="contact-page"><section class="contact-card reveal"><h1>${divider()}CONTACT US${divider()}</h1><p>Have a question or planning a visit? Get in touch and our team will be happy to assist you promptly.</p><form class="contact-form"><label>Name<input placeholder="Enter your name" required></label><label>Email<input type="email" placeholder="example@email.com" required></label><label>Message<textarea placeholder="Enter your message" required></textarea></label><button>Submit</button></form></section>${reservation()}</main>${footer()}`
}

document.querySelector('#app').innerHTML = location.pathname.startsWith('/contact-us') ? contact() : home()

document.querySelectorAll('form').forEach(form => form.addEventListener('submit', event => { event.preventDefault(); const button = form.querySelector('button'); const original = button.textContent; button.textContent = 'Thank you!'; button.disabled = true; setTimeout(() => { button.textContent = original; button.disabled = false }, 2200) }))
document.querySelector('.menu-toggle')?.addEventListener('click', event => {
  const isOpen = document.querySelector('nav').classList.toggle('open')
  event.currentTarget.classList.toggle('active', isOpen)
  event.currentTarget.setAttribute('aria-expanded', String(isOpen))
  event.currentTarget.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu')
})
const observer = new IntersectionObserver(entries => entries.forEach(entry => entry.isIntersecting && entry.target.classList.add('visible')), { threshold: .12 })
document.querySelectorAll('.reveal, .review').forEach(element => observer.observe(element))

gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.config({ ignoreMobileResize: true })

const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

function initSmoothScroll() {
  const lenis = new Lenis({
    lerp: 0.08,
    smoothWheel: true,
    syncTouch: true,
    syncTouchLerp: 0.08,
    touchInertiaExponent: 1.65,
    wheelMultiplier: 1,
    touchMultiplier: 1,
    allowNestedScroll: true,
    autoRaf: false,
  })

  // Feed Lenis's sub-pixel animatedScroll float into ScrollTrigger so slow
  // wheel or touch motion never quantizes to integer window.scrollY steps.
  ScrollTrigger.scrollerProxy(document.documentElement, {
    scrollTop(value) {
      if (arguments.length && Math.abs(value - lenis.scroll) > 0.5) {
        lenis.scrollTo(value, { immediate: true })
      }
      return lenis.scroll
    },
    getBoundingClientRect() {
      return {
        top: 0,
        left: 0,
        width: window.innerWidth,
        height: window.innerHeight,
      }
    },
  })

  lenis.on('scroll', ScrollTrigger.update)

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000)
  })
  gsap.ticker.lagSmoothing(0)

  return lenis
}

/**
 * Computes the resting document Y scroll target for an anchor element while
 * ignoring CSS transforms applied during the menu card entrance animation.
 */
function getRestingScrollY(target) {
  let top = 0
  let el = target
  while (el && el !== document.body) {
    top += el.offsetTop
    el = el.offsetParent
  }
  const headerHeight = document.querySelector('.site-header')?.offsetHeight || 0
  const extraOffset = target.classList.contains('menu-group') ? 16 : 0
  return Math.max(0, top - headerHeight - extraOffset)
}

function initAnchorScroll(lenis) {
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"], a[href^="/#"]')
    if (!link) return
    const href = link.getAttribute('href')
    const id = href.slice(href.indexOf('#') + 1)
    const target = id ? document.getElementById(id) : null
    if (!target) return

    event.preventDefault()
    const navEl = document.querySelector('nav')
    const toggleBtn = document.querySelector('.menu-toggle')
    if (navEl?.classList.contains('open')) {
      navEl.classList.remove('open')
      toggleBtn?.classList.remove('active')
      toggleBtn?.setAttribute('aria-expanded', 'false')
      toggleBtn?.setAttribute('aria-label', 'Open menu')
    }

    const y = getRestingScrollY(target)
    lenis.scrollTo(y, {
      duration: 1.1,
      immediate: prefersReducedMotion(),
    })
  })
}

/**
 * Drives the tilted paper-card menu entrance with GSAP ScrollTrigger synced to
 * Lenis across desktop and mobile breakpoints.
 */
function initMenuScrollAnimation(lenis) {
  const menu = document.querySelector('.menu-wrap')
  const hero = document.querySelector('.hero')
  const heroCopy = document.querySelector('.hero-copy')
  if (!menu || !hero || !heroCopy) return

  const getStartY = (isMobile) => {
    const availableSpace = Math.max(0, hero.offsetHeight - (heroCopy.offsetTop + heroCopy.offsetHeight))
    if (isMobile) {
      return -Math.round(Math.max(135, Math.min(220, availableSpace - 36)))
    }
    return -Math.round(Math.max(120, Math.min(290, availableSpace - 18)))
  }

  const getStartX = (isMobile) => {
    if (isMobile) return -6
    const maxOffset = Math.max(100, (window.innerWidth - menu.offsetWidth) * 0.65)
    return -Math.round(Math.min(240, window.innerWidth * 0.17, maxOffset))
  }

  const getScrollDistance = (isMobile) => {
    const heroHeight = hero.offsetHeight
    if (isMobile) {
      return Math.round(Math.max(360, Math.min(500, heroHeight * 0.6)))
    }
    return Math.round(Math.max(520, Math.min(720, heroHeight * 0.85)))
  }

  const mm = gsap.matchMedia()

  mm.add(
    {
      isDesktop: '(min-width: 761px) and (prefers-reduced-motion: no-preference)',
      isMobile: '(max-width: 760px) and (prefers-reduced-motion: no-preference)',
    },
    (context) => {
      const { isDesktop, isMobile } = context.conditions
      if (!isDesktop && !isMobile) return

      // Use scrub: true so ScrollTrigger tracks Lenis's lerped scroll 1:1
      // on the same ticker frame without double-lerp lag or slow-scroll stutter.
      gsap.from(menu, {
        x: () => getStartX(isMobile),
        y: () => getStartY(isMobile),
        scale: isMobile ? 0.93 : 0.78,
        rotation: isMobile ? 1.6 : 5,
        transformOrigin: '50% 0%',
        force3D: true,
        ease: 'sine.out',
        scrollTrigger: {
          start: 0,
          end: () => getScrollDistance(isMobile),
          scrub: true,
          invalidateOnRefresh: true,
        },
      })
    }
  )

  document.fonts?.ready.then(() => {
    lenis.resize()
    ScrollTrigger.refresh()
  })
}

const lenis = initSmoothScroll()
initAnchorScroll(lenis)
initMenuScrollAnimation(lenis)
