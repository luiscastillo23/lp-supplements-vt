import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { InteractiveModal } from '../ui/InteractiveModal';
import { validateContactForm } from '../../utils/siteLogic';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Partial<Record<'name' | 'email' | 'message', string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateContactForm({ name, email, message });
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setMessage('');
    setErrors({});
    onClose();
  };

  return (
    <InteractiveModal
      isOpen={isOpen}
      onClose={handleResetAndClose}
      kicker="GET IN TOUCH"
      title="Speak with Our Formulation Team"
    >
      {submitted ? (
        <div className="py-6 text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-brand-lime text-brand-dark flex items-center justify-center mx-auto">
            <Check className="w-6 h-6" />
          </div>
          <h4 className="text-lg font-medium text-white">Inquiry Received</h4>
          <p className="text-xs text-white/75 max-w-sm mx-auto leading-relaxed">
            Thank you, {name}. Our scientific concierge will reply to {email} within one business day.
          </p>
          <button
            type="button"
            onClick={handleResetAndClose}
            className="bg-brand-lime text-brand-dark text-xs font-medium px-6 py-2.5 rounded-full hover:brightness-95 transition-all"
          >
            Done
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div>
            <label htmlFor="contact-name" className="block text-xs text-white/75 mb-1.5">
              Full Name
            </label>
            <input
              id="contact-name"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              placeholder="Elena Rostova"
              className="w-full rounded-xl bg-white/5 border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-brand-lime"
            />
            {errors.name && (
              <p role="alert" className="text-[11px] text-amber-300 mt-1">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="contact-email" className="block text-xs text-white/75 mb-1.5">
              Work Email
            </label>
            <input
              id="contact-email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
              }}
              placeholder="name@company.com"
              className="w-full rounded-xl bg-white/5 border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-brand-lime"
            />
            {errors.email && (
              <p role="alert" className="text-[11px] text-amber-300 mt-1">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-xs text-white/75 mb-1.5">
              How Can We Help?
            </label>
            <textarea
              id="contact-message"
              rows={3}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
              }}
              placeholder="Tell us about your formulation, lab testing, or retail needs..."
              className="w-full rounded-xl bg-white/5 border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-brand-lime resize-none"
            />
            {errors.message && (
              <p role="alert" className="text-[11px] text-amber-300 mt-1">
                {errors.message}
              </p>
            )}
          </div>

          <div className="pt-2 flex justify-end gap-3">
            <button
              type="button"
              onClick={handleResetAndClose}
              className="px-4 py-2.5 text-xs text-white/70 hover:text-white transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-brand-lime text-brand-dark text-xs font-medium px-6 py-2.5 rounded-full hover:brightness-95 transition-all"
            >
              Send Inquiry
            </button>
          </div>
        </form>
      )}
    </InteractiveModal>
  );
};
