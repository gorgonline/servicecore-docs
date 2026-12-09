/**
 * Site geneli sabitler — tek kaynak.
 * Alan adı değişirse yalnızca burası güncellenir.
 */
export const site = {
  name: 'Servicecore Docs',
  title: 'Servicecore Dokümantasyonu',
  description:
    'Servicecore hizmet yönetimi platformunun teknisyen, kullanıcı ve ' +
    'yönetici kılavuzları, entegrasyon ve kurulum dokümanları ile eğitim videoları.',
  /**
   * Üretim adresi. Site haritası, robots.txt, kanonik adres ve paylaşım
   * resmi buradan üretilir. Eski adres (docs.servicecore.app) artık bu
   * siteyi göstermiyor; ona dönülürse Google çalışmayan adresleri tarar.
   */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://doc.servicecore.com.tr',
  locale: 'tr_TR',
  links: {
    app: 'https://servicecore.app/',
    support: 'https://support.servicecore.app/',
    linkedin: 'https://www.linkedin.com/company/servicecoresw',
  },
} as const;
