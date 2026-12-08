export function formatDeterminer(value?: string): string {
  const name = value?.trim();
  if (!name) {
    return 'unknown det.';
  }

  const parts = name.split(',').map((part) => part.trim());
  const words = parts[0].split(/\s+/);
  const surname = parts.length > 1 ? parts[0] : words.pop();
  const givenNames =
    parts.length > 1 ? parts.slice(1).join(' ') : words.join(' ');
  const initials = givenNames
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => `${part[0]}.`)
    .join(' ');

  return `${initials ? `${initials} ` : ''}${surname} det.`;
}
