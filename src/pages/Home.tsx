import { useState, type PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight, Wallet, Coins, Send, Vote, Activity, Shield, Layers, Globe, Fingerprint } from 'lucide-react';
import { useWallet } from '../context/WalletContext';
import './immersive.css';

const actions = [
  { path: '/dashboard', title: 'Overview', desc: 'Wallet balances and activity in one place.', icon: Wallet, number: '01', angle: -115, mode: 'Provider + demo', detail: 'Inspect your connected wallet and clearly labelled sample activity.' },
  { path: '/mint', title: 'Mint', desc: 'Explore the CFT minting demo.', icon: Coins, number: '02', angle: -45, mode: 'Simulation', detail: 'Review the example amount, recipient and illustrative gas quote.' },
  { path: '/transfer', title: 'Transfer', desc: 'Practice sending CFT tokens.', icon: Send, number: '03', angle: 7, mode: 'Simulation', detail: 'Practice preparing a transfer without broadcasting tokens.' },
  { path: '/analytics', title: 'Analytics', desc: 'Explore illustrative token metrics.', icon: Activity, number: '04', angle: 60, mode: 'Sample data', detail: 'Explore 7, 30 and 90-day sample activity, volume and distribution.' },
  { path: '/governance', title: 'Governance', desc: 'Explore proposals and sample votes.', icon: Vote, number: '05', angle: 130, mode: 'Simulation', detail: 'Review proposals and try the local voting workflow.' },
  { path: '/profile', title: 'Profile', desc: 'Manage your connection and network.', icon: Shield, number: '06', angle: 190, mode: 'Wallet provider', detail: 'Inspect your wallet address, native balance and network settings.' },
];
const positions = actions.map(item => {
  const a = item.angle * Math.PI / 180;
  return { x: 300 + Math.cos(a) * 215, y: 212 + Math.sin(a) * 145 };
});

function moveLight(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty('--light-x', ((event.clientX-rect.left)/rect.width*100).toFixed(1)+'%');
  event.currentTarget.style.setProperty('--light-y', ((event.clientY-rect.top)/rect.height*100).toFixed(1)+'%');
}

function ToolArt({ index }: { index: number }) {
  return <svg className="cf-tool-art" viewBox="0 0 180 66" aria-hidden="true" focusable="false">
    {index===0 && <><path d="M0 54 C16 54 18 38 35 43 S60 57 75 36 S95 39 108 25 S136 30 151 13 L180 6V66H0Z" fill="#ffd54a" opacity=".075"/><path d="M0 54 C16 54 18 38 35 43 S60 57 75 36 S95 39 108 25 S136 30 151 13 L180 6" fill="none" stroke="#ffd54a" strokeWidth="1.2"/></>}
    {index===1 && <>{[42,32,22].map((y,i)=><path key={y} d={'M90 '+(y-14)+' 135 '+y+' 90 '+(y+14)+' 45 '+y+'Z'} fill={i===2?'#343232':'#18191d'} stroke={i===2?'#ffd54a':'#a7adb7'} strokeOpacity={i===2?'.85':'.3'}/>)}</>}
    {index===2 && <>{[0,1,2].map(i=><path key={i} d={'M-8 '+(60+i*10)+' Q68 '+(-10+i*10)+' 185 '+(13+i*10)} fill="none" stroke={i===1?'#ffd54a':'#a7adb7'} strokeOpacity={i===1?'.9':'.25'}/>)}<circle cx="118" cy="22" r="3" fill="#ffd54a" className="cf-art-spark"/></>}
    {index===3 && <>{[13,20,17,32,25,40,35,49].map((h,i)=><rect key={i} x={15+i*20} y={62-h} width="9" height={h} fill={i===7?'#ffd54a':'#a7adb7'} opacity={i===7?'.9':.14+i*.045}/>)}</>}
    {index===4 && <><ellipse cx="90" cy="49" rx="68" ry="13" fill="none" stroke="#a7adb7" opacity=".25"/><ellipse cx="90" cy="46" rx="42" ry="10" fill="none" stroke="#ffd54a" opacity=".7"/><path d="M75 42V18L90 9l15 9v24l-15 9Z M90 9v42" fill="#252629" stroke="#a7adb7" strokeOpacity=".5"/></>}
    {index===5 && <><ellipse cx="90" cy="48" rx="62" ry="12" fill="none" stroke="#a7adb7" opacity=".25"/><ellipse cx="90" cy="43" rx="39" ry="8" fill="none" stroke="#ffd54a" opacity=".65"/><circle cx="90" cy="28" r="19" fill="#17191d" stroke="#a7adb7" strokeOpacity=".45"/><circle cx="90" cy="24" r="5" fill="none" stroke="#ffd54a"/><path d="M81 36q9-12 18 0" fill="none" stroke="#ffd54a"/></>}
  </svg>;
}

