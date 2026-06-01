import Link from "next/link";

export interface NavItem {
  href: string;
  label: string;
}

/**
 * Generic top nav — no auth/session coupling. Bring your own brand, links,
 * and right-side action.
 *
 *   <Nav
 *     brand="SGO"
 *     links={[{ href: "/runs", label: "runs" }]}
 *     action={<SignInButton />}   // anything: avatar menu, button, null
 *   />
 *
 * `brand` accepts a string (rendered in the display font) or any node for a
 * custom logo. `action` sits flush-right.
 */
export function Nav({
  brand,
  links = [],
  action,
  brandHref = "/",
}: {
  brand: React.ReactNode;
  links?: NavItem[];
  action?: React.ReactNode;
  brandHref?: string;
}) {
  return (
    <nav className="relative z-20 flex items-center justify-between px-6 py-5">
      <Link
        href={brandHref}
        className="font-mono text-sm tracking-[0.32em] text-(--color-fg) hover:text-(--color-accent-hi)"
        style={typeof brand === "string" ? { fontFamily: "var(--font-display)" } : undefined}
      >
        {brand}
      </Link>

      <div className="flex items-center gap-1 text-xs font-mono">
        {links.map((l) => (
          <NavLink key={l.href} href={l.href}>
            {l.label}
          </NavLink>
        ))}
        {action ? <div className="ml-2">{action}</div> : null}
      </div>
    </nav>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="rounded-md px-3 py-1.5 text-(--color-fg-muted) hover:text-(--color-fg) hover:bg-(--color-card)"
    >
      {children}
    </Link>
  );
}
