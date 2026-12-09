// A copy button on every code block in a post or page (Scott, 2026-12-08:
// "always visible"). The button is the usual two-squares copy icon, not the
// word "Copy" (Scott: "That's too big"); it turns into a tick for a moment
// once the code is copied, and a cross if the browser refused. Its name for
// screen readers and its hover tip say "Copy this code". Styled in
// static/css/global.css (.code-block, .copy-code).
//
// Each <pre> in the text is wrapped in <div class="code-block"> with the
// button beside it, not inside it, so selecting the code by hand never picks
// up the button. The text copied is the <code>'s textContent: Zola's
// highlighter (giallo) splits the code into coloured spans, but the text
// between them, line breaks included, is the code as written.
//
// No dependencies. The clipboard API needs a secure page (https, or
// 127.0.0.1/localhost); anywhere else the fallback selects the code and uses
// the older copy command.
(() => {
  const svg = (paths) => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
  const ICON = {
    copy: svg('<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/>'),
    done: svg('<path d="M4 12.5l5 5L20 6.5"/>'),
    failed: svg('<path d="M6 6l12 12M18 6L6 18"/>'),
  };
  const copy = async (text) => {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    const area = Object.assign(document.createElement("textarea"), { value: text });
    area.setAttribute("readonly", "");
    area.style.cssText = "position:fixed;top:0;left:0;opacity:0";
    document.body.append(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    if (!ok) throw new Error("copy refused");
  };

  for (const pre of document.querySelectorAll(".prose pre")) {
    const block = document.createElement("div");
    block.className = "code-block";
    pre.before(block);
    block.append(pre);

    const button = document.createElement("button");
    button.type = "button";
    button.className = "copy-code";
    button.innerHTML = ICON.copy;
    button.setAttribute("aria-label", "Copy this code");
    button.title = "Copy this code";
    block.append(button);

    let timer;
    button.addEventListener("click", async () => {
      const code = pre.querySelector("code") || pre;
      try {
        await copy(code.textContent.replace(/\n$/, ""));
        button.innerHTML = ICON.done;
        button.setAttribute("aria-label", "Copied");
        button.dataset.state = "done";
      } catch {
        button.innerHTML = ICON.failed;
        button.setAttribute("aria-label", "Couldn't copy");
        button.dataset.state = "failed";
      }
      clearTimeout(timer);
      timer = setTimeout(() => {
        button.innerHTML = ICON.copy;
        button.setAttribute("aria-label", "Copy this code");
        delete button.dataset.state;
      }, 1800);
    });
  }
})();
