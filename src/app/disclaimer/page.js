import LegalPage, { legalMeta } from '../_shared/LegalPage';

export const metadata = legalMeta('disclaimer');

export default function Page() {
  return <LegalPage slug="disclaimer" />;
}
