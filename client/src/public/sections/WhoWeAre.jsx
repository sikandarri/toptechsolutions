import { BriefcaseBusiness, Check, GraduationCap } from 'lucide-react';
import { useSite } from '../site.jsx';
import { Icon } from '../ui/Icon.jsx';
import { Picture } from '../ui/Picture.jsx';
import { TopRatedBadges } from '../ui/TopRated.jsx';
import { SocialLogo } from '../ui/BrandLogo.jsx';
import { Breadcrumbs } from './more.jsx';
import './who-we-are.css';

// Mission statement block (top of the Who Are We page).
export function Mission({ id, data = {}, headingTag = 'h2', crumbs = null }) {
  const Title = headingTag;
  const points = (data.points || []).filter((p) => p.title || p.text);
  const paras = (data.statement || '')
    .split(/\n\s*\n/)
    .map((x) => x.trim())
    .filter(Boolean);
  return (
    <section id={id} className="wwa-mission is-plain tts-inner-hero">
      <div className="page-container">
        {crumbs ? <Breadcrumbs items={crumbs} /> : null}
        <div className="tts-inner-hero-grid tts-hero-single">
          <div className="tts-inner-hero-copy">
            {data.eyebrow ? <p className="eyebrow">{data.eyebrow}</p> : null}
            {data.heading ? <Title className="hero-title">{data.heading}</Title> : null}
            <span className="tts-brand-rule" aria-hidden="true" />
            {paras.map((para, i) => (
              <p key={i} className={`tts-inner-intro${i === 0 ? ' wwa-plain-lead' : ''}`}>
                {para}
              </p>
            ))}
            {data.badges !== false ? <TopRatedBadges className="wwa-plain-badges" /> : null}
          </div>
        </div>
        {points.length ? (
          <ul className="wwa-points">
            {points.map((p) => (
              <li key={p.title || p.text}>
                <span className="wwa-point-ic" aria-hidden="true">
                  <Icon name={p.icon || 'code'} size={22} />
                </span>
                <span>
                  {p.title ? <strong>{p.title}</strong> : null}
                  {p.text ? <span>{p.text}</span> : null}
                </span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}

// The Fiverr and Upwork profiles (Admin → Social links) belong to this team member, so his card links to them.
const PROFILE_OWNER = /jamshaid/i;
const PROFILE_PLATFORMS = [
  ['fiverr', 'Fiverr'],
  ['upwork', 'Upwork'],
];

function ProfileLinks() {
  const { social = [] } = useSite();
  const links = PROFILE_PLATFORMS.map(([platform, name]) => [platform, name, social.find((s) => s.platform === platform)?.url]).filter(([, , url]) => url);
  if (!links.length) return null;
  return (
    <ul className="wwa-hire" aria-label="Freelance profiles">
      {links.map(([platform, name, url]) => (
        <li key={platform}>
          <a href={url} target="_blank" rel="noopener noreferrer me" className={`wwa-hire-link is-${platform}`}>
            <span className="wwa-hire-logo" aria-hidden="true">
              <SocialLogo platform={platform} size={16} />
            </span>
            {name}
            <span className="sr-only"> profile (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

const initials = (name = '') =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');

// Both team members side by side: photo, name, role, profile, expertise and responsibilities.
export function TeamProfiles({ id, data = {} }) {
  const { team = [] } = useSite();
  if (!team.length) return null;
  return (
    <section id={id} className="wwa-team page-container">
      {data.heading || data.intro ? (
        <div className="wwa-team-head">
          {data.eyebrow ? <p className="wwa-eyebrow">{data.eyebrow}</p> : null}
          {data.heading ? <h2 className="section-title">{data.heading}</h2> : null}
          {data.intro ? <p className="wwa-team-intro">{data.intro}</p> : null}
        </div>
      ) : null}
      <ul className={`wwa-profiles${team.length === 1 ? ' is-single' : ''}`}>
        {team.map((m) => (
          <li key={m.id} className="wwa-profile">
            <div className={`wwa-photo${m.photo ? '' : ' is-empty'}`}>
              {m.photo ? (
                <Picture media={m.photo} alt={m.photoAlt || `Photo of ${m.name}`} sizes="(min-width: 64rem) 36vw, 92vw" imgClassName="wwa-photo-img" />
              ) : (
                <span className="wwa-initials" aria-hidden="true">
                  {initials(m.name)}
                </span>
              )}
            </div>
            <div className="wwa-profile-body">
              <h3>{m.name}</h3>
              {m.role ? <p className="wwa-role">{m.role}</p> : null}
              {PROFILE_OWNER.test(m.name || '') ? <ProfileLinks /> : null}
              {m.education || m.experience ? (
                <dl className="wwa-pcreds">
                  {m.education ? (
                    <div>
                      <dt>
                        <GraduationCap size={16} aria-hidden="true" />
                        Education
                      </dt>
                      <dd>{m.education}</dd>
                    </div>
                  ) : null}
                  {m.experience ? (
                    <div>
                      <dt>
                        <BriefcaseBusiness size={16} aria-hidden="true" />
                        Experience
                      </dt>
                      <dd>{m.experience}</dd>
                    </div>
                  ) : null}
                </dl>
              ) : null}
              {m.bio ? <p className="wwa-bio">{m.bio}</p> : null}
              {m.expertise?.length ? (
                <div className="wwa-block">
                  <h4>Expertise</h4>
                  <ul className="wwa-chips">
                    {m.expertise.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
              {m.responsibilities?.length ? (
                <div className="wwa-block">
                  <h4>Responsibilities</h4>
                  <ul className="wwa-duties">
                    {m.responsibilities.map((x) => (
                      <li key={x}>
                        <Check size={16} aria-hidden="true" />
                        {x}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
