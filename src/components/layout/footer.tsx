/**
 * Footer — minimal bottom bar.
 * Server Component — static content only.
 * Typography matches project title style (font-display font-medium).
 */
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/layout/container";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border" role="contentinfo">
      <Container size="wide">
        <div className="flex h-14 items-center justify-between">
          {/* Copyright */}
          <p className="font-display text-sm font-medium text-muted-foreground">
            &copy; {currentYear}{" "}
            <span className="text-on-surface">{siteConfig.author.name}</span>
          </p>

          {/* Social handles */}
          <div className="flex items-center gap-6 font-display text-sm font-medium">
            <Link
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-on-surface transition-colors duration-200"
              aria-label="GitHub profile (opens in new tab)"
            >
              GitHub
            </Link>
            <Link
              href={siteConfig.links.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-on-surface transition-colors duration-200"
              aria-label="Twitter profile (opens in new tab)"
            >
              Twitter
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
