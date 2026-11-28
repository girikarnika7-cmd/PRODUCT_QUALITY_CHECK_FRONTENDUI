import type { SelectedUploadFile, UploadAssetKind } from '../types/inspection';

export const ALLOWED_EXTENSIONS: Record<UploadAssetKind, readonly string[]> = {
  image: ['.jpg', '.jpeg', '.png', '.webp'],
  dxf: ['.dxf'],
  step: ['.step', '.stp'],
};

export interface FileValidationResult {
  valid: boolean;
  error: string | null;
  extension: string;
}

export function getFileExtension(fileName: string): string {
  const idx = fileName.lastIndexOf('.');
  if (idx < 0) return '';
  return fileName.slice(idx).toLowerCase();
}

export function formatFileBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function validateSelectedFile(
  file: Pick<File, 'name' | 'size' | 'type'>,
  kind: UploadAssetKind,
): FileValidationResult {
  const ext = getFileExtension(file.name);
  const allowed = ALLOWED_EXTENSIONS[kind];

  if (!ext || !allowed.includes(ext)) {
    const label =
      kind === 'dxf'
        ? '2D Engineering Drawing (.dxf)'
        : kind === 'step'
          ? '3D CAD Model (.step, .stp)'
          : 'Part Image (.jpg, .jpeg, .png, .webp)';
    return {
      valid: false,
      error: `Unsupported file "${file.name}" for ${label}. Allowed formats: ${allowed.join(', ')}.`,
      extension: ext,
    };
  }

  if (file.size <= 0) {
    return {
      valid: false,
      error: `Selected file "${file.name}" appears empty (0 bytes).`,
      extension: ext,
    };
  }

  return {
    valid: true,
    error: null,
    extension: ext,
  };
}

export function buildSelectedUploadFile(
  file: File,
  kind: UploadAssetKind,
  source: 'upload' | 'camera' = 'upload',
): SelectedUploadFile {
  const ext = getFileExtension(file.name);
  const previewUrl =
    kind === 'image' && typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function'
      ? URL.createObjectURL(file)
      : null;

  return {
    id: `${kind}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    kind,
    file,
    name: file.name,
    extension: ext,
    mimeType: file.type || (kind === 'dxf' ? 'application/dxf' : kind === 'step' ? 'application/step' : 'image/png'),
    sizeBytes: file.size,
    sizeLabel: formatFileBytes(file.size),
    previewUrl,
    selectedAt: new Date().toISOString(),
    source,
  };
}

export function revokeUploadPreview(upload: SelectedUploadFile | null | undefined) {
  if (upload?.previewUrl && upload.previewUrl.startsWith('blob:')) {
    URL.revokeObjectURL(upload.previewUrl);
  }
}
