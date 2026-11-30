// Har section ka heading + chhoti line. Baar baar same code na likhna pare
// is liye isay alag component bana diya. Use: <SectionTitle title="Gallery" />
function SectionTitle({ title, text = 'Necessitatibus eius consequatur ex aliquid fuga eum quidem sint consectetur velit' }) {
  return (
    <div className="section-title text-center" data-anim="fade-up">
      <h2>{title}</h2>
      <p>{text}</p>
    </div>
  )
}

export default SectionTitle
