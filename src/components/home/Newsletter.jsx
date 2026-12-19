import { useState } from 'react';
import { Mail, CheckCircle2 } from 'lucide-react';
import Button from '../common/Button';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail('');
  };

  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 px-6 py-12 text-center space-y-4">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 mx-auto">
          <Mail size={22} />
        </div>
        <h2 className="text-2xl sm:text-3xl font-black">Get 10% Off Your First Order</h2>
        <p className="text-sm text-neutral-500 max-w-md mx-auto">
          Join the GENFASHION insider list for early drops, flash sales, and member-only promo codes.
        </p>

        {submitted ? (
          <div className="pt-2 inline-flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-semibold text-sm">
            <CheckCircle2 size={18} />
            <span>Subscribed! Use code STYLE10 at checkout.</span>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="pt-2 flex flex-col sm:flex-row max-w-md mx-auto gap-2.5"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-1 px-4 py-2.5 text-sm rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-950 focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white"
            />
            <Button type="submit" className="sm:px-6">
              Subscribe
            </Button>
          </form>
        )}
      </div>
    </section>
  );
}