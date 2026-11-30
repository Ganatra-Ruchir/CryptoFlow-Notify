import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Wallet, Menu, X, ArrowUpRight, LogOut, Hexagon } from 'lucide-react';
import { useWallet } from '../context/WalletContext';
import NetworkSelector from './NetworkSelector';
import NotificationCenter from './NotificationCenter';
const navigationItems = [
  { path: '/', label: 'Home' }, { path: '/dashboard', label: 'Overview' },
  { path: '/mint', label: 'Mint' }, { path: '/transfer', label: 'Transfer' },
  { path: '/analytics', label: 'Analytics' }, { path: '/governance', label: 'Governance' },
  { path: '/profile', label: 'Profile' },
];
export default function Navbar() {
  const { account, isConnected, connectWallet, disconnectWallet, ensName } = useWallet();
  const [openAt, setOpenAt] = useState<string | null>(null);
  const { pathname } = useLocation();
  const open = openAt === pathname;
  const shortAddress = account ? account.slice(0, 6) + '…' + account.slice(-4) : 'Wallet';
  return <header className={isConnected ? "cf-header cf-header-connected" : "cf-header"}>
    <div className="cf-header-inner">
      <div className="cf-topbar">
        <Link to="/" className="cf-brand" aria-label="CryptoFlow home"><span className="cf-mark"><Hexagon size={24} strokeWidth={2.6} aria-hidden="true" /></span><span>CryptoFlow<small>WALLET STUDIO</small></span></Link>
        <div className="cf-top-actions">
          <span className="cf-edition">WORKSPACE / 01</span>
          {isConnected ? <><div className="cf-network"><NetworkSelector /></div><NotificationCenter /><Link to="/profile" className="cf-wallet-chip" title={account ?? undefined}><span className="cf-dot" /> <span>{ensName || shortAddress}</span></Link><button type="button" className="cf-icon-button" aria-label="Disconnect wallet" onClick={disconnectWallet}><LogOut size={19} /></button></> : <button type="button" className="cf-button cf-primary" onClick={connectWallet}><Wallet size={17} /><span>Connect wallet</span><ArrowUpRight size={15} /></button>}
          <button type="button" className="cf-menu-button cf-icon-button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="cf-navigation" onClick={() => setOpenAt(open ? null : pathname)}>{open ? <X size={21}/> : <Menu size={21}/>}</button>
        </div>
      </div>
      <nav id="cf-navigation" aria-label="Main navigation" className={'cf-nav' + (open ? ' is-open' : '')}>
        {navigationItems.map(item => <NavLink key={item.path} to={item.path} end={item.path === '/'} onClick={() => setOpenAt(null)}>{item.label}</NavLink>)}
        {isConnected && <div className="cf-mobile-network"><NetworkSelector /></div>}
      </nav>
    </div>
  </header>;
}
