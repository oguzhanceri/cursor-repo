/* Global Variables - - - - - - - - - - - - - - - - - - - - - - - - - - - - - */
window.mobileBreakpoint = 1024
window.isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
window.isFirefox = navigator.userAgent.toLowerCase().includes('firefox')

/* Swiper - - - - - - - - - - - - - - - - - - - - - - - - - - - - - */
import Swiper from 'swiper'
import { Navigation, Pagination, Autoplay, EffectFade, Parallax } from 'swiper/modules'

window.Swiper = Swiper
window.N = Navigation
window.P = Pagination
window.A = Autoplay
window.EF = EffectFade
window.PX = Parallax

/* Custom Scripts - - - - - - - - - - - - - - - - - - - - - - - - - - - - - */
import { dataToggle, dataScroll, dataCarousel, dataAnimation } from '@webtaya/script-config'
dataToggle()
dataScroll()
dataCarousel()
dataAnimation()

/* GSAP - - - - - - - - - - - - - - - - - - - - - - - - - - - - - */
/* import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger);
window.gsap = gsap;
window.ScrollTrigger = ScrollTrigger; */

/* Lenis - - - - - - - - - - - - - - - - - - - - - - - - - - - - - */
/* import Lenis from 'lenis'
if (window.innerWidth >= mobileBreakpoint) {
   window.lenis = new Lenis({
      autoRaf: true,
   })
} */

/* Fancybox - - - - - - - - - - - - - - - - - - - - - - - - - - - - - */
/* import { Fancybox } from '@fancyapps/ui'
window.Fancybox = Fancybox */

/* JS Cookie - - - - - - - - - - - - - - - - - - - - - - - - - - - - - */
/* import Cookies from 'js-cookie';
window.Cookies = Cookies; */
