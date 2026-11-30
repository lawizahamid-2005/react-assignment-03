// About section: left par text, right par 4 cards (2 columns).
// Doosra column thora neeche hai - ye "offset" CSS se diya hai (.about-col-2)
import { Container, Row, Col } from 'react-bootstrap'

const cards = [
  { icon: 'bi-buildings', title: 'Eius provident', text: 'Magni repellendus vel ullam hic officia accusantium ipsa dolor omnis dolor voluptatem' },
  { icon: 'bi-command', title: 'Veniam omnis', text: 'Omnis perferendis molestias culpa sed. Recusandae quas possimus. Quod consequatur corrupti' },
  { icon: 'bi-clipboard-pulse', title: 'Rerum aperiam', text: 'Autem saepe animi et aut aspernatur culpa facere. Rerum saepe rerum voluptates quia' },
  { icon: 'bi-graph-up-arrow', title: 'Delares sapiente', text: 'Sint et dolor voluptas minus possimus nostrum. Reiciendis commodi eligendi omnis quideme lorenda' },
]

// chhota component - ek card
function AboutCard({ icon, title, text, delay }) {
  return (
    <div className="about-card" data-anim="fade-up" data-delay={delay}>
      <div className="icon-soft"><i className={`bi ${icon}`}></i></div>
      <h4>{title}</h4>
      <p>{text}</p>
    </div>
  )
}

function About() {
  return (
    <section id="about" className="section">
      <Container>
        <Row className="align-items-center">
          <Col lg={5} className="mb-5 mb-lg-0" data-anim="fade-up" data-delay="100">
            <span className="badge-soft">About Us</span>
            <h2 className="about-title">Ducimus rerum libero reprehenderit cumque</h2>
            <p>
              Ipsa sint sit. Quis ducimus tempore dolores impedit et dolor cumque alias maxime.
              Enim reiciendis minus et rerum hic non. Dicta quas cum quia maiores iure. Quidem
              nulla qui assumenda incidunt voluptatem tempora deleniti soluta.
            </p>
            <a href="#" className="btn-main">
              Read More <i className="bi bi-arrow-right"></i>
            </a>
          </Col>

          <Col lg={7}>
            <Row>
              <Col md={6}>
                <AboutCard {...cards[0]} delay={200} />
                <AboutCard {...cards[1]} delay={400} />
              </Col>
              <Col md={6} className="about-col-2">
                <AboutCard {...cards[2]} delay={300} />
                <AboutCard {...cards[3]} delay={500} />
              </Col>
            </Row>
          </Col>
        </Row>
      </Container>
    </section>
  )
}

export default About
