// Features: 4 rows. Har row mein ek taraf "tasveer", doosri taraf text.
// reverse: true ho to tasveer right side par chali jati hai (bilkul asal site ki tarah).
import { Container, Row, Col } from 'react-bootstrap'
import SectionTitle from './SectionTitle'

import f1 from '../assets/features-1.svg'
import f2 from '../assets/features-2.svg'
import f3 from '../assets/features-3.svg'
import f4 from '../assets/features-4.svg'

const items = [
  {
    img: f1,
    title: 'Voluptatem dignissimos provident quasi corporis voluptates sit assumenda.',
    italic: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    list: [
      'Ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      'Duis aute irure dolor in reprehenderit in voluptate velit.',
      'Ullam est qui quos consequatur eos accusamus.',
    ],
  },
  {
    img: f2,
    reverse: true,
    title: 'Corporis temporibus maiores provident',
    italic: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    text: 'Ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum',
  },
  {
    img: f3,
    title: 'Sunt consequatur ad ut est nulla consectetur reiciendis animi voluptas',
    text: 'Cupiditate placeat cupiditate placeat est ipsam culpa. Delectus quia minima quod. Sunt saepe odit aut quia voluptatem hic voluptas dolor doloremque.',
    list: [
      'Ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      'Duis aute irure dolor in reprehenderit in voluptate velit.',
      'Facilis ut et voluptatem aperiam. Autem soluta ad fugiat.',
    ],
  },
  {
    img: f4,
    reverse: true,
    title: 'Quas et necessitatibus eaque impedit ipsum animi consequatur incidunt in',
    italic: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    text: 'Ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum',
  },
]

function Features() {
  return (
    <section id="features" className="section">
      <Container>
        <SectionTitle title="Features" />

        {items.map((item, i) => (
          <Row
            key={item.title}
            className={`align-items-center features-item ${item.reverse ? 'flex-md-row-reverse' : ''}`}
          >
            <Col md={5} className="mb-4 mb-md-0" data-anim="zoom-out" data-delay={i < 2 ? (i + 1) * 100 : 0}>
              <img src={item.img} alt="" className="img-fluid" />
            </Col>
            <Col md={7} data-anim="fade-up" data-delay={i < 2 ? (i + 1) * 100 : 0}>
              <h3 className="feature-title">{item.title}</h3>
              {/* && ka matlab: agar ye cheez mojood hai tab hi dikhao */}
              {item.italic && <p className="fst-italic">{item.italic}</p>}
              {item.text && <p>{item.text}</p>}
              {item.list && (
                <ul className="check-list">
                  {item.list.map((p) => (
                    <li key={p}><i className="bi bi-check"></i> {p}</li>
                  ))}
                </ul>
              )}
            </Col>
          </Row>
        ))}
      </Container>
    </section>
  )
}

export default Features
