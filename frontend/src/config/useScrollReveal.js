import { useEffect } from 'react'

// Everything that fades up as it enters the screen. Items arriving together appear one after another.
const TARGETS = [
  // cards
  '.highlights > li', '.service-grid > li', '.reason', '.steps > li', '.serve', '.story-track > li', '.pillars > li',
  '.timeline > li', '.values > li', '.purpose > *', '.packages > li', '.specific li', '.service-cards > li',
  '.contact-details li', '.hours', '.faq details', '.footer-col',
  // blocks and headings
  '.hero-copy', '.pricing-hero-copy', '.about-hero-copy', '.about-image', '.about-copy', '.overview-copy', '.round-image',
  '.why-image', '.serve-center', '.service-intro', '.service-picture', '.service-action', '.enquiry', '.office-map',
  '.wide-banner', '.carousel-controls', 'main .wrap > :is(h2, p, .line, .actions)',
].join(',')

export function useScrollReveal(pathname) {
  useEffect(() => {
    const site = document.querySelector('.site')
    if (!site || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const seen = new WeakSet()
    const shownTracks = new WeakSet()
    const observer = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach(({ target }, i) => {
        observer.unobserve(target)
        delete target.dataset.sr
        // .serve-center is centred with translate, so it only fades.
        const from = target.matches('.serve-center') ? { opacity: 0 } : { opacity: 0, translate: '0 28px' }
        target.animate([from, {}], { duration: 600, delay: Math.min(i * 110, 660), easing: 'ease-out', fill: 'backwards' })
        // The review carousel has its own slide animation after the first showing.
        if (target.matches('.story-track > li')) shownTracks.add(target.closest('.stories'))
      })
    }, { rootMargin: '0px 0px -40px 0px' })

    function collect() {
      site.querySelectorAll(TARGETS).forEach((el) => {
        if (seen.has(el)) return
        seen.add(el)
        if (el.parentElement.closest(TARGETS)) return // its parent already animates
        if (el.matches('.story-track > li') && shownTracks.has(el.closest('.stories'))) return
        el.dataset.sr = 'wait'
        observer.observe(el)
      })
    }

    collect()
    // Page content arrives from the server after the first render.
    const changes = new MutationObserver(collect)
    changes.observe(site, { childList: true, subtree: true })
    return () => {
      changes.disconnect()
      observer.disconnect()
      site.querySelectorAll('[data-sr]').forEach((el) => delete el.dataset.sr)
    }
  }, [pathname])
}
