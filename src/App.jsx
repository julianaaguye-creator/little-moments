import { useState } from 'react';

const surprise = {
  name: 'Someone Special',
  eyebrow: 'A little something, just for you',
  messages: [
    'Some people have a way of making an ordinary day feel a little brighter. You are one of those people.',
    'I hope today gives you a reason to smile, something lovely to look forward to, and a reminder that you are appreciated.',
    'Never underestimate the happiness your presence can bring. The little things about you make a difference.'
  ],
  ending: 'Keep being your lovely self. I hope life is gentle with you and gives you many beautiful moments. 💜'
};

export default function App() {
  const [opened, setOpened] = useState(false);
  const [step, setStep] = useState(0);
  const next = () => setStep(value => Math.min(value + 1, surprise.messages.length));

  return <main className="page-shell">
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <div className="sparkle sparkle-a">✦</div><div className="sparkle sparkle-b">✧</div><div className="sparkle sparkle-c">✦</div>
    <section className="surprise-card">
      <div className="top-mark"><span className="mark-icon">♡</span> LITTLE MOMENTS</div>
      {!opened ? <div className="intro-content">
        <div className="tiny-stars">✧</div><p className="eyebrow">{surprise.eyebrow}</p>
        <h1>Hey, <em>{surprise.name}</em>.</h1>
        <p className="intro-copy">I made a little something for you.<br/>Nothing big. Just a moment to make you smile.</p>
        <button className="gift-button" onClick={() => setOpened(true)} aria-label="Open your gift">
          <span className="gift-glow"/><span className="gift-box"><span className="gift-lid"/><span className="gift-ribbon-v"/><span className="gift-ribbon-h"/><span className="gift-bow">♡</span></span>
          <span className="gift-caption">Tap to open your little gift</span>
        </button>
        <p className="bottom-note">MADE WITH A LITTLE EXTRA THOUGHT <span>♡</span></p>
      </div> : <div className="reveal-content">
        <div className="reveal-icon">♡</div><p className="eyebrow">A LITTLE NOTE FOR YOU</p>
        {step < surprise.messages.length ? <>
          <div className="message-count">A MOMENT FOR YOU · 0{step + 1}</div>
          <h2>{surprise.messages[step]}</h2>
          <div className="progress-dots">{surprise.messages.map((_, i) => <span key={i} className={i <= step ? 'active' : ''}/>)}</div>
          <button className="primary-button" onClick={next}>{step === surprise.messages.length - 1 ? 'One last thing' : 'Keep going'} <span>→</span></button>
        </> : <div className="final-note">
          <div className="big-heart">♡</div><h2>{surprise.ending}</h2><p className="final-sub">A little moment, saved just for you.</p>
          <button className="text-button" onClick={() => {setOpened(false);setStep(0);}}>Experience it again ↗</button>
        </div>}
      </div>}
    </section>
    <footer>A SMALL GIFT, WITH GOOD THOUGHTS <span>✧</span> JUST BECAUSE</footer>
  </main>;
}