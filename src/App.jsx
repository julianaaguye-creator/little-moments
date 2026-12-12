import { useMemo, useState } from 'react';
import { Heart, Music2, VolumeX, Gift, Stars } from 'lucide-react';

const surprises = {
  one: {
    name: 'Someone Special',
    eyebrow: 'A little something, just for you',
    messages: [
      'Some people make an ordinary day feel a little brighter. You have that kind of presence.',
      'I hope you never forget how much the little things about you matter. Your smile, your energy, and the way you make moments memorable.',
      'So here is a tiny reminder: you are appreciated, you are worth celebrating, and you deserve beautiful days.'
    ],
    ending: 'Keep being your wonderful self. The world is better with your kind of light in it. 💜'
  },
  two: {
    name: 'Dear You',
    eyebrow: 'A small surprise to brighten your day',
    messages: [
      'Just a gentle reminder that even on the most ordinary days, there is something lovely about having you around.',
      'You bring your own kind of magic into little moments. I hope life gives some of that goodness right back to you.',
      'May you find reasons to smile today, unexpected happiness, and people who remind you how special you are.'
    ],
    ending: 'This little corner of the internet is yours. Enjoy every bit of it. 🌷'
  }
};

export default function App() {
  const params = new URLSearchParams(window.location.search);
  const recipient = params.get('to') === 'two' ? 'two' : 'one';
  const surprise = useMemo(() => surprises[recipient], [recipient]);
  const [opened, setOpened] = useState(false);
  const [step, setStep] = useState(0);
  const [musicOn, setMusicOn] = useState(false);

  const next = () => setStep(current => Math.min(current + 1, surprise.messages.length));

  return <main className="page-shell">
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <div className="sparkle sparkle-a">✦</div><div className="sparkle sparkle-b">✧</div><div className="sparkle sparkle-c">✦</div>
    <button className="music-toggle" onClick={() => setMusicOn(!musicOn)} aria-label="Toggle music">
      {musicOn ? <VolumeX size={17}/> : <Music2 size={17}/>}<span>{musicOn ? 'Music off' : 'Music'}</span>
    </button>
    <section className="surprise-card">
      <div className="top-mark"><span className="mark-icon"><Heart size={15} fill="currentColor"/></span> LITTLE MOMENTS</div>
      {!opened ? <div className="intro-content">
        <div className="tiny-stars"><Stars size={22}/></div><p className="eyebrow">{surprise.eyebrow}</p>
        <h1>Hey, <em>{surprise.name}</em>.</h1>
        <p className="intro-copy">I made a little something for you.<br/>Nothing big. Just a moment to make you smile.</p>
        <button className="gift-button" onClick={() => setOpened(true)} aria-label="Open your gift">
          <span className="gift-glow"/><span className="gift-box"><span className="gift-lid"/><span className="gift-ribbon-v"/><span className="gift-ribbon-h"/><span className="gift-bow">♡</span></span>
          <span className="gift-caption">Tap to open your little gift</span>
        </button>
        <p className="bottom-note">MADE WITH A LITTLE EXTRA THOUGHT <span>♡</span></p>
      </div> : <div className="reveal-content">
        <div className="reveal-icon"><Gift size={25}/></div><p className="eyebrow">A LITTLE NOTE FOR YOU</p>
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