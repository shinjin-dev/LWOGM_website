/* ==========================================================================
   MAP.JS — renders Mother + Daughter Church pins on Mindanao map.
   No external API required. Map outline is editable SVG.
   Coordinates: Mindanao region (lat: ~5–9.6°N, lng: ~123–127°E)
   ========================================================================== */
(function () {
  "use strict";

  const wrap = document.querySelector(".map-wrap");
  if (!wrap || typeof allChurches === "undefined") return;

  const svgNS = "http://www.w3.org/2000/svg";
  const VIEW_W = 1000, VIEW_H = 700;

  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", `0 0 ${VIEW_W} ${VIEW_H}`);
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Mindanao map showing Living Word of God Ministries locations");

  /* ---- Background ------------------------------------------------------------ */
  const bg = document.createElementNS(svgNS, "rect");
  bg.setAttribute("width", VIEW_W);
  bg.setAttribute("height", VIEW_H);
  bg.setAttribute("fill", "var(--color-bg-alt)");
  svg.appendChild(bg);

  /* ---- Mindanao outline (editable SVG path) -------------------------------- */
  /* SIMPLIFIED MINDANAO OUTLINE — Edit the path data to refine shape */
  const mindanaoOutline = document.createElementNS(svgNS, "path");
  mindanaoOutline.setAttribute("d", `
    M 150 100 L 250 80 L 320 100 L 350 150 L 380 140 L 400 180 L 420 160 L 450 200 L 470 180
    L 500 220 L 480 280 L 520 320 L 540 360 L 520 400 L 480 420 L 460 380 L 440 420 L 420 400
    L 400 440 L 380 420 L 360 450 L 320 430 L 280 460 L 240 440 L 200 460 L 160 440 L 140 400
    L 120 380 L 110 320 L 130 280 L 120 240 L 140 200 L 130 160 L 150 100 Z
  `);
  mindanaoOutline.setAttribute("fill", "var(--color-surface)");
  mindanaoOutline.setAttribute("stroke", "var(--color-line)");
  mindanaoOutline.setAttribute("stroke-width", "2");
  svg.appendChild(mindanaoOutline);

  /* ---- Projection for Mindanao (adjusted for region) ---------------------- */
  function projectMindanao(lat, lng) {
    /* Map bounds: Mindanao region */
    const minLat = 5.0, maxLat = 9.6;
    const minLng = 123.0, maxLng = 127.0;
    
    const x = ((lng - minLng) / (maxLng - minLng)) * (VIEW_W * 0.8) + (VIEW_W * 0.1);
    const y = ((maxLat - lat) / (maxLat - minLat)) * (VIEW_H * 0.8) + (VIEW_H * 0.1);
    return { x, y };
  }

  /* ---- Pins ----------------------------------------------------------------- */
  const pinsGroup = document.createElementNS(svgNS, "g");

  /* Combine mother church and daughter churches for display */
  const allChurchesToDisplay = [motherChurch, ...daughterChurches];

  allChurchesToDisplay.forEach((church) => {
    const { x, y } = projectMindanao(church.lat, church.lng);
    const isMother = church.kind === "mother";

    const g = document.createElementNS(svgNS, "g");
    g.setAttribute("class", `map-pin${isMother ? " is-mother" : ""}`);
    g.setAttribute("transform", `translate(${x}, ${y})`);
    g.setAttribute("tabindex", "0");
    g.setAttribute("role", "button");
    g.setAttribute("aria-label", `${church.name} — ${church.address}`);
    g.dataset.id = church.id;

    /* Pulse effect — only on mother church */
    if (isMother) {
      const pulse = document.createElementNS(svgNS, "circle");
      pulse.setAttribute("class", "map-pin__pulse");
      pulse.setAttribute("r", "12");
      pulse.setAttribute("fill", "none");
      pulse.setAttribute("stroke", "var(--color-green)");
      pulse.setAttribute("stroke-width", "2");
      pulse.setAttribute("opacity", "0.6");
      g.appendChild(pulse);
    }

    /* Core pin — larger for mother church */
    const core = document.createElementNS(svgNS, "circle");
    core.setAttribute("class", "map-pin__core");
    core.setAttribute("r", isMother ? "10" : "7");
    core.setAttribute("fill", isMother ? "var(--color-red)" : "var(--color-green)");
    core.setAttribute("stroke", "var(--color-surface)");
    core.setAttribute("stroke-width", "2");
    g.appendChild(core);

    /* Label for mother church */
    if (isMother) {
      const label = document.createElementNS(svgNS, "text");
      label.setAttribute("x", "0");
      label.setAttribute("y", "-18");
      label.setAttribute("text-anchor", "middle");
      label.setAttribute("font-size", "12");
      label.setAttribute("font-weight", "600");
      label.setAttribute("fill", "var(--color-ink)");
      label.textContent = "MOTHER CHURCH";
      g.appendChild(label);
    }

    pinsGroup.appendChild(g);

    const openCard = () => showCard(church);
    g.addEventListener("click", openCard);
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openCard(); } });
  });

  svg.appendChild(pinsGroup);
  wrap.appendChild(svg);

  /* ---- Info card (popover) --------------------------------------------------- */
  const card = document.createElement("div");
  card.className = "map-card";
  card.setAttribute("role", "dialog");
  card.setAttribute("aria-live", "polite");
  card.innerHTML = `
    <button class="map-card__close" aria-label="Close">&times;</button>
    <div class="ph-media ph-media--wide map-card__media"><span class="ph-media__label">Church Image Placeholder</span></div>
    <h5></h5>
    <div class="map-card__meta"></div>
    <div class="map-card__meta"></div>
    <p></p>
    <a class="btn btn--outline btn--sm" href="#contact">View Details</a>
  `;
  wrap.appendChild(card);

  function showCard(church) {
    card.querySelector("h5").textContent = church.name;
    const metas = card.querySelectorAll(".map-card__meta");
    metas[0].textContent = church.address;
    metas[1].textContent = church.type ? `${church.type}${church.pastor ? ` — ${church.pastor}` : ''}` : `Pastor: ${church.pastor}`;
    card.querySelector("p").textContent = church.description;
    card.classList.add("is-open");
  }

  card.querySelector(".map-card__close").addEventListener("click", () => card.classList.remove("is-open"));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") card.classList.remove("is-open"); });
  document.addEventListener("click", (e) => {
    if (card.classList.contains("is-open") && !card.contains(e.target) && !wrap.contains(e.target)) {
      card.classList.remove("is-open");
    }
  });
})();
