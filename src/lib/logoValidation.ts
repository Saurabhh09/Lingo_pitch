export const ALLOWED_LOGO_TYPES = ['image/png', 'image/jpeg', 'image/webp'] as const
export const MAX_LOGO_BYTES = 2 * 1024 * 1024 // 2 MB

export type LogoValidationResult =
  | { ok: true; objectUrl: string; fileName: string }
  | { ok: false; error: string }

export function validateLogoFileMeta(file: Pick<File, 'type' | 'size' | 'name'>): string | null {
  const lowerName = file.name.toLowerCase()
  if (file.type === 'image/svg+xml' || lowerName.endsWith('.svg')) {
    return 'SVG logos are not accepted here for safety. Please upload a PNG, JPEG or WebP image (up to 2 MB).'
  }
  const hasAllowedType = ALLOWED_LOGO_TYPES.includes(
    file.type as (typeof ALLOWED_LOGO_TYPES)[number],
  )
  if (!hasAllowedType) {
    return 'Please upload a PNG, JPEG or WebP image file (up to 2 MB).'
  }
  if (file.size === 0) {
    return 'That file appears to be empty. Please choose a valid PNG, JPEG or WebP image.'
  }
  if (file.size > MAX_LOGO_BYTES) {
    return 'That image is larger than 2 MB. Please pick a smaller PNG, JPEG or WebP file.'
  }
  return null
}

function decodeImage(objectUrl: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => {
      if (img.naturalWidth === 0 || img.naturalHeight === 0) {
        reject(new Error('Image has zero dimensions'))
        return
      }
      resolve()
    }
    img.onerror = () => reject(new Error('Image decode failed'))
    img.src = objectUrl
  })
}

export async function validateAndCreateLogoUrl(
  file: File,
): Promise<LogoValidationResult> {
  const metaError = validateLogoFileMeta(file)
  if (metaError) {
    return { ok: false, error: metaError }
  }

  const objectUrl = URL.createObjectURL(file)
  try {
    await decodeImage(objectUrl)
    return { ok: true, objectUrl, fileName: file.name }
  } catch {
    URL.revokeObjectURL(objectUrl)
    return {
      ok: false,
      error:
        'We could not read that image. It may be corrupted or not a real PNG, JPEG or WebP file.',
    }
  }
}
