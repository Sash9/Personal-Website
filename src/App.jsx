import { Cat } from './components/Cat';
import { Link } from './components/Link';
import { catHint, intro, projects, links } from './content';

// Page order is fixed: cat → intro → projects → links. See CLAUDE.md.
function App() {
  return (
    <main className="mx-auto flex max-w-2xl flex-col gap-8 px-6 py-24 md:py-32">
      <Cat hint={catHint} />

      {intro.map((paragraph, i) => (
        <p key={i} className="m-0">
          {paragraph}
        </p>
      ))}

      <div>
        <p className="m-0 text-muted">things i've built:</p>
        <ul className="m-0 list-none p-0">
          {projects.map(({ name, url, about }) => (
            <li key={name}>
              {url ? <Link href={url}>{name}</Link> : name}
              <span className="text-muted"> — {about}</span>
            </li>
          ))}
        </ul>
      </div>

      <nav className="flex flex-wrap gap-x-6">
        {links.map(({ label, href }) => (
          <Link key={label} href={href}>
            {label}
          </Link>
        ))}
      </nav>
    </main>
  );
}

export default App;
