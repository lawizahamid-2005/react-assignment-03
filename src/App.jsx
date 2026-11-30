// App = poori website. Ye ek "single page" site hai:
// saare sections ek ke neeche ek hain, aur navbar ke links
// (#about, #features ...) click karne par us section tak scroll ho jata hai.
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Steps from './components/Steps'
import Features from './components/Features'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import Pricing from './components/Pricing'
import Faq from './components/Faq'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ScrollTop from './components/ScrollTop'
import useScrollAnimations from './useScrollAnimations'

function App() {
  // GSAP scroll animations chalu karo (src/useScrollAnimations.js dekhein)
  useScrollAnimations()

  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Steps />
        <Features />
        <Gallery />
        <Testimonials />
        <Pricing />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <ScrollTop />
    </>
  )
}

export default App
