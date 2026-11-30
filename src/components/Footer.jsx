// Footer: dark blue, sab kuch beech mein (center).
import { Container } from 'react-bootstrap'

const socials = ['bi-twitter-x', 'bi-facebook', 'bi-instagram', 'bi-skype', 'bi-linkedin']

function Footer() {
  return (
    <footer className="footer">
      <Container className="text-center">
        <h3>SoftLand</h3>
        <p className="fst-italic">
          Et aut eum quis fuga eos sunt ipsa nihil. Labore corporis magni eligendi fuga maxime saepe commodi placeat.
        </p>
        <div className="social-links">
          {socials.map((s) => (
            <a href="#" key={s}><i className={`bi ${s}`}></i></a>
          ))}
        </div>
        <div className="copyright">
          © Copyright <strong>SoftLand</strong>. All Rights Reserved
        </div>
        <div className="credits">
          Designed by <a href="https://bootstrapmade.com/">BootstrapMade</a>
        </div>
      </Container>
    </footer>
  )
}

export default Footer
