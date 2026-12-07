/* Villa La Kahina : scripts partagés par toutes les pages */
{
  const root = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* En-tête : fond plein dès qu'on quitte le haut de page (ou sur les pages sans hero) */
  const header = document.querySelector(".site-header");
  const hasHero = !!document.querySelector(".hero");
  const onScroll = () => header?.classList.toggle("solid", !hasHero || window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* Menu mobile */
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("nav");
  const setMenu = (open) => {
    document.body.classList.toggle("menu-open", open);
    toggle?.setAttribute("aria-expanded", String(open));
    toggle?.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
  };
  toggle?.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
  nav?.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  /* Apparition des blocs au défilement */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    reveals.forEach((el) => revealObserver.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("in"));
  }

  /* Carrousel des avis : boutons et flèches du clavier */
  const track = document.getElementById("reviews");
  if (track) {
    const step = (dir) => {
      const card = track.querySelector(".review");
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      track.scrollBy({ left: dir * ((card?.offsetWidth || 300) + gap), behavior: reduceMotion ? "auto" : "smooth" });
    };
    document.querySelectorAll(".review-nav [data-dir]").forEach((b) =>
      b.addEventListener("click", () => step(Number(b.dataset.dir))));
    track.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
    });
  }

  /* Vidéo d'ouverture
     - data-video="assets/video/xxx.mp4" : vidéo hébergée sur le site (version finale)
     - data-youtube="ID" : vidéo YouTube en attendant (mode sans cookie publicitaire)
     L'illustration reste affichée si la vidéo ne peut pas se lancer, sur connexion
     économe en données ou si le visiteur a demandé à réduire les animations. */
  const hero = document.querySelector(".hero");
  const media = hero?.querySelector(".hero-media");
  const pauseBtn = document.getElementById("heroPause");
  const saveData = navigator.connection && navigator.connection.saveData;
  if (hero && media && !reduceMotion && !saveData) {
    let playing = true;
    let control = null;

    if (hero.dataset.video) {
      const v = document.createElement("video");
      Object.assign(v, { src: hero.dataset.video, muted: true, loop: true, autoplay: true, playsInline: true });
      v.setAttribute("aria-hidden", "true");
      v.addEventListener("playing", () => { pauseBtn.hidden = false; }, { once: true });
      media.append(v);
      control = (play) => (play ? v.play() : v.pause());
    } else if (hero.dataset.youtube) {
      const id = encodeURIComponent(hero.dataset.youtube);
      const f = document.createElement("iframe");
      const origin = location.origin.startsWith("http") ? `&origin=${encodeURIComponent(location.origin)}` : "";
      f.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&playsinline=1&rel=0&disablekb=1&iv_load_policy=3&enablejsapi=1${origin}`;
      f.title = "Vidéo de Vieux-Habitants";
      f.allow = "autoplay; encrypted-media";
      /* YouTube exige l'adresse du site d'origine, sinon « Erreur 153 » */
      f.referrerPolicy = "strict-origin-when-cross-origin";
      f.tabIndex = -1;
      f.setAttribute("aria-hidden", "true");
      /* La vidéo ne s'affiche que lorsqu'elle joue vraiment : en cas d'erreur
         (vidéo non intégrable, connexion, aperçu hors site), l'illustration reste. */
      const onMessage = (e) => {
        if (!/^https:\/\/www\.youtube(-nocookie)?\.com$/.test(e.origin)) return;
        let data;
        try { data = JSON.parse(e.data); } catch { return; }
        const state = data.event === "onStateChange" ? data.info : data.info?.playerState;
        if (state === 1 && !f.classList.contains("ready")) {
          f.classList.add("ready");
          pauseBtn.hidden = false;
        }
        if (data.event === "onError") {
          window.removeEventListener("message", onMessage);
          f.remove();
          pauseBtn.hidden = true;
        }
      };
      window.addEventListener("message", onMessage);
      f.addEventListener("load", () => {
        f.contentWindow?.postMessage(JSON.stringify({ event: "listening", id: 1, channel: "widget" }), "*");
      });
      media.append(f);
      control = (play) => f.contentWindow?.postMessage(JSON.stringify({
        event: "command", func: play ? "playVideo" : "pauseVideo", args: [],
      }), "*");
    }

    pauseBtn?.addEventListener("click", () => {
      playing = !playing;
      control?.(playing);
      pauseBtn.textContent = playing ? "Mettre la vidéo en pause" : "Relancer la vidéo";
    });
  }


  /* Crédit photo automatique : <figure data-credit="gdf"> */
  document.querySelectorAll('figure[data-credit="gdf"]').forEach((f) => {
    const c = document.createElement("figcaption");
    c.textContent = "© Gîtes de France Guadeloupe";
    f.append(c);
  });

  /* Onglets des logements (avec adresse #logement-1, #logement-2, #maison, #tarifs) */
  const tabs = [...document.querySelectorAll('[role="tab"]')];
  const showTab = (id, focus) => {
    const tab = tabs.find((t) => t.getAttribute("aria-controls") === id);
    if (!tab) return false;
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
    });
    if (focus) tab.focus();
    tab.scrollIntoView({ block: "nearest", inline: "nearest" });
    return true;
  };
  if (tabs.length) {
    tabs.forEach((t, i) => {
      t.addEventListener("click", () => {
        const id = t.getAttribute("aria-controls");
        showTab(id);
        history.replaceState(null, "", "#" + id);
      });
      t.addEventListener("keydown", (e) => {
        const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (!d) return;
        e.preventDefault();
        const next = tabs[(i + d + tabs.length) % tabs.length];
        showTab(next.getAttribute("aria-controls"), true);
        history.replaceState(null, "", "#" + next.getAttribute("aria-controls"));
      });
    });
    const fromHash = () => {
      if (showTab(location.hash.slice(1))) {
        document.querySelector(".tabs-bar")?.scrollIntoView({ behavior: "auto" });
      }
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
  }

  /* Galeries : défilement, compteur et visionneuse */
  const lb = document.getElementById("lightbox");
  let lbList = [], lbIndex = 0;
  const lbShow = (i) => {
    lbIndex = (i + lbList.length) % lbList.length;
    const fig = lbList[lbIndex];
    const img = fig.querySelector("img");
    lb.querySelector("img").src = img.currentSrc || img.src;
    lb.querySelector("img").alt = img.alt;
    lb.querySelector("figcaption").textContent = fig.querySelector("figcaption")?.textContent || "";
    lb.querySelector("figcaption").hidden = !fig.querySelector("figcaption");
  };
  if (lb) {
    lb.querySelector(".lb-close").addEventListener("click", () => lb.close());
    lb.querySelector(".lb-prev").addEventListener("click", () => lbShow(lbIndex - 1));
    lb.querySelector(".lb-next").addEventListener("click", () => lbShow(lbIndex + 1));
    lb.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });
    lb.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") lbShow(lbIndex + 1);
      if (e.key === "ArrowLeft") lbShow(lbIndex - 1);
    });
  }
  document.querySelectorAll("[data-gallery]").forEach((g) => {
    const track = g.querySelector(".gallery-track");
    const figs = [...track.querySelectorAll("figure")];
    const count = g.querySelector(".gallery-count");
    const current = () => Math.round(track.scrollLeft / ((figs[0]?.offsetWidth || 1) + 14));
    const update = () => { count.textContent = `${Math.min(current() + 1, figs.length)} / ${figs.length}`; };
    const go = (d) => figs[Math.max(0, Math.min(figs.length - 1, current() + d))]
      ?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest", inline: "start" });
    g.querySelectorAll("[data-dir]").forEach((b) => b.addEventListener("click", () => go(Number(b.dataset.dir))));
    track.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
    });
    track.addEventListener("scroll", update, { passive: true });
    update();
    figs.forEach((f, i) => f.addEventListener("click", () => {
      if (!lb?.showModal) return;
      lbList = figs; lbShow(i); lb.showModal();
    }));
  });

  /* Calendrier de disponibilités (données : js/disponibilites.js) */
  const cal = document.getElementById("calendar");
  if (cal && window.DISPONIBILITES) {
    const MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
    const pad = (n) => String(n).padStart(2, "0");
    const key = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
    const parse = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
    const nights = (list) => {
      const set = new Set();
      (list || []).forEach(({ du, au }) => {
        for (let d = parse(du); d < parse(au); d.setDate(d.getDate() + 1)) set.add(key(d));
      });
      return set;
    };
    const D = window.DISPONIBILITES;
    const busyOf = (id) => {
      if (id !== "villa") return new Set([...nights(D[id]?.reserve), ...nights(D.villa?.reserve)]);
      return new Set([...nights(D.rdc?.reserve), ...nights(D.etage?.reserve), ...nights(D.villa?.reserve)]);
    };
    const today = new Date(); today.setHours(0, 0, 0, 0);
    let view = new Date(today.getFullYear(), today.getMonth(), 1);
    let stay = "rdc";

    const month = (first, busy) => {
      const days = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
      const offset = (first.getDay() + 6) % 7;
      let cells = ["L", "M", "M", "J", "V", "S", "D"].map((d) => `<span class="dow" aria-hidden="true">${d}</span>`).join("");
      cells += "<span></span>".repeat(offset);
      for (let n = 1; n <= days; n++) {
        const d = new Date(first.getFullYear(), first.getMonth(), n);
        const past = d < today, isBusy = busy.has(key(d));
        const cls = ["d", past ? "past" : isBusy ? "busy" : "", key(d) === key(today) ? "today" : ""].join(" ").trim();
        const label = `${n} ${MOIS[d.getMonth()]}${past ? "" : isBusy ? ", réservé" : ", disponible"}`;
        cells += `<span class="${cls}" aria-label="${label}">${n}</span>`;
      }
      return `<div class="cal-month"><h4>${MOIS[first.getMonth()]} ${first.getFullYear()}</h4><div class="cal-grid">${cells}</div></div>`;
    };
    const render = () => {
      const busy = busyOf(stay);
      const second = new Date(view.getFullYear(), view.getMonth() + 1, 1);
      const atStart = view <= new Date(today.getFullYear(), today.getMonth(), 1);
      cal.innerHTML = `
        <div class="cal-head"><h3>${D[stay]?.nom || ""}</h3><div>
          <button type="button" class="round" data-m="-1" aria-label="Mois précédent" ${atStart ? "disabled" : ""}>‹</button>
          <button type="button" class="round" data-m="1" aria-label="Mois suivant">›</button></div></div>
        <div class="cal-months">${month(view, busy)}${month(second, busy)}</div>
        <div class="cal-legend"><span><i style="background:#e6f0ec"></i>Disponible</span><span><i style="background:#f0e4e1"></i>Réservé</span></div>`;
      cal.querySelectorAll("[data-m]").forEach((b) => b.addEventListener("click", () => {
        view = new Date(view.getFullYear(), view.getMonth() + Number(b.dataset.m), 1);
        render();
      }));
      const cta = document.getElementById("calCta");
      if (cta) cta.href = `contact.html?logement=${stay}`;
    };
    document.querySelectorAll("[data-cal]").forEach((b) => b.addEventListener("click", () => {
      stay = b.dataset.cal;
      document.querySelectorAll("[data-cal]").forEach((x) => x.setAttribute("aria-checked", String(x === b)));
      render();
    }));
    render();
  }


  /* Formulaire de demande de réservation */
  const form = document.getElementById("bookingForm");
  if (form) {
    const $ = (id) => document.getElementById(id);
    const sel = $("logement"), arr = $("arrivee"), dep = $("depart");
    const pad = (n) => String(n).padStart(2, "0");
    const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
    const parse = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
    const today = new Date(); today.setHours(0, 0, 0, 0);
    arr.min = iso(today);
    const pre = new URLSearchParams(location.search).get("logement");
    if (pre && [...sel.options].some((o) => o.value === pre)) sel.value = pre;

    const nights = () => (arr.value && dep.value ? Math.round((parse(dep.value) - parse(arr.value)) / 864e5) : 0);
    const fmt = (s) => parse(s).toLocaleDateString("fr-FR", { day: "numeric", month: "long" });
    const update = () => {
      if (arr.value) {
        const next = parse(arr.value); next.setDate(next.getDate() + 1);
        dep.min = iso(next);
      }
      const n = nights();
      $("staySum").textContent = n > 0
        ? `${n} nuit${n > 1 ? "s" : ""}${n >= 3 ? " · vous bénéficiez de −15 % sur l'hébergement" : ""}`
        : "";
      const lines = [
        "Bonjour Audrey, je souhaite réserver à la Villa La Kahina.",
        `Logement : ${sel.options[sel.selectedIndex].text}`,
        arr.value && dep.value ? `Dates : du ${fmt(arr.value)} au ${fmt(dep.value)} (${n} nuit${n > 1 ? "s" : ""})` : "",
        `Voyageurs : ${$("adultes").value || 0} adulte(s), ${$("enfants").value || 0} enfant(s)`,
        $("nom").value ? `Nom : ${$("nom").value}` : "",
        $("message").value ? `Message : ${$("message").value}` : "",
      ].filter(Boolean);
      $("waSend").href = "https://wa.me/590690504093?text=" + encodeURIComponent(lines.join("\n"));
    };
    form.addEventListener("input", update);
    update();

    const err = $("formError");
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      err.hidden = true;
      form.querySelectorAll("[aria-invalid]").forEach((el) => el.removeAttribute("aria-invalid"));
      const bad = [...form.querySelectorAll("[required]")].filter((el) => !el.checkValidity());
      if (nights() < 1 && arr.value && dep.value) bad.push(dep);
      if (bad.length) {
        bad.forEach((el) => el.setAttribute("aria-invalid", "true"));
        err.textContent = nights() < 1 && arr.value && dep.value
          ? "La date de départ doit être après la date d'arrivée."
          : "Merci de compléter les champs en rouge.";
        err.hidden = false;
        bad[0].focus();
        return;
      }
      if (form.action.includes("XXXXXXXX")) {
        err.textContent = "Le formulaire n'est pas encore relié à la boîte mail (maquette). En attendant, utilisez le bouton WhatsApp.";
        err.hidden = false;
        return;
      }
      const btn = form.querySelector("[type=submit]");
      btn.disabled = true;
      btn.textContent = "Envoi en cours…";
      try {
        const res = await fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
        if (!res.ok) throw new Error(res.status);
        $("formOk").hidden = false;
        $("formOk").scrollIntoView({ block: "center" });
      } catch {
        err.textContent = "L'envoi n'a pas fonctionné. Réessayez, ou écrivez directement à Audrey sur WhatsApp.";
        err.hidden = false;
      } finally {
        btn.disabled = false;
        btn.textContent = "Envoyer ma demande";
      }
    });
  }

  root.classList.remove("no-js");
}
