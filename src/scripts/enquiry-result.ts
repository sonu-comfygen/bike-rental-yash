import { smsUrl, whatsappUrl } from '../lib/enquiry';

/** Opens WhatsApp and swaps the form for the result panel. Call from the submit handler (user gesture). */
export function showResult(root: ParentNode, form: HTMLFormElement, text: string) {
  const panel = root.querySelector<HTMLElement>('[data-result]')!;
  const wa = whatsappUrl(text);
  panel.querySelector('[data-result-text]')!.textContent = text;
  panel.querySelector<HTMLAnchorElement>('[data-result-whatsapp]')!.href = wa;
  panel.querySelector<HTMLAnchorElement>('[data-result-sms]')!.href = smsUrl(text);
  const copy = panel.querySelector<HTMLButtonElement>('[data-result-copy]')!;
  const label = copy.querySelector('span')!;
  label.textContent = 'Copy message';
  copy.onclick = async () => {
    try { await navigator.clipboard.writeText(text); label.textContent = 'Copied'; }
    catch { label.textContent = 'Select the text above to copy'; }
  };
  panel.querySelector<HTMLButtonElement>('[data-result-edit]')!.onclick = () => {
    panel.hidden = true; form.hidden = false; form.querySelector<HTMLElement>('[name]')?.focus();
  };
  window.open(wa, '_blank', 'noopener');
  form.hidden = true; panel.hidden = false; panel.focus();
}
