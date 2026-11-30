// The one link style. Every <a> on the site goes through this component.
export const Link = ({ href, children }) => {
  const external = /^https?:\/\//.test(href);

  return (
    <a
      href={href}
      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
      className="inline-block origin-bottom-left text-fg underline decoration-line underline-offset-4 transition duration-200 ease-out hover:decoration-accent focus-visible:decoration-accent focus-visible:outline-none motion-safe:hover:-translate-y-0.5 motion-safe:hover:scale-105 motion-safe:focus-visible:-translate-y-0.5 motion-safe:focus-visible:scale-105"
    >
      {children}
    </a>
  );
};
