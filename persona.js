// The User/Bank switch for the landing page and the docs, the same one the app has. The choice
// is saved with the app's progress, so "Open the app" opens in that view.
(() => {
  const KEY = "aiwfc-house-v2";
  const read = () => {
    try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch { return {}; }
  };
  const save = (view) => {
    try { localStorage.setItem(KEY, JSON.stringify({ ...read(), view })); } catch {}
  };
  const css = `.persona{display:flex;padding:.2rem;border-radius:.7rem;background:var(--surface-2)}
    .persona button{font:inherit;font-size:.8rem;font-weight:600;padding:.35rem .6rem;border:0;
    border-radius:.5rem;background:none;color:var(--muted);cursor:pointer;min-height:36px}
    .persona button[aria-pressed="true"]{background:var(--festive);color:var(--bg)}
    .site-header .bar{gap:.6rem}`;
  const style = document.createElement("style");
  style.textContent = css;
  document.head.append(style);

  // On the landing page the switch picks the matching win tab; on the docs it jumps to the
  // persona's journeys.
  const apply = (view, jump) => {
    const panel = view === "bank" ? "banks" : "users";
    const tab = document.querySelector(`.tab[aria-controls="${panel}"]`);
    if (tab) tab.click();
    for (const a of document.querySelectorAll('a[href$="app/index.html"]')) {
      if (!a.classList.contains("btn")) continue;
      a.textContent = view === "bank" ? "Open the bank view" : "Open the app";
    }
    const target = document.getElementById(view === "bank" ? "prd-3-1-bank-journeys"
      : "prd-3-users-and-core-journeys");
    if (jump && target) target.scrollIntoView({ behavior: "smooth" });
  };

  const group = document.createElement("div");
  group.className = "persona";
  group.setAttribute("role", "group");
  group.setAttribute("aria-label", "View as");
  const current = read().view === "bank" ? "bank" : "user";
  for (const [id, label] of [["user", "User"], ["bank", "Bank"]]) {
    const b = document.createElement("button");
    b.textContent = label;
    b.setAttribute("aria-pressed", String(id === current));
    b.onclick = () => {
      for (const other of group.children) other.setAttribute("aria-pressed", String(other === b));
      save(id);
      apply(id, true);
    };
    group.append(b);
  }
  document.querySelector(".site-header .bar")?.append(group);
  apply(current, false);
})();
