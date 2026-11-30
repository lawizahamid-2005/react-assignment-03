// Gallery: app ki 12 screenshots ka "chain" (infinite loop) slider.
//
// Trick kya hai?
// 1) Tasveeron ki list 3 baar laga dete hain:  [copy 1] [asli] [copy 2]
// 2) Hum hamesha beech wali (asli) list mein se kisi tasveer ko beech mein dikhate hain.
// 3) Jab slider aage barhte barhte copy 2 mein pohanch jaye, to animation band karke
//    chupke se wapis asli list ki usi tasveer par jump kar dete hain.
//    Dono jagah same tasveer hai, is liye dekhne wale ko pata hi nahi chalta -
//    use lagta hai tasveerein zanjeer ki tarah chal rahi hain.
import { useState, useEffect } from 'react'
import SectionTitle from './SectionTitle'

import g1 from '../assets/app-gallery-1.png'
import g2 from '../assets/app-gallery-2.png'
import g3 from '../assets/app-gallery-3.png'
import g4 from '../assets/app-gallery-4.png'
import g5 from '../assets/app-gallery-5.png'
import g6 from '../assets/app-gallery-6.png'
import g7 from '../assets/app-gallery-7.png'
import g8 from '../assets/app-gallery-8.png'
import g9 from '../assets/app-gallery-9.png'
import g10 from '../assets/app-gallery-10.png'
import g11 from '../assets/app-gallery-11.png'
import g12 from '../assets/app-gallery-12.png'

const images = [g1, g2, g3, g4, g5, g6, g7, g8, g9, g10, g11, g12]
const N = images.length              // 12
const allImages = [...images, ...images, ...images] // 3 baar = 36 tasveerein

const SLIDE = 160 // ek tasveer ki chaurai (px)
const GAP = 30    // tasveeron ke beech fasla (px)

function Gallery() {
  // pos = 36 mein se kaunsi tasveer beech mein hai. Shuru asli list (N se) karte hain.
  const [pos, setPos] = useState(N)
  // animate = false ho to slider bina animation ke jump karta hai
  const [animate, setAnimate] = useState(true)

  // har 3 second baad agli tasveer
  useEffect(() => {
    const timer = setInterval(() => {
      setAnimate(true)
      setPos((p) => p + 1)
    }, 3000)
    return () => clearInterval(timer) // component hate to timer band
  }, [])

  // jab slide ki animation khatam ho: agar copy 2 mein aa gaye hain to
  // bina animation ke wapis asli list mein jump karo
  const handleTransitionEnd = () => {
    if (pos >= 2 * N) {
      setAnimate(false)
      setPos(pos - N)
      // agle frame mein animation wapis on (taa ke agli slide smooth chale)
      requestAnimationFrame(() => requestAnimationFrame(() => setAnimate(true)))
    }
  }

  // dot ya tasveer par click: asli list ki wo tasveer beech mein le aao
  const goTo = (i) => {
    setAnimate(true)
    setPos(N + i)
  }

  // track ko itna khiskao ke "pos" wali tasveer bilkul beech mein aa jaye
  const shift = pos * (SLIDE + GAP) + SLIDE / 2
  const activeDot = pos % N // 12 mein se kaunsa dot bhara hoga

  return (
    <section id="gallery" className="section">
      <div className="container">
        <SectionTitle title="Gallery" />
      </div>

      <div className="gallery-window" data-anim="fade-up" data-delay="100">
        <div
          className="gallery-track"
          onTransitionEnd={handleTransitionEnd}
          style={{
            transform: `translateX(calc(50% - ${shift}px))`,
            transition: animate ? 'transform 0.6s' : 'none',
            gap: GAP,
          }}
        >
          {allImages.map((img, i) => (
            <img
              key={i}
              src={img}
              alt={`App screen ${(i % N) + 1}`}
              style={{ width: SLIDE }}
              className={i === pos ? 'active' : ''}
              onClick={() => goTo(i % N)}
            />
          ))}
        </div>
      </div>

      {/* neeche wale 12 dots */}
      <div className="dots">
        {images.map((_, i) => (
          <button
            key={i}
            className={i === activeDot ? 'active' : ''}
            onClick={() => goTo(i)}
            aria-label={`Screen ${i + 1}`}
          ></button>
        ))}
      </div>
    </section>
  )
}

export default Gallery
