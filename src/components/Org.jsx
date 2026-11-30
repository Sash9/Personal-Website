import { Link } from './Link';

// Inline school / company mention: small logo, then the linked name.
export const Org = ({ logo, href, children }) => (
  <span className="whitespace-nowrap">
    <img src={logo} alt="" aria-hidden="true" className="mr-2 inline-block size-4 align-middle" />
    <Link href={href}>{children}</Link>
  </span>
);
