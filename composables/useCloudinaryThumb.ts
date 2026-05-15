export function cloudinaryThumb(url: string, w: number, h: number): string {
  if (!url || !url.includes('cloudinary.com')) return url
  return url.replace('/upload/', `/upload/c_fill,w_${w},h_${h},f_auto,q_auto/`)
}
