import type { Metadata } from 'next';
import { LegalDocumentView } from '@/components/LegalDocumentView';

export const metadata: Metadata = {
  title: 'Terms of Service',
};

export default function TermsPage() {
  return <LegalDocumentView slug="tos" />;
}
