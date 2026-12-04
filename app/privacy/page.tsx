import type { Metadata } from 'next';
import { LegalDocumentView } from '@/components/LegalDocumentView';

export const metadata: Metadata = {
  title: 'Privacy Policy',
};

export default function PrivacyPage() {
  return <LegalDocumentView slug="privacy-policy" />;
}
