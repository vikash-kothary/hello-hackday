// The showcase video's full-screen button. Some windows (an app's preview pane, some embedded
// browsers) ignore the video's own full-screen control, so this one fills the window itself and
// also asks for true full screen where the browser allows it.
(() => {
  const box = document.getElementById("showcase");
  const video = box?.querySelector("video");
  const button = box?.querySelector(".full");
  if (!video || !button) return;
  const set = (on) => {
    box.classList.toggle("is-full", on);
    button.textContent = on ? "Exit full screen" : "Full screen";
    button.setAttribute("aria-pressed", String(on));
  };
  const open = () => {
    // iPhones only put a video itself into full screen.
    if (!box.requestFullscreen && video.webkitEnterFullscreen) return video.webkitEnterFullscreen();
    set(true);
    box.requestFullscreen?.().catch(() => {});
  };
  const close = () => {
    set(false);
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  };
  const toggle = () => (box.classList.contains("is-full") ? close() : open());
  button.addEventListener("click", toggle);
  video.addEventListener("dblclick", toggle);
  document.addEventListener("fullscreenchange", () => {
    if (!document.fullscreenElement) set(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && box.classList.contains("is-full")) close();
  });
})();
