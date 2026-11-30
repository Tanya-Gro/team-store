export function resolveImageUrl(imagePath: string): string {
  const cleanPath = imagePath.replace(/^\//, "");
  return `${import.meta.env.BASE_URL}${cleanPath}`;
}
