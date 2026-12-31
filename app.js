/* ==========================================================================
   Logika Interaktif Undangan Pernikahan — Nabila & Dimas
   Semua fitur bekerja 100% client-side tanpa dependency eksternal
   ========================================================================== */

(function () {
  "use strict";

  const CFG = window.WEDDING_CONFIG;
  const STORAGE_KEYS = {
    rsvp: "nabila_dimas_rsvp_v1",
    wishes: "nabila_dimas_wishes_v1",
    likes: "nabila_dimas_likes_v1"
  };

  /* -------------------- Helper & Storage -------------------- */
  const $ = (id) => document.getElementById(id);
  const esc = (str) =>
    String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  function safeGet(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function safeSet(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      /* ignore private-mode quota issues */
    }
  }

  let toastTimer = null;
  function showToast(message) {
    const el = $("toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.left = "-9999px";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      showToast(successMsg || "Berhasil disalin!");
    } catch {
      showToast("Gagal menyalin otomatis. Silakan salin manual.");
    }
  }

  /* -------------------- Guest Name from URL -------------------- */
  function getGuestNameFromUrl() {
    try {
      const params = new URLSearchParams(window.location.search);
      const raw = params.get("to") || params.get("kepada") || params.get("nama");
      if (!raw) return "Tamu Undangan";
      return raw.replace(/\+/g, " ").trim().slice(0, 80) || "Tamu Undangan";
    } catch {
      return "Tamu Undangan";
    }
  }

  /* -------------------- Hydrate Config into DOM -------------------- */
  function populateContent() {
    const guest = getGuestNameFromUrl();
    $("cover-guest-name").textContent = guest;
    $("hero-guest-name").textContent = guest;
    if (guest !== "Tamu Undangan") {
      $("rsvp-name").value = guest;
      $("wish-name").value = guest;
    }

    // Cover & Hero
    $("cover-bride").textContent = CFG.bride.shortName;
    $("cover-groom").textContent = CFG.groom.shortName;
    $("cover-day").textContent = CFG.displayDay;
    $("cover-date").textContent = CFG.displayDate;
    $("hero-title").textContent = `${CFG.bride.shortName} & ${CFG.groom.shortName}`;
    $("hero-day").textContent = CFG.displayDay;
    $("hero-date").textContent = CFG.displayDate;

    // Quote
    $("quote-arabic").textContent = CFG.quote.arabic;
    $("quote-text").textContent = CFG.quote.text;
    $("quote-source").textContent = CFG.quote.source;

    // Bride & Groom
    $("bride-short").textContent = CFG.bride.shortName;
    $("bride-full").textContent = CFG.bride.fullName;
    $("bride-order").textContent = CFG.bride.orderLabel;
    $("bride-parents").textContent = `${CFG.bride.father} & ${CFG.bride.mother}`;
    $("bride-bio").textContent = `“${CFG.bride.bio}”`;
    $("bride-ig").href = CFG.bride.instagram;
    $("bride-ig-text").textContent = CFG.bride.instagramHandle;

    $("groom-short").textContent = CFG.groom.shortName;
    $("groom-full").textContent = CFG.groom.fullName;
    $("groom-order").textContent = CFG.groom.orderLabel;
    $("groom-parents").textContent = `${CFG.groom.father} & ${CFG.groom.mother}`;
    $("groom-bio").textContent = `“${CFG.groom.bio}”`;
    $("groom-ig").href = CFG.groom.instagram;
    $("groom-ig-text").textContent = CFG.groom.instagramHandle;

    // Events
    const iconSvg = {
      rings: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="9" cy="13" r="5"></circle><circle cx="15" cy="13" r="5"></circle><path d="M12 5l1.5-2h-3L12 5z"></path></svg>`,
      sparkles: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l1.9 5.3L19 10l-5.1 1.7L12 17l-1.9-5.3L5 10l5.1-1.7L12 3z"></path><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z"></path></svg>`
    };
    $("events-grid").innerHTML = CFG.events
      .map(
        (ev) => `
        <article class="event-card reveal">
          <div class="event-icon-circle" aria-hidden="true">${iconSvg[ev.icon] || iconSvg.sparkles}</div>
          <h3 class="event-title">${esc(ev.title)}</h3>
          <p class="event-subtitle">${esc(ev.subtitle)}</p>
          <div class="event-meta">
            <div class="event-meta-row">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="3"></rect><path d="M16 2v4M8 2v4M3 10h18"></path></svg>
              <span>${esc(ev.dayDate)}</span>
            </div>
            <div class="event-meta-row">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><polyline points="12 7 12 12 15 15"></polyline></svg>
              <span>${esc(ev.time)}</span>
            </div>
          </div>
          <div class="event-venue-name">${esc(ev.venueName)}</div>
          <p class="event-address">${esc(ev.address)}</p>
          <p class="event-note">${esc(ev.note)}</p>
        </article>`
      )
      .join("");

    // Dress code
    $("dresscode-title").textContent = CFG.dressCode.title;
    $("dresscode-desc").textContent = CFG.dressCode.description;
    $("dresscode-swatches").innerHTML = CFG.dressCode.swatches
      .map(
        (sw) => `
        <div class="swatch-item">
          <span class="swatch-dot" style="background:${esc(sw.hex)}" aria-hidden="true"></span>
          <span>${esc(sw.name)}</span>
        </div>`
      )
      .join("");

    // Calendar link
    const startUtc = toICSDate(new Date(CFG.eventDateISO));
    const endUtc = toICSDate(new Date(CFG.eventEndISO));
    const calTitle = `Pernikahan ${CFG.bride.shortName} & ${CFG.groom.shortName}`;
    const calDetails = `Akad Nikah & Resepsi Pernikahan ${CFG.bride.fullName} dan ${CFG.groom.fullName}.`;
    const gcalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(calTitle)}&dates=${startUtc}/${endUtc}&details=${encodeURIComponent(calDetails)}&location=${encodeURIComponent(CFG.location.venueName + ", " + CFG.location.address)}`;
    $("btn-gcal").href = gcalUrl;

    // Location
    $("loc-venue").textContent = CFG.location.venueName;
    $("loc-address").textContent = CFG.location.address;
    $("loc-landmark").textContent = CFG.location.landmark;
    $("loc-parking").textContent = CFG.location.parkingInfo;
    $("loc-shuttle").textContent = CFG.location.shuttleInfo;
    $("btn-open-maps").href = CFG.location.mapsUrl;

    // RSVP Deadline
    $("rsvp-deadline-text").textContent = CFG.rsvpDeadline;

    // Digital Gifts
    $("bank-grid").innerHTML = CFG.gifts.banks
      .map(
        (b) => `
        <div class="bank-card bank-card--${esc(b.theme)}">
          <div class="bank-card-top">
            <div class="bank-chip" aria-hidden="true"></div>
            <div class="bank-brand">${esc(b.bankName)}</div>
          </div>
          <div class="bank-number">${esc(b.displayNumber)}</div>
          <div class="bank-card-bottom">
            <div>
              <div class="bank-holder-label">Atas Nama</div>
              <div class="bank-holder-name">${esc(b.accountHolder)}</div>
            </div>
            <button type="button" class="btn-copy-card" data-copy="${esc(b.accountNumber)}" data-copy-label="Nomor rekening ${esc(b.bankName)} berhasil disalin!">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="9" y="9" width="13" height="13" rx="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
              Salin
            </button>
          </div>
        </div>`
      )
      .join("");

    $("ewallet-grid").innerHTML = CFG.gifts.ewallets
      .map(
        (w) => `
        <div class="ewallet-card">
          <span class="ewallet-badge">${esc(w.name)}</span>
          <div class="ewallet-num">${esc(w.displayNumber)}</div>
          <div class="ewallet-holder">a.n. ${esc(w.holder)}</div>
          <button type="button" class="btn btn-outline btn-sm" data-copy="${esc(w.number)}" data-copy-label="Nomor ${esc(w.name)} berhasil disalin!">
            Salin Nomor
          </button>
        </div>`
      )
      .join("");

    $("qris-note").textContent = CFG.gifts.qrisNote;
    $("physical-recipient").textContent = CFG.gifts.physicalGift.recipient;
    $("physical-address").textContent = CFG.gifts.physicalGift.address;
    $("physical-phone").textContent = `No. Penerima: ${CFG.gifts.physicalGift.phone}`;

    // Love Story
    $("story-timeline").innerHTML = CFG.loveStory
      .map(
        (item) => `
        <div class="story-item">
          <div class="story-node" aria-hidden="true"></div>
          <div class="story-card">
            <span class="story-year">${esc(item.year)}</span>
            <h4 class="story-title">${esc(item.title)}</h4>
            <p class="story-desc">${esc(item.description)}</p>
          </div>
        </div>`
      )
      .join("");

    // Gallery
    $("gallery-grid").innerHTML = CFG.gallery
      .map(
        (photo, idx) => `
        <button type="button" class="gallery-item ${photo.span === "wide" ? "span-wide" : photo.span === "half" ? "span-half" : ""}" data-gallery-idx="${idx}" aria-label="Buka foto: ${esc(photo.caption)}">
          <img src="${esc(photo.src)}" alt="${esc(photo.caption)}" />
          <div class="gallery-overlay">
            <span class="gallery-tag">${esc(photo.tag)}</span>
            <span class="gallery-caption">${esc(photo.caption)}</span>
          </div>
        </button>`
      )
      .join("");

    // Closing
    $("closing-bride-fam").textContent = `Keluarga Besar ${CFG.bride.father} & ${CFG.bride.mother}`;
    $("closing-groom-fam").textContent = `Keluarga Besar ${CFG.groom.father} & ${CFG.groom.mother}`;
    $("closing-hashtag").textContent = CFG.hashtag;
  }

  /* -------------------- .ICS Calendar Download -------------------- */
  function toICSDate(d) {
    return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
  }

  function downloadICS() {
    const dtStart = toICSDate(new Date(CFG.eventDateISO));
    const dtEnd = toICSDate(new Date(CFG.eventEndISO));
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Undangan Digital//Nabila Dimas//ID",
      "BEGIN:VEVENT",
      `DTSTAMP:${toICSDate(new Date())}`,
      `DTSTART:${dtStart}`,
      `DTEND:${dtEnd}`,
      `SUMMARY:Pernikahan ${CFG.bride.shortName} & ${CFG.groom.shortName}`,
      `DESCRIPTION:Akad Nikah & Resepsi Pernikahan ${CFG.bride.fullName} & ${CFG.groom.fullName}`,
      `LOCATION:${CFG.location.venueName}, ${CFG.location.address}`,
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Pernikahan-Nabila-Dimas.ics";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast("File kalender (.ics) berhasil diunduh!");
  }

  /* -------------------- Web Audio Soft Romantic Melody -------------------- */
  let audioCtx = null;
  let musicTimer = null;
  let isMusicPlaying = false;
  let noteStep = 0;

  // Romantic major-7 music box / harp arpeggio notes (Hz)
  const melodySeq = [
    261.63, 329.63, 392.0, 493.88, 523.25, 493.88, 392.0, 329.63,
    220.0, 261.63, 329.63, 392.0, 440.0, 392.0, 329.63, 261.63,
    174.61, 220.0, 261.63, 329.63, 349.23, 329.63, 261.63, 220.0,
    196.0, 246.94, 293.66, 392.0, 493.88, 392.0, 293.66, 246.94
  ];

  function playSoftNote(freq) {
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const oscHarm = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    oscHarm.type = "triangle";
    oscHarm.frequency.setValueAtTime(freq * 2, now);

    const harmGain = audioCtx.createGain();
    harmGain.gain.setValueAtTime(0.08, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.055, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.85);

    osc.connect(gain);
    oscHarm.connect(harmGain);
    harmGain.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    oscHarm.start(now);
    osc.stop(now + 1.9);
    oscHarm.stop(now + 1.9);
  }

  function startMusic() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === "suspended") audioCtx.resume();
      if (isMusicPlaying) return;
      isMusicPlaying = true;
      $("btn-music").classList.add("playing");
      $("btn-music").setAttribute("title", "Hentikan Musik");
      playSoftNote(melodySeq[noteStep % melodySeq.length]);
      noteStep++;
      musicTimer = setInterval(() => {
        playSoftNote(melodySeq[noteStep % melodySeq.length]);
        noteStep++;
      }, 620);
    } catch {
      /* browser blocked audio without gesture */
    }
  }

  function stopMusic() {
    isMusicPlaying = false;
    clearInterval(musicTimer);
    musicTimer = null;
    $("btn-music").classList.remove("playing");
    $("btn-music").setAttribute("title", "Putar Musik");
  }

  /* -------------------- Ambient Petals -------------------- */
  function createPetals() {
    const layer = $("petal-layer");
    const count = 16;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const p = document.createElement("span");
      p.className = "petal";
      const left = Math.random() * 100;
      const dur = 11 + Math.random() * 10;
      const delay = -Math.random() * 18;
      const scale = 0.65 + Math.random() * 0.65;
      const sway = (Math.random() > 0.5 ? 1 : -1) * (28 + Math.random() * 48);
      p.style.left = `${left}%`;
      p.style.animationDuration = `${dur}s`;
      p.style.animationDelay = `${delay}s`;
      p.style.setProperty("--s", scale.toFixed(2));
      p.style.setProperty("--sway", `${sway.toFixed(0)}px`);
      p.style.setProperty("--o", (0.38 + Math.random() * 0.3).toFixed(2));
      frag.appendChild(p);
    }
    layer.appendChild(frag);
  }

  /* -------------------- Countdown Timer -------------------- */
  function startCountdown() {
    const target = new Date(CFG.eventDateISO).getTime();
    const pad = (n) => String(Math.max(0, n)).padStart(2, "0");
    function tick() {
      const diff = target - Date.now();
      if (diff <= 0) {
        $("cd-days").textContent = "00";
        $("cd-hours").textContent = "00";
        $("cd-minutes").textContent = "00";
        $("cd-seconds").textContent = "00";
        return;
      }
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      $("cd-days").textContent = pad(d);
      $("cd-hours").textContent = pad(h);
      $("cd-minutes").textContent = pad(m);
      $("cd-seconds").textContent = pad(s);
    }
    tick();
    setInterval(tick, 1000);
  }

  /* -------------------- RSVP Handling -------------------- */
  const defaultRsvps = [
    { name: "Keluarga Bpk. Arif & Ibu Maya", status: "Hadir", guests: 3, session: "Keduanya (Akad & Resepsi)" },
    { name: "Rania Putri Maharani", status: "Hadir", guests: 1, session: "Keduanya (Akad & Resepsi)" },
    { name: "Farhan Nugroho & Pasangan", status: "Hadir", guests: 2, session: "Resepsi Pernikahan" },
    { name: "dr. Citra Amelia", status: "Berhalangan", guests: 0, session: "-" },
    { name: "Aditya Rahman", status: "Ragu", guests: 2, session: "Resepsi Pernikahan" }
  ];

  function loadRsvps() {
    return safeGet(STORAGE_KEYS.rsvp, defaultRsvps);
  }

  function renderRsvpStats() {
    const list = loadRsvps();
    let yes = 0, maybe = 0, no = 0, totalGuests = 0;
    list.forEach((r) => {
      if (r.status === "Hadir") {
        yes++;
        totalGuests += Number(r.guests || 1);
      } else if (r.status === "Ragu") {
        maybe++;
      } else {
        no++;
      }
    });
    $("stat-yes").textContent = yes;
    $("stat-maybe").textContent = maybe;
    $("stat-no").textContent = no;
    $("stat-total-guests").textContent = totalGuests;
  }

  function initRsvp() {
    renderRsvpStats();
    const radios = document.querySelectorAll('input[name="attendance"]');
    const attendingFields = $("rsvp-attending-fields");
    radios.forEach((r) =>
      r.addEventListener("change", () => {
        const val = document.querySelector('input[name="attendance"]:checked').value;
        attendingFields.style.display = val === "Berhalangan" ? "none" : "grid";
      })
    );

    $("rsvp-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("rsvp-name").value.trim();
      if (!name) {
        showToast("Mohon masukkan nama lengkap Anda terlebih dahulu.");
        $("rsvp-name").focus();
        return;
      }
      const status = document.querySelector('input[name="attendance"]:checked').value;
      const guests = status === "Berhalangan" ? 0 : Number($("rsvp-guests").value);
      const session = status === "Berhalangan" ? "-" : $("rsvp-session").value;
      const note = $("rsvp-note").value.trim();
      const phone = $("rsvp-phone").value.trim();

      const list = loadRsvps();
      const existingIdx = list.findIndex((i) => i.name.toLowerCase() === name.toLowerCase());
      const entry = { name, status, guests, session, note, phone, updatedAt: Date.now() };
      if (existingIdx >= 0) {
        list[existingIdx] = entry;
      } else {
        list.unshift(entry);
      }
      safeSet(STORAGE_KEYS.rsvp, list);
      renderRsvpStats();

      $("rsvp-success-text").textContent =
        status === "Berhalangan"
          ? `Terima kasih, ${name}. Doa restu Anda sangat berarti bagi kami.`
          : `Terima kasih, ${name}. Kami menantikan kehadiran Anda (${guests} orang) pada sesi ${session}.`;
      $("rsvp-success").classList.add("show");
      showToast("Konfirmasi RSVP berhasil disimpan!");
    });

    $("btn-rsvp-wa").addEventListener("click", () => {
      const name = $("rsvp-name").value.trim() || getGuestNameFromUrl();
      const status = document.querySelector('input[name="attendance"]:checked').value;
      const guests = status === "Berhalangan" ? 0 : $("rsvp-guests").value;
      const session = status === "Berhalangan" ? "-" : $("rsvp-session").value;
      const note = $("rsvp-note").value.trim();
      const msg =
        `Assalamu'alaikum, saya *${name}* ingin mengonfirmasi kehadiran di pernikahan *${CFG.bride.shortName} & ${CFG.groom.shortName}* (${CFG.displayDate}).\n\n` +
        `Status: *${status}*` +
        (status !== "Berhalangan" ? `\nJumlah Tamu: *${guests} orang*\nSesi: *${session}*` : "") +
        (note ? `\nCatatan: ${note}` : "");
      window.open(`https://wa.me/${CFG.whatsappNumber}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
    });
  }

  /* -------------------- Wishes / Guestbook -------------------- */
  let currentWishFilter = "Semua";

  function loadWishes() {
    return safeGet(STORAGE_KEYS.wishes, CFG.initialWishes);
  }

  function loadLikes() {
    return safeGet(STORAGE_KEYS.likes, {});
  }

  function renderWishes() {
    const wishes = loadWishes();
    const likesMap = loadLikes();
    const filtered =
      currentWishFilter === "Semua"
        ? wishes
        : wishes.filter((w) => w.status === currentWishFilter);

    $("wish-count-badge").textContent = `${filtered.length} Ucapan`;

    if (!filtered.length) {
      $("wishes-list").innerHTML = `<div class="wish-card" style="text-align:center; color:var(--ink-muted);">Belum ada ucapan pada kategori ini. Jadilah yang pertama mengirimkan doa terbaik!</div>`;
      return;
    }

    $("wishes-list").innerHTML = filtered
      .map((w) => {
        const badgeCls =
          w.status === "Hadir" ? "hadir" : w.status === "Ragu" ? "ragu" : "tidak";
        const badgeTxt =
          w.status === "Ragu" ? "InsyaAllah" : w.status;
        const liked = Boolean(likesMap[w.id]);
        const likeCount = (w.likes || 0) + (liked ? 1 : 0);
        return `
        <article class="wish-card">
          <div class="wish-card-head">
            <div>
              <div class="wish-author">${esc(w.name)}</div>
              <div class="wish-meta">
                <span>${esc(w.relation || "Tamu")}</span>
                <span>•</span>
                <span>${esc(w.time || "Baru saja")}</span>
              </div>
            </div>
            <span class="wish-badge wish-badge--${badgeCls}">${esc(badgeTxt)}</span>
          </div>
          <p class="wish-body">${esc(w.message)}</p>
          <div class="wish-footer">
            <span>Aamiin Ya Rabbal 'Alamin</span>
            <button type="button" class="btn-like ${liked ? "liked" : ""}" data-like-id="${esc(w.id)}" aria-pressed="${liked}">
              <svg viewBox="0 0 24 24" fill="${liked ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M12 21s-7.2-4.6-9.5-8.9C.9 8.7 2.8 5 6.4 5c2 0 3.7 1.1 4.6 2.6h2c.9-1.5 2.6-2.6 4.6-2.6 3.6 0 5.5 3.7 3.9 7.1C19.2 16.4 12 21 12 21z"></path>
              </svg>
              <span>${likeCount}</span>
            </button>
          </div>
        </article>`;
      })
      .join("");
  }

  function initWishes() {
    renderWishes();

    document.querySelectorAll("[data-wish-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-wish-filter]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        currentWishFilter = btn.dataset.wishFilter;
        renderWishes();
      });
    });

    $("wishes-list").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-like-id]");
      if (!btn) return;
      const id = btn.dataset.likeId;
      const likes = loadLikes();
      likes[id] = !likes[id];
      safeSet(STORAGE_KEYS.likes, likes);
      renderWishes();
    });

    $("wish-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("wish-name").value.trim();
      const message = $("wish-message").value.trim();
      if (!name || !message) {
        showToast("Mohon lengkapi nama dan pesan doa Anda.");
        return;
      }
      const relation = $("wish-relation").value;
      const status = $("wish-status").value;
      const newWish = {
        id: "w-" + Date.now(),
        name,
        relation,
        status,
        message,
        likes: 0,
        time: "Baru saja"
      };
      const wishes = loadWishes();
      wishes.unshift(newWish);
      safeSet(STORAGE_KEYS.wishes, wishes);

      $("wish-message").value = "";
      currentWishFilter = "Semua";
      document.querySelectorAll("[data-wish-filter]").forEach((b) => {
        b.classList.toggle("active", b.dataset.wishFilter === "Semua");
      });
      renderWishes();
      showToast("Terima kasih atas ucapan & doa tulus Anda!");
    });
  }

  /* -------------------- Lightbox Gallery -------------------- */
  let currentPhotoIdx = 0;

  function openLightbox(idx) {
    currentPhotoIdx = (idx + CFG.gallery.length) % CFG.gallery.length;
    const item = CFG.gallery[currentPhotoIdx];
    const imgEl = document.querySelector(`[data-gallery-idx="${currentPhotoIdx}"] img`);
    $("lightbox-img").src = imgEl ? imgEl.src : item.src;
    $("lightbox-img").alt = item.caption;
    $("lightbox-caption").textContent = `${item.tag} — ${item.caption}`;
    $("lightbox-modal").classList.add("open");
  }

  function closeLightbox() {
    $("lightbox-modal").classList.remove("open");
  }

  function initLightbox() {
    $("gallery-grid").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-gallery-idx]");
      if (!btn) return;
      openLightbox(Number(btn.dataset.galleryIdx));
    });
    $("lightbox-close").addEventListener("click", closeLightbox);
    $("lightbox-prev").addEventListener("click", () => openLightbox(currentPhotoIdx - 1));
    $("lightbox-next").addEventListener("click", () => openLightbox(currentPhotoIdx + 1));
    $("lightbox-modal").addEventListener("click", (e) => {
      if (e.target === $("lightbox-modal")) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (!$("lightbox-modal").classList.contains("open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") openLightbox(currentPhotoIdx - 1);
      if (e.key === "ArrowRight") openLightbox(currentPhotoIdx + 1);
    });
  }

  /* -------------------- Gift Tabs & Copy Delegation -------------------- */
  function initGiftsAndCopy() {
    document.querySelectorAll(".gift-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        const key = tab.dataset.giftTab;
        document.querySelectorAll(".gift-tab").forEach((t) => {
          const active = t === tab;
          t.classList.toggle("active", active);
          t.setAttribute("aria-selected", String(active));
        });
        document.querySelectorAll(".gift-panel").forEach((panel) => {
          panel.classList.toggle("active", panel.id === `gift-panel-${key}`);
        });
      });
    });

    document.body.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-copy]");
      if (!btn) return;
      copyText(btn.dataset.copy, btn.dataset.copyLabel);
    });

    $("btn-copy-address").addEventListener("click", () => {
      copyText(`${CFG.location.venueName}, ${CFG.location.address}`, "Alamat lokasi acara berhasil disalin!");
    });

    $("btn-copy-gift-address").addEventListener("click", () => {
      const pg = CFG.gifts.physicalGift;
      copyText(`${pg.recipient}\n${pg.address}\nTelp: ${pg.phone}`, "Alamat pengiriman kado berhasil disalin!");
    });
  }

  /* -------------------- Guest Link Generator Modal -------------------- */
  function initShareModal() {
    const modal = $("share-modal");
    const input = $("share-guest-input");
    const output = $("share-link-output");

    function buildUrl() {
      const base = window.location.href.split("?")[0].split("#")[0];
      const name = input.value.trim();
      return name ? `${base}?to=${encodeURIComponent(name)}` : base;
    }

    function updateOut() {
      output.textContent = buildUrl();
    }

    $("btn-open-share-modal").addEventListener("click", () => {
      updateOut();
      modal.classList.add("open");
    });
    $("share-close").addEventListener("click", () => modal.classList.remove("open"));
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.remove("open");
    });
    input.addEventListener("input", updateOut);
    $("btn-copy-share-link").addEventListener("click", () => {
      copyText(buildUrl(), "Tautan undangan personal berhasil disalin!");
    });
    $("btn-wa-share-link").addEventListener("click", () => {
      const name = input.value.trim() || "Bapak/Ibu/Saudara/i";
      const link = buildUrl();
      const text =
        `Assalamu'alaikum Wr. Wb.\nKepada Yth. *${name}*,\n\nTanpa mengurangi rasa hormat, kami mengundang Anda untuk hadir di pernikahan *${CFG.bride.shortName} & ${CFG.groom.shortName}* (${CFG.displayDate}).\n\nBuka undangan digital:\n${link}`;
      window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    });
  }

  /* -------------------- Scroll Reveal & Active Nav Spy -------------------- */
  function initScrollAndNav() {
    const revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const ro = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              ro.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
      );
      revealEls.forEach((el) => ro.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("visible"));
    }

    const sections = ["beranda", "mempelai", "acara", "rsvp", "hadiah", "galeri", "ucapan"];
    const navItems = document.querySelectorAll("[data-nav]");
    if ("IntersectionObserver" in window) {
      const no = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.id;
              navItems.forEach((n) => n.classList.toggle("active", n.dataset.nav === id));
            }
          });
        },
        { rootMargin: "-40% 0px -50% 0px" }
      );
      sections.forEach((id) => {
        const el = $(id);
        if (el) no.observe(el);
      });
    }
  }

  /* -------------------- Cover Open/Reopen & Floating Controls -------------------- */
  function initCoverAndControls() {
    const cover = $("cover-overlay");
    $("btn-open-invitation").addEventListener("click", () => {
      cover.classList.add("opened");
      document.body.classList.remove("cover-locked");
      window.scrollTo({ top: 0, behavior: "instant" });
      startMusic();
      setTimeout(() => {
        document.querySelectorAll(".hero-arch-card").forEach((el) => el.classList.add("visible"));
      }, 150);
    });

    $("btn-reopen-cover").addEventListener("click", () => {
      cover.classList.remove("opened");
      document.body.classList.add("cover-locked");
    });

    $("btn-music").addEventListener("click", () => {
      if (isMusicPlaying) stopMusic();
      else startMusic();
    });

    $("btn-petals").addEventListener("click", () => {
      const layer = $("petal-layer");
      const hidden = layer.classList.toggle("hidden");
      showToast(hidden ? "Efek kelopak bunga disembunyikan." : "Efek kelopak bunga diaktifkan.");
    });

    $("btn-download-ics").addEventListener("click", downloadICS);
  }

  /* -------------------- Boot -------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    populateContent();
    createPetals();
    startCountdown();
    initRsvp();
    initWishes();
    initLightbox();
    initGiftsAndCopy();
    initShareModal();
    initCoverAndControls();
    initScrollAndNav();
  });
})();
