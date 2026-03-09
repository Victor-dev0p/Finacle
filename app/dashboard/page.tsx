'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'

/* ── responsive hook ───────────────────────────────── */
function useIsMobile(breakpoint = 768) {
  const [isMobile, setIsMobile] = React.useState(false)
  React.useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < breakpoint)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [breakpoint])
  return isMobile
}

/* ── types ─────────────────────────────────────────── */
type TxType = 'deposit' | 'withdrawal' | 'transfer' | 'crypto'
type TxStatus = 'completed' | 'pending'
type AdvisoryTag = 'buy' | 'watch' | 'hold'

interface Transaction { desc: string; type: TxType; date: string; amount: string; positive: boolean; status: TxStatus }
interface AdvisorySignal { tag: AdvisoryTag; title: string; desc: string; time: string }

/* ── data ──────────────────────────────────────────── */
const transactions: Transaction[] = [
  { desc: 'Deposit from John M.', type: 'deposit', date: 'Mar 8, 2026', amount: '+$5,000', positive: true, status: 'completed' },
  { desc: 'BTC Investment Pool', type: 'crypto', date: 'Mar 7, 2026', amount: '+$8,750', positive: true, status: 'completed' },
  { desc: 'Transfer to Sarah K.', type: 'transfer', date: 'Mar 7, 2026', amount: '-$1,200', positive: false, status: 'completed' },
  { desc: 'Withdrawal to GTBank', type: 'withdrawal', date: 'Mar 5, 2026', amount: '-$3,000', positive: false, status: 'pending' },
  { desc: 'Deposit — Stripe Card', type: 'deposit', date: 'Mar 3, 2026', amount: '+$10,000', positive: true, status: 'completed' },
]

const advisorySignals: AdvisorySignal[] = [
  { tag: 'buy', title: 'Bitcoin — Short-term momentum', desc: 'BTC breaking resistance at $82K. Target: $88K within 10 days.', time: '2 hours ago' },
  { tag: 'watch', title: 'ETH/USD — Consolidation phase', desc: 'Sideways movement expected. Wait for breakout above $3,900.', time: '6 hours ago' },
  { tag: 'hold', title: 'S&P 500 — Fed meeting watch', desc: 'Hold current equity positions pending Fed decision this week.', time: 'Yesterday' },
]

const allocations = [
  { name: 'Crypto Assets', pct: 42, color: '#B8922A' },
  { name: 'P2P Investments', pct: 28, color: '#0D1B2A' },
  { name: 'Equities', pct: 18, color: '#6366F1' },
  { name: 'Cash Reserve', pct: 12, color: '#2D7D52' },
]

const txBadge: Record<TxType, React.CSSProperties> = {
  deposit: { background: 'rgba(45,125,82,0.1)', color: '#2D7D52' },
  withdrawal: { background: 'rgba(192,57,43,0.1)', color: '#C0392B' },
  transfer: { background: 'rgba(184,146,42,0.1)', color: '#B8922A' },
  crypto: { background: 'rgba(99,102,241,0.1)', color: '#6366F1' },
}

const advisoryStyle: Record<AdvisoryTag, React.CSSProperties> = {
  buy: { background: 'rgba(45,125,82,0.1)', color: '#2D7D52' },
  watch: { background: 'rgba(184,146,42,0.1)', color: '#B8922A' },
  hold: { background: 'rgba(99,102,241,0.1)', color: '#6366F1' },
}

/* ── sidebar nav items ─────────────────────────────── */
const NAV = [
  { label: 'Overview', icon: '⬡', section: 'Main' },
  { label: 'Portfolio', icon: '📊', section: 'Main' },
  { label: 'Transfers', icon: '↔', section: 'Main', badge: '2' },
  { label: 'Investments', icon: '💹', section: 'Main' },
  { label: 'Advisory', icon: '🧭', section: 'Tools' },
  { label: 'Network', icon: '👥', section: 'Tools' },
  { label: 'Messages', icon: '💬', section: 'Tools' },
  { label: 'Settings', icon: '⚙', section: 'Account' },
  { label: 'Sign Out', icon: '←', section: 'Account', signout: true },
]

