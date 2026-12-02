import { useEffect, useRef, useState } from 'react';

export default function ContactModal() {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const email = useRef<HTMLInputElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  const [status, setStatus] = useState('');
  useEffect(() => () => clearTimeout(timer.current), []);
  const dismiss = () => {
    dialog.current?.close();
  };
  const copy = async () => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText('vrjkothari22@gmail.com');
      setStatus('Copied!');
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setStatus(''), 4000);
    } catch {
      email.current?.focus();
      email.current?.select();
      setStatus('Select and copy the email address using your keyboard or touch menu.');
    }
  };
  return (
    <>
      <button
        ref={trigger}
        type="button"
        className="button-secondary"
        aria-haspopup="dialog"
        onClick={() => {
          setStatus('');
          dialog.current?.showModal();
          close.current?.focus();
        }}
      >
        Contact
      </button>
      <dialog
        ref={dialog}
        className="contact-dialog"
        aria-labelledby="contact-title"
        aria-describedby="contact-invitation"
        onCancel={(event) => {
          event.preventDefault();
          dismiss();
        }}
        onKeyDown={(event) => {
          if (event.key !== 'Tab') return;
          const controls = Array.from(
            dialog.current?.querySelectorAll<HTMLElement>(
              'a[href],button:not([disabled]),input:not([disabled]),[tabindex="0"]'
            ) || []
          );
          if (!controls.length) return;
          event.preventDefault();
          const current = controls.indexOf(document.activeElement as HTMLElement);
          controls[
            (current + (event.shiftKey ? -1 : 1) + controls.length) % controls.length
          ]?.focus();
        }}
        onClose={() => {
          setStatus('');
          clearTimeout(timer.current);
          trigger.current?.focus();
        }}
        onClick={(event) => {
          if (event.target !== dialog.current) return;
          const r = dialog.current.getBoundingClientRect();
          if (
            event.clientX < r.left ||
            event.clientX > r.right ||
            event.clientY < r.top ||
            event.clientY > r.bottom
          )
            dismiss();
        }}
      >
        <div className="flex items-start justify-between gap-4 mb-4">
          <h2 id="contact-title">Let's Connect</h2>
          <button
            ref={close}
            type="button"
            className="button-secondary"
            aria-label="Close contact dialog"
            onClick={dismiss}
          >
            Close
          </button>
        </div>
        <p id="contact-invitation" className="text-neutral-300 mb-6">
          Have an opportunity, project, or collaboration in mind? I’d love to hear from you.
        </p>
        <label htmlFor="contact-email" className="block text-sm text-neutral-300 mb-2">
          Email address
        </label>
        <div className="flex flex-wrap gap-3">
          <input
            ref={email}
            id="contact-email"
            type="text"
            readOnly
            value="vrjkothari22@gmail.com"
            className="contact-email"
            onFocus={(event) => event.target.select()}
          />
          <button type="button" className="button-secondary" onClick={copy}>
            Copy email
          </button>
        </div>
        <p className="text-neutral-200 text-sm min-h-8 mt-2" role="status" aria-live="polite">
          {status}
        </p>
        <div className="flex flex-wrap gap-3 mt-3">
          <a className="button-primary" href="mailto:vrjkothari22@gmail.com">
            Email Me
          </a>
          <a
            className="button-secondary"
            href="https://linkedin.com/in/vraj-kothari"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a
            className="button-secondary"
            href="https://github.com/vrajkothari"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </div>
        <p className="text-neutral-400 text-sm mt-5">
          No email app? Copy the address and use it in your preferred email service.
        </p>
      </dialog>
      <noscript>
        <p className="text-neutral-300">
          Email: vrjkothari22@gmail.com · <a href="mailto:vrjkothari22@gmail.com">Email Me</a>
        </p>
      </noscript>
    </>
  );
}
