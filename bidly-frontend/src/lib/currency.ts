const BASE_OPTIONS: Intl.NumberFormatOptions = {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2
};

const baseFormatter = new Intl.NumberFormat('en-IN', BASE_OPTIONS);

function normalizeAmount(value: number | string): number {
  if (typeof value === 'number') {
    return value;
  }

  const numericValue = Number(value.replace(/[^0-9.-]/g, ''));
  return Number.isFinite(numericValue) ? numericValue : NaN;
}

export function formatCurrency(
  amount: number | string,
  options?: Intl.NumberFormatOptions
): string {
  const normalized = normalizeAmount(amount);

  if (!Number.isFinite(normalized)) {
    return baseFormatter.format(0);
  }

  if (!options) {
    return baseFormatter.format(normalized);
  }

  return new Intl.NumberFormat('en-IN', {
    ...BASE_OPTIONS,
    ...options
  }).format(normalized);
}

