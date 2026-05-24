import { getRequestConfig } from 'next-intl/server';
import { cookies, headers } from 'next/headers';

export default getRequestConfig(async () => {
  const cookieStore = await cookies();
  const headerStore = await headers();

  let locale = cookieStore.get('locale')?.value;

  if (!locale) {
    const acceptLanguage = headerStore.get('accept-language') || '';
    if (acceptLanguage.includes('de')) {
      locale = 'de';
    } else {
      locale = 'en';
    }
  }

  if (locale !== 'en' && locale !== 'de') {
    locale = 'en';
  }

  return {
    locale,
    messages: (await import(`../../messages/${locale}.json`)).default,
  };
});
