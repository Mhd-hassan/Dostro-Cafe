import { Link } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';
import { BUSINESS_CONFIG } from '../config/business';

interface PolicyProps {
  variant: 'privacy' | 'terms';
}

export default function Policy({ variant }: PolicyProps) {
  const isPrivacy = variant === 'privacy';
  const title = isPrivacy ? 'Privacy Policy' : 'Terms & Conditions';

  return (
    <>
      <PageMeta
        title={`${title} — ${BUSINESS_CONFIG.brandName}`}
        description={`${title} for the official ${BUSINESS_CONFIG.brandName} informational website.`}
      />

      <section className="min-h-[70vh] bg-[#041C16] pb-24 pt-36">
        <div className="mx-auto max-w-3xl px-6 sm:px-8">
          <p className="text-xs font-medium tracking-[0.2em] text-[#C9A45C]">
            Legal Information
          </p>
          <h1 className="mt-3 font-display text-4xl font-medium text-[#F6F0E4]">
            {title}
          </h1>
          <div className="gold-hairline my-8 w-24" aria-hidden="true" />

          <div className="space-y-6 text-sm leading-relaxed text-[#EEE5D5]/80">
            {isPrivacy ? (
              <>
                <p>
                  This website serves as an informational and promotional
                  showcase for {BUSINESS_CONFIG.brandName}. We do not process
                  online food orders or collect payment details through this
                  site.
                </p>
                <p>
                  Information submitted through our Contact &amp; Enquiry form
                  (such as your name, email address, phone number, enquiry type,
                  subject, and message) is used solely to respond to your
                  request when an authorized email delivery channel is
                  configured.
                </p>
                <p>
                  Before publishing this site commercially, replace this draft
                  notice with your approved privacy policy reflecting your
                  business jurisdiction, data retention practices, and verified
                  contact email.
                </p>
              </>
            ) : (
              <>
                <p>
                  Welcome to {BUSINESS_CONFIG.brandName}. This site is provided
                  for general information regarding our café concept, menu
                  categories, hospitality services, locations, and enquiry
                  channels.
                </p>
                <p>
                  Menu items, photographs, and location cards displayed during
                  preview may represent illustrative placeholders until approved
                  outlet details and pricing are confirmed. No content on this
                  site constitutes a binding commercial or franchise offer.
                </p>
                <p>
                  Before launch, replace this template with your finalized Terms
                  &amp; Conditions approved by your legal adviser.
                </p>
              </>
            )}
          </div>

          <div className="mt-10">
            <Link
              to="/"
              className="inline-flex items-center rounded-sm border border-[#C9A45C]/65 px-6 py-3 text-xs font-semibold tracking-[0.08em] text-[#E6C98A] transition-colors hover:bg-[#C9A45C] hover:text-[#041C16]"
            >
              Return Home
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
