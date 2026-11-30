// FAQ: sawal par click karo to jawab khulta hai, doosra band ho jata hai.
// useState mein yaad rakhte hain ke kaunsa sawal khula hai (open = us ka number).
import { useState } from 'react'
import { Container } from 'react-bootstrap'
import SectionTitle from './SectionTitle'

const faqs = [
  { q: 'Non consectetur a erat nam at lectus urna duis?', a: 'Feugiat pretium nibh ipsum consequat. Tempus iaculis urna id volutpat lacus laoreet non curabitur gravida. Venenatis lectus magna fringilla urna porttitor rhoncus dolor purus non.' },
  { q: 'Feugiat scelerisque varius morbi enim nunc faucibus?', a: 'Dolor sit amet consectetur adipiscing elit pellentesque habitant morbi. Id interdum velit laoreet id donec ultrices. Fringilla phasellus faucibus scelerisque eleifend donec pretium. Est pellentesque elit ullamcorper dignissim. Mauris ultrices eros in cursus turpis massa tincidunt dui.' },
  { q: 'Dolor sit amet consectetur adipiscing elit pellentesque?', a: 'Eleifend mi in nulla posuere sollicitudin aliquam ultrices sagittis orci. Faucibus pulvinar elementum integer enim. Sem nulla pharetra diam sit amet nisl suscipit. Rutrum tellus pellentesque eu tincidunt. Lectus urna duis convallis convallis tellus. Urna molestie at elementum eu facilisis sed odio morbi quis' },
  { q: 'Ac odio tempor orci dapibus. Aliquam eleifend mi in nulla?', a: 'Dolor sit amet consectetur adipiscing elit pellentesque habitant morbi. Id interdum velit laoreet id donec ultrices. Fringilla phasellus faucibus scelerisque eleifend donec pretium. Est pellentesque elit ullamcorper dignissim. Mauris ultrices eros in cursus turpis massa tincidunt dui.' },
  { q: 'Tempus quam pellentesque nec nam aliquam sem et tortor?', a: 'Molestie a iaculis at erat pellentesque adipiscing commodo. Dignissim suspendisse in est ante in. Nunc vel risus commodo viverra maecenas accumsan. Sit amet nisl suscipit adipiscing bibendum est. Purus gravida quis blandit turpis cursus in' },
  { q: 'Perspiciatis quod quo quos nulla quo illum ullam?', a: 'Enim ea facilis quaerat voluptas quidem et dolorem. Quis et consequatur non sed in suscipit sequi. Distinctio ipsam dolore et.' },
]

function Faq() {
  const [open, setOpen] = useState(0) // shuru mein pehla sawal khula

  return (
    <section id="faq" className="section">
      <Container style={{ maxWidth: 1000 }}>
        <SectionTitle title="Frequently Asked Questions" />
        <div data-anim="fade-up" data-delay="100">
          {faqs.map((f, i) => (
            <div
              key={f.q}
              className={`faq-item ${open === i ? 'faq-active' : ''}`}
              onClick={() => setOpen(open === i ? -1 : i)} // dobara click = band
            >
              <h3>{f.q}</h3>
              {open === i && <p>{f.a}</p>}
              <i className="bi bi-chevron-right faq-toggle"></i>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default Faq
