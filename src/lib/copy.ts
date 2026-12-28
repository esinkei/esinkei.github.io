// Copy-to-clipboard buttons.
//   data-copy="#selector"  copies the text content of that element.
//   data-copy-text="..."   copies the given string.

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Older browsers and non-secure contexts: fall back to a hidden textarea.
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    let copied = false;
    try {
      copied = document.execCommand('copy');
    } catch {
      copied = false;
    }
    area.remove();
    return copied;
  }
}

let started = false;

export function initCopyButtons() {
  if (started) return;
  started = true;
  document.addEventListener('click', async (event) => {
    const button = (event.target as HTMLElement).closest<HTMLButtonElement>('[data-copy], [data-copy-text]');
    if (!button || button.dataset.busy) return;

    const text = button.dataset.copyText ?? document.querySelector(button.dataset.copy!)?.textContent?.trim();
    if (!text) return;

    const copied = await copyText(text);
    const label = button.textContent;
    button.dataset.busy = '1';
    button.textContent = copied ? 'Copied' : 'Copy failed — select the text instead';
    setTimeout(() => {
      button.textContent = label;
      delete button.dataset.busy;
    }, 1800);
  });
}
