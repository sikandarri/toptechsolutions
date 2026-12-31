import { describe, expect, it, vi } from 'vitest';
import { screen } from '@testing-library/react';
import { Reviews } from './Reviews.jsx';
import { TopTechHero } from './launch-hero/TopTechHero.jsx';
import { renderWithSite } from '../../test/fixtures.jsx';

// The 3D scene needs a real browser (SVG path lengths, canvas); these tests cover the text side.
vi.mock('./launch-hero/Showcase.jsx', () => ({ default: () => null }));

const review = (n, extra = {}) => ({
  platform: n % 2 ? 'fiverr' : 'upwork',
  name: `Client ${n}`,
  place: '',
  stars: '5',
  text: `Text ${n}`,
  url: `https://www.fiverr.com/r/${n}`,
  ...extra,
});

describe('client reviews', () => {
  it('shows nothing until a review with text exists', () => {
    const { container } = renderWithSite(<Reviews id="reviews" data={{ items: [review(1, { text: ' ' })] }} />);
    expect(container.querySelector('.rvw')).toBeNull();
  });

  it('splits the reviews over two bars and opens each link in a new tab', () => {
    const { container } = renderWithSite(<Reviews id="reviews" data={{ items: [1, 2, 3, 4, 5, 6].map((n) => review(n)) }} />);
    const names = (side) => [...new Set([...container.querySelectorAll(`.rvw-row.is-${side} .rvw-who strong`)].map((e) => e.textContent))];
    expect(names('right')).toEqual(['Client 1', 'Client 3', 'Client 5']);
    expect(names('left')).toEqual(['Client 2', 'Client 4', 'Client 6']);
    const links = screen.getAllByRole('link', { name: /Client 1/ });
    expect(links).toHaveLength(1); // the repeated copies are hidden from screen readers
    expect(links[0]).toHaveAttribute('href', 'https://www.fiverr.com/r/1');
    expect(links[0]).toHaveAttribute('target', '_blank');
  });

  it('a review without a link is not clickable', () => {
    renderWithSite(<Reviews id="reviews" data={{ items: [review(1, { url: '' })] }} />);
    expect(screen.queryByRole('link')).toBeNull();
  });
});

describe('hero social proof', () => {
  const proof = { topRated: true, customers: '400+', customersLabel: 'Satisfied customers' };
  it('shows the badge and the number, and no buttons without labels', () => {
    const { container } = renderWithSite(<TopTechHero id="hero" data={{ proof, primaryCta: { label: '', url: '' }, secondaryCta: { label: '', url: '' } }} />);
    expect(screen.getByText('Top Rated')).toBeInTheDocument();
    expect(screen.getByText('on Upwork & Fiverr')).toBeInTheDocument();
    expect(screen.getByText('400+')).toBeInTheDocument();
    expect(container.querySelector('.tt-cta')).toBeNull();
  });
  it('leaves out what is switched off in the admin', () => {
    const { container } = renderWithSite(<TopTechHero id="hero" data={{ proof: { topRated: false, customers: '' } }} />);
    expect(container.querySelector('.hpf')).toBeNull();
  });
});
