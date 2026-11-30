// "Save your time to using SoftLand" - 3 cards, har card mein upar tasveer.
import { Container, Row, Col } from 'react-bootstrap'
import SectionTitle from './SectionTitle'

import cards4 from '../assets/cards-4.png'
import cards2 from '../assets/cards-2.png'
import cards6 from '../assets/cards-6.png'

const services = [
  {
    img: cards4, icon: 'bi-hdd-stack', title: 'Explore Your Team',
    text: 'Lorem ipsum dolor sit amet, consectetur elit, sed do eiusmod tempor ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
  },
  {
    img: cards2, icon: 'bi-brightness-high', title: 'Digital Whiteboard',
    text: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.',
  },
  {
    img: cards6, icon: 'bi-calendar4-week', title: 'Design To Development',
    text: 'Nemo enim ipsam voluptatem quia voluptas sit aut odit aut fugit, sed quia magni dolores eos qui ratione voluptatem sequi nesciunt Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet.',
  },
]

function Services() {
  return (
    <section className="section pt-0">
      <Container>
        <SectionTitle title="Save your time to using SoftLand" />
        <Row>
          {services.map((s, i) => (
            <Col md={4} key={s.title} className="mb-4" data-anim="fade-up" data-delay={(i + 1) * 100}>
              <div className="service-card">
                <img src={s.img} alt={s.title} className="img-fluid" />
                <div className="service-icon"><i className={`bi ${s.icon}`}></i></div>
                <h4>{s.title}</h4>
                <p>{s.text}</p>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  )
}

export default Services
