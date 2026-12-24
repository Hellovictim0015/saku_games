import HomePage from '@/components/HomePage';
import { getCatalog } from '@/lib/catalog';

export const dynamic = 'force-dynamic';

export default async function Page() {
  return <HomePage catalog={await getCatalog()} />;
}
