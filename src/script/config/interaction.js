/* Detect mobile breakpoint change - - - - - - - - - - - - - - */

const mediaQuery = window.matchMedia(`(max-width: ${mobileBreakpoint - 1}px)`)
mediaQuery.addEventListener('change', () => {
   location.reload()
})

/* Trigger fancybox - - - - - - - - - - - - - - - - - - - - - - */

/* Fancybox.bind('[data-fancybox]', {
   theme: 'light',
}) */