/* ── main ──────────────────────────────────────────── */
const DashboardPage: React.FC = () => {
  const router = useRouter()
  const isMobile = useIsMobile()
  const [activeChartTab, setActiveChartTab] = useState<'1W' | '1M' | '3M' | '1Y'>('1M')
  const [activeNav, setActiveNav] = useState('Overview')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [transferTo, setTransferTo] = useState('Sarah K. — Premium')
  const [transferAmount, setTransferAmount] = useState('')
  const [transferMethod, setTransferMethod] = useState('Platform Wallet')
  const [transferNote, setTransferNote] = useState('')

  const SIDEBAR_W = 240

  const SidebarContent = () => (
    <>
      <div style={{ padding: '1.6rem 1.5rem', borderBottom: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <div style={{ width: 26, height: 26, background: '#B8922A', clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)', flexShrink: 0 }} />
          <div style={{ fontFamily: 'Georgia, serif', fontSize: '0.9rem', fontWeight: 600, color: '#fff', lineHeight: 1.2 }}>Paragon Capital Reserve</div>
        </div>
        {isMobile && (
          <button onClick={() => setSidebarOpen(false)} style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.5)', fontSize: '1.2rem', cursor: 'pointer', padding: '0 0.2rem' }}>✕</button>
        )}
      </div>

      <nav style={{ padding: '1rem 0', flex: 1, overflowY: 'auto' }}>
        {['Main', 'Tools', 'Account'].map((section) => (
          <div key={section}>
            <div style={{ fontSize: '0.62rem', fontWeight: 500, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.25)', padding: '0 1.5rem', marginBottom: '0.3rem', marginTop: '1rem' }}>{section}</div>
            {NAV.filter((i) => i.section === section).map((item) => (
              <a key={item.label} href="#"
                onClick={(e) => {
                  e.preventDefault()
                  if (item.signout) { router.push('/') }
                  else { setActiveNav(item.label); if (isMobile) setSidebarOpen(false) }
                }}
                style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.65rem 1.5rem', fontSize: '0.85rem', color: activeNav === item.label ? '#fff' : 'rgba(255,255,255,0.5)', cursor: 'pointer', borderLeft: `2px solid ${activeNav === item.label ? '#B8922A' : 'transparent'}`, background: activeNav === item.label ? 'rgba(255,255,255,0.06)' : 'none', textDecoration: 'none', transition: 'all 0.15s' }}>
                <span style={{ fontSize: '0.95rem', width: 18, textAlign: 'center' }}>{item.icon}</span>
                {item.label}
                {item.badge && <span style={{ marginLeft: 'auto', background: '#B8922A', color: '#fff', fontSize: '0.62rem', fontWeight: 600, padding: '0.1rem 0.4rem', borderRadius: 10 }}>{item.badge}</span>}
              </a>
            ))}
          </div>
        ))}
      </nav>

      <div style={{ padding: '1rem 1.5rem', borderTop: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#B8922A', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.78rem', fontWeight: 600, color: '#fff', flexShrink: 0 }}>AK</div>
        <div>
          <div style={{ fontSize: '0.82rem', fontWeight: 500, color: '#fff' }}>Adebayo K.</div>
          <div style={{ fontSize: '0.68rem', color: '#B8922A' }}>Premium Member</div>
        </div>
      </div>
    </>
  )

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: '#F9F6F0', color: '#0D1B2A', display: 'flex', minHeight: '100vh' }}>

      {/* ── DESKTOP SIDEBAR ── */}
      {!isMobile && (
        <aside style={{ width: SIDEBAR_W, background: '#0D1B2A', minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'fixed', top: 0, left: 0, bottom: 0, zIndex: 50 }}>
          <SidebarContent />
        </aside>
      )}

      {/* ── MOBILE SIDEBAR OVERLAY ── */}
      {isMobile && sidebarOpen && (
        <>
          {/* backdrop */}
          <div onClick={() => setSidebarOpen(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 49 }} />
          {/* drawer */}
          <aside style={{ width: SIDEBAR_W, background: '#0D1B2A', height: '100vh', display: 'flex', flexDirection: 'column', position: 'fixed', top: 0, left: 0, zIndex: 50, boxShadow: '4px 0 20px rgba(0,0,0,0.3)' }}>
            <SidebarContent />
          </aside>
        </>
      )}

      {/* ── MAIN ── */}
      <div style={{ marginLeft: isMobile ? 0 : SIDEBAR_W, flex: 1, display: 'flex', flexDirection: 'column', minHeight: '100vh', minWidth: 0 }}>

        {/* TOPBAR */}
        <div style={{ background: '#fff', borderBottom: '1px solid #E8DFC8', padding: isMobile ? '0.85rem 1rem' : '1rem 2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 40 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            {isMobile && (
              <button onClick={() => setSidebarOpen(true)} style={{ background: 'none', border: 'none', fontSize: '1.3rem', cursor: 'pointer', color: '#0D1B2A', padding: '0.2rem', lineHeight: 1 }}>☰</button>
            )}
            <div style={{ fontFamily: 'Georgia, serif', fontSize: isMobile ? '1.05rem' : '1.4rem', fontWeight: 500, color: '#0D1B2A' }}>
              {isMobile ? 'Overview' : 'Good morning, Adebayo'}
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: isMobile ? '0.5rem' : '1rem' }}>
            {!isMobile && <span style={{ fontSize: '0.78rem', color: '#718096' }}>Monday, March 9, 2026</span>}
            <button style={{ width: 34, height: 34, borderRadius: '50%', border: '1px solid #E8DFC8', background: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.95rem', position: 'relative' }}>
              🔔
              <div style={{ position: 'absolute', top: 5, right: 5, width: 7, height: 7, borderRadius: '50%', background: '#B8922A', border: '1.5px solid #fff' }} />
            </button>
            {isMobile && (
              <div style={{ width: 30, height: 30, borderRadius: '50%', background: '#B8922A', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.72rem', fontWeight: 700, color: '#fff' }}>AK</div>
            )}
          </div>
        </div>

        {/* CONTENT */}
        <div style={{ padding: isMobile ? '1rem' : '2rem', flex: 1 }}>

          {/* SUMMARY CARDS */}
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr 1fr' : 'repeat(4, 1fr)', gap: '0.8rem', marginBottom: isMobile ? '1rem' : '2rem' }}>
            {[
              { label: 'Total Portfolio', value: '$148,420', change: '↑ +$4,212 this month', up: true, accent: true },
              { label: 'Available', value: '$23,840', change: 'Ready to invest', up: false, accent: false },
              { label: 'Investments', value: '$98,600', change: '↑ 18.3% ROI', up: true, accent: false },
              { label: 'Withdrawn', value: '$41,200', change: 'Lifetime earnings', up: false, accent: false },
            ].map((card) => (
              <div key={card.label} style={{ background: card.accent ? '#0D1B2A' : '#fff', border: `1px solid ${card.accent ? '#0D1B2A' : '#E8DFC8'}`, borderRadius: 8, padding: isMobile ? '1rem' : '1.5rem', position: 'relative', overflow: 'hidden' }}>
                <div style={{ fontSize: '0.68rem', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', color: card.accent ? 'rgba(255,255,255,0.4)' : '#718096', marginBottom: '0.5rem' }}>{card.label}</div>
                <div style={{ fontFamily: 'Georgia, serif', fontSize: isMobile ? '1.3rem' : '1.9rem', fontWeight: 500, color: card.accent ? '#fff' : '#0D1B2A', lineHeight: 1.2 }}>{card.value}</div>
                <div style={{ fontSize: '0.68rem', fontWeight: 500, marginTop: '0.3rem', color: card.up ? '#2D7D52' : '#718096' }}>{card.change}</div>
                <div style={{ position: 'absolute', bottom: -10, right: -10, width: 50, height: 50, borderRadius: '50%', background: 'rgba(184,146,42,0.08)' }} />
              </div>
            ))}
          </div>

          {/* DASHBOARD GRID — stacked on mobile */}
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 360px', gap: '1rem' }}>

            {/* LEFT COLUMN */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', minWidth: 0 }}>

              {/* CHART */}
              <div style={{ background: '#fff', border: '1px solid #E8DFC8', borderRadius: 8, overflow: 'hidden' }}>
                <div style={{ padding: '1rem 1.2rem', borderBottom: '1px solid #E8DFC8', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <div style={{ fontFamily: 'Georgia, serif', fontSize: '1rem', fontWeight: 500 }}>Portfolio Performance</div>
                  <div style={{ display: 'flex', border: '1px solid #E8DFC8', borderRadius: 4, overflow: 'hidden' }}>
                    {(['1W', '1M', '3M', '1Y'] as const).map((tab) => (
                      <button key={tab} onClick={() => setActiveChartTab(tab)}
                        style={{ padding: '0.4rem 0.7rem', fontSize: '0.75rem', fontWeight: 500, color: activeChartTab === tab ? '#fff' : '#4A5568', background: activeChartTab === tab ? '#0D1B2A' : 'none', border: 'none', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }}>
                        {tab}
                      </button>
                    ))}
                  </div>
                </div>
                <div style={{ padding: '1.2rem' }}>
                  <div style={{ height: isMobile ? 120 : 160, marginBottom: '0.8rem' }}>
                    <svg width="100%" height="100%" viewBox="0 0 600 160" preserveAspectRatio="none">
                      <defs>
                        <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#B8922A" stopOpacity="0.18" />
                          <stop offset="100%" stopColor="#B8922A" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <line x1="0" y1="40" x2="600" y2="40" stroke="#E8DFC8" strokeWidth="1" />
                      <line x1="0" y1="80" x2="600" y2="80" stroke="#E8DFC8" strokeWidth="1" />
                      <line x1="0" y1="120" x2="600" y2="120" stroke="#E8DFC8" strokeWidth="1" />
                      <path d="M0,120 L50,110 L100,105 L150,115 L200,90 L250,75 L300,80 L350,60 L400,55 L450,45 L500,40 L550,30 L600,20 L600,160 L0,160 Z" fill="url(#chartGrad)" />
                      <path d="M0,120 L50,110 L100,105 L150,115 L200,90 L250,75 L300,80 L350,60 L400,55 L450,45 L500,40 L550,30 L600,20" fill="none" stroke="#B8922A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                      <circle cx="600" cy="20" r="4" fill="#B8922A" />
                    </svg>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.65rem', color: '#718096' }}>
                    {(isMobile ? ['Mar 1', 'Mar 9', 'Mar 17', 'Mar 25'] : ['Mar 1', 'Mar 5', 'Mar 9', 'Mar 13', 'Mar 17', 'Mar 21', 'Mar 25', 'Mar 29']).map((d, i) => (
                      <span key={i}>{d}</span>
                    ))}
                  </div>
                </div>
              </div>

              {/* TRANSACTIONS */}
              <div style={{ background: '#fff', border: '1px solid #E8DFC8', borderRadius: 8, overflow: 'hidden' }}>
                <div style={{ padding: '1rem 1.2rem', borderBottom: '1px solid #E8DFC8', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ fontFamily: 'Georgia, serif', fontSize: '1rem', fontWeight: 500 }}>Recent Transactions</div>
                  <a href="#" style={{ fontSize: '0.78rem', fontWeight: 500, color: '#B8922A', textDecoration: 'none' }}>View all →</a>
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: isMobile ? 480 : 'auto' }}>
                    <thead>
                      <tr>
                        {['Description', 'Type', 'Date', 'Amount', 'Status'].map((h) => (
                          <th key={h} style={{ fontSize: '0.65rem', fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#718096', padding: '0 1rem 0.75rem', textAlign: 'left', borderBottom: '1px solid #E8DFC8', whiteSpace: 'nowrap' }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {transactions.map((tx, i) => (
                        <tr key={i}>
                          <td style={{ padding: '0.8rem 1rem', fontSize: '0.82rem', borderBottom: i < transactions.length - 1 ? '1px solid #E8DFC8' : 'none', whiteSpace: 'nowrap' }}>{tx.desc}</td>
                          <td style={{ padding: '0.8rem 1rem', borderBottom: i < transactions.length - 1 ? '1px solid #E8DFC8' : 'none' }}>
                            <span style={{ ...txBadge[tx.type], fontSize: '0.68rem', fontWeight: 500, padding: '0.2rem 0.55rem', borderRadius: 10, display: 'inline-block', textTransform: 'capitalize', whiteSpace: 'nowrap' }}>{tx.type}</span>
                          </td>
                          <td style={{ padding: '0.8rem 1rem', fontSize: '0.8rem', color: '#718096', borderBottom: i < transactions.length - 1 ? '1px solid #E8DFC8' : 'none', whiteSpace: 'nowrap' }}>{tx.date}</td>
                          <td style={{ padding: '0.8rem 1rem', fontSize: '0.82rem', fontWeight: 600, color: tx.positive ? '#2D7D52' : '#C0392B', borderBottom: i < transactions.length - 1 ? '1px solid #E8DFC8' : 'none', whiteSpace: 'nowrap' }}>{tx.amount}</td>
                          <td style={{ padding: '0.8rem 1rem', borderBottom: i < transactions.length - 1 ? '1px solid #E8DFC8' : 'none', whiteSpace: 'nowrap' }}>
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.75rem', color: tx.status === 'completed' ? '#2D7D52' : '#B8922A' }}>
                              <span style={{ width: 6, height: 6, borderRadius: '50%', background: tx.status === 'completed' ? '#2D7D52' : '#B8922A', display: 'inline-block', flexShrink: 0 }} />
                              {tx.status.charAt(0).toUpperCase() + tx.status.slice(1)}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

              {/* QUICK TRANSFER */}
              <div style={{ background: '#fff', border: '1px solid #E8DFC8', borderRadius: 8, overflow: 'hidden' }}>
                <div style={{ padding: '1rem 1.2rem', borderBottom: '1px solid #E8DFC8' }}>
                  <div style={{ fontFamily: 'Georgia, serif', fontSize: '1rem', fontWeight: 500 }}>Quick Transfer</div>
                </div>
                <div style={{ padding: '1.2rem' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                    {[
                      { label: 'Send To', value: transferTo, onChange: setTransferTo, options: ['Sarah K. — Premium', 'John M. — Institutional', 'Emeka D. — Standard', '+ Add new recipient'] },
                      { label: 'Method', value: transferMethod, onChange: setTransferMethod, options: ['Platform Wallet', 'Escrow Transfer', 'Crypto (BTC)', 'Crypto (ETH)'] },
                    ].map((field) => (
                      <div key={field.label} style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                        <label style={{ fontSize: '0.68rem', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#718096' }}>{field.label}</label>
                        <select value={field.value} onChange={(e) => field.onChange(e.target.value)}
                          style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.85rem', padding: '0.65rem 0.8rem', border: '1px solid #E8DFC8', borderRadius: 4, background: '#F9F6F0', color: '#0D1B2A', outline: 'none' }}>
                          {field.options.map((o) => <option key={o}>{o}</option>)}
                        </select>
                      </div>
                    ))}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                      <label style={{ fontSize: '0.68rem', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#718096' }}>Amount</label>
                      <div style={{ position: 'relative' }}>
                        <span style={{ position: 'absolute', left: '0.8rem', top: '50%', transform: 'translateY(-50%)', fontSize: '0.85rem', color: '#718096' }}>$</span>
                        <input type="number" placeholder="0.00" value={transferAmount} onChange={(e) => setTransferAmount(e.target.value)}
                          style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.85rem', padding: '0.65rem 0.8rem 0.65rem 1.8rem', border: '1px solid #E8DFC8', borderRadius: 4, background: '#F9F6F0', color: '#0D1B2A', outline: 'none', width: '100%' }} />
                      </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                      <label style={{ fontSize: '0.68rem', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#718096' }}>Note (optional)</label>
                      <input type="text" placeholder="Investment for Q2 pool..." value={transferNote} onChange={(e) => setTransferNote(e.target.value)}
                        style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.85rem', padding: '0.65rem 0.8rem', border: '1px solid #E8DFC8', borderRadius: 4, background: '#F9F6F0', color: '#0D1B2A', outline: 'none', width: '100%' }} />
                    </div>
                    <button style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.85rem', fontWeight: 500, color: '#fff', background: '#0D1B2A', border: 'none', padding: '0.8rem', borderRadius: 4, cursor: 'pointer', width: '100%', transition: 'background 0.2s' }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = '#B8922A')}
                      onMouseLeave={(e) => (e.currentTarget.style.background = '#0D1B2A')}>
                      Send Transfer →
                    </button>
                  </div>
                </div>
              </div>

              {/* ALLOCATION */}
              <div style={{ background: '#fff', border: '1px solid #E8DFC8', borderRadius: 8, overflow: 'hidden' }}>
                <div style={{ padding: '1rem 1.2rem', borderBottom: '1px solid #E8DFC8', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ fontFamily: 'Georgia, serif', fontSize: '1rem', fontWeight: 500 }}>Allocation</div>
                  <a href="#" style={{ fontSize: '0.78rem', fontWeight: 500, color: '#B8922A', textDecoration: 'none' }}>Rebalance</a>
                </div>
                <div style={{ padding: '1.2rem' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                    {allocations.map((a) => (
                      <div key={a.name} style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem' }}>
                          <span style={{ fontWeight: 500 }}>{a.name}</span>
                          <span style={{ color: '#718096' }}>{a.pct}%</span>
                        </div>
                        <div style={{ height: 5, background: '#E8DFC8', borderRadius: 3, overflow: 'hidden' }}>
                          <div style={{ width: `${a.pct}%`, height: '100%', background: a.color, borderRadius: 3 }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* ADVISORY */}
              <div style={{ background: '#fff', border: '1px solid #E8DFC8', borderRadius: 8, overflow: 'hidden' }}>
                <div style={{ padding: '1rem 1.2rem', borderBottom: '1px solid #E8DFC8', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ fontFamily: 'Georgia, serif', fontSize: '1rem', fontWeight: 500 }}>Advisory Signals</div>
                  <a href="#" style={{ fontSize: '0.78rem', fontWeight: 500, color: '#B8922A', textDecoration: 'none' }}>All signals</a>
                </div>
                <div style={{ padding: '0.8rem 1.2rem' }}>
                  {advisorySignals.map((signal, i) => (
                    <div key={i} style={{ padding: '0.8rem 0', borderBottom: i < advisorySignals.length - 1 ? '1px solid #E8DFC8' : 'none' }}>
                      <span style={{ ...advisoryStyle[signal.tag], fontSize: '0.65rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', padding: '0.18rem 0.5rem', borderRadius: 10, display: 'inline-block', marginBottom: '0.4rem' }}>{signal.tag.toUpperCase()}</span>
                      <div style={{ fontSize: '0.83rem', fontWeight: 500 }}>{signal.title}</div>
                      <div style={{ fontSize: '0.76rem', color: '#4A5568', marginTop: '0.2rem', lineHeight: 1.5 }}>{signal.desc}</div>
                      <div style={{ fontSize: '0.68rem', color: '#718096', marginTop: '0.35rem' }}>{signal.time}</div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DashboardPage