export const StatusColors = {
  active: { text: '#15803d', bg: '#f0fdf4', icon: '#16a34a' },
  inactive: { text: '#dc2626', bg: '#fef2f2', icon: '#DC2626' },
} as const;

export const QRTypeColors: Record<string, { text: string; bg: string }> = {
  Owner: { text: '#7C3AED', bg: '#f9f9f9' },
  Tenant: { text: '#D97706', bg: '#f9f9f9' },
  'Guest Invitation': { text: '#2563EB', bg: '#eff6ff' },
};

export const AVATAR_COLORS = ['#DC2626', '#1E3A5F'];
