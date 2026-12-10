(function () {
  const CATS = {
    "all": "Everything",
    "live": "Concert Films",
    "documentary": "Documentaries",
    "tv": "Television",
    "music-video": "Music Videos",
    "commercial": "Commercials & Promos",
    "short": "Short Films & Drama",
    "theatre": "Theatre",
    "charity": "Charity"
  };
  const BANNERS = { haha: "Ha Ha Films Limited", mj: "Miss Mj Morgan" };

  const credits = (window.CREDITS || []).map((c, i) => ({ ...c, id: i }));
  const state = { banner: "all", cat: "all", q: "" };

  const $ = (s) => document.querySelector(s);
  const grid = $("#grid"), count = $("#count");
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));

  /* Hero stats */
  const artists = new Set(credits.map((c) => c.artist).filter(Boolean));
  $("#stats").innerHTML = [
    [credits.length, "Productions"],
    [credits.filter((c) => c.banner === "haha").length, "Ha Ha Films titles"],
    [artists.size + "+", "Artists"],
    ["30+", "Years"]
  ].map(([n, l]) => `<div><b>${n}</b><span>${l}</span></div>`).join("");
  $("#yr").textContent = new Date().getFullYear();

  /* Category chips */
  $("#catFilter").innerHTML = Object.entries(CATS)
    .filter(([k]) => k === "all" || credits.some((c) => c.category === k))
    .map(([k, v]) => `<button data-cat="${k}" class="${k === "all" ? "on" : ""}">${v}</button>`).join("");

  function matches(c) {
    if (state.banner !== "all" && c.banner !== state.banner) return false;
    if (state.cat !== "all" && c.category !== state.cat) return false;
    if (state.q) {
      const hay = [c.title, c.artist, c.director, c.company, c.role, c.notes, c.year].join(" ").toLowerCase();
      return state.q.split(/\s+/).every((w) => hay.includes(w));
    }
    return true;
  }

  function thumb(c) {
    return c.youtube ? `style="background-image:linear-gradient(0deg,rgba(42,11,18,.2),rgba(42,11,18,.2)),url('https://i.ytimg.com/vi/${encodeURIComponent(c.youtube)}/hqdefault.jpg')"` : "";
  }

  function render() {
    const list = credits.filter(matches);
    count.textContent = `${list.length} ${list.length === 1 ? "production" : "productions"}`;
    grid.innerHTML = list.map((c) => `
      <button class="card" data-id="${c.id}" aria-label="${esc(c.title)}${c.artist ? " — " + esc(c.artist) : ""}">
        <div class="poster c-${c.category}" ${thumb(c)}>
          <span class="play" aria-hidden="true"></span>
          <span class="ptitle">${esc(c.title)}</span>
        </div>
        <div class="info">
          ${c.artist ? `<span class="artist">${esc(c.artist)}</span>` : ""}
          <span class="meta">${esc([CATS[c.category], c.director && "Dir. " + c.director, c.year].filter(Boolean).join(" · "))}</span>
          <div class="row">
            <span class="tag ${c.banner}">${BANNERS[c.banner]}</span>
            <span class="tag role">${esc(c.role)}</span>
            ${c.award ? `<span class="tag award">★ Award</span>` : ""}
          </div>
        </div>
      </button>`).join("") || `<p>No productions match. Try a different filter.</p>`;
  }

  /* Filters */
  $("#bannerFilter").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    state.banner = b.dataset.banner;
    $("#bannerFilter").querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
    render();
  });
  $("#catFilter").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    state.cat = b.dataset.cat;
    $("#catFilter").querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
    render();
  });
  $("#q").addEventListener("input", (e) => { state.q = e.target.value.trim().toLowerCase(); render(); });

  /* Player */
  const dlg = $("#player");
  function open(c) {
    const searchText = c.query || [c.artist, c.title].filter(Boolean).join(" ");
    const yt = "https://www.youtube.com/results?search_query=" + encodeURIComponent(searchText);
    const vimeo = "https://vimeo.com/search?q=" + encodeURIComponent(searchText);

    $("#pFrame").innerHTML = c.youtube
      ? `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(c.youtube)}?autoplay=1&rel=0" title="${esc(c.title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`
      : `<div class="placeholder">${esc(c.title)}<small>Find this film on YouTube or Vimeo using the buttons below.</small></div>`;

    const tag = $("#pTag"); tag.className = "tag " + c.banner; tag.textContent = BANNERS[c.banner];
    $("#pTitle").textContent = c.title;
    $("#pArtist").textContent = c.artist || "";
    $("#pMeta").innerHTML = [
      ["Credit", c.role], ["Type", CATS[c.category]], ["Director", c.director],
      ["Company", c.company], ["Year", c.year], ["Format", c.format]
    ].filter(([, v]) => v).map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join("");
    $("#pNotes").textContent = c.notes || "";
    $("#pAward").textContent = c.award ? "★ " + c.award : "";
    $("#pLinks").innerHTML = (c.youtube
      ? `<a class="primary" href="https://www.youtube.com/watch?v=${encodeURIComponent(c.youtube)}" target="_blank" rel="noopener">Open on YouTube</a>`
      : `<a class="primary" href="${yt}" target="_blank" rel="noopener">Watch on YouTube</a>`) +
      `<a href="${vimeo}" target="_blank" rel="noopener">Search Vimeo</a>`;
    dlg.showModal();
  }
  function close() { dlg.close(); }
  dlg.addEventListener("close", () => { $("#pFrame").innerHTML = ""; });
  $("#pClose").addEventListener("click", close);
  dlg.addEventListener("click", (e) => { if (e.target === dlg) close(); });
  grid.addEventListener("click", (e) => {
    const card = e.target.closest(".card"); if (card) open(credits[+card.dataset.id]);
  });

  render();
})();
