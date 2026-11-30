// Hero = sab se upar wala dark blue hissa (background image hero-bg.jpg CSS mein laga hai).
// GSAP se page khulte hi text neeche se aur phones zoom ho kar aate hain.
import { useEffect, useRef } from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import gsap from 'gsap'

// React mein image aise "import" karte hain, phir src={phone1} likhte hain
import phone1 from '../assets/phone_1.png'
import phone2 from '../assets/phone_2.png'

function Hero() {
  const textRef = useRef(null)
  const phoneRef = useRef(null)

  useEffect(() => {
    // asal site ki tarah: text neeche se upar (fade-up), phones "zoom-out"
    // gsap.context se animations ek dabbe mein rehti hain, aur revert() se saaf ho jati hain
    // (React dev mode mein effect 2 baar chalta hai - is ke baghair text gayab reh sakta hai)
    const ctx = gsap.context(() => {
      gsap.from(textRef.current, { y: 100, opacity: 0, duration: 0.6, ease: 'power1.inOut' })
      gsap.from(phoneRef.current, { scale: 1.2, opacity: 0, duration: 0.6, ease: 'power1.inOut' })
    })
    return () => ctx.revert()
  }, [])

  return (
    <section id="hero" className="hero">
      <Container>
        <Row className="align-items-center">
          <Col lg={8} className="text-center text-md-start" ref={textRef}>
            <h1>Promote Your App with SoftLand</h1>
            <p>We are team of talented designers making websites with Bootstrap</p>
            <div className="d-flex gap-3 justify-content-center justify-content-md-start">
              <a href="#" className="btn-store">
                <i className="bi bi-google-play"></i> Google Play
              </a>
              <a href="#" className="btn-store">
                <i className="bi bi-apple"></i> App Store
              </a>
            </div>
          </Col>
          <Col lg={4} className="mt-5 mt-lg-0" ref={phoneRef}>
            <div className="hero-phones">
              <img src={phone1} alt="Phone 1" className="phone-1" />
              <img src={phone2} alt="Phone 2" className="phone-2" />
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  )
}

export default Hero
