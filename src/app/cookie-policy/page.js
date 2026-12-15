import LegalPage, { legalMeta } from '../_shared/LegalPage';

export const metadata = legalMeta('cookie-policy');

export default function Page() {
  return <LegalPage slug="cookie-policy" />;
}
