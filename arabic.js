// Display conventions shared by the Arabic player, menu and film stage.
export const reflex = ['توقّف.', 'تحقّق عبر قناة أخرى.', 'أبلغ فريق الأمن.'];
const closing = new Map(['Stop.', 'Check another way.', 'Tell someone.'].map((key, i) => [key, reflex[i]]));
const locale = 'ar-EG-u-ca-gregory-nu-arab';
const number = new Intl.NumberFormat(locale);
const date = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export const arDate = d => date.format(d);
export const money = (n, currency) => number.format(Math.round(n)) + ' ' + (currency === 'HK$' ? 'دولار هونغ كونغ' : 'دولار أمريكي');
export const digits = s => String(s).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);

// Keep file names, addresses, alphanumeric identifiers and quoted screen values intact.
const tokens = /[«“"][0-9][0-9 .,:/-]*[»”"]|\u2066[^\u2069]*\u2069|(?:https?:\/\/|www\.)[^\s<>]+|[\w.+-]+@[\w.-]+|\b[A-Za-z][\w-]*\.[A-Za-z][\w.-]*|\b(?=[\w-]*[A-Za-z])(?=[\w-]*\d)[\w-]+\b|\b\d{1,2}:\d{2}\b|\d[\d,.]*/g;
export function prose(s) {
  return String(s).replace(tokens, token => {
    if (token.startsWith('\u2066')) return token;
    if (/^[\d.,]+$/.test(token)) return digits(token.replace(/,(?=\d{3}\b)/g, '٬').replace(/\.(?=\d)/g, '٫'));
    return '\u2066' + token + '\u2069';
  });
}
export function stageText(value, dict) {
  const key = value.replace(/\s+/g, ' ').trim();
  if (!key) return value;
  let result = closing.get(key) ?? dict?.[key] ?? key;
  result = result.replace(/^(HK\$|US\$|\$)(\d+(?:,\d{3})*)$/, (_, currency, n) => money(Number(n.replaceAll(',', '')), currency));
  return value.replace(value.trim(), () => prose(result));
}

// Only scale a reconstruction when its wrapped contents exceed its reserved slot.
const bounded = '.ph .ly, .step-card, .phone-comment';
function fitBox(box) {
  const children = [...box.children];
  for (const child of children) child.style.zoom = '';
  for (let i = 0; i < 5 && box.clientHeight && box.scrollHeight > box.clientHeight + 1; i++) {
    // Reflow again after scaling since a wrapped line may now fit on one line.
    const scale = (parseFloat(children[0]?.style.zoom) || 1) * box.clientHeight / box.scrollHeight;
    for (const child of children) child.style.zoom = String(scale * 0.98);
  }
}
export function localizeStage(stage, dict) {
  function visit(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      if (node.parentElement?.closest('[data-literal],svg')) return;
      const value = stageText(node.data, dict);
      if (node.data !== value) node.data = value;
    } else {
      const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) visit(walker.currentNode);
    }
  }
  // Scenes also replace rows, bubbles and counters after the initial build.
  const observer = new MutationObserver(records => {
    const dirty = new Set();
    for (const r of records) {
      const target = r.target.nodeType === Node.TEXT_NODE ? r.target.parentElement : r.target;
      const box = target?.closest(bounded);
      if (box) dirty.add(box);
      if (r.type === 'characterData') visit(r.target);
      else for (const added of r.addedNodes) visit(added);
    }
    dirty.forEach(fitBox);
  });
  observer.observe(stage, { subtree: true, childList: true, characterData: true });
  const fit = () => stage.querySelectorAll(bounded).forEach(fitBox);
  return {
    refresh() { observer.takeRecords(); visit(stage); fit(); },
    fit,
    destroy() { observer.disconnect(); },
  };
}

// Paginate the supplied sentence against the actual caption font and width.
// Narration provides sentence timestamps. Distribute its time by spoken word count.
export function captionPages(box, text) {
  const probe = box.cloneNode(false);
  probe.removeAttribute('id');
  probe.classList.add('caption-measure');
  probe.style.width = box.offsetWidth + 'px';
  document.body.append(probe);
  const maxHeight = parseFloat(getComputedStyle(box).lineHeight) * 2 + 1;
  const words = text.trim().split(/\s+/);
  const pages = [];
  let start = 0;
  while (start < words.length) {
    let end = start, phrase = start;
    while (end < words.length) {
      probe.textContent = words.slice(start, end + 1).join(' ');
      if (probe.offsetHeight > maxHeight && end > start) break;
      end++;
      if (/[،؛؟.!…:][»”"]?$/.test(words[end - 1])) phrase = end;
    }
    if (end < words.length && phrase > start) end = phrase;
    pages.push({ until: end / words.length, text: words.slice(start, end).join(' ') });
    start = end;
  }
  probe.remove();
  return pages;
}
