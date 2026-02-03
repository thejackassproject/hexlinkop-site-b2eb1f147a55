/**
 * Footer01 - Multi-Column Footer
 * Classic layout with logo, multiple link columns, and social media
 * 
 * CUSTOMIZABLE MARKERS:
 * - Web hosting canada reviews: Site name (string)
 * - We provide unbiased web hosting reviews tailored for Canada, helping users find the best hosting solutions.: Site tagline/description (string)
 * - __COLUMNS__: Footer link columns (array of {title, links})
 * - __SOCIAL_LINKS__: Social media links (object: {facebook, twitter, instagram, linkedin})
 */

import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Cd220fProps {
  siteName?: string;
  siteDescription?: string;
  logoSrc?: string;
  columns?: Array<{
    title: string;
    links: Array<{
      label: string;
      href: string;
    }>;
  }>;
  socialLinks?: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
    linkedin?: string;
  };
}

function Cd220f({
  siteName = "Web hosting canada reviews",
  siteDescription = "We provide unbiased web hosting reviews tailored for Canada, helping users find the best hosting solutions.",
  logoSrc = "https://imagedelivery.net/W0Tyu0H3jD0178dqoxnJSA/135f6242-556d-41de-5930-bfd4a2cadc00/public",
  columns = [
    { title: "Company", links: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" }
  ] },
    { title: "Services", links: [
    { label: "Reviews", href: "/review" }
  ] },
    { title: "Support", links: [
    { label: "Contact", href: "/contact" }
  ] }
  ],
  socialLinks = { facebook: "https://facebook.com/webhostingcanadareviews", twitter: "https://twitter.com/webhostingcanada", instagram: "https://instagram.com/webhostingcanada" },
}: Cd220fProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-primary/10 bg-gradient-to-br from-muted/30 via-background to-secondary/5">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-2">
            <a href="/" className="flex items-center space-x-2 mb-4">
              {logoSrc ? (
                <img 
                  src={logoSrc} 
                  alt={`${siteName} logo`} 
                  className="h-[10.5rem] w-auto object-contain"
                />
              ) : (
                <>
                  <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                    <span className="text-primary-foreground font-bold text-lg">
                      {siteName.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <span className="font-bold text-xl">{siteName}</span>
                </>
              )}
            </a>
            <p className="text-sm text-muted-foreground mb-6 max-w-xs">
              {siteDescription}
            </p>
            {/* Social Links */}
            <div className="flex items-center space-x-3">
              {socialLinks.facebook && (
                <Button variant="ghost" size="icon" asChild>
                  <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer">
                    <Facebook className="h-4 w-4" />
                  </a>
                </Button>
              )}
              {socialLinks.twitter && (
                <Button variant="ghost" size="icon" asChild>
                  <a href={socialLinks.twitter} target="_blank" rel="noopener noreferrer">
                    <Twitter className="h-4 w-4" />
                  </a>
                </Button>
              )}
              {socialLinks.instagram && (
                <Button variant="ghost" size="icon" asChild>
                  <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer">
                    <Instagram className="h-4 w-4" />
                  </a>
                </Button>
              )}
              {socialLinks.linkedin && (
                <Button variant="ghost" size="icon" asChild>
                  <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer">
                    <Linkedin className="h-4 w-4" />
                  </a>
                </Button>
              )}
            </div>
          </div>

          {/* Link Columns */}
          {columns.map((column) => (
            <div key={column.title} className="col-span-1 md:col-span-1">
              <h3 className="font-semibold text-sm mb-4">{column.title}</h3>
              <ul className="space-y-3">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
          <p className="text-sm text-muted-foreground">
            © {currentYear} {siteName}. All rights reserved.
          </p>
          <div className="flex items-center space-x-4">
            <a href="#privacy" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Privacy Policy
            </a>
            <a href="#terms" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Cd220f;
