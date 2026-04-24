export function resolveAssetUrl(path: string): string {
  if (/^(https?:|mailto:|tel:)/.test(path)) {
    return path;
  }

  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
}

export function isExternalLink(href: string, external?: boolean): boolean {
  if (typeof external === 'boolean') {
    return external;
  }

  return /^https?:\/\//.test(href);
}

