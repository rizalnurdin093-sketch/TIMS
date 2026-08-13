export const MAX_FILE_SIZE = 10 * 1024 * 1024
export const ALLOWED_MIME_TYPE = 'application/pdf'

export function validatePdfFile(file: File, label: string) {
  if (!file || file.size === 0) {
    return `${label} wajib diunggah`
  }

  if (file.type !== ALLOWED_MIME_TYPE) {
    return `${label} harus berupa file PDF`
  }

  if (file.size > MAX_FILE_SIZE) {
    return `${label} maksimal 10 MB`
  }

  return null
}

export function sanitizeFileName(fileName: string) {
  const extension = fileName.split('.').pop()?.toLowerCase() || 'pdf'
  const baseName = fileName.replace(/\.[^/.]+$/, '')
  const sanitizedBaseName = baseName.replace(/[^a-zA-Z0-9-_]/g, '_')
  return `${sanitizedBaseName}.${extension}`
}
