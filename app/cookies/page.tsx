import type { Metadata } from 'next';
import { LegalDocumentView } from '@/components/LegalDocumentView';

export const metadata: Metadata = {
  title: 'Cookie & Tracking Policy',
};

export default function CookiesPage() {
  return <LegalDocumentView slug="cookies-tracking-policy" />;
}
