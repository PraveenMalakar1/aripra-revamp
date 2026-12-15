import LegalPage, { legalMeta } from '../_shared/LegalPage';

export const metadata = legalMeta('terms-of-use');

export default function Page() {
  return <LegalPage slug="terms-of-use" />;
}
