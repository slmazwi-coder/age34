import type { Metadata } from 'next'
import LegalDocument from '@/components/legal-document'

export const metadata: Metadata = {
  title: 'Privacy Notice | Age Thirty4 Technologies',
  description: 'How Age Thirty4 Technologies handles personal information under South Africa’s POPIA.',
  alternates: { canonical: '/privacy' },
}

export default function PrivacyPage() {
  return <LegalDocument
    title="Privacy Notice"
    description="How we handle personal information when you visit our website or contact Age Thirty4 Technologies."
    sections={[
      {
        title: 'Responsible party',
        content: <><p>Age Thirty4 Technologies (Pty) Ltd is responsible for personal information processed in connection with this website and our enquiries.</p><p>Company registration number: 2025/744461/07. Contact our Information Officer by emailing <a href="mailto:info@agethirty4.co.za">info@agethirty4.co.za</a>.</p></>,
      },
      {
        title: 'Information you provide',
        content: <><p>The enquiry form may ask for your name, email address or phone number, the service you are interested in, and a message. Please do not include sensitive personal information or identifiable learner information in an enquiry.</p><p>The form prepares a message in your email application. The website does not send those fields to an Age Thirty4 server or store them through the form. The message is sent to us only if you choose to send it from your email application. If you use a WhatsApp link, WhatsApp handles the conversation under its own terms and privacy notice.</p></>,
      },
      {
        title: 'Why we use information',
        content: <><p>If you choose to send an enquiry, we use the information to respond, discuss requirements, prepare a proposal, and maintain relevant business records. We process information for these purposes under applicable lawful grounds in the Protection of Personal Information Act (POPIA), including taking steps at your request and, where appropriate, your consent or our legitimate interests.</p><p>You can ask us to stop using your information for an enquiry at any time, subject to records we must retain by law or for legitimate business purposes.</p></>,
      },
      {
        title: 'Website analytics and service providers',
        content: <><p>In production, this website uses Vercel Analytics to understand general page usage and site performance. The website host and analytics provider may process technical information such as page requests, browser or device details, and referral information to provide and protect their services. See <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">Vercel’s privacy policy</a> for the provider’s practices.</p><p>We do not sell personal information. Information may be shared with service providers supporting the website or our communications, or where disclosure is required by law. Service providers may process information in other countries, subject to applicable legal requirements.</p></>,
      },
      {
        title: 'Retention and security',
        content: <p>We keep enquiry emails and related records only for as long as reasonably necessary to respond, manage our relationship, meet legal obligations, and resolve disputes. We use reasonable safeguards appropriate to the information and systems involved. No website or email transmission can be guaranteed completely secure.</p>,
      },
      {
        title: 'Your rights and complaints',
        content: <><p>Subject to applicable law, you may ask to access or correct your personal information, request deletion, object to certain processing, or withdraw consent where processing relies on consent. Contact <a href="mailto:info@agethirty4.co.za">info@agethirty4.co.za</a> to make a request. We may need to verify your identity before acting.</p><p>You may also lodge a complaint with South Africa’s <a href="https://inforegulator.org.za/" target="_blank" rel="noopener noreferrer">Information Regulator</a>.</p></>,
      },
      {
        title: 'Changes to this notice',
        content: <p>We may update this notice when our website, services, or legal obligations change. The effective date above shows when this version was published.</p>,
      },
    ]}
  />
}