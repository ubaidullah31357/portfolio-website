import { useState } from 'react';
import { container, primaryButton } from '../components/UI/classNames';

const contactLink =
  'flex min-h-[52px] items-center justify-center rounded-[10px] border-[1.5px] border-[#6480a0] font-bold md:min-h-0 md:justify-start md:rounded-none md:border-0 md:py-2 md:text-[19px] md:underline md:underline-offset-[5px]';

const field =
  'min-h-[52px] w-full rounded-[10px] border-[1.5px] border-[#6480a0] bg-navy px-3.5 py-3 leading-normal font-medium text-ink placeholder:text-[#8fa3b8] md:px-4';

export const Contact = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formStatus, setFormStatus] = useState('');
  const [isSending, setIsSending] = useState(false);

  const handleOnSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    setIsSending(true);
    setFormStatus('');

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData).toString(),
      });

      if (!response.ok) {
        throw new Error(
          `Form submission failed with status ${response.status}`
        );
      }

      setFormStatus("Thanks, your message was sent. I'll reply by email.");
      setUsername('');
      setEmail('');
      setMessage('');
    } catch (error) {
      console.error('Unable to submit the contact form:', error);
      setFormStatus(
        "Your message wasn't sent. Please try again, or use WhatsApp or email instead."
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contact" className="bg-panel">
      <div
        className={`${container} flex flex-col gap-[30px] py-[60px] md:flex-row md:gap-10 md:py-24 lg:gap-[72px]`}
      >
        <div className="flex min-w-0 flex-col gap-[18px] md:flex-[1_1_380px]">
          <h2 className="text-[36px] leading-[1.12] font-extrabold tracking-[-0.02em] md:text-[clamp(34px,4.2vw,52px)] md:leading-[1.1] md:tracking-[-0.03em]">
            Tell me about your project
          </h2>
          <p className="text-[18px] text-muted md:text-[19px]">
            Send a few lines about what you need, and I'll reply with questions
            and next steps.
          </p>
          <div className="flex flex-col gap-3 md:mt-2 md:items-start md:gap-1">
            <a
              href="https://wa.me/923349321357"
              target="_blank"
              rel="noopener noreferrer"
              className={contactLink}
            >
              WhatsApp +92 334 9321357
            </a>
            <a href="mailto:ubaidullah31357@gmail.com" className={contactLink}>
              ubaidullah31357@gmail.com
            </a>
          </div>
        </div>
        <form
          className="flex min-w-0 flex-col gap-[18px] md:flex-[1_1_440px] md:gap-5"
          id="contact-form"
          name="contact"
          method="POST"
          action="/"
          data-netlify="true"
          data-netlify-honeypot="bot-field"
          onSubmit={handleOnSubmit}
        >
          <input type="hidden" name="form-name" value="contact" />
          <label className="hidden" aria-hidden="true">
            Do not fill this out if you are human:
            <input name="bot-field" tabIndex="-1" autoComplete="off" />
          </label>
          <div className="flex flex-col gap-2">
            <label htmlFor="username" className="text-[16px] font-bold">
              Your name
            </label>
            <input
              type="text"
              id="username"
              name="user_name"
              autoComplete="name"
              required
              className={field}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="text-[16px] font-bold">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="user_email"
              autoComplete="email"
              required
              className={field}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="message" className="text-[16px] font-bold">
              What do you need?
            </label>
            <textarea
              id="message"
              name="message"
              rows="5"
              placeholder="For example, an online store with about 50 products"
              required
              className={`${field} resize-y`}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            ></textarea>
          </div>
          <button
            type="submit"
            disabled={isSending}
            className={`${primaryButton} disabled:cursor-not-allowed disabled:opacity-60 md:min-w-[180px] md:self-start`}
          >
            {isSending ? 'Sending...' : 'Send message'}
          </button>
          <p role="status" aria-live="polite" className="empty:hidden">
            {formStatus}
          </p>
        </form>
      </div>
    </section>
  );
};
