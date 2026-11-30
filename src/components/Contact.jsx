// Contact: left par address/phone/email, right par form.
// useState se form ki values yaad rakhte hain, submit par message dikhate hain.
import { useState } from 'react'
import { Container, Row, Col, Form, Alert } from 'react-bootstrap'
import SectionTitle from './SectionTitle'

const info = [
  { icon: 'bi-geo-alt', title: 'Address', text: 'A108 Adam Street, New York, NY 535022' },
  { icon: 'bi-telephone', title: 'Call Us', text: '+1 5589 55488 55' },
  { icon: 'bi-envelope', title: 'Email Us', text: 'info@example.com' },
]

const empty = { name: '', email: '', subject: '', message: '' }

function Contact() {
  const [form, setForm] = useState(empty)
  const [sent, setSent] = useState(false)

  // kisi bhi input mein likhne par - input ka "name" dekh kar sahi field update hoti hai
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault() // page reload na ho
    setSent(true)
    setForm(empty)
  }

  return (
    <section id="contact" className="section pt-0">
      <Container>
        <SectionTitle title="Contact" />
        <Row>
          <Col lg={4} className="mb-4">
            {info.map((item, i) => (
              <div className="info-item" key={item.title} data-anim="fade-up" data-delay={(i + 2) * 100}>
                <i className={`bi ${item.icon}`}></i>
                <div>
                  <h5>{item.title}</h5>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </Col>

          <Col lg={8}>
            {sent && <Alert variant="success">Your message has been sent. Thank you!</Alert>}
            <Form onSubmit={handleSubmit} className="contact-form" data-anim="fade-up" data-delay="200">
              <Row>
                <Col md={6} className="mb-3">
                  <Form.Control name="name" placeholder="Your Name" value={form.name} onChange={handleChange} required />
                </Col>
                <Col md={6} className="mb-3">
                  <Form.Control type="email" name="email" placeholder="Your Email" value={form.email} onChange={handleChange} required />
                </Col>
              </Row>
              <Form.Control className="mb-3" name="subject" placeholder="Subject" value={form.subject} onChange={handleChange} required />
              <Form.Control className="mb-3" as="textarea" rows={6} name="message" placeholder="Message" value={form.message} onChange={handleChange} required />
              <div className="text-center">
                <button type="submit" className="btn-main">Send Message</button>
              </div>
            </Form>
          </Col>
        </Row>
      </Container>
    </section>
  )
}

export default Contact
