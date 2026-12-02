const basePath = process.env.NODE_ENV === "production" ? "/portfolio" : "";

export function imagePath(path: string) {
  return `${basePath}${path.startsWith("/") ? path : `/${path}`}`;
}
