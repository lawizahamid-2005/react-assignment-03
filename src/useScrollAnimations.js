// =====================================================================
// GSAP + ScrollTrigger: scroll karne par elements ka animate ho kar aana
// =====================================================================
// Asal SoftLand site mein AOS library hai jo HTML mein  data-aos="fade-up"
// likhne se kaam karti hai. Hum ne bilkul wahi cheez GSAP se banayi hai:
//
//   <div data-anim="fade-up" data-delay="200"> ... </div>
//
// data-anim  = kaunsa effect (neeche "effects" mein dekhein)
// data-delay = kitni der baad shuru ho (milliseconds mein, 200 = 0.2 second)
//
// Ye hook App.jsx mein sirf ek baar chalaya jata hai, aur page ke saare
// data-anim wale elements khud dhoondh kar animate kar deta hai.
import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger) // GSAP ko batao ke ScrollTrigger plugin use hoga

// har effect element ko kahan se shuru karta hai (phir apni asli jagah pe aata hai)
const effects = {
  'fade-up': { y: 100, opacity: 0 },     // 100px neeche se upar
  'zoom-out': { scale: 1.2, opacity: 0 }, // thora bara ho kar chhota
  'zoom-in': { scale: 0.6, opacity: 0 },  // chhota ho kar bara
  fade: { opacity: 0 },                   // sirf gayab se nazar aana
}

function useScrollAnimations() {
  useEffect(() => {
    // gsap.context = saari animations ek "dabbe" mein, taa ke baad mein saaf ho sakein
    const ctx = gsap.context(() => {
      document.querySelectorAll('[data-anim]').forEach((el) => {
        gsap.from(el, {
          ...effects[el.dataset.anim],
          duration: 0.6,
          delay: (Number(el.dataset.delay) || 0) / 1000,
          ease: 'power1.inOut',
          clearProps: 'transform,opacity', // khatam hone ke baad CSS hover wagaira theek chalein
          scrollTrigger: {
            trigger: el,
            start: 'top 90%', // jab element screen ke 90% hisse tak aaye
            once: true,       // sirf ek baar (asal site ki tarah)
          },
        })
      })
    })

    return () => ctx.revert() // component hate to sab animations wapis/saaf
  }, [])
}

export default useScrollAnimations
