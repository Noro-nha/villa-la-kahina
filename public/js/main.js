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
      f.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&playsinline=1&rel=0&disablekb=1&iv_load_policy=3&enablejsapi=1`;
      f.title = "Vidéo de Vieux-Habitants";
      f.allow = "autoplay; encrypted-media";
      f.tabIndex = -1;
      f.setAttribute("aria-hidden", "true");
      f.addEventListener("load", () => {
        /* laisse le temps au lecteur de démarrer avant d'afficher, pour éviter l'écran noir */
        setTimeout(() => { f.classList.add("ready"); pauseBtn.hidden = false; }, 1800);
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

  root.classList.remove("no-js");
}
