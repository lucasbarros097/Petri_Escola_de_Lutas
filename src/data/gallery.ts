// ==========================================
// GALERIA — Dados de imagens por categoria
// Usa Vite glob import para buscar automaticamente
// todas as imagens da pasta src/assets/images/
// ==========================================

const imageModules = import.meta.glob<{ default: string }>(
  '../assets/images/*.{jpg,jpeg,JPG,JPEG}',
  { eager: true }
);

export type CategoryId = 'todas' | 'jiu' | 'thai' | 'boxe' | 'femininas';

export interface GalleryItem {
  id: string;
  src: string;
  categoryLabel: string;
  categoryColor: string;
}

export interface Category {
  id: CategoryId;
  label: string;
  color: string;
  glow: string;
}

export const categories: Category[] = [
  { id: 'todas', label: 'Tudo', color: 'var(--color-neon)', glow: 'var(--color-neon-glow)' },
  { id: 'jiu', label: 'Jiu-Jitsu', color: 'var(--color-jiu)', glow: 'var(--color-jiu-glow)' },
  { id: 'thai', label: 'Muay Thai', color: 'var(--color-thai)', glow: 'var(--color-thai-glow)' },
  { id: 'femininas', label: 'Femininas', color: '#ec4899', glow: 'rgba(236, 72, 153, 0.25)' },
];

function buildGallery(): Record<string, GalleryItem[]> {
  const result: Record<string, GalleryItem[]> = {
    jiu: [],
    thai: [],
    boxe: [],
    femininas: [],
  };

  // Ordenação natural para garantir fem1, fem2 ... fem10, fem11 em ordem sequencial
  const sortedEntries = Object.entries(imageModules).sort(([pathA], [pathB]) => {
    const fileA = pathA.split('/').pop() || '';
    const fileB = pathB.split('/').pop() || '';
    return fileA.localeCompare(fileB, undefined, { numeric: true, sensitivity: 'base' });
  });

  for (const [path, mod] of sortedEntries) {
    const filename = path.split('/').pop()?.toLowerCase() || '';

    // Pula arquivos que não são fotos da galeria
    if (filename.includes('logo') || filename.includes('fundo') || filename.includes('hero')) continue;
    if (filename === 'boxe1.jpg') continue;

    if (filename.startsWith('fem') || filename.startsWith('fm') || filename.startsWith('feminina')) {
      result.femininas.push({
        id: filename,
        src: mod.default,
        categoryLabel: 'Turma Feminina',
        categoryColor: '#ec4899',
      });
    } else if (filename.startsWith('thai')) {
      result.thai.push({
        id: filename,
        src: mod.default,
        categoryLabel: 'Muay Thai',
        categoryColor: 'var(--color-thai)',
      });
    } else if (filename.startsWith('boxe')) {
      result.boxe.push({
        id: filename,
        src: mod.default,
        categoryLabel: 'Boxe',
        categoryColor: 'var(--color-boxe)',
      });
    } else if (filename.startsWith('jiu')) {
      result.jiu.push({
        id: filename,
        src: mod.default,
        categoryLabel: 'Jiu-Jitsu',
        categoryColor: 'var(--color-jiu)',
      });
    }
  }

  return result;
}

export const galleryImages = buildGallery();

/** Retorna a lista plana de todas as imagens (para a tab "Tudo") */
export function getAllImages(): GalleryItem[] {
  return [
    ...galleryImages.thai,
    ...galleryImages.boxe,
    ...galleryImages.jiu,
    ...galleryImages.femininas,
  ];
}
