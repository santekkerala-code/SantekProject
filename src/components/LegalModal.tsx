import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

interface LegalModalProps {
  activeModal: 'privacy' | 'terms' | null;
  onClose: () => void;
  brandName: string;
  contactEmail: string;
}

export const LegalModal: React.FC<LegalModalProps> = ({
  activeModal,
  onClose,
  brandName,
  contactEmail,
}) => {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!activeModal) return;

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [activeModal, onClose]);

  if (!activeModal) return null;

  const isPrivacy = activeModal === 'privacy';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#06111F]/85 backdrop-blur-md p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="glass-card w-full max-w-2xl rounded-xl p-6 sm:p-8 shadow-2xl max-h-[85vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#C9B37E]/25">
          <div>
            <p className="text-xs tracking-[0.16em] uppercase text-[#C9B37E] mb-1">
              {brandName} Legal Notice
            </p>
            <h2 id="legal-modal-title" className="text-2xl font-semibold text-[#E8F1F8]">
              {isPrivacy ? 'Privacy Policy' : 'Terms of Use'}
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#C9B37E]/30 text-[#E8F1F8] hover:border-[#3CC8E8] hover:text-[#3CC8E8] transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-5 space-y-4 text-sm text-[#B7C8D8] leading-relaxed">
          {isPrivacy ? (
            <>
              <p>
                This Privacy Policy outlines how {brandName} handles contact details submitted
                through our quote request form. Please customize this placeholder policy to match
                your local business regulations prior to launch.
              </p>
              <h3 className="text-base font-semibold text-[#E8F1F8] pt-1">
                1. Information You Provide
              </h3>
              <p>
                When you submit an enquiry, we receive your name, phone number, email address,
                selected product of interest, and message solely to respond to your water treatment
                quote or technical sizing question.
              </p>
              <h3 className="text-base font-semibold text-[#E8F1F8] pt-1">
                2. Browser Storage &amp; Tracking
              </h3>
              <p>
                This website does not store personal form data in browser cookies or local storage.
                Submitted messages are sent directly to our configured enquiry endpoint or your
                default email client.
              </p>
              <h3 className="text-base font-semibold text-[#E8F1F8] pt-1">
                3. Contact for Privacy Requests
              </h3>
              <p>
                To request updates or deletion of an enquiry you previously sent, contact{' '}
                <span className="text-[#E8F1F8] font-medium">{contactEmail}</span>.
              </p>
            </>
          ) : (
            <>
              <p>
                These Terms of Use govern access to the {brandName} informational website and
                product enquiry service. Update this placeholder text with your company’s official
                commercial terms before publishing.
              </p>
              <h3 className="text-base font-semibold text-[#E8F1F8] pt-1">
                1. Product Information &amp; Sizing
              </h3>
              <p>
                Descriptions shown on this site provide general guidance across water filtration
                components. Final system sizing, operating limits, and pricing are confirmed in
                written quotations issued by {brandName}.
              </p>
              <h3 className="text-base font-semibold text-[#E8F1F8] pt-1">
                2. Quotes &amp; Availability
              </h3>
              <p>
                Submitting a quote request does not constitute a binding sales contract. Lead times,
                warranty coverage, and delivery terms are agreed separately per order.
              </p>
              <h3 className="text-base font-semibold text-[#E8F1F8] pt-1">
                3. Intellectual Property
              </h3>
              <p>
                All brand marks, layout elements, and original written materials on this site
                belong to {brandName} and may not be republished without permission.
              </p>
            </>
          )}
        </div>

        <div className="mt-6 pt-4 border-t border-[#C9B37E]/20 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-lg bg-[#3CC8E8] text-[#06111F] text-sm font-semibold hover:bg-[#5cd5ef] transition-colors whitespace-nowrap"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
