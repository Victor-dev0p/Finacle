'use client'

import React, { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { ParagonLogoSVG } from '../components/ParagonLogo'

/* ── responsive hook ───────────────────────────────── */
function useIsMobile(breakpoint = 768) {
  const [isMobile, setIsMobile] = useState(false)
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < breakpoint)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [breakpoint])
  return isMobile
}

/* ── small reusable bits ───────────────────────────── */
const SectionEyebrow: React.FC<{ icon: string; label: string }> = ({ icon, label }) => (
  <div>
    <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#F5A623', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '1rem', marginBottom: '1rem' }}>{icon}</div>
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', fontWeight: 800, color: '#1B7A4A', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.8rem' }}>{label}</div>
  </div>
)

const CheckList: React.FC<{ items: string[] }> = ({ items }) => (
  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
    {items.map((item, i) => (
      <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', fontSize: '0.92rem', fontWeight: 600, color: '#1a1a2e' }}>
        <span style={{ width: 24, height: 24, borderRadius: '50%', background: '#1B7A4A', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 900, flexShrink: 0 }}>✓</span>
        {item}
      </li>
    ))}
  </ul>
)

/* ── main component ────────────────────────────────── */
const LandingPage: React.FC = () => {
  const router = useRouter()
  const isMobile = useIsMobile()
  const [activeTab, setActiveTab] = useState<'credit' | 'debit'>('credit')
  const [menuOpen, setMenuOpen] = useState(false)
  const observerRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement
            el.style.opacity = '1'
            el.style.transform = 'translateY(0)'
          }
        })
      },
      { threshold: 0.1 }
    )
    observerRefs.current.forEach((el) => {
      if (el) {
        el.style.opacity = '0'
        el.style.transform = 'translateY(20px)'
        el.style.transition = 'all 0.7s ease'
        observer.observe(el)
      }
    })
    return () => observer.disconnect()
  }, [])

  const addRef = (el: HTMLDivElement | null) => {
    if (el && !observerRefs.current.includes(el)) observerRefs.current.push(el)
  }

  const px = isMobile ? '1.2rem' : '4rem'
  const sectionPad = isMobile ? '3rem 1.2rem' : '5rem 4rem'
  const twoCol = isMobile
    ? { display: 'flex' as const, flexDirection: 'column' as const, gap: '2.5rem' }
    : { display: 'grid' as const, gridTemplateColumns: '1fr 1fr', alignItems: 'center' as const, gap: '4rem' }

  return (
    <div style={{ fontFamily: 'Nunito, sans-serif', color: '#1a1a2e', background: '#fff', overflowX: 'hidden' }}>

      {/* ── TOPBAR ── */}
      <div style={{ background: '#f8f9fa', borderBottom: '1px solid #E5E7EB', padding: `0.4rem ${px}`, display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '0.75rem', color: '#6B7280', flexWrap: 'wrap' }}>
        <select style={{ fontFamily: 'Nunito, sans-serif', fontSize: '0.75rem', border: '1px solid #E5E7EB', background: '#fff', padding: '0.2rem 0.5rem', borderRadius: 4, color: '#1a1a2e' }}>
          <option>Select Language</option>
          <option>English</option>
          <option>French</option>
          <option>Spanish</option>
        </select>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
          Powered by <span style={{ color: '#4285F4', fontWeight: 700 }}>G</span>oogle Translate
        </div>
      </div>

      {/* ── NAV ── */}
      <nav style={{ background: '#fff', padding: `1rem ${isMobile ? '1.2rem' : '3rem'}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #E5E7EB', position: 'sticky', top: 0, zIndex: 100, boxShadow: '0 1px 8px rgba(0,0,0,0.06)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', cursor: 'pointer' }} onClick={() => router.push('/')}>
          <ParagonLogoSVG size={isMobile ? 36 : 46} />
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: '1.1' }}>
            <span style={{ fontFamily: 'Nunito, sans-serif', fontSize: isMobile ? '1.2rem' : '1.5rem', fontWeight: 900, color: '#F5A623' }}>Paragon</span>
            <span style={{ fontSize: '0.7rem', color: '#1a1a2e', fontWeight: 600, letterSpacing: '0.05em' }}>Capital Reserve</span>
          </div>
        </div>

        {/* Desktop nav links */}
        {!isMobile && (
          <ul style={{ display: 'flex', gap: '2rem', listStyle: 'none' }}>
            {['About', 'Product', 'Card', 'Loan', 'Contacts'].map((link) => (
              <li key={link}><a href={`#${link.toLowerCase()}`} style={{ fontSize: '0.88rem', fontWeight: 600, color: '#1a1a2e', textDecoration: 'none' }}>{link}</a></li>
            ))}
            <li><span onClick={() => router.push('/dashboard')} style={{ fontSize: '0.88rem', fontWeight: 700, color: '#E53E3E', cursor: 'pointer' }}>Sign In</span></li>
          </ul>
        )}

        {/* Desktop CTA / Mobile hamburger */}
        {isMobile ? (
          <button onClick={() => setMenuOpen(!menuOpen)} style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: '#1a1a2e', padding: '0.2rem 0.5rem' }}>
            {menuOpen ? '✕' : '☰'}
          </button>
        ) : (
          <button style={{ background: '#F5A623', color: '#fff', border: 'none', padding: '0.65rem 1.6rem', borderRadius: 50, fontFamily: 'Nunito, sans-serif', fontSize: '0.88rem', fontWeight: 700, cursor: 'pointer' }} onClick={() => router.push('/dashboard')}>Open Account</button>
        )}
      </nav>

      {/* Mobile dropdown menu */}
      {isMobile && menuOpen && (
        <div style={{ background: '#fff', borderBottom: '1px solid #E5E7EB', padding: '1rem 1.2rem', display: 'flex', flexDirection: 'column', gap: '0.2rem', boxShadow: '0 4px 12px rgba(0,0,0,0.08)', position: 'sticky', top: 58, zIndex: 99 }}>
          {['About', 'Product', 'Card', 'Loan', 'Contacts'].map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setMenuOpen(false)} style={{ padding: '0.75rem 0.5rem', fontSize: '0.95rem', fontWeight: 600, color: '#1a1a2e', textDecoration: 'none', borderBottom: '1px solid #f3f4f6' }}>{link}</a>
          ))}
          <span onClick={() => { setMenuOpen(false); router.push('/dashboard') }} style={{ padding: '0.75rem 0.5rem', fontSize: '0.95rem', fontWeight: 700, color: '#E53E3E', cursor: 'pointer', borderBottom: '1px solid #f3f4f6' }}>Sign In</span>
          <button onClick={() => { setMenuOpen(false); router.push('/dashboard') }} style={{ background: '#F5A623', color: '#fff', border: 'none', padding: '0.75rem', borderRadius: 50, fontFamily: 'Nunito, sans-serif', fontSize: '0.9rem', fontWeight: 700, cursor: 'pointer', marginTop: '0.5rem' }}>Open Account</button>
        </div>
      )}

      {/* ── HERO ── */}
      <section style={{ background: '#EBF4FF', padding: isMobile ? '3rem 1.2rem 4rem' : '5rem 4rem 3rem', position: 'relative', overflow: 'hidden', minHeight: isMobile ? 'auto' : '85vh', display: 'flex', alignItems: 'center' }}>
        <div style={{ position: 'absolute', top: -80, right: -80, width: 400, height: 400, borderRadius: '50%', background: 'rgba(245,166,35,0.07)', pointerEvents: 'none' }} />
        <div style={{ ...twoCol, width: '100%' }}>
          {/* left */}
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: '#fff', border: '1px solid #E5E7EB', padding: '0.35rem 1rem', borderRadius: 50, fontSize: '0.78rem', fontWeight: 700, color: '#1B7A4A', marginBottom: '1.5rem', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#1B7A4A', display: 'inline-block' }} />
              Trusted by 2M+ customers worldwide
            </div>
            <h1 style={{ fontFamily: 'Nunito, sans-serif', fontSize: isMobile ? '2.6rem' : 'clamp(2.4rem,4.5vw,3.8rem)', fontWeight: 900, lineHeight: 1.1, color: '#1a1a2e', marginBottom: '1.2rem' }}>
              Smart <span style={{ color: '#F5A623' }}>Banking</span><br />Solutions
            </h1>
            <p style={{ fontSize: '1rem', color: '#6B7280', lineHeight: 1.75, maxWidth: 480, marginBottom: '2rem' }}>
              Providing reliable banking solutions. Products and services designed to help you reach your financial goals — from anywhere in the world.
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <button style={{ background: '#F5A623', color: '#fff', border: 'none', padding: '0.75rem 1.8rem', borderRadius: 50, fontFamily: 'Nunito, sans-serif', fontSize: '0.95rem', fontWeight: 700, cursor: 'pointer' }} onClick={() => router.push('/dashboard')}>Open Account</button>
              <a href="#contact" style={{ background: 'transparent', color: '#1a1a2e', border: '2px solid #E5E7EB', padding: '0.75rem 1.8rem', borderRadius: 50, fontFamily: 'Nunito, sans-serif', fontSize: '0.95rem', fontWeight: 700, cursor: 'pointer', textDecoration: 'none', display: 'inline-block' }}>Contact Us</a>
            </div>
          </div>

          {/* Hero card — hidden on small mobile, shown on tablet+ */}
          {!isMobile && (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative' }}>
              <div style={{ width: '100%', maxWidth: 480, background: '#fff', borderRadius: 20, boxShadow: '0 20px 60px rgba(15,43,76,0.12)', padding: '2rem', position: 'relative' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                  <div>
                    <div style={{ fontSize: '0.75rem', color: '#6B7280', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Portfolio Value</div>
                    <div style={{ fontSize: '2rem', fontWeight: 900, color: '#1a1a2e' }}>$148,420</div>
                    <div style={{ fontSize: '0.78rem', color: '#1B7A4A', fontWeight: 700, marginTop: '0.2rem' }}>↑ +$4,212 (2.92%) this month</div>
                  </div>
                  <div style={{ background: '#EBF4FF', borderRadius: 10, padding: '0.5rem 0.8rem', fontSize: '0.72rem', fontWeight: 700, color: '#0F2B4C' }}>Mar 2026</div>
                </div>
                <div style={{ height: 90, display: 'flex', alignItems: 'flex-end', gap: 6, margin: '1.2rem 0' }}>
                  {[{ h: '30%', bg: '#dbeafe' }, { h: '45%', bg: '#dbeafe' }, { h: '55%', bg: '#dbeafe' }, { h: '40%', bg: '#dbeafe' },
                    { h: '65%', bg: '#F5A623', op: 0.4 }, { h: '80%', bg: '#F5A623', op: 0.6 }, { h: '90%', bg: '#F5A623' }, { h: '70%', bg: '#F5A623', op: 0.5 }
                  ].map((bar, i) => (
                    <div key={i} style={{ flex: 1, borderRadius: '4px 4px 0 0', height: bar.h, background: bar.bg, opacity: bar.op ?? 1 }} />
                  ))}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.8rem' }}>
                  {[{ val: '$2.4B', lab: 'Under Mgmt' }, { val: '18.3%', lab: 'Avg Return' }, { val: '80+', lab: 'Countries' }].map((s) => (
                    <div key={s.lab} style={{ background: '#EBF4FF', borderRadius: 10, padding: '0.8rem', textAlign: 'center' }}>
                      <div style={{ fontSize: '1rem', fontWeight: 800, color: '#1a1a2e' }}>{s.val}</div>
                      <div style={{ fontSize: '0.65rem', color: '#6B7280', fontWeight: 600, marginTop: '0.2rem' }}>{s.lab}</div>
                    </div>
                  ))}
                </div>
                <div style={{ position: 'absolute', top: -20, left: -30, background: '#fff', borderRadius: 12, padding: '0.7rem 1rem', boxShadow: '0 8px 24px rgba(0,0,0,0.12)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(27,122,74,0.1)', color: '#1B7A4A', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✓</div>
                  <div>
                    <div style={{ fontSize: '0.75rem', fontWeight: 800 }}>Deposit Confirmed</div>
                    <div style={{ fontSize: '0.67rem', color: '#6B7280' }}>+$5,000 received</div>
                  </div>
                </div>
                <div style={{ position: 'absolute', bottom: -20, right: -20, background: '#fff', borderRadius: 12, padding: '0.7rem 1rem', boxShadow: '0 8px 24px rgba(0,0,0,0.12)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(245,166,35,0.1)', color: '#F5A623', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>🔒</div>
                  <div>
                    <div style={{ fontSize: '0.75rem', fontWeight: 800 }}>Bank-grade Security</div>
                    <div style={{ fontSize: '0.67rem', color: '#6B7280' }}>256-bit encryption</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Mobile hero stats strip */}
          {isMobile && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.8rem', marginTop: '1.5rem' }}>
              {[{ val: '$2.4B', lab: 'Under Mgmt' }, { val: '18.3%', lab: 'Avg Return' }, { val: '80+', lab: 'Countries' }].map((s) => (
                <div key={s.lab} style={{ background: '#fff', borderRadius: 12, padding: '1rem', textAlign: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
                  <div style={{ fontSize: '1.1rem', fontWeight: 900, color: '#1a1a2e' }}>{s.val}</div>
                  <div style={{ fontSize: '0.65rem', color: '#6B7280', fontWeight: 600, marginTop: '0.2rem' }}>{s.lab}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── PARTNERS ── */}
      <div style={{ padding: `1.8rem ${px}`, borderTop: '1px solid #E5E7EB', borderBottom: '1px solid #E5E7EB', display: 'flex', alignItems: 'center', gap: '2rem', flexWrap: 'wrap' }}>
        <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#1a1a2e' }}>Partners</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', flexWrap: 'wrap' }}>
          <span style={{ fontStyle: 'italic', fontSize: '1.3rem', fontWeight: 900, color: '#9CA3AF' }}>stripe</span>
          <span style={{ display: 'flex' }}>
            <span style={{ width: 22, height: 22, borderRadius: '50%', background: '#EB001B', display: 'inline-block', marginRight: -6 }} />
            <span style={{ width: 22, height: 22, borderRadius: '50%', background: '#F79E1B', opacity: 0.85, display: 'inline-block' }} />
          </span>
          <span style={{ fontSize: '1.5rem', fontWeight: 900, letterSpacing: '-0.04em', color: '#9CA3AF' }}>VISA</span>
          <span style={{ fontSize: '0.7rem', fontWeight: 900, border: '2px solid #9CA3AF', padding: '0.2rem 0.4rem', borderRadius: 4, color: '#9CA3AF', lineHeight: 1.3 }}>AMERICAN<br />EXPRESS</span>
        </div>
      </div>

      {/* ── NOTIFICATIONS ── */}
      <section id="product" style={{ padding: sectionPad }}>
        <div ref={addRef} style={twoCol}>
          <div>
            <SectionEyebrow icon="🔔" label="Smart Banking" />
            <h2 style={{ fontFamily: 'Nunito, sans-serif', fontSize: 'clamp(1.6rem,3vw,2.8rem)', fontWeight: 900, lineHeight: 1.15, color: '#1a1a2e', marginBottom: '1rem' }}>Real time<br />Notifications</h2>
            <p style={{ fontSize: '0.95rem', color: '#6B7280', lineHeight: 1.75, marginBottom: '1.5rem' }}>Your customers stay informed in real time with everything happening on their account: payments, transfers, advice.</p>
            <CheckList items={['Cards that work all across the world', 'No ATM fees. No minimum balance. No overdrafts.']} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div style={{ width: isMobile ? '100%' : 380, maxWidth: 380, background: '#EBF8FF', borderRadius: 20, padding: '2rem', position: 'relative' }}>
              {[{ icon: '✉️', bg: '#EBF8FF', title: 'Transfer Alert', sub: '$2,400 received from John' },
                { icon: '🔔', bg: '#FFF3E0', title: 'Investment Update', sub: 'Your portfolio is up 3.2%' }].map((n, i) => (
                <div key={i} style={{ background: '#fff', borderRadius: 14, padding: '1rem 1.2rem', boxShadow: '0 4px 16px rgba(0,0,0,0.08)', display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: i === 0 ? '0.8rem' : 0 }}>
                  <div style={{ width: 42, height: 42, borderRadius: '50%', background: n.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', flexShrink: 0 }}>{n.icon}</div>
                  <div>
                    <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#1a1a2e' }}>{n.title}</div>
                    <div style={{ fontSize: '0.72rem', color: '#6B7280' }}>{n.sub}</div>
                  </div>
                </div>
              ))}
              <div style={{ background: '#38BDF8', color: '#fff', fontSize: '0.7rem', fontWeight: 800, padding: '0.3rem 0.8rem', borderRadius: 50, display: 'inline-block', marginTop: '0.8rem' }}>ALERT</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SAFE INVESTMENTS ── */}
      <section style={{ background: '#EBF4FF', padding: sectionPad }}>
        <div ref={addRef} style={twoCol}>
          {/* visual first on mobile */}
          <div style={{ display: 'flex', justifyContent: 'center', order: isMobile ? -1 : 0 }}>
            <div style={{ width: isMobile ? '100%' : 380, maxWidth: 380, background: '#e0f2fe', borderRadius: 20, padding: '2rem' }}>
              <div style={{ background: '#fff', borderRadius: 14, padding: '1.2rem 1.5rem', boxShadow: '0 8px 24px rgba(0,0,0,0.08)', marginBottom: '1rem' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.4rem' }}>Active Investment</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 900, color: '#1a1a2e' }}>$98,600</div>
                <div style={{ fontSize: '0.8rem', color: '#1B7A4A', fontWeight: 700, marginTop: '0.2rem' }}>↑ +18.3% avg ROI</div>
                <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4, marginTop: '0.8rem', height: 40 }}>
                  {[['30%', '#dbeafe'], ['55%', '#93c5fd'], ['45%', '#dbeafe'], ['70%', '#F5A623'], ['85%', '#F5A623'], ['65%', 'rgba(245,166,35,0.6)']].map(([h, bg], i) => (
                    <div key={i} style={{ height: h, flex: 1, background: bg, borderRadius: '3px 3px 0 0' }} />
                  ))}
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.8rem' }}>
                {[{ val: '2M+', lab: 'Customers', color: '#1B7A4A' }, { val: '$2.4B', lab: 'Assets', color: '#F5A623' }].map((s) => (
                  <div key={s.lab} style={{ flex: 1, background: '#fff', borderRadius: 10, padding: '0.8rem', textAlign: 'center' }}>
                    <div style={{ fontSize: '1rem', fontWeight: 900, color: s.color }}>{s.val}</div>
                    <div style={{ fontSize: '0.65rem', color: '#6B7280', fontWeight: 600 }}>{s.lab}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div>
            <SectionEyebrow icon="🛡️" label="Safe Investments" />
            <h2 style={{ fontFamily: 'Nunito, sans-serif', fontSize: 'clamp(1.6rem,3vw,2.8rem)', fontWeight: 900, lineHeight: 1.15, color: '#1a1a2e', marginBottom: '1rem' }}>The Better Way to<br />Save &amp; Invest</h2>
            <p style={{ fontSize: '0.95rem', color: '#6B7280', lineHeight: 1.75, marginBottom: '1.5rem' }}>Paragon Capital Reserve helps over 2 million customers achieve their financial goals by helping them save and invest with ease.</p>
            <CheckList items={['Profitable to invest and Handy to manage', 'Highest Returns on your investments']} />
          </div>
        </div>
      </section>

      {/* ── MOBILE BANKING ── */}
      <section id="about" style={{ padding: sectionPad }}>
        <div ref={addRef} style={twoCol}>
          <div>
            <SectionEyebrow icon="📱" label="Banking at Your Fingertips" />
            <h2 style={{ fontFamily: 'Nunito, sans-serif', fontSize: 'clamp(1.6rem,3vw,2.8rem)', fontWeight: 900, lineHeight: 1.15, color: '#1a1a2e', marginBottom: '1rem' }}>Your banking<br />experience anytime,<br />anywhere</h2>
            <p style={{ fontSize: '0.95rem', color: '#6B7280', lineHeight: 1.75, marginBottom: '1.5rem' }}>Get your money moving with our simple to use, accessible platform.</p>
            <CheckList items={['Bill Payments, Funds Transfer, QR payments', 'Credit card payments and investments']} />
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem', flexWrap: 'wrap' }}>
              {[{ icon: '▶', top: 'GET IT ON', bottom: 'Google Play' }, { icon: '🍎', top: 'Download on the', bottom: 'App Store' }].map((btn) => (
                <div key={btn.bottom} style={{ border: '2px solid #E5E7EB', borderRadius: 10, padding: '0.6rem 1.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                  <span style={{ fontSize: '1.2rem' }}>{btn.icon}</span>
                  <div>
                    <div style={{ fontSize: '0.6rem', color: '#6B7280', fontWeight: 600 }}>{btn.top}</div>
                    <div style={{ fontSize: '0.82rem', fontWeight: 800 }}>{btn.bottom}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* Phone mockups — single on mobile, two on desktop */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', alignItems: 'flex-start' }}>
            <div style={{ background: '#fff', borderRadius: 24, width: isMobile ? 160 : 180, boxShadow: '0 20px 50px rgba(0,0,0,0.15)', padding: '1rem 0.8rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div style={{ width: 50, height: 7, background: '#e0e0e0', borderRadius: 4, margin: '0 auto 0.3rem' }} />
              <div style={{ fontSize: '0.55rem', fontWeight: 700, color: '#6B7280' }}>Portfolio</div>
              <div style={{ fontSize: '1rem', fontWeight: 900, color: '#1a1a2e', textAlign: 'center' }}>$14,428</div>
              <div style={{ fontSize: '0.55rem', color: '#1B7A4A', fontWeight: 700, textAlign: 'center' }}>↑ 1,329$ (0.48%)</div>
              <div style={{ height: 45, display: 'flex', alignItems: 'flex-end', gap: 3 }}>
                {[['40%', 'rgba(37,99,235,0.2)'], ['60%', '#2563EB'], ['80%', '#2563EB'], ['50%', 'rgba(37,99,235,0.2)'], ['70%', '#2563EB'], ['40%', 'rgba(37,99,235,0.2)']].map(([h, bg], i) => (
                  <div key={i} style={{ flex: 1, height: h, background: bg, borderRadius: '2px 2px 0 0' }} />
                ))}
              </div>
              <div style={{ fontSize: '0.55rem', fontWeight: 700, color: '#6B7280' }}>Stocks</div>
              {[{ name: '🔵 Google', val: '$6,348 ↑', up: true }, { name: '📘 Meta', val: '$2,534 ↑', up: true }].map((s) => (
                <div key={s.name} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.55rem' }}>
                  <span style={{ fontWeight: 800 }}>{s.name}</span>
                  <span style={{ fontWeight: 700, color: s.up ? '#1B7A4A' : '#EF4444' }}>{s.val}</span>
                </div>
              ))}
            </div>
            {!isMobile && (
              <div style={{ background: '#1A3D6B', borderRadius: 24, width: 180, boxShadow: '0 20px 50px rgba(0,0,0,0.15)', padding: '1rem 0.8rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '2rem' }}>
                <div style={{ width: 50, height: 7, background: 'rgba(255,255,255,0.2)', borderRadius: 4, margin: '0 auto 0.3rem' }} />
                <div style={{ fontSize: '0.55rem', fontWeight: 700, color: 'rgba(255,255,255,0.6)', textAlign: 'center' }}>My Cards</div>
                {[{ grad: 'linear-gradient(135deg,#7C3AED,#A855F7)', exp: '04/29' }, { grad: 'linear-gradient(135deg,#2563EB,#4F46E5)', exp: '06/30' }, { grad: 'linear-gradient(135deg,#059669,#10B981)', exp: '08/31' }].map((card, i) => (
                  <div key={i} style={{ background: card.grad, borderRadius: 8, padding: '0.6rem', color: '#fff' }}>
                    <div style={{ fontSize: '0.45rem', opacity: 0.7 }}>1234 5678 9000 0000</div>
                    <div style={{ fontSize: '0.5rem', marginTop: '0.2rem', opacity: 0.9, display: 'flex', justifyContent: 'space-between' }}>
                      <span>John Carter</span><span>{card.exp}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── BUSINESS SOLUTIONS ── */}
      <div style={{ background: '#f0f6ff', textAlign: 'center', padding: sectionPad }}>
        <div style={{ color: '#1B7A4A', fontSize: '0.9rem', fontWeight: 700, marginBottom: '0.5rem' }}>Open your account from anywhere in the world</div>
        <h2 style={{ fontFamily: 'Nunito, sans-serif', fontSize: 'clamp(1.6rem,3vw,2.8rem)', fontWeight: 900, lineHeight: 1.15, color: '#1a1a2e', marginBottom: '0.8rem' }}>Solutions for Every<br />Business Need.</h2>
        <p style={{ fontSize: '0.95rem', color: '#6B7280', lineHeight: 1.75, maxWidth: 500, margin: '0 auto 2.5rem' }}>Power up your business with a full-stack online investment account.</p>
        <div ref={addRef} style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3,1fr)', gap: '1.2rem' }}>
          {[
            { icon: '💳', title: 'Checking Account', desc: 'Choose from our checking options that allow you to earn interest, avoid fees, and easily manage your account.', link: 'Open Account' },
            { icon: '🐷', title: 'Savings Accounts', desc: 'Save for your goals and watch your money grow with a CD, a money market account, a savings account.', link: 'Start Saving' },
            { icon: '💼', title: 'Business Account', desc: 'Take charge of your business banking. Services including virtual cards, team management and more.', link: 'Open Account' },
          ].map((card) => (
            <div key={card.title} style={{ background: '#fff', borderRadius: 16, padding: '2rem 1.5rem', boxShadow: '0 4px 20px rgba(0,0,0,0.07)', textAlign: 'center', cursor: 'pointer', transition: 'all 0.25s' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-6px)'; (e.currentTarget as HTMLDivElement).style.boxShadow = '0 16px 40px rgba(0,0,0,0.1)' }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.transform = ''; (e.currentTarget as HTMLDivElement).style.boxShadow = '0 4px 20px rgba(0,0,0,0.07)' }}>
              <div style={{ width: 64, height: 64, borderRadius: '50%', background: '#EBF4FF', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.2rem', fontSize: '1.6rem' }}>{card.icon}</div>
              <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#1a1a2e', marginBottom: '0.7rem' }}>{card.title}</div>
              <p style={{ fontSize: '0.85rem', color: '#6B7280', lineHeight: 1.65, marginBottom: '1.2rem' }}>{card.desc}</p>
              <a href="#" style={{ color: '#F5A623', fontWeight: 700, fontSize: '0.88rem', textDecoration: 'none' }}>{card.link} →</a>
            </div>
          ))}
        </div>
      </div>

      {/* ── CARD SECTION ── */}
      <section id="card" style={{ padding: sectionPad, background: '#fff' }}>
        <div ref={addRef} style={twoCol}>
          {/* Card visual */}
          <div style={{ display: 'flex', justifyContent: 'center', order: isMobile ? -1 : 0 }}>
            <div style={{ width: isMobile ? '100%' : 320, maxWidth: 320, height: 190, borderRadius: 20, background: 'linear-gradient(135deg,#7C3AED,#A855F7,#EC4899)', padding: '1.5rem', color: '#fff', position: 'relative', overflow: 'hidden', boxShadow: '0 20px 50px rgba(124,58,237,0.35)' }}>
              <div style={{ position: 'absolute', top: -40, right: -40, width: 180, height: 180, borderRadius: '50%', background: 'rgba(255,255,255,0.08)' }} />
              <div style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.1em', opacity: 0.8 }}>PARAGON CAPITAL RESERVE</div>
              <div style={{ width: 36, height: 28, background: '#F5A623', borderRadius: 5, position: 'absolute', top: '1.5rem', right: '1.5rem' }} />
              <div style={{ fontSize: '0.88rem', letterSpacing: '0.15em', margin: '1.2rem 0 0.6rem', fontWeight: 600 }}>**** **** **** 3728</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 700 }}>FORREST BELL</div>
                <div><span style={{ fontSize: '0.6rem', opacity: 0.7, display: 'block' }}>EXPIRY DATE</span><span style={{ fontSize: '0.75rem', fontWeight: 700 }}>02/30</span></div>
              </div>
            </div>
          </div>
          <div>
            <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#F5A623', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '1rem', marginBottom: '1rem' }}>💳</div>
            <h2 style={{ fontFamily: 'Nunito, sans-serif', fontSize: 'clamp(1.6rem,3vw,2.8rem)', fontWeight: 900, lineHeight: 1.15, color: '#1a1a2e', marginBottom: '1rem' }}>Access Endless<br />Possibilities with<br />Paragon Card</h2>
            <p style={{ fontSize: '0.95rem', color: '#6B7280', lineHeight: 1.75, marginBottom: '1.5rem' }}>All your needs covered with a full range of credit and debit cards.</p>
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
              {(['Credit Card', 'Debit Card'] as const).map((tab) => (
                <button key={tab} onClick={() => setActiveTab(tab === 'Credit Card' ? 'credit' : 'debit')}
                  style={{ padding: '0.6rem 1.2rem', borderRadius: 50, fontFamily: 'Nunito, sans-serif', fontSize: '0.85rem', fontWeight: 700, cursor: 'pointer', border: '2px solid', borderColor: activeTab === (tab === 'Credit Card' ? 'credit' : 'debit') ? '#F5A623' : '#E5E7EB', background: activeTab === (tab === 'Credit Card' ? 'credit' : 'debit') ? '#F5A623' : 'none', color: activeTab === (tab === 'Credit Card' ? 'credit' : 'debit') ? '#fff' : '#1a1a2e' }}>
                  {tab}
                </button>
              ))}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.8rem' }}>
              {[{ icon: '🔐', name: 'Secured Cards' }, { icon: '↔', name: 'Balance Transfer' }, { icon: '✈️', name: 'Travel Rewards' }, { icon: '💰', name: 'Cashback' }].map((f) => (
                <div key={f.name} style={{ background: '#EBF4FF', borderRadius: 12, padding: '1.2rem', textAlign: 'center', cursor: 'pointer' }}>
                  <div style={{ fontSize: '1.4rem', marginBottom: '0.4rem' }}>{f.icon}</div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#1a1a2e' }}>{f.name}</div>
                </div>
              ))}
            </div>
            <button style={{ background: '#F5A623', color: '#fff', border: 'none', padding: '0.75rem 2rem', borderRadius: 50, fontFamily: 'Nunito, sans-serif', fontSize: '0.92rem', fontWeight: 700, cursor: 'pointer', marginTop: '1.5rem' }} onClick={() => router.push('/dashboard')}>Get Started Now</button>
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <div style={{ background: '#0F2B4C', padding: isMobile ? '2.5rem 1.2rem' : '4rem', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -60, right: -60, width: 200, height: 200, borderRadius: '50%', background: '#4FC3F7', opacity: 0.3 }} />
        <div style={{ background: '#fff', borderRadius: 20, padding: isMobile ? '2rem 1.5rem' : '3rem', textAlign: 'center', position: 'relative', zIndex: 1, maxWidth: 600, margin: '0 auto', boxShadow: '0 20px 60px rgba(0,0,0,0.2)' }}>
          <h2 style={{ fontSize: 'clamp(1.3rem,3vw,2.2rem)', fontWeight: 900, color: '#1B7A4A', marginBottom: '0.5rem', lineHeight: 1.3 }}>Ready to make the leap?<br /><span style={{ color: '#1a1a2e' }}>Let us help you.</span></h2>
          <p style={{ color: '#6B7280', marginBottom: '1.5rem', fontSize: '0.92rem', lineHeight: 1.65 }}>Join millions of clients already building wealth with Paragon Capital Reserve.</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button style={{ background: '#F5A623', color: '#fff', border: 'none', padding: '0.75rem 1.8rem', borderRadius: 50, fontFamily: 'Nunito, sans-serif', fontSize: '0.92rem', fontWeight: 700, cursor: 'pointer' }} onClick={() => router.push('/dashboard')}>Open Account</button>
            <a href="#contact" style={{ background: 'transparent', color: '#1a1a2e', border: '2px solid #E5E7EB', padding: '0.75rem 1.8rem', borderRadius: 50, fontFamily: 'Nunito, sans-serif', fontSize: '0.92rem', fontWeight: 700, cursor: 'pointer', textDecoration: 'none', display: 'inline-block' }}>Get in touch</a>
          </div>
        </div>
      </div>

      {/* ── LOAN ── */}
      <section id="loan" style={{ background: '#F5A623', padding: sectionPad }}>
        <div ref={addRef} style={twoCol}>
          <div style={{ display: 'flex', justifyContent: 'center', order: isMobile ? -1 : 0 }}>
            <div style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(10px)', borderRadius: 20, padding: '2rem', width: '100%', maxWidth: 320, border: '1px solid rgba(255,255,255,0.3)' }}>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'rgba(255,255,255,0.7)', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Loan Overview</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                {[{ name: 'Personal Loan', val: 'Up to $50K' }, { name: 'Business Loan', val: 'Up to $500K' }, { name: 'Interest Rate', val: 'From 3.9%' }, { name: 'Approval Time', val: '24 Hours' }].map((s) => (
                  <div key={s.name} style={{ background: 'rgba(255,255,255,0.2)', borderRadius: 10, padding: '0.8rem 1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.9)', fontWeight: 600 }}>{s.name}</span>
                    <span style={{ fontSize: '0.95rem', fontWeight: 900, color: '#fff' }}>{s.val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div>
            <h2 style={{ fontSize: 'clamp(1.6rem,3vw,2.5rem)', fontWeight: 900, color: '#fff', marginBottom: '1rem', lineHeight: 1.2 }}>Need a Personalized<br />Solution?</h2>
            <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>Fast approvals, flexible repayment. Get in touch and we will create the right solution for you.</p>
            <button style={{ background: '#4FC3F7', color: '#0F2B4C', border: 'none', padding: '0.75rem 2rem', borderRadius: 50, fontFamily: 'Nunito, sans-serif', fontSize: '0.92rem', fontWeight: 800, cursor: 'pointer' }}>Apply for a loan</button>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section style={{ padding: sectionPad, background: '#fff' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#1B7A4A', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.8rem' }}>Testimonials</div>
          <h2 style={{ fontFamily: 'Nunito, sans-serif', fontSize: 'clamp(1.6rem,3vw,2.8rem)', fontWeight: 900, lineHeight: 1.15, color: '#1a1a2e', marginBottom: '0.5rem' }}>Don&apos;t take our word for it,<br />take theirs</h2>
        </div>
        <div ref={addRef} style={twoCol}>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div style={{ width: isMobile ? 200 : 280, height: isMobile ? 200 : 280, borderRadius: '50%', background: '#0F2B4C', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', color: '#fff' }}>
                <span style={{ fontSize: isMobile ? '3rem' : '4rem' }}>👤</span>
                <span style={{ fontSize: '0.85rem', fontWeight: 700, marginTop: '0.5rem', opacity: 0.8 }}>Sophie Moore</span>
              </div>
            </div>
          </div>
          <div>
            <div style={{ color: '#4FC3F7', fontSize: '2.5rem', fontWeight: 900, lineHeight: 1, marginBottom: '0.5rem' }}>❝❝</div>
            <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#1a1a2e', marginBottom: '0.8rem' }}>&quot;I love Paragon Capital Reserve, they&apos;re the best&quot;</div>
            <p style={{ fontSize: '0.92rem', color: '#6B7280', lineHeight: 1.8, marginBottom: '1rem' }}>It&apos;s been 2 years since I found Paragon Capital Reserve, and it&apos;s such a relief as a small business owner to not worry about unnecessary fees.</p>
            <div style={{ fontSize: '0.88rem', fontWeight: 800, color: '#1a1a2e' }}>Sophie Moore</div>
            <div style={{ fontSize: '0.8rem', color: '#1B7A4A', fontWeight: 700 }}>United Kingdom</div>
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1.5rem' }}>
              {[true, false, false].map((active, i) => (<div key={i} style={{ width: 10, height: 10, borderRadius: '50%', background: active ? '#F5A623' : '#E5E7EB' }} />))}
            </div>
          </div>
        </div>
      </section>

      {/* ── PRE-FOOTER CTA ── */}
      <div style={{ background: '#F5A623', padding: isMobile ? '2.5rem 1.2rem' : '3.5rem 4rem', display: isMobile ? 'block' : 'grid', gridTemplateColumns: '1fr auto', alignItems: 'center', gap: '2rem' }}>
        <div style={{ marginBottom: isMobile ? '1.5rem' : 0 }}>
          <h2 style={{ fontSize: isMobile ? '1.5rem' : '1.8rem', fontWeight: 900, color: '#fff', marginBottom: '0.4rem' }}>Ready to get started?</h2>
          <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.9rem' }}>It only takes a few minutes to register your FREE account.</p>
        </div>
        <button onClick={() => router.push('/dashboard')} style={{ background: '#4FC3F7', color: '#0F2B4C', border: 'none', padding: '0.85rem 2.2rem', borderRadius: 50, fontFamily: 'Nunito, sans-serif', fontSize: '0.92rem', fontWeight: 800, cursor: 'pointer', width: isMobile ? '100%' : 'auto' }}>
          Open an Account
        </button>
      </div>

      {/* ── FOOTER ── */}
      <footer style={{ background: '#f8f9fa', borderTop: '1px solid #E5E7EB', padding: `2.5rem ${px}` }}>
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr 1fr' : '1.8fr 1fr 1fr 1fr', gap: isMobile ? '2rem' : '3rem', marginBottom: '2rem' }}>
          <div style={{ gridColumn: isMobile ? '1 / -1' : 'auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.8rem' }}>
              <ParagonLogoSVG size={32} />
              <div style={{ display: 'flex', flexDirection: 'column', lineHeight: '1.1' }}>
                <span style={{ fontFamily: 'Nunito, sans-serif', fontSize: '1.2rem', fontWeight: 900, color: '#F5A623' }}>Paragon</span>
                <span style={{ fontSize: '0.65rem', color: '#1a1a2e', fontWeight: 600, letterSpacing: '0.05em' }}>Capital Reserve</span>
              </div>
            </div>
            <p style={{ fontSize: '0.83rem', color: '#6B7280', lineHeight: 1.7, maxWidth: 240 }}>An online investment platform operating in over 80 countries, helping millions of clients grow their wealth.</p>
          </div>
          {[
            { title: 'Company', links: ['About Us', 'Awards', 'Careers'] },
            { title: 'Products', links: ['Business Loan', 'Personal Loan', 'Educational Loan'] },
            { title: 'Support', links: ['Contact Us', 'Account Opening', 'Online Access'], id: 'contact' },
          ].map((col) => (
            <div key={col.title} id={col.id}>
              <h4 style={{ fontSize: '0.8rem', fontWeight: 800, color: '#1a1a2e', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '1rem' }}>{col.title}</h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                {col.links.map((link) => (
                  <li key={link}><a href="#" style={{ fontSize: '0.85rem', color: '#6B7280', textDecoration: 'none', fontWeight: 600 }}>{link}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div style={{ borderTop: '1px solid #E5E7EB', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
          <p style={{ fontSize: '0.78rem', color: '#6B7280' }}>© 2026. All rights reserved by Paragon Capital Reserve</p>
          <a href="#" style={{ fontSize: '0.78rem', color: '#6B7280', textDecoration: 'none', fontWeight: 700 }}>Terms &amp; Conditions</a>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage