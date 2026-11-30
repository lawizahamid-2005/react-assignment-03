// Pricing: 3 plans. "featured" wala (Business) bara aur blue border wala hai.
// Har plan ki list mein true = check (✓), false = kata hua (✗).
import { Container, Row, Col } from 'react-bootstrap'
import SectionTitle from './SectionTitle'

const features = [
  'Quam adipiscing vitae proin',
  'Nec feugiat nisl pretium',
  'Nulla at volutpat diam uteera',
  'Pharetra massa massa ultricies',
  'Massa ultricies mi quis hendrerit',
]

const plans = [
  { name: 'Free Plan', icon: 'bi-box', price: 0, has: [true, true, true, false, false] },
  { name: 'Business Plan', icon: 'bi-rocket', price: 29, has: [true, true, true, true, true], featured: true },
  { name: 'Developer Plan', icon: 'bi-send', price: 49, has: [true, true, true, true, true] },
]

function Pricing() {
  return (
    <section id="pricing" className="section">
      <Container>
        <SectionTitle title="Pricing" />
        <Row className="align-items-center g-0" data-anim="zoom-in" data-delay="100">
          {plans.map((p) => (
            <Col lg={4} key={p.name} className="mb-4 mb-lg-0">
              <div className={`price-card ${p.featured ? 'featured' : ''}`}>
                <h3>{p.name}</h3>
                <div className="price-icon"><i className={`bi ${p.icon}`}></i></div>
                <h4 className="price">
                  <sup>$</sup>{p.price}<span> / month</span>
                </h4>
                <ul>
                  {features.map((f, i) => (
                    <li key={f} className={p.has[i] ? '' : 'na'}>
                      <i className={`bi ${p.has[i] ? 'bi-check' : 'bi-x'}`}></i> {f}
                    </li>
                  ))}
                </ul>
                <a href="#" className="btn-buy">Buy Now</a>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  )
}

export default Pricing
