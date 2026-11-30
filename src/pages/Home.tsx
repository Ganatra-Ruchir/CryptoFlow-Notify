import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight, Wallet, Coins, Send, Vote, Activity, Bell, Shield } from 'lucide-react';
import { useWallet } from '../context/WalletContext';
const actions = [
  { path: '/dashboard', title: 'Wallet overview', desc: 'View balances and wallet activity.', icon: Wallet, number: '01' },
  { path: '/mint', title: 'Mint tokens', desc: 'Explore the CFT minting demo.', icon: Coins, number: '02' },
  { path: '/transfer', title: 'Transfer tokens', desc: 'Practice sending CFT.', icon: Send, number: '03' },
  { path: '/analytics', title: 'Analytics', desc: 'Explore illustrative token metrics.', icon: Activity, number: '04' },
  { path: '/governance', title: 'Governance', desc: 'Explore proposals and sample votes.', icon: Vote, number: '05' },
  { path: '/profile', title: 'Wallet profile', desc: 'Manage your connection and network.', icon: Shield, number: '06' },
];
export default function Home() {
  const { isConnected, connectWallet, network } = useWallet();
  return <div className="cf-home">
    <section className="cf-hero">
      <div className="cf-hero-copy">
        <p className="cf-eyebrow"><span className="cf-dot" /> YOUR ON-CHAIN WORKSPACE</p>
        <h1>Follow the flow<span>.</span><br/>Stay in control<span>.</span></h1>
        <p className="cf-lead">A considered space for wallet activity, token workflows and governance. Understand your connection before you take the next step.</p>
        <div className="cf-actions">
          {isConnected ? <Link className="cf-button cf-primary" to="/dashboard">Open workspace <ArrowUpRight size={18}/></Link> : <button type="button" className="cf-button cf-primary" onClick={connectWallet}>Connect wallet <ArrowUpRight size={18}/></button>}
          <Link className="cf-button cf-secondary" to="/analytics">Explore analytics <ArrowRight size={17}/></Link>
        </div>
        <p className="cf-micro"><Shield size={15}/> Demo token operations do not broadcast transactions.</p>
      </div>
      <div className="cf-flow-panel">
        <div className="cf-flow-top"><span>FLOW / CONNECTION MAP</span><Activity size={18} aria-hidden="true"/></div>
        <div className="cf-flow-node cf-flow-root">
          <span className="cf-node-icon"><Wallet size={23}/></span>
          <div><strong>Your wallet</strong><small>{isConnected ? 'Provider connected' : 'Not connected'}</small></div>
          <span className={'cf-status' + (isConnected ? ' connected' : '')}>{isConnected ? 'Connected' : 'Offline'}</span>
        </div>
        <div className="cf-flow-connector" aria-hidden="true"><i/><i/><i/></div>
        <div className="cf-flow-branches">
          <Link className="cf-flow-node" to="/dashboard"><Activity size={23}/><strong>Activity</strong><small>Overview</small></Link>
          <Link className="cf-flow-node" to="/transfer"><Send size={23}/><strong>Tokens</strong><small>Practice</small></Link>
          <Link className="cf-flow-node" to="/governance"><Vote size={23}/><strong>Govern</strong><small>Demo</small></Link>
        </div>
        <div className="cf-flow-bottom"><span><span className="cf-dot"/> {isConnected ? (network || 'Network pending') : 'Awaiting wallet connection'}</span><Bell size={17} aria-label="Notification workspace"/></div>
      </div>
    </section>
    <section className="cf-tools" aria-labelledby="cf-tools-title">
      <div className="cf-section-title"><div><p className="cf-eyebrow">01 / WORKSPACE</p><h2 id="cf-tools-title">Everything in reach.</h2></div><p>Choose your next action.</p></div>
      <div className="cf-tool-grid">{actions.map(item => <Link key={item.path} to={item.path} className="cf-tool"><div className="cf-tool-top"><item.icon size={24} aria-hidden="true"/><span>{item.number}</span></div><h3>{item.title}</h3><p>{item.desc}</p><ArrowUpRight className="cf-tool-arrow" size={18} aria-hidden="true"/></Link>)}</div>
    </section>
  </div>;
}
