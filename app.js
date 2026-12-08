// Alejandro Mora · comportamiento de la web. Todo texto generado pasa por t() (ES → EN con textos.js).
(() => {
  const D = window.AM, TX = window.TX || {};
  const $ = s => document.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const pad = n => String(n).padStart(2, "0");
  const faltan = new Set();
  let L = localStorage.getItem("am-idioma") || ((navigator.language || "es").toLowerCase().startsWith("es") ? "es" : "en");
  const t = s => {
    if (L === "es" || !s) return s;
    if (TX[s] == null) { if (!faltan.has(s)) { faltan.add(s); console.warn("[textos] falta EN:", s); } return s; }
    return TX[s];
  };
  const wa = m => `https://wa.me/${D.waNumero}?text=${encodeURIComponent(m)}`;

  // al recargar vuelve al principio (sin restaurar scroll ni hash)
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  if (location.hash) history.replaceState(null, "", location.pathname + location.search);
  scrollTo(0, 0);

  // humo de tinta procedural: se dibuja una vez como imagen; luego solo se desplaza
  const humo = (s, f, color) => `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1600' height='1600'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='${f}' numOctaves='5' seed='${s}' result='t'/><feTurbulence type='turbulence' baseFrequency='${f * 2.2}' numOctaves='2' seed='${s + 3}' result='w'/><feDisplacementMap in='t' in2='w' scale='170' xChannelSelector='R' yChannelSelector='G' result='d'/><feColorMatrix in='d' values='0 0 0 0 ${color[0]} 0 0 0 0 ${color[1]} 0 0 0 0 ${color[2]} 0 0 0 3 -1.45'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")`;
  $("#h1").style.backgroundImage = humo(7, .0018, [.62, .55, .5]);
  $("#h2").style.backgroundImage = humo(21, .0012, [.6, .08, .12]);

  // ---------- pintar todo lo que depende del idioma ----------
  function pintar() {
    document.documentElement.lang = L;
    document.title = t("Alejandro Mora · Tatuador en Palmira, Tuluá y Cali · Viajo a tu ciudad");
    $$("[data-t]").forEach(el => {
      if (el.dataset.es == null) el.dataset.es = el.textContent.trim();
      const v = t(el.dataset.es); el.textContent = v;
      if (el.classList.contains("tat")) el.dataset.x = v;
    });
    $$("[data-wa]").forEach(a => {
      a.href = wa(a.dataset.wa === "viaje" ? t(D.msg.viaje) : t(D.msg.base)); a.target = "_blank"; a.rel = "noopener";
    });
    $("#igCab").href = $("#igBtn").href = D.igUrl;
    $("#igSeg").textContent = `${L === "es" ? D.seguidores : D.seguidores.replace(".", ",")} ${t("seguidores")} · Instagram`;
    $("#estilos").innerHTML = D.estilos.map(e => `<a href="#trabajos" data-f="${e}">${t(e)}</a>`).join("");
    $("#sobreTxt").textContent = t(D.sobre);

    // servicios: afiches de cartelera (como la sala): foto, título, lugar, gancho y lo que incluye
    $("#cartelera").innerHTML = D.servicios.map((s, i) => `
      <article class="afiche ent${s.estrella ? " estrella" : ""}" style="--i:${i}">
        ${s.video ? `<video data-auto src="${vid(s.video).src}" poster="${vid(s.video).poster}" preload="none"></video>` : `<img src="media/fotos/${s.foto}.jpg" alt="" loading="lazy">`}
        <span class="n">${pad(i + 1)} / ${pad(D.servicios.length)}</span>
        ${s.estrella ? `<span class="cinta">${t("Donde estés")}</span>` : ""}
        <div class="in">
          <h3>${t(s.nombre)}</h3><div class="lug">${t(s.lugar)}</div><p>${t(s.gancho)}</p>
          <div class="mas"><ul>${s.incluye.map(x => `<li>${t(x)}</li>`).join("")}</ul></div>
          <a class="pedir" target="_blank" rel="noopener" href="${wa(t(D.msg.serv) + t(s.nombre))}"><span>${t("Lo quiero")}</span><i>${$(".wa-nav svg").outerHTML}</i></a>
        </div>
      </article>`).join("");

    pintarTrabajos();
    // su feed (solo publicaciones): cada foto abre su post
    $("#igGrid").innerHTML = D.igPosts.map((c, i) => `<a href="https://www.instagram.com/p/${c}/" target="_blank" rel="noopener" style="--i:${i}" aria-label="Instagram"><img src="media/ig/feed-${pad(i + 1)}.jpg" alt="" loading="lazy"></a>`).join("");

    $("#linea").innerHTML = D.proceso.map((p, i) => `<div class="paso ent" style="--i:${i}"><b>${p.n}</b><h4>${t(p.t)}</h4><p>${t(p.d)}</p></div>`).join("");
    $("#hechos").innerHTML = D.hechos.map(h => `<div><b data-n="${h.n}" data-dec="${h.dec}" data-suf="${h.suf}">${h.n.toFixed(h.dec)}${h.suf}</b><span>${t(h.t)}</span></div>`).join("");

    flapNombre();
    videos();
    rieles.forEach(r => r());
  }

  // ---------- trabajos: filtro por estilo (los chips de la portada también filtran) ----------
  const vid = v => ({ src: `media/video/${v}.mp4`, poster: `media/video/portada/${v}.jpg` });
  let filtro = "";
  const lista = () => filtro ? D.trabajos.filter(x => x.estilo === filtro) : D.trabajos;
  function pintarTrabajos() {
    const ls = lista(), tr = $("#trab");
    $("#filtros").innerHTML = ["", ...D.filtros].map(f => `<button type="button" role="tab" aria-selected="${f === filtro}" class="${f === filtro ? "on" : ""}" data-f="${f}">${f ? t(f) : t("Todo")}<small>${f ? D.trabajos.filter(x => x.estilo === f).length : D.trabajos.length}</small></button>`).join("");
    $$("video", tr).forEach(v => ioV.unobserve(v));
    tr.style.setProperty("--n", Math.min(ls.length, 6)); tr.style.setProperty("--m", Math.min(ls.length, 3));
    tr.innerHTML = ls.map((x, i) => `
      <figure class="pieza ent" style="--i:${i}" data-i="${i}" tabindex="0">
        <video data-auto src="${vid(x.v).src}" poster="${vid(x.v).poster}" preload="none"></video>
        <span class="est">${t(x.estilo)}</span>
        <span class="ver" aria-hidden="true">⤢</span>
        <figcaption><b>${t(x.t)}</b>${t(x.d)}</figcaption>
      </figure>`).join("");
    tr.scrollLeft = 0;
    videos(); rieles.forEach(r => r());
  }
  const filtrar = f => { if (f === filtro) return; filtro = f; pintarTrabajos(); };
  $("#filtros").addEventListener("click", e => { const b = e.target.closest("button"); if (b) filtrar(b.dataset.f); });
  $("#estilos").addEventListener("click", e => { const a = e.target.closest("a[data-f]"); if (a) filtrar(a.dataset.f); });

  // ---------- secciones que entran animadas CADA vez que llegan ----------
  const io = new IntersectionObserver(es => es.forEach(e => {
    const s = e.target, antes = s.classList.contains("animar");
    s.classList.toggle("animar", e.isIntersecting);
    if (e.isIntersecting && !antes) s.dispatchEvent(new CustomEvent("llega"));
    if (!e.isIntersecting && antes) s.dispatchEvent(new CustomEvent("sale"));
  }), { threshold: .12 });
  $$(".sec").forEach(s => io.observe(s));
  setTimeout(() => $(".hero").classList.add("listo"), 2100);

  // ---------- videos mudos en bucle que solo corren cuando se ven ----------
  const ioV = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }), { threshold: .2 });
  function videos() {
    $$("video[data-auto]").forEach(v => { if (v.dataset.ok) return; v.dataset.ok = 1; v.muted = true; v.loop = true; v.playsInline = true; v.setAttribute("playsinline", ""); ioV.observe(v); });
  }

  // ---------- carruseles con riel tipo "stories" (bucle en los extremos con las flechas) ----------
  const rieles = [];
  function riel(cont, caja) {
    const segs = caja.querySelector(".segs"), cuenta = caja.querySelector(".cuenta");
    const paso = () => { const c = cont.children; return c[1] ? c[1].offsetLeft - c[0].offsetLeft : cont.clientWidth; };
    const indice = () => {
      const n = cont.children.length;
      if (cont.scrollLeft >= cont.scrollWidth - cont.clientWidth - 4) return n - 1;
      return Math.max(0, Math.min(n - 1, Math.round(cont.scrollLeft / paso())));
    };
    const pinta = () => {
      const n = cont.children.length; if (!n) return;
      if (segs.children.length !== n) segs.innerHTML = "<i></i>".repeat(n);
      const i = indice();
      [...segs.children].forEach((s, k) => { s.classList.toggle("on", k <= i); s.classList.toggle("actual", k === i); });
      if (cuenta) cuenta.innerHTML = `<b>${pad(i + 1)}</b> / ${pad(n)}`;
    };
    let pend = 0; cont.addEventListener("scroll", () => { if (!pend) pend = requestAnimationFrame(() => { pend = 0; pinta(); }); }, { passive: true });
    const ir = d => {
      const fin = cont.scrollWidth - cont.clientWidth;
      if (d > 0 && cont.scrollLeft >= fin - 4) cont.scrollTo({ left: 0, behavior: "smooth" });
      else if (d < 0 && cont.scrollLeft <= 4) cont.scrollTo({ left: fin, behavior: "smooth" });
      else cont.scrollBy({ left: d * paso(), behavior: "smooth" });
    };
    caja.querySelector(".ant")?.addEventListener("click", () => ir(-1));
    caja.querySelector(".sig")?.addEventListener("click", () => ir(1));
    addEventListener("resize", pinta);
    rieles.push(pinta);
    return ir;
  }
  autoPasar($("#cartelera"), $("#rielServ"), riel($("#cartelera"), $("#rielServ")));
  riel($("#trab"), $("#rielTrab"));


  // ---------- servicios: la cartelera pasa sola al siguiente afiche ----------
  // Cada 5 s avanza (con bucle) y el segmento rojo del riel se llena como una historia. Se frena si la
  // tocan, la deslizan, mueven el mouse encima o no está a la vista, y retoma a los 8 s de quietud.
  function autoPasar(cont, caja, ir, ms = 5000) {
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    caja.style.setProperty("--auto", ms + "ms");
    let t = 0, espera = 0, aLaVista = false;
    const parar = () => { clearTimeout(t); t = 0; caja.classList.remove("corre"); };
    const arrancar = () => {
      parar(); if (!aLaVista || document.hidden) return;
      void caja.offsetWidth; caja.classList.add("corre");
      t = setTimeout(() => { ir(1); t = setTimeout(arrancar, 450); }, ms);
    };
    const toca = () => { parar(); clearTimeout(espera); espera = setTimeout(arrancar, 8000); };
    ["pointerdown", "wheel", "focusin"].forEach(ev => cont.addEventListener(ev, toca, { passive: true }));
    cont.addEventListener("pointermove", e => { if (e.pointerType === "mouse" && (e.movementX || e.movementY)) toca(); }, { passive: true });
    caja.addEventListener("click", toca);
    new IntersectionObserver(([e]) => { aLaVista = e.isIntersecting; clearTimeout(espera); aLaVista ? arrancar() : parar(); }, { threshold: .55 }).observe(cont);
    document.addEventListener("visibilitychange", () => { clearTimeout(espera); document.hidden ? parar() : arrancar(); });
  }

  // ---------- el tiquete: letrero de destinos que gira letra por letra ----------
  const flap = $("#flap"); let di = 0, flapT = 0;
  function flapNombre() { const [c, nom] = D.destinos[di]; $("#flapNom").textContent = t(nom); flap.classList.toggle("tu", c === "???"); }
  function flapPaso() {
    di = (di + 1) % D.destinos.length;
    const [c] = D.destinos[di];
    [...flap.children].forEach((sp, k) => {
      setTimeout(() => { sp.classList.remove("gira"); void sp.offsetWidth; sp.classList.add("gira"); setTimeout(() => { sp.textContent = c[k]; if (k === 2) flapNombre(); }, 240); }, k * 110);
    });
    flapT = setTimeout(flapPaso, c === "???" ? 3600 : 2300);
  }
  $("#viajo").addEventListener("llega", () => { clearTimeout(flapT); flapT = setTimeout(flapPaso, 1700); });
  $("#viajo").addEventListener("sale", () => clearTimeout(flapT));

  // ---------- cifras que suben cada vez que llega "Sobre mí" ----------
  $("#sobre").addEventListener("llega", () => {
    $$("#hechos b").forEach((b, k) => {
      const fin = +b.dataset.n, dec = +b.dataset.dec, suf = b.dataset.suf, t0 = performance.now() + 350 + k * 150, dur = 1400;
      const paso = ahora => {
        const p = Math.min(1, Math.max(0, (ahora - t0) / dur)), e = 1 - Math.pow(1 - p, 3);
        b.textContent = (fin * e).toFixed(dec) + suf;
        if (p < 1) requestAnimationFrame(paso);
      };
      b.textContent = (0).toFixed(dec) + suf; requestAnimationFrame(paso);
    });
  });

  // ---------- visor de trabajos (Atrás de Android lo cierra) ----------
  const visor = $("#visor"); let vi = 0;
  function mostrar(i) {
    const ls = lista(); vi = (i + ls.length) % ls.length; const x = ls[vi], m = vid(x.v);
    $("#vCaja").innerHTML = `<video src="${m.src}" poster="${m.poster}" autoplay muted loop playsinline></video>`;
    $("#vCaja").style.animation = "none"; void $("#vCaja").offsetWidth; $("#vCaja").style.animation = "";
    $("#vT").textContent = t(x.t); $("#vD").textContent = t(x.d); $("#vCuenta").textContent = `${pad(vi + 1)} / ${pad(ls.length)}`;
  }
  function abrir(i) { mostrar(i); visor.hidden = false; document.body.style.overflow = "hidden"; history.pushState({ visor: 1 }, ""); }
  function cerrar(desdeAtras) { if (visor.hidden) return; visor.hidden = true; $("#vCaja").innerHTML = ""; document.body.style.overflow = ""; if (!desdeAtras && history.state?.visor) history.back(); }
  $("#trab").addEventListener("click", e => { const p = e.target.closest(".pieza"); if (p) abrir(+p.dataset.i); });
  $("#trab").addEventListener("keydown", e => { if (e.key === "Enter" && e.target.classList.contains("pieza")) abrir(+e.target.dataset.i); });
  $("#vCerrar").onclick = () => cerrar(); $("#vAnt").onclick = () => mostrar(vi - 1); $("#vSig").onclick = () => mostrar(vi + 1);
  visor.addEventListener("click", e => { if (e.target === visor) cerrar(); });
  addEventListener("popstate", () => cerrar(true));
  addEventListener("keydown", e => { if (visor.hidden) return; if (e.key === "Escape") cerrar(); if (e.key === "ArrowRight") mostrar(vi + 1); if (e.key === "ArrowLeft") mostrar(vi - 1); });
  let x0 = null;
  visor.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
  visor.addEventListener("touchend", e => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 45) mostrar(vi + (dx < 0 ? 1 : -1)); }, { passive: true });

  // ---------- barra que se vuelve sólida al bajar ----------
  const nav = $("#nav"); const barra = () => nav.classList.toggle("solida", scrollY > 40);
  addEventListener("scroll", barra, { passive: true }); barra();

  // ---------- el marco del video se inclina con el mouse (PC) ----------
  const marco = $(".marco");
  addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse" || document.documentElement.clientWidth < 860) return;
    const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
    marco.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 6}deg)`;
  });

  // ---------- idioma ----------
  $("#idioma").addEventListener("click", () => { L = L === "es" ? "en" : "es"; localStorage.setItem("am-idioma", L); pintar(); });

  pintar();
})();
