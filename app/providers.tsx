import { ClientProviders } from './contentful-provider';
import { getTranslations } from '@/lib/get-translations';

export async function Providers({ children }: { children: React.ReactNode }) {
  const translations = await getTranslations();

  return <ClientProviders translations={translations}>{children}</ClientProviders>;
}
