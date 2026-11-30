import { Org } from './components/Org';

// All copy lives here. Voice rules are in CLAUDE.md.
// NOTE: this is filler drafted from old résumé data. Replace with the real thing.

export const catHint = '← pet me';

export const intro = [
  <>hey, i'm sashank!</>,

  <>
    i study computer science at{' '}
    <Org logo="/logos/utd.svg" href="https://www.utdallas.edu">ut dallas</Org>.
  </>,

  <>
    i previously worked at <Org logo="/logos/ibm.svg" href="https://www.ibm.com">ibm</Org>. now
    i'm a cloud data engineer at{' '}
    <Org logo="/logos/sae.svg" href="https://www.utdallas.edu">utd sae</Org>, designing the
    telemetry database that tracks every sensor on our race car.
  </>,

  <>
    i like data that matters to someone's day: a glucose reading, a ride request, a car going
    sixty. most of my projects start as a messy pile of it and end as something a person can
    actually use. lately that means databases, forecasting models, and the quiet plumbing that
    keeps them reliable.
  </>,
];

// url: null renders the name as plain text (no dead links).
export const projects = [
  { name: 'glucose track', url: 'https://github.com/Sash9/GlucoseTrack', about: 'dexcom-powered glucose tracker with ai meal ideas' },
  { name: 'sauce bros', url: 'https://github.com/Sash9/SauceBros-Sales-Analysis', about: 'sales forecasting for a local restaurant, hackai 2nd' },
  { name: 'dream car finder', url: 'https://github.com/Zanedk04/hack-utd-toyota', about: 'matches people to the right toyota, hackutd' },
  { name: 'utd financial tracker', url: 'https://github.com/Sash9/College-Student-Financial-Tracker', about: 'logic-based budgeting bot, hackreason 4th' },
];

export const links = [
  { label: 'github', href: 'https://github.com/Sash9' },
  { label: 'linkedin', href: 'https://www.linkedin.com/in/sashank-merugumuvvala/' },
  { label: 'email', href: 'mailto:hello@example.com' },
];
