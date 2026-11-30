import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Mint from './pages/Mint';
import Transfer from './pages/Transfer';
import Profile from './pages/Profile';
import Governance from './pages/Governance';
import { WalletProvider } from './context/WalletContext';
import { ToastProvider } from './context/ToastContext';
import { NotificationProvider } from './context/NotificationContext';
import { ProfileProvider } from './context/ProfileContext';
import { GovernanceProvider } from './context/GovernanceContext';
import Toast from './components/Toast';
const Analytics = lazy(() => import('./pages/Analytics'));
const demoNotes: Record<string, string> = {
  '/dashboard': 'Wallet information comes from your provider. CFT balances and activity examples are simulated.',
  '/mint': 'Practice only. This workflow simulates minting; it does not submit a blockchain transaction.',
  '/transfer': 'Practice only. This workflow simulates transfers; it does not send tokens.',
  '/governance': 'Proposals and votes are demonstration data, not on-chain governance.',
  '/analytics': 'Illustrative token metrics and charts. Not live market data.',
  '/profile': 'Wallet details depend on your provider. CFT balance is simulated.',
};
function Workspace() {
  const { pathname } = useLocation();
  return <div className="cf-shell">
    <a className="cf-skip" href="#main-content">Skip to content</a>
    <Navbar />
    <main id="main-content" className="cf-main" tabIndex={-1}>
      {demoNotes[pathname] && <aside className="cf-notice" aria-label="Data status"><span>DEMO</span><p>{demoNotes[pathname]}</p></aside>}
      <Suspense fallback={<p className="cf-loading" role="status">Loading workspace…</p>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/mint" element={<Mint />} />
          <Route path="/transfer" element={<Transfer />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/governance" element={<Governance />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </Suspense>
    </main>
    <footer className="cf-footer"><span>CryptoFlow / Wallet workspace</span><span>Prototype · No real token transactions</span></footer>
    <Toast />
  </div>;
}
export default function App() {
  return <WalletProvider><ProfileProvider><NotificationProvider><GovernanceProvider><ToastProvider><Router><Workspace /></Router></ToastProvider></GovernanceProvider></NotificationProvider></ProfileProvider></WalletProvider>;
}
