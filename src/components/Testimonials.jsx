// Testimonials slider - react-bootstrap ka Carousel khud slide karta hai.
import { Container, Carousel } from 'react-bootstrap'
import SectionTitle from './SectionTitle'

import t1 from '../assets/testimonials-1.jpg'
import t2 from '../assets/testimonials-2.jpg'
import t3 from '../assets/testimonials-3.jpg'
import t4 from '../assets/testimonials-4.jpg'
import t5 from '../assets/testimonials-5.jpg'

const reviews = [
  { img: t1, name: 'Saul Goodman', role: 'Ceo & Founder', text: 'Proin iaculis purus consequat sem cure digni ssim donec porttitora entum suscipit rhoncus. Accusantium quam, ultricies eget id, aliquam eget nibh et. Maecen aliquam, risus at semper.' },
  { img: t2, name: 'Sara Wilsson', role: 'Designer', text: 'Export tempor illum tamen malis malis eram quae irure esse labore quem cillum quid cillum eram malis quorum velit fore eram velit sunt aliqua noster fugiat irure amet legam anim culpa.' },
  { img: t3, name: 'Jena Karlis', role: 'Store Owner', text: 'Enim nisi quem export duis labore cillum quae magna enim sint quorum nulla quem veniam duis minim tempor labore quem eram duis noster aute amet eram fore quis sint minim.' },
  { img: t4, name: 'Matt Brandon', role: 'Freelancer', text: 'Fugiat enim eram quae cillum dolore dolor amet nulla culpa multos export minim fugiat minim velit minim dolor enim duis veniam ipsum anim magna sunt elit fore quem dolore labore illum veniam.' },
  { img: t5, name: 'John Larson', role: 'Entrepreneur', text: 'Quis quorum aliqua sint quem legam fore sunt eram irure aliqua veniam tempor noster veniam enim culpa labore duis sunt culpa nulla illum cillum fugiat legam esse veniam culpa fore nisi cillum quid.' },
]

function Testimonials() {
  return (
    <section id="testimonials" className="section bg-light-soft">
      <Container>
        <SectionTitle title="Testimonials" />
        <div data-anim="fade-up" data-delay="100">
        <Carousel controls={false} interval={4000} variant="dark">
          {reviews.map((r) => (
            <Carousel.Item key={r.name}>
              <div className="review">
                <img src={r.img} alt={r.name} className="avatar" />
                <h4>{r.name}</h4>
                <span className="role">{r.role}</span>
                <div className="stars">
                  {[1, 2, 3, 4, 5].map((n) => <i key={n} className="bi bi-star-fill"></i>)}
                </div>
                <p>
                  <i className="bi bi-quote quote-left"></i>
                  {r.text}
                  <i className="bi bi-quote quote-right"></i>
                </p>
              </div>
            </Carousel.Item>
          ))}
        </Carousel>
        </div>
      </Container>
    </section>
  )
}

export default Testimonials
