import Link from 'next/link';

const productLinks = [
  { label: 'Home', href: '/' },
  { label: 'Ceylon Tea', href: '/ceylon-tea' },
  { label: 'About Us', href: '/about' },
  { label: 'Events', href: '/events' },
  { label: 'Our Tea', href: '/our-tea' },
  { label: 'Branding', href: '/branding' }
];

const companyLinks = [
  { label: 'Tea Bags', href: '/#tea-bags' },
  { label: 'Bulk Tea', href: '/#bulk-tea' },
  { label: 'Green Tea', href: '/#green-tea' },
  { label: 'Our Story', href: '/#story' },
  { label: 'Blog', href: '/blog' },
  { label: 'Careers', href: '/#careers' }
];

const utilityLinks = [
  { label: 'Contact Us', href: '/contact' },
  { label: 'Support', href: '/#support' },
  { label: 'FAQs', href: '/#faq' },
  { label: 'Shipping Policy', href: '/#shipping' },
  { label: 'Terms & Conditions', href: '/#terms' },
  { label: 'Privacy Policy', href: '/#privacy' }
];

const resourceLinks = [
  { label: 'Brew Guides', href: '/#brew-guides' },
  { label: 'Media Kit', href: '/#media-kit' },
  { label: 'Events', href: '/events' },
  { label: 'Contact', href: '/contact' },
  { label: 'Newsletter', href: '/#newsletter' }
];

export default function Footer() {
  return (
    <footer className="tea-footer">
      <div className="tea-footer__container">
        <div className="tea-footer__banner">
          <div className="tea-footer__cta">
            <p className="tea-footer__cta-heading">
              Premium Sri Lankan teas, crafted for retailers, specialty cafes, and hospitality brands who expect unforgettable flavour in every cup.
            </p>
            <Link href="/contact" className="tea-footer__cta-button">
              Request Catalogue
            </Link>
          </div>
          <img
            src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1288&q=80"
            alt="Tea bar interior"
            className="tea-footer__image"
            loading="lazy"
          />
        </div>

        <nav className="tea-footer__nav">
          <div className="tea-footer__nav-column">
            <p className="tea-footer__badge">Navigation</p>
            <div className="tea-footer__nav-list">
              {productLinks.map(link => (
                <Link key={link.label} href={link.href} className="tea-footer__nav-link">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="tea-footer__nav-column">
            <p className="tea-footer__badge">Products</p>
            <div className="tea-footer__nav-list">
              {companyLinks.map(link => (
                <Link key={link.label} href={link.href} className="tea-footer__nav-link">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="tea-footer__nav-column">
            <p className="tea-footer__badge">Account &amp; Support</p>
            <div className="tea-footer__nav-list">
              {utilityLinks.map(link => (
                <Link key={link.label} href={link.href} className="tea-footer__nav-link">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="tea-footer__nav-column">
            <p className="tea-footer__badge">Resources</p>
            <div className="tea-footer__nav-list">
              {resourceLinks.map(link => (
                <Link key={link.label} href={link.href} className="tea-footer__nav-link">
                  {link.label}
                </Link>
              ))}
            </div>
            <form className="tea-footer__form" aria-label="Newsletter">
              <label htmlFor="tea-footer-email" className="tea-footer__form-label">
                Subscribe to our newsletter
              </label>
              <div className="tea-footer__form-box">
                <input
                  id="tea-footer-email"
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  className="tea-footer__input"
                  required
                />
                <button type="submit" className="tea-footer__submit">
                  Send
                </button>
              </div>
            </form>
          </div>
        </nav>

        <div className="tea-footer__info">
          <p className="tea-footer__meta">
            © 2025 Ceylon Tea Land. &nbsp;&nbsp;|&nbsp;&nbsp; Designed by <img src="/arc logo.png" alt="ARC" style={{ display: 'inline-block', height: '20px', verticalAlign: 'middle', marginLeft: '4px', marginRight: '4px' }} /> &nbsp;&nbsp;|&nbsp;&nbsp; Powered by Next.js
          </p>
          <div className="tea-footer__socials">
            <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" className="tea-footer__social-link" aria-label="LinkedIn">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="tea-footer__social-icon">
                <path d="M6.94 21H3.5V8.5h3.44V21Z" />
                <path d="M5.22 6.83a2.04 2.04 0 1 1 0-4.08 2.04 2.04 0 0 1 0 4.08Z" />
                <path d="M20.5 21h-3.41v-6.6c0-1.57-.03-3.59-2.19-3.59-2.2 0-2.54 1.72-2.54 3.48V21h-3.4V8.5h3.26v1.71h.05c.45-.86 1.54-1.77 3.17-1.77 3.39 0 4.02 2.23 4.02 5.12V21Z" />
              </svg>
            </a>
            <a href="https://www.instagram.com" target="_blank" rel="noreferrer" className="tea-footer__social-link" aria-label="Instagram">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="tea-footer__social-icon">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="3.5" />
                <circle cx="17.5" cy="6.5" r="1" />
              </svg>
            </a>
            <a href="https://www.x.com" target="_blank" rel="noreferrer" className="tea-footer__social-link" aria-label="X">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="tea-footer__social-icon">
                <path d="m4 4 16 16" />
                <path d="m20 4-5.5 5.5" />
                <path d="M4 20 9.5 14.5" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
