/* Off the clock page. Your covers live in COVERS below.
   Paste the link from BandLab, SoundCloud, YouTube, Instagram (reel or post) or TikTok; the page turns it into a player.
   title = song name, artist = who did the original (leave it empty for your own songs), art = optional cover image.
   Delete a line to remove one, copy a line to add more. Empty "coming soon" tapes fill the row up to 3. */
const COVERS = [
  { title: "Shouldn't Be", artist: "", link: "images/Covers/Shouldn't Be.mp3" },
  { title: "The Story Never Ends", artist: "", link: "images/Covers/The Story Never Ends.mp3" },
  { title: "Sci-Fi", artist: "", link: "https://www.bandlab.com/track/9775491e-7eea-ef11-88f6-6045bd3473c0?revId=9675491e-7eea-ef11-88f6-6045bd3473c0",
    art: "https://images.cdn.bandlab.com/v1.0/songs/4221e7e1-13a8-40ab-ac9e-f0b2e48bba96/360x360" },
];

(() => {
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Link → player
  function player(link) {
    let m;
    if (/\.(mp3|m4a|wav|ogg)$/i.test(link) && !/^https?:/i.test(link))
      return { file: encodeURI(link), via: "MP3", audio: true };
    if ((m = link.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/))([\w-]{11})/)))
      return { src: `https://www.youtube-nocookie.com/embed/${m[1]}?autoplay=1&rel=0`, thumb: `https://i.ytimg.com/vi/${m[1]}/hqdefault.jpg`, tall: /shorts\//.test(link), via: "YouTube" };
    if ((m = link.match(/instagram\.com\/(?:[\w.]+\/)?(reel|reels|p|tv)\/([\w-]+)/)))
      return { src: `https://www.instagram.com/${m[1] === "reels" ? "reel" : m[1]}/${m[2]}/embed`, tall: true, via: "Instagram" };
    if ((m = link.match(/bandlab\.com\/(?:track|post)\/[\w-]+\?(?:.*&)?revId=([\w-]+)/)) || (m = link.match(/bandlab\.com\/embed\/?\?id=([\w-]+)/)))
      return { src: `https://www.bandlab.com/embed/?id=${m[1]}`, via: "BandLab", audio: true };
    if (/soundcloud\.com\//.test(link) && !/w\.soundcloud\.com/.test(link))
      return { src: `https://w.soundcloud.com/player/?url=${encodeURIComponent(link.split("?")[0])}&color=%23ff6b8b&auto_play=true&visual=true`, via: "SoundCloud", audio: true };
    if ((m = link.match(/tiktok\.com\/.*video\/(\d+)/)))
      return { src: `https://www.tiktok.com/embed/v2/${m[1]}`, tall: true, via: "TikTok" };
    return null;
  }

  const grid = $("#covers");
  if (grid) {
    const list = COVERS.filter((c) => c.link);
    while (list.length < 3) list.push({});
    grid.innerHTML = list.map((c, i) => {
      const p = c.link ? player(c.link) : null;
      const side = i % 2 ? "B" : "A";
      const label = `<div class="tape-label"><small>Side ${side} · Track ${String(i + 1).padStart(2, "0")}</small><b>${esc(c.title || "Cover Coming Soon")}</b><span>${esc(c.artist ? "orig. " + c.artist : c.link ? "Renz Kerr" : "Renz on vocals")}</span></div>`;
      let screen;
      if (p) screen = `<button class="screen${p.tall ? " tall" : ""}${p.audio ? " audio" : ""}" data-src="${esc(p.file || p.src)}"${p.file ? " data-file" : ""} data-title="${esc(c.title || "a cover")}" aria-label="Play ${esc(c.title || "cover")}">${c.art || p.thumb ? `<img src="${esc(c.art || p.thumb)}" alt="" loading="lazy">` : ""}<i class="play" aria-hidden="true"></i><em>${p.via}</em></button>`;
      else if (c.link) screen = `<a class="screen" href="${esc(c.link)}" target="_blank" rel="noopener"><i class="play" aria-hidden="true"></i><em>Open ↗</em></a>`;
      else screen = `<div class="screen empty"><div class="reels" aria-hidden="true"><i></i><i></i></div><em>Recording…</em></div>`;
      return `<article class="tape" style="--tilt:${[-2, 1.5, -1, 2, -1.5, 1][i % 6]}deg">${screen}${label}</article>`;
    }).join("");
    const np = $("#np");
    if (np && !list.some((c) => c.link)) np.textContent = "Off air · tapes coming soon";
    grid.addEventListener("click", (e) => {
      const b = e.target.closest(".screen[data-src]");
      if (!b) return;
      if (b.hasAttribute("data-file")) {
        grid.querySelectorAll("audio").forEach((a) => a.pause());
        const w = document.createElement("div");
        w.className = "screen live audio file";
        w.innerHTML = `<b>${esc(b.dataset.title)}</b><audio controls autoplay preload="auto" src="${esc(b.dataset.src)}"></audio>`;
        b.replaceWith(w);
        document.body.classList.add("playing");
        const np = $("#np");
        if (np) np.textContent = "Now playing · " + b.dataset.title;
        return;
      }
      const f = document.createElement("iframe");
      f.src = b.dataset.src; f.title = b.getAttribute("aria-label");
      f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen"; f.allowFullscreen = true;
      f.className = "screen live" + (b.classList.contains("tall") ? " tall" : "") + (b.classList.contains("audio") ? " audio" : "");
      b.replaceWith(f);
      document.body.classList.add("playing");
      const np = $("#np");
      if (np) np.textContent = "Now playing · " + b.dataset.title;
    });
  }

  // The record: click to spin it up, again to scratch it
  const rec = $("#record");
  if (rec) {
    rec.addEventListener("click", () => {
      if (rec.classList.contains("fast")) {
        rec.classList.remove("fast");
        if (rec.animate && !calm) rec.animate([{ rotate: "0deg" }, { rotate: "-50deg" }, { rotate: "20deg" }, { rotate: "0deg" }], { duration: 450, easing: "ease-out", composite: "add" });
      } else rec.classList.add("fast");
      notes(rec.getBoundingClientRect(), 8);
    });
  }

  // Floating music notes
  const layer = document.createElement("div");
  layer.className = "note-layer"; layer.setAttribute("aria-hidden", "true");
  document.body.appendChild(layer);
  const NOTES = ["♪", "♫", "♬", "♩"];
  function note(x, y, size) {
    if (calm) return;
    const n = document.createElement("span");
    n.textContent = NOTES[Math.floor(Math.random() * NOTES.length)];
    n.style.left = x + "px"; n.style.top = y + "px"; n.style.fontSize = size + "px";
    n.style.color = ["#D6B970", "#F4F0E8", "#FF6B8B", "#6EE7F9"][Math.floor(Math.random() * 4)];
    layer.appendChild(n);
    const dx = (Math.random() - 0.5) * 120, dy = -80 - Math.random() * 140;
    n.animate([{ transform: "translate(-50%,-50%) scale(.5)", opacity: 0 }, { opacity: 1, offset: 0.2 },
      { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) rotate(${(Math.random() - 0.5) * 60}deg) scale(1.1)`, opacity: 0 }],
      { duration: 1400 + Math.random() * 600, easing: "cubic-bezier(.2,.7,.3,1)" }).onfinish = () => n.remove();
  }
  function notes(r, k) { for (let i = 0; i < k; i++) note(r.left + Math.random() * r.width, r.top + Math.random() * r.height * 0.6, 18 + Math.random() * 20); }

  // A trail of notes behind the cursor (mouse only)
  if (matchMedia("(pointer: fine)").matches) {
    let last = 0;
    addEventListener("pointermove", (e) => {
      const t = performance.now();
      if (t - last < 90) return;
      last = t; note(e.clientX, e.clientY, 14 + Math.random() * 8);
    }, { passive: true });
  }

  // Stickers: drag them about
  document.querySelectorAll(".sticker").forEach((s) => {
    let sx, sy, ox = 0, oy = 0, moved = false;
    s.addEventListener("pointerdown", (e) => {
      sx = e.clientX - ox; sy = e.clientY - oy; moved = false;
      s.setPointerCapture(e.pointerId); s.classList.add("held");
    });
    s.addEventListener("pointermove", (e) => {
      if (!s.classList.contains("held")) return;
      ox = e.clientX - sx; oy = e.clientY - sy; moved = true;
      s.style.translate = `${ox}px ${oy}px`;
    });
    const drop = () => { s.classList.remove("held"); if (!moved) notes(s.getBoundingClientRect(), 4); };
    s.addEventListener("pointerup", drop); s.addEventListener("pointercancel", drop);
  });
})();
