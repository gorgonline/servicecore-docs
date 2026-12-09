import { source } from '@/lib/source';
import { site } from '@/lib/site';
import { llms } from 'fumadocs-core/source';
import type { Node } from 'fumadocs-core/page-tree';

export const revalidate = false;

/**
 * Yapay zekâ botları için sitenin haritası (llmstxt.org biçimi).
 * Başlık ve tanıtım burada elle yazılı; sayfa listesi içerikten kendi oluşur.
 * Tanıtımdaki her konu kılavuzlarda geçiyor; geçmeyen konuyu buraya yazma.
 */
const intro = [
  '# ServiceCore Dokümantasyonu',
  '',
  '> ServiceCore, ITIL 4 uyumlu bir BT hizmet yönetimi (ITSM) platformudur. ' +
    'Çağrı, olay, istek, problem, değişiklik, hizmet kataloğu, bilgi bankası, ' +
    'CMDB (varlık ve envanter), sözleşme, proje ve müşteri yönetimini, SLA ' +
    'takibini, son kullanıcı portalını ve kurumsal hizmet yönetimini (ESM) ' +
    'tek platformda sunar.',
  '',
  `Bu dosya ${site.url} adresindeki kılavuzların haritasıdır: teknisyen, son ` +
    'kullanıcı portalı, yönetici, entegrasyon, kurulum ve ESM kılavuzları ile ' +
    'CSSM eğitimleri. Bütün sayfaların düz metni tek dosyadadır: ' +
    `${site.url}/llms-full.txt`,
].join('\n');

export function GET() {
  const gen = llms(source);
  const tree = source.getPageTree();

  // Kök sayfalar (giriş, migration) "Genel" bölümüne, her klasör kendi bölümüne.
  const loose: Node[] = [];
  const sections: string[] = [];
  for (const node of tree.children) {
    if (node.type !== 'folder') {
      loose.push(node);
      continue;
    }
    const lines = [`## ${typeof node.name === 'string' ? node.name : ''}`, ''];
    if (node.index) lines.push(gen.indexNode(node.index));
    for (const child of node.children) lines.push(gen.indexNode(child));
    sections.push(lines.join('\n'));
  }
  const general = ['## Genel', '', ...loose.map((n) => gen.indexNode(n))].join('\n');

  // Bağlantılar tam adresle yazılır: bot dosyayı siteden ayrı okuyabilir.
  const body = [intro, general, ...sections]
    .join('\n\n')
    .replaceAll('](/', `](${site.url}/`);

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
