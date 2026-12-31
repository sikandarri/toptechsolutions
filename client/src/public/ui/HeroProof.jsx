import { useEffect, useRef, useState } from 'react';
import { Award } from 'lucide-react';
import { useSite } from '../site.jsx';
import { SocialLogo } from './BrandLogo.jsx';
import './hero-proof.css';

const PLATFORMS = [
  ['upwork', 'Upwork'],
  ['fiverr', 'Fiverr'],
];

// "400+" → { before: '', number: 400, after: '+' }
function split(value) {
  const m = String(value || '').match(/^(\D*)(\d[\d,]*)(.*)$/);
  return m ? { before: m[1], number: Number(m[2].replace(/,/g, '')), after: m[3] } : null;
}

/* A number that counts up once, when it first comes into view. The server HTML and screen readers
   always have the final number; visitors who prefer less motion see it straight away. */
function CountUp({ value, reduced }) {
  const parts = split(value);
  const target = parts?.number ?? 0;
  const ref = useRef(null);
  const [shown, setShown] = useState(target);
  useEffect(() => {
    if (reduced || !target || typeof IntersectionObserver === 'undefined') {
      setShown(target);
      return undefined;
    }
    let frame = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const step = (now) => {
        const t = Math.min(1, Math.max(0, (now - start) / 2200));
        setShown(Math.round(target * (1 - (1 - t) ** 4)));
        if (t < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    });
    io.observe(ref.current);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [target, reduced]);
  const width = target.toLocaleString('en-US').length;
  if (!parts) return <strong className="hpf-number">{value}</strong>;
  return (
    <strong className="hpf-number" ref={ref}>
      <span aria-hidden="true">
        {parts.before}
        <span className="hpf-digits" style={{ minWidth: `calc(${width}ch - ${width * 0.045}em)` }}>
          {shown.toLocaleString('en-US')}
        </span>
        {parts.after}
      </span>
      <span className="sr-only">{value}</span>
    </strong>
  );
}

/* Social proof under the hero text: "Top Rated on Upwork & Fiverr" and the number of customers.
   Both come from the hero block in the admin; an empty number or a switched-off badge is left out. */
export function HeroProof({ proof, reduced = false }) {
  const { social = [] } = useSite();
  const customers = String(proof?.customers || '').trim();
  if (!proof || (!proof.topRated && !customers)) return null;
  return (
    <div className="hpf">
      {proof.topRated ? (
        <div className="hpf-part">
          <span className="hpf-logos">
            {PLATFORMS.map(([platform, name]) => {
              const url = social.find((s) => s.platform === platform)?.url;
              const logo = <SocialLogo platform={platform} size={20} />;
              return url ? (
                <a
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer me"
                  className={`hpf-logo is-${platform}`}
                  aria-label={`Our ${name} profile (opens in a new tab)`}
                >
                  {logo}
                </a>
              ) : (
                <span key={platform} className={`hpf-logo is-${platform}`} aria-hidden="true">
                  {logo}
                </span>
              );
            })}
          </span>
          <span className="hpf-text">
            <strong>
              <Award size={17} aria-hidden="true" />
              Top Rated
            </strong>
            <span>on Upwork &amp; Fiverr</span>
          </span>
        </div>
      ) : null}
      {customers ? (
        <div className="hpf-part">
          <CountUp value={customers} reduced={reduced} />
          <span className="hpf-label">{proof.customersLabel || 'Satisfied customers'}</span>
        </div>
      ) : null}
    </div>
  );
}
