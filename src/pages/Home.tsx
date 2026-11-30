import { useState, type PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight, Wallet, Coins, Send, Vote, Activity, Shield, Layers, Fingerprint } from 'lucide-react';
import { useWallet } from '../context/WalletContext';
import './immersive.css';

const actions = [
  { path: '/dashboard', title: 'Wallet overview', desc: 'View balances and wallet activity.', icon: Wallet, number: '01', short: 'Overview', angle: -90 },
  { path: '/mint', title: 'Mint tokens', desc: 'Explore the CFT minting demo.', icon: Coins, number: '02', short: 'Mint', angle: -30 },
  { path: '/transfer', title: 'Transfer tokens', desc: 'Practice sending CFT.', icon: Send, number: '03', short: 'Transfer', angle: 30 },
  { path: '/analytics', title: 'Analytics', desc: 'Explore illustrative token metrics.', icon: Activity, number: '04', short: 'Analytics', angle: 90 },
  { path: '/governance', title: 'Governance', desc: 'Explore proposals and sample votes.', icon: Vote, number: '05', short: 'Govern', angle: 150 },
  { path: '/profile', title: 'Wallet profile', desc: 'Manage your connection and network.', icon: Shield, number: '06', short: 'Profile', angle: 210 },
];
const positions = actions.map(item => {
  const a = item.angle * Math.PI / 180;
  return { x: 250 + Math.cos(a) * 173, y: 250 + Math.sin(a) * 173 };
});

function moveLight(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty('--light-x', ((event.clientX-rect.left)/rect.width*100).toFixed(1)+'%');
  event.currentTarget.style.setProperty('--light-y', ((event.clientY-rect.top)/rect.height*100).toFixed(1)+'%');
}

export default function Home() {
  const { isConnected, connectWallet, network } = useWallet();
  const [selected, setSelected] = useState(0);
  const current = actions[selected];
  const CurrentIcon = current.icon;
  return <div className="cf-home cf-immersive">
    <section className="cf-hero cf-immersive-hero">
      <div className="cf-hero-copy">
        <p className="cf-eyebrow cf-intro-label"><span className="cf-dot" /> WALLET STUDIO <span className="cf-label-rule"/> 01</p>
        <h1><span className="cf-hero-line">Follow the flow<span>.</span></span><span className="cf-hero-line">Stay in control<span>.</span></span></h1>
        <p className="cf-lead">One space to understand your wallet, explore token activity and navigate governance. Everything starts with your connection.</p>
        <div className="cf-actions">
          {isConnected ? <Link className="cf-button cf-primary" to="/dashboard">Open workspace <ArrowUpRight size={18}/></Link> : <button type="button" className="cf-button cf-primary" onClick={connectWallet}>Connect wallet <ArrowUpRight size={18}/></button>}
          <Link className="cf-button cf-secondary" to="/analytics">Explore analytics <ArrowRight size={17}/></Link>
        </div>
        <p className="cf-micro"><Shield size={15} aria-hidden="true"/> Demo token operations do not broadcast transactions.</p>
        <div className="cf-hero-index"><Fingerprint size={19} aria-hidden="true"/><span>YOUR CONNECTION.<br/>YOUR DECISIONS.</span><span className="cf-index-rule"/></div>
      </div>
      <div className="cf-atlas" onPointerMove={moveLight} onPointerLeave={e=>{e.currentTarget.style.removeProperty('--light-x');e.currentTarget.style.removeProperty('--light-y');}}>
        <div className="cf-atlas-top"><span><Layers size={16} aria-hidden="true"/> INTERACTIVE WORKSPACE MAP</span><span>01—06</span></div>
        <div className="cf-orbit" role="group" aria-label="Explore workspace areas">
          <svg className="cf-orbit-art" viewBox="0 0 500 500" aria-hidden="true">
            <defs>
              <pattern id="cf-atlas-grid" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".8" fill="#779689" opacity=".4"/></pattern>
              <radialGradient id="cf-core-fill"><stop offset="0" stopColor="#e4f1e8"/><stop offset="1" stopColor="#c4dacb"/></radialGradient>
              <linearGradient id="cf-orbit-ink" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#195d4a"/><stop offset="1" stopColor="#92b7a4"/></linearGradient>
            </defs>
            <rect width="500" height="500" fill="url(#cf-atlas-grid)"/>
            {[78,112,173,209].map(r=><circle key={r} cx="250" cy="250" r={r} fill="none" stroke="#8eafa0" strokeOpacity={r===173?.75:.4} strokeDasharray={r===209?'1 7':undefined}/>)}
            <path d="M250 19v462M19 250h462" stroke="#8eafa0" strokeOpacity=".35" strokeDasharray="3 7"/>
            {positions.map((p,i)=><g key={i}><line x1="250" y1="250" x2={p.x} y2={p.y} className={'cf-orbit-spoke'+(selected===i?' is-selected':'')}/><circle cx={p.x} cy={p.y} r="34" fill="none" stroke="#8eafa0" strokeOpacity=".45"/></g>)}
            <circle className="cf-orbit-pulse" cx="250" cy="250" r="70" fill="none" stroke="#31795e" strokeWidth="2"/>
            <circle cx="250" cy="250" r="65" fill="url(#cf-core-fill)" stroke="#5c8873"/>
            <path d="M250 191l51 29v60l-51 29-51-29v-60z M199 220l51 30 51-30 M250 250v59 M250 191v59" fill="none" stroke="url(#cf-orbit-ink)" strokeWidth="1.5" opacity=".7"/>
            <circle cx="250" cy="250" r="42" fill="#f5f6f1" stroke="#aac3b3"/>
            <path d="M226 250h12l7-17 10 34 7-17h12" fill="none" stroke="#145c4b" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M16 42V16h26m416 0h26v26M16 458v26h26m416 0h26v-26" fill="none" stroke="#739886" strokeWidth="1.5"/>
          </svg>
          {actions.map((item,i)=><button key={item.path} type="button" className={'cf-orbit-node'+(i===selected?' is-selected':'')} style={{left:positions[i].x/5+'%',top:positions[i].y/5+'%'}} aria-label={'Explore '+item.title} aria-pressed={i===selected} onClick={()=>setSelected(i)}><item.icon size={21} aria-hidden="true"/><span>{item.short}</span></button>)}
          <span className="cf-orbit-center-label">{isConnected?'CONNECTED':'WALLET'}</span>
        </div>
        <div className="cf-atlas-detail">
          <div className="cf-atlas-detail-copy" aria-live="polite"><span className="cf-node-icon"><CurrentIcon size={22} aria-hidden="true"/></span><div><span className="cf-atlas-kicker">AREA {current.number} / 06</span><h2>{current.title}</h2><p>{current.desc}</p></div></div>
          <Link className="cf-atlas-open" to={current.path} aria-label={'Open '+current.title}><ArrowUpRight size={23} aria-hidden="true"/></Link>
        </div>
        <div className="cf-atlas-footer"><span><span className="cf-dot"/> {isConnected?(network||'Network pending'):'Wallet not connected'}</span><span>SELECT A NODE TO EXPLORE</span></div>
      </div>
    </section>
    <section className="cf-tools" aria-labelledby="cf-tools-title">
      <div className="cf-section-title"><div><p className="cf-eyebrow">02 / WORKSPACE INDEX</p><h2 id="cf-tools-title">Everything in reach.</h2></div><p>Six tools. One workspace.</p></div>
      <div className="cf-tool-grid">{actions.map(item => <Link key={item.path} to={item.path} className="cf-tool"><div className="cf-tool-top"><item.icon size={24} aria-hidden="true"/><span>{item.number}</span></div><h3>{item.title}</h3><p>{item.desc}</p><ArrowUpRight className="cf-tool-arrow" size={18} aria-hidden="true"/></Link>)}</div>
    </section>
  </div>;
}
