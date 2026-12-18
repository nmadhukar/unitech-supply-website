import { PageHero } from '@/components/ui';
import { pageMetadata } from '@/lib/metadata';
import { ADDRESS_ONE_LINE, SITE } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Privacy Policy',
  description:
    'How Unitech Supply collects, uses and protects the information you share through this website, including quote requests and contact messages.',
  path: '/privacy-policy',
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy policy"
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Privacy policy', path: '/privacy-policy' },
        ]}
      />
      <section className="section">
        <div className="container-x prose-site max-w-3xl">
          <p>
            This policy explains how {SITE.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) handles information collected through this
            website.
          </p>
          <h2>Information we collect</h2>
          <p>
            When you send a quote request or contact us, we receive the details you provide, such as your name, company, email
            address, phone number and message. Like most websites, our servers also log basic technical data such as IP address,
            browser type and pages visited, which we use to keep the site secure and working.
          </p>
          <h2>How we use it</h2>
          <ul>
            <li>To answer your request and provide quotes, documentation and support.</li>
            <li>To manage orders and our business relationship with you.</li>
            <li>To protect the website against abuse and fraud.</li>
          </ul>
          <p>We do not sell your personal information.</p>
          <h2>Sharing</h2>
          <p>
            We share information only with service providers that help us run the website and deliver email, and when the law
            requires it.
          </p>
          <h2>Cookies and analytics</h2>
          <p>
            The website may use analytics tools to understand how visitors use it. You can block or delete cookies in your browser
            settings.
          </p>
          <h2>Contact</h2>
          <p>
            Questions about this policy: <a href={`mailto:${SITE.emails.info}`}>{SITE.emails.info}</a>, {SITE.phone}, {ADDRESS_ONE_LINE}.
          </p>
          <p className="text-sm">Last updated: December 2026.</p>
        </div>
      </section>
    </>
  );
}
