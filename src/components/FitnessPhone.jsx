// Hero wala phone - poora CSS se bana hai, koi image nahi.
// "back" prop true ho to ye peeche wala (tirchha) phone ban jata hai.
function FitnessPhone({ back = false }) {
  const tiles = [
    { icon: 'bi-apple', label: 'Diet', color: '#3dbb4f' },
    { icon: 'bi-heart-pulse-fill', label: 'Heart', color: '#e5394a' },
    { icon: 'bi-clipboard2-check', label: 'Plan', color: '#2fb5a8' },
    { icon: 'bi-stopwatch', label: 'Exercise', color: '#333' },
  ]

  return (
    <div className={`fit-phone ${back ? 'fit-phone-back' : ''}`}>
      <div className="fit-top">
        <h6>MY FITNESS APP</h6>
        <div className="fit-tabs">
          <span className="active">Today</span>
          <span>Week</span>
          <span>Month</span>
        </div>
      </div>

      {/* gol "75%" wala ring */}
      <div className="fit-ring">
        <small>Your Goal</small>
        <strong>75<sup>%</sup></strong>
        <small>Today</small>
      </div>

      <div className="fit-tiles">
        {tiles.map((t) => (
          <div className="fit-tile" key={t.label}>
            <i className={`bi ${t.icon}`} style={{ color: t.color }}></i>
            <span>{t.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default FitnessPhone
