export function formatDate(iso: string | null): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  const day = String(d.getDate()).padStart(2, '0');
  const month = d.toLocaleString('en-US', { month: 'short' });
  return `${day} ${month} ${d.getFullYear()}`;
}

export function getInitial(name: string): string {
  return name.trim().charAt(0).toUpperCase() || '?';
}

export const AVATAR_COLORS = ['#DC2626', '#1E3A5F'];