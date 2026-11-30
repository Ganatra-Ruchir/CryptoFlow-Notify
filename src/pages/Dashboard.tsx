import { Link } from 'react-router-dom';
import { Wallet, Coins, Send, ArrowDownLeft, ArrowUpRight, Activity, RefreshCw } from 'lucide-react';
import { useWallet } from '../context/WalletContext';
import { useState } from 'react';
const exampleActivity = [
  { id:'mint', title:'Example mint', amount:'+100 CFT', icon:Coins },
  { id:'out', title:'Example transfer out', amount:'−25 CFT', icon:ArrowUpRight },
  { id:'in', title:'Example transfer in', amount:'+50 CFT', icon:ArrowDownLeft },
];
export default function Dashboard() {
  const { account, isConnected, balance, tokenBalance, network, chainId, supportedNetworks, gasPrice, connectWallet, refreshBalance } = useWallet();
  const [refreshing,setRefreshing] = useState(false);
  const symbol = supportedNetworks.find(item=>item.chainId===chainId)?.nativeCurrency.symbol;
  const refresh = async () => { setRefreshing(true); try { await refreshBalance(); } finally { setRefreshing(false); } };
  return <div className="cf-dashboard">
    <div className="cf-page-title"><div><p className="cf-eyebrow">02 / YOUR WORKSPACE</p><h1>Wallet overview</h1><p>Connection, balances and activity in one place.</p></div>{isConnected ? <button type="button" className="cf-button cf-secondary" onClick={refresh} disabled={refreshing}><RefreshCw size={17}/>{refreshing?'Refreshing…':'Refresh balances'}</button>:<button type="button" className="cf-button cf-primary" onClick={connectWallet}><Wallet size={17}/>Connect wallet</button>}</div>
    <section className="cf-account-strip" aria-label="Wallet connection">
      <div><span>CONNECTION</span><strong><span className="cf-dot"/> {isConnected?'Connected':'Not connected'}</strong></div>
      <div><span>NETWORK</span><strong>{isConnected?(network||'Unknown network'):'—'}</strong></div>
      <div className="cf-address"><span>ADDRESS</span><strong title={account??undefined}>{isConnected&&account?account.slice(0,10)+'…'+account.slice(-8):'—'}</strong></div>
    </section>
    <section className="cf-metrics" aria-label="Balances">
      <div className="cf-balance"><div><Wallet size={21}/><span>NATIVE BALANCE</span></div><strong>{isConnected?balance:'—'} <small>{isConnected?(symbol||'native') : ''}</small></strong><p>Provider-reported · check in your wallet</p></div>
      <div className="cf-metric"><div><Coins size={20}/><span>CFT BALANCE / DEMO</span></div><strong>{isConnected?tokenBalance:'—'} <small>{isConnected?'CFT':''}</small></strong><p>Simulated, not an asset holding</p></div>
      <div className="cf-metric"><div><Activity size={20}/><span>GAS QUOTE</span></div><strong>{isConnected?gasPrice:'—'} <small>{isConnected?'gwei':''}</small></strong><p>Provider quote, not a guaranteed fee</p></div>
    </section>
    <div className="cf-dashboard-grid">
      <section className="cf-surface">
        <div className="cf-section-title"><div><p className="cf-eyebrow">ACTIVITY / PREVIEW</p><h2>Transaction examples</h2></div></div>
        <p className="cf-muted">Illustrative entries only. No on-chain history is available here.</p>
        {exampleActivity.map(item=><div className="cf-activity-row" key={item.id}><span className="cf-node-icon"><item.icon size={19}/></span><div><strong>{item.title}</strong><small>Example · no transaction hash</small></div><b>{item.amount}</b></div>)}
      </section>
      <section className="cf-surface"><p className="cf-eyebrow">QUICK ACTIONS</p><h2>Move with clarity.</h2><p className="cf-muted">Explore the demo without broadcasting tokens.</p><div className="cf-quick-links"><Link to="/mint"><Coins size={19}/>Mint tokens<ArrowUpRight size={17}/></Link><Link to="/transfer"><Send size={19}/>Transfer tokens<ArrowUpRight size={17}/></Link><Link to="/analytics"><Activity size={19}/>Token analytics<ArrowUpRight size={17}/></Link></div></section>
    </div>
  </div>;
}
