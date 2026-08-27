/**
 * Fonte única de imagens de placeholder. Troque a implementação aqui quando
 * um serviço de imagens real (CDN de fotos da redação, CMS, etc.) existir —
 * nenhum componente deve montar a URL de imagem por conta própria.
 */
export function getPlaceholderImage(seed: string, width: number, height: number): string {
  return `https://picsum.photos/seed/${encodeURIComponent(seed)}/${width}/${height}`;
}
