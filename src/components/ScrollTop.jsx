// Neeche right corner wala "upar jao" button.
// Jab user 100px se zyada scroll kare tab hi dikhta hai.
import { useState, useEffect } from 'react'

function ScrollTop() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 100)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <a
      href="#hero"
      className={`scroll-top ${show ? 'show' : ''}`}
      aria-label="Scroll to top"
    >
      <i className="bi bi-arrow-up-short"></i>
    </a>
  )
}

export default ScrollTop