export default function Home() {
  const { isConnected, connectWallet, network, balance, chainId, supportedNetworks } = useWallet();
  const [selected, setSelected] = useState(0);
  const current = actions[selected];
  const CurrentIcon = current.icon;
  const symbol = supportedNetworks.find(item=>item.chainId===chainId)?.nativeCurrency.symbol || 'native';
  return <div className="cf-home cf-immersive">
    <section className="cf-hero cf-immersive-hero">
      <div className="cf-hero-copy">
        <p className="cf-eyebrow cf-intro-label">YOUR ON-CHAIN WORKSPACE <span className="cf-label-rule"/></p>
        <h1><span className="cf-hero-line">Follow the flow.</span><span className="cf-hero-line">Stay in control.</span></h1>
        <p className="cf-lead">One space to understand your wallet, explore token activity and navigate governance. Everything starts with your connection.</p>
        <div className="cf-actions">
          {isConnected ? <Link className="cf-button cf-primary" to="/dashboard">Open workspace <ArrowUpRight size={18}/></Link> : <button type="button" className="cf-button cf-primary" onClick={connectWallet}><Wallet size={18}/> Connect wallet <ArrowUpRight size={16}/></button>}
          <Link className="cf-button cf-secondary" to="/analytics">Explore analytics <ArrowRight size={17}/></Link>
        </div>
        <p className="cf-micro"><Shield size={15} aria-hidden="true"/> Demo token operations do not broadcast transactions.</p>
        <div className="cf-hero-index"><Fingerprint size={19} aria-hidden="true"/><span>YOUR CONNECTION.<br/>YOUR DECISIONS.</span><span className="cf-index-rule"/></div>
      </div>
      <div className="cf-atlas" onPointerMove={moveLight} onPointerLeave={e=>{e.currentTarget.style.removeProperty('--light-x');e.currentTarget.style.removeProperty('--light-y');}}>
        <div className="cf-atlas-top"><span><Layers size={15} aria-hidden="true"/> INTERACTIVE WORKSPACE MAP</span><span>01—06</span></div>
        <div className="cf-orbit" role="group" aria-label="Explore workspace areas">
          <svg className="cf-orbit-art" viewBox="0 0 600 424" aria-hidden="true" focusable="false">
            <defs>
              <radialGradient id="cf-core-fill" cx="32%" cy="23%" r="78%"><stop stopColor="#62636a"/><stop offset=".32" stopColor="#24252a"/><stop offset=".73" stopColor="#0c0d0f"/><stop offset=".93" stopColor="#191a1c"/><stop offset="1" stopColor="#55514a"/></radialGradient>
              <linearGradient id="cf-orbit-ink" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#a7adb7" stopOpacity=".12"/><stop offset=".32" stopColor="#d8dce4" stopOpacity=".62"/><stop offset=".55" stopColor="#a7adb7" stopOpacity=".17"/><stop offset=".85" stopColor="#f2c94c" stopOpacity=".8"/><stop offset="1" stopColor="#a7adb7" stopOpacity=".12"/></linearGradient>
              <linearGradient id="cf-core-rim" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#c9cbd0"/><stop offset=".35" stopColor="#3b3c40"/><stop offset=".8" stopColor="#f2c94c"/><stop offset="1" stopColor="#292a2d"/></linearGradient>
              <filter id="cf-core-glow" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="3"/></filter>
            </defs>
            <ellipse cx="300" cy="212" rx="265" ry="173" fill="none" stroke="#a7adb7" strokeOpacity=".2" strokeDasharray="1 8"/>
            <g transform="rotate(-16 300 212)"><ellipse cx="300" cy="212" rx="230" ry="117" fill="none" stroke="url(#cf-orbit-ink)" strokeWidth="1.5"/><ellipse cx="300" cy="212" rx="168" ry="73" fill="none" stroke="url(#cf-orbit-ink)"/><ellipse cx="300" cy="212" rx="110" ry="43" fill="none" stroke="#a7adb7" strokeOpacity=".22" strokeDasharray="2 5"/><circle cx="514" cy="170" r="3" fill="#ffd54a" className="cf-art-spark"/><circle cx="115" cy="280" r="2" fill="#ffd54a" className="cf-art-spark"/><circle cx="399" cy="145" r="2.5" fill="#e9e9ed"/></g>
            {positions.map((p,i)=><g key={i}><path d={'M300 212 Q'+(p.x+300)/2+' '+(p.y+212)/2+' '+p.x+' '+p.y} className={'cf-orbit-spoke'+(selected===i?' is-selected':'')} fill="none"/><circle cx={p.x} cy={p.y} r="30" fill="none" stroke="#a7adb7" strokeOpacity=".2"/></g>)}
            <circle className="cf-orbit-pulse" cx="300" cy="212" r="84" fill="none" stroke="#ffd54a" strokeWidth="1.4"/>
            <circle cx="300" cy="212" r="82" fill="url(#cf-core-fill)" stroke="url(#cf-core-rim)" strokeWidth="1.5"/>
            <path d="M240 155 A82 82 0 0 1 282 132 M355 272 A82 82 0 0 0 378 237" fill="none" stroke="#ffd54a" strokeWidth="3" filter="url(#cf-core-glow)"/>
            <path d="M300 175l27 15v30l-27 15-27-15v-30z M273 190l27 15 27-15 M300 205v30 M300 175v30" fill="none" stroke="#ffd54a" strokeWidth="3" strokeLinejoin="round"/>
            <text x="300" y="258" textAnchor="middle" fill="#f5f7fa" fontSize="15" fontWeight="600">CryptoFlow</text>
          </svg>
          {actions.map((item,i)=><button key={item.path} type="button" className={'cf-orbit-node'+(i===selected?' is-selected':'')} style={{left:positions[i].x/6+'%',top:positions[i].y/4.24+'%'}} aria-label={'Explore '+item.title} aria-pressed={i===selected} onClick={()=>setSelected(i)}><item.icon size={23} aria-hidden="true"/><span>{item.title}</span></button>)}
        </div>
        <div className="cf-atlas-footer"><span><span className="cf-dot"/> {isConnected?(network||'Network pending'):'Wallet not connected'}</span><span>SELECT A NODE TO EXPLORE</span></div>
      </div>
      <aside className="cf-atlas-detail">
        <div className="cf-atlas-detail-copy" aria-live="polite"><div className="cf-detail-top"><span className="cf-node-icon"><CurrentIcon size={23} aria-hidden="true"/></span><div><span className="cf-atlas-kicker">AREA {current.number} / 06</span><h2>{current.title}</h2></div><span className="cf-detail-active">Selected</span></div><p>{current.detail}</p>
          {selected===0 && <div className="cf-detail-balance"><span>Native wallet balance</span><strong>{isConnected?balance:'—'} <small>{isConnected?symbol:''}</small></strong><span>{isConnected?'Provider-reported':'Connect to view balance'}</span></div>}
          <dl className="cf-detail-facts"><div><dt>Mode</dt><dd>{current.mode}</dd></div><div><dt>Connection</dt><dd>{isConnected?'Connected':'Disconnected'}</dd></div><div><dt>Network</dt><dd>{isConnected?(network||'Unknown'):'—'}</dd></div></dl>
        </div>
        <Link className="cf-atlas-open" to={current.path}>Open {current.title}<ArrowUpRight size={19} aria-hidden="true"/></Link>
      </aside>
    </section>
    <section className="cf-status-strip" aria-label="Workspace status">
      <div><Wallet size={23} aria-hidden="true"/><div><strong>{isConnected?'Connected':'Offline'}</strong><span>Wallet connection</span></div></div>
      <div><Globe size={23} aria-hidden="true"/><div><strong>{isConnected?(network||'Unknown'):'—'}</strong><span>Current network</span></div></div>
      <div><Layers size={23} aria-hidden="true"/><div><strong>06</strong><span>Workspace areas</span></div></div>
      <div><Shield size={23} aria-hidden="true"/><div><strong>Demo</strong><span>Token operations</span></div></div>
    </section>
    <section className="cf-tools" aria-labelledby="cf-tools-title">
      <div className="cf-section-title"><h2 id="cf-tools-title">Your CryptoFlow workspace</h2><span className="cf-section-rule"/><p>Six tools. One workspace.</p></div>
      <div className="cf-tool-grid">{actions.map((item,i) => <Link key={item.path} to={item.path} className="cf-tool"><div className="cf-tool-top"><item.icon size={22} aria-hidden="true"/><h3>{item.title}</h3><ArrowUpRight className="cf-tool-arrow" size={16} aria-hidden="true"/></div><p>{item.desc}</p><ToolArt index={i}/></Link>)}</div>
    </section>
  </div>;
}
