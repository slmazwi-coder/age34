import type { Metadata } from 'next'
import LegalDocument from '@/components/legal-document'

export const metadata: Metadata = {
  title: 'Terms and Conditions | Age Thirty4 Technologies',
  description: 'Terms for using the Age Thirty4 Technologies website and its public information.',
  alternates: { canonical: '/terms' },
}

export default function TermsPage() {
  return <LegalDocument
    title="Terms and Conditions"
    description="These terms cover your use of the Age Thirty4 Technologies public website. Separate written agreements govern commissioned work."
    sections={[
      {
        title: 'Using this website',
        content: <p>By accessing this website, you agree to use it lawfully and not to interfere with its operation, attempt unauthorised access, introduce malicious code, or misuse its contact features.</p>,
      },
      {
        title: 'Website information and package enquiries',
        content: <><p>Website content describes our services and package options for general information. It is not a binding offer or a guarantee that every feature is suitable or available for every project. Package scope, timelines, hosting arrangements, support, and deliverables are confirmed in a written proposal or service agreement.</p><p>Package prices are not published on this website. Any applicable setup, hosting, update, usage, or other fees will be stated in a written quote or service agreement before work begins. If a signed agreement differs from this website, the signed agreement applies to that project.</p></>,
      },
      {
        title: 'Intellectual property',
        content: <p>Unless stated otherwise, the website’s text, visual identity, graphics, and original materials belong to Age Thirty4 Technologies or are used with permission. You may view and link to public pages for personal or business reference. You may not copy, republish, adapt, or commercially exploit website materials without prior written permission, except where the law allows.</p>,
      },
      {
        title: 'Third-party websites and services',
        content: <p>This website may link to external websites, including client websites, WhatsApp, and service-provider policies. Those sites are operated independently. We do not control their content, availability, or privacy practices; using them is subject to their own terms.</p>,
      },
      {
        title: 'Availability and liability',
        content: <p>We take reasonable care to keep website information available and current, but do not warrant uninterrupted access or that every page is error-free. Nothing in these terms excludes a right or liability that cannot lawfully be excluded. To the extent permitted by law, Age Thirty4 Technologies is not responsible for indirect loss arising solely from use of this informational website.</p>,
      },
      {
        title: 'Privacy and changes',
        content: <p>Personal information is handled as described in our <a href="/privacy">Privacy Notice</a>. We may update these terms by publishing a new version on this page. Continued use of the website after an update means the current website terms apply to that use; commissioned services remain governed by the applicable written agreement.</p>,
      },
      {
        title: 'Governing law and contact',
        content: <p>These website terms are governed by the laws of the Republic of South Africa. Questions about the website or these terms may be sent to <a href="mailto:info@agethirty4.co.za">info@agethirty4.co.za</a>.</p>,
      },
    ]}
  />
}