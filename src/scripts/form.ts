import type { Errors } from '../lib/enquiry';

/** All field values as trimmed strings. */
export const readForm = (form: HTMLFormElement): Record<string, string> =>
  Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, String(v).trim()]));

/** Writes errors into #<id>-error, sets aria-invalid, and focuses the first bad field. */
export function showErrors(form: HTMLFormElement, errors: Errors, focus = true) {
  let first: HTMLElement | null = null;
  for (const el of form.querySelectorAll<HTMLInputElement>('[name]')) {
    const text = errors[el.name] ?? '';
    const slot = document.getElementById(`${el.id}-error`);
    if (slot) slot.textContent = text;
    if (text) { el.setAttribute('aria-invalid', 'true'); first ??= el; } else el.removeAttribute('aria-invalid');
  }
  if (focus) (first as HTMLElement | null)?.focus();
}

/** Once a field has an error, re-check on every edit so the message clears as soon as it is fixed. */
export function clearOnFix(form: HTMLFormElement, validate: () => Errors) {
  const recheck = () => {
    if (!form.querySelector('[aria-invalid]')) return;
    const errors = validate();
    const shown = [...form.querySelectorAll<HTMLInputElement>('[aria-invalid]')].map((e) => e.name);
    showErrors(form, Object.fromEntries(Object.entries(errors).filter(([k]) => shown.includes(k))), false);
  };
  form.addEventListener('input', recheck);
  form.addEventListener('change', recheck);
}

/** Prefill named fields from the query string (vehicle, activity, dates). Never put personal details in URLs. */
export function prefill(form: HTMLFormElement, allowed: string[]) {
  const q = new URLSearchParams(location.search);
  for (const key of allowed) {
    const value = q.get(key);
    const el = form.elements.namedItem(key);
    if (!value || !(el instanceof HTMLInputElement || el instanceof HTMLSelectElement)) continue;
    if (el instanceof HTMLSelectElement && ![...el.options].some((o) => o.value === value)) continue;
    el.value = value;
  }
  syncDatePlaceholders(form);
}

/** Date params shared by the search panel, listings, vehicle links and the booking form. */
export const DATE_KEYS = ['pickupDate', 'pickupTime', 'returnDate', 'returnTime'];

/** Keeps the drawn date placeholder in step, including after prefill, reset and back navigation. */
export function syncDatePlaceholders(root: ParentNode = document) {
  root.querySelectorAll<HTMLInputElement>('input[data-ph]').forEach((el) => el.classList.toggle('is-empty', !el.value && !el.validity.badInput));
}
