/**
 * Header — fixed blur bar matching Obsidian Blueprint nav spec.
 *
 * Server Component — NavLink and ThemeToggle are the Client boundaries.
 * Navigation items are driven by `navigationItems` config.
 *
 * Design:
 * - Fixed top, z-50, bg/95 backdrop blur
 * - 1px border-bottom (border-subtle)
 * - Nav links in label-caps style (monospace, uppercase, 12px, tracked)
 * - Site name in Geist semibold
 */
import Link from "next/link";
import { Rss } from "lucide-react";
import { navigationItems } from "@/config/navigation";
import { Container } from "@/components/layout/container";
import { NavLink } from "@/components/shared/nav-link";

export function Header() {
  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/95 backdrop-blur-md"
      role="banner"
    >
      <Container size="wide">
        <nav
          className="flex h-14 items-center justify-between"
          aria-label="Main navigation"
        >
          {/* RSS icon in left corner */}
          <Link
            href="/rss.xml"
            className="text-muted-foreground hover:text-accent-electric transition-colors duration-200 p-1 -ml-1"
            aria-label="RSS Feed"
          >
            <Rss className="h-4.5 w-4.5" />
          </Link>

          {/* Right corner navigation: Blog, project, 0xSubra */}
          <ul className="flex items-center gap-6" role="list">
            {navigationItems.map((item) => (
              <li key={item.href}>
                <NavLink 
                  href={item.href}
                  className={item.label === "0xSubra" ? "font-semibold text-on-surface" : ""}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </header>
  );
}
