import LegalPage, { legalMeta } from '../_shared/LegalPage';

export const metadata = legalMeta('privacy-policy');

export default function Page() {
  return <LegalPage slug="privacy-policy" />;
}
