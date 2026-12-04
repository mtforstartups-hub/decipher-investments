import { Suspense } from 'react';
import type { Metadata } from 'next';
import { ContactForm } from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Start a conversation with Decipher Investments — for founders, growth companies, investors, and strategic partners.',
};

export default function ContactPage() {
  return (
    <div className="flex flex-col flex-1 bg-white">
      <section className="pt-40 pb-24 md:pt-48 md:pb-32 bg-white">
        <div className="w-full max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-7xl font-display font-medium tracking-tight text-navy mb-8 leading-[1.1]">
              The Right Opportunity Begins With the Right Conversation.
            </h1>
            <p className="text-xl md:text-2xl text-muted leading-relaxed max-w-3xl font-normal">
              Tell us what you are building, seeking, buying, selling, or exploring. We will route your enquiry to the most relevant team and process.
            </p>
          </div>
        </div>
      </section>

      <Suspense fallback={<div className="py-20 md:py-32 bg-[var(--color-offwhite)]" />}>
        <ContactForm />
      </Suspense>
    </div>
  );
}
