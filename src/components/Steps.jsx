// Upar steps.svg tasveer, neeche 01 / 02 / 03 steps.
import { Container, Row, Col } from 'react-bootstrap'
import stepsImg from '../assets/steps.svg'

const steps = [
  { num: '01', title: 'Sign Up', text: 'Ulamco laboris nisi ut aliquip ex ea commodo consequat. Et consectetur ducimus vero placeat' },
  { num: '02', title: 'Repellat Nihil', text: 'Dolorem est fugiat occaecati voluptate velit esse. Dicta veritatis dolor quod et vel dire leno para dest' },
  { num: '03', title: 'Ad ad velit qui', text: 'Molestiae officiis omnis illo asperiores. Aut doloribus vitae sunt debitis quo vel nam quis' },
]

function Steps() {
  return (
    <section className="section pt-0">
      <Container>
        <div className="text-center mb-4" data-anim="zoom-out">
          <img src={stepsImg} alt="Steps" className="steps-img" />
        </div>
        <Row>
          {steps.map((s, i) => (
            <Col md={4} key={s.num} className="mb-4" data-anim="fade-up" data-delay={(i + 1) * 100}>
              <div className="step-box">
                <span>{s.num}</span>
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

export default Steps
