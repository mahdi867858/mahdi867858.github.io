/* ==========================================================================
   Mumshad Chowdhury Mahdi — Plain HTML/CSS Academic Edition Scripts
   Preserves space particles, elastic cursor, theme toggle, 3D keyboard
   interaction + Web Audio keycap SFX, 3D card tilt, Nyan Cat easter egg,
   and strict Contact Form validation / Reset / JS Alert behavior.
   ========================================================================== */

(function () {
  "use strict";

  // 1. Theme Toggle (Dark Space Default / Light Mode)
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("mahdi-portfolio-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }

  const themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) {
    const syncThemeLabel = () => {
      const isLight = root.getAttribute("data-theme") === "light";
      themeBtn.textContent = isLight ? "Dark Mode" : "Light Mode";
    };
    syncThemeLabel();
    themeBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      localStorage.setItem("mahdi-portfolio-theme", next);
      syncThemeLabel();
    });
  }

  // 2. Responsive Mobile Navigation Menu
  const menuToggle = document.getElementById("menu-toggle");
  const mainNav = document.getElementById("main-nav");
  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const open = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.textContent = open ? "Close" : "Menu";
    });
  }

  // 3. Space Particles Canvas (matching original Particles.tsx vibe)
  const canvas = document.getElementById("particles-canvas");
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext("2d");
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const circles = [];
    const count = window.innerWidth < 768 ? 35 : 85;
    let mouseX = 0;
    let mouseY = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < count; i++) {
      circles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: Math.random() * 1.8 + 0.4,
        dx: (Math.random() - 0.5) * 0.25,
        dy: (Math.random() - 0.5) * 0.25,
        alpha: Math.random() * 0.5 + 0.15,
      });
    }

    window.addEventListener("mousemove", (e) => {
      mouseX = (e.clientX - window.innerWidth / 2) * 0.015;
      mouseY = (e.clientY - window.innerHeight / 2) * 0.015;
    });

    const drawParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const isLight = root.getAttribute("data-theme") === "light";
      const fillBase = isLight ? "15, 23, 42" : "255, 255, 255";

      for (const c of circles) {
        c.x += c.dx;
        c.y += c.dy;
        if (c.x < 0) c.x = canvas.width;
        if (c.x > canvas.width) c.x = 0;
        if (c.y < 0) c.y = canvas.height;
        if (c.y > canvas.height) c.y = 0;

        ctx.beginPath();
        ctx.arc(c.x + mouseX, c.y + mouseY, c.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${fillBase}, ${c.alpha})`;
        ctx.fill();
      }
      if (!prefersReduced) {
        requestAnimationFrame(drawParticles);
      }
    };
    drawParticles();
  }

  // 4. Subtle Elastic Jelly Cursor
  const jelly = document.querySelector(".cursor-jelly");
  const dot = document.querySelector(".cursor-dot");
  if (jelly && dot && window.matchMedia("(pointer: fine)").matches) {
    let jx = -100;
    let jy = -100;
    let tx = -100;
    let ty = -100;

    window.addEventListener("mousemove", (e) => {
      tx = e.clientX;
      ty = e.clientY;
      dot.style.left = tx + "px";
      dot.style.top = ty + "px";
    });

    const tickCursor = () => {
      jx += (tx - jx) * 0.18;
      jy += (ty - jy) * 0.18;
      jelly.style.left = jx + "px";
      jelly.style.top = jy + "px";
      requestAnimationFrame(tickCursor);
    };
    tickCursor();
  }

  // 5. Interactive 3D Keyboard + Keycap Press Sounds (HTTP only for fetch, Web Audio fallback always works)
  const keyButtons = document.querySelectorAll(".keycap-btn");
  const keyTitle = document.getElementById("keycap-title");
  const keyDesc = document.getElementById("keycap-desc");

  if (keyButtons.length > 0 && keyTitle && keyDesc) {
    let audioCtx = null;
    let pressBuf = null;
    let releaseBuf = null;

    const ensureAudio = () => {
      if (!window.AudioContext) return null;
      if (!audioCtx) {
        audioCtx = new window.AudioContext();
        if (window.location.protocol !== "file:") {
          fetch("assets/keycap-sounds/press.mp3")
            .then((r) => (r.ok ? r.arrayBuffer() : null))
            .then((buf) => (buf ? audioCtx.decodeAudioData(buf) : null))
            .then((decoded) => {
              pressBuf = decoded;
            })
            .catch(() => {});
          fetch("assets/keycap-sounds/release.mp3")
            .then((r) => (r.ok ? r.arrayBuffer() : null))
            .then((buf) => (buf ? audioCtx.decodeAudioData(buf) : null))
            .then((decoded) => {
              releaseBuf = decoded;
            })
            .catch(() => {});
        }
      }
      if (audioCtx.state === "suspended") {
        audioCtx.resume().catch(() => {});
      }
      return audioCtx;
    };

    const playKeyClick = (isPress) => {
      const ctx = ensureAudio();
      if (!ctx) return;
      const fire = () => {
        const buffer = isPress ? pressBuf : releaseBuf;
        if (buffer) {
          const src = ctx.createBufferSource();
          const gain = ctx.createGain();
          src.buffer = buffer;
          gain.gain.value = 0.85;
          src.connect(gain).connect(ctx.destination);
          src.start();
          return;
        }
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(isPress ? 240 : 480, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(isPress ? 85 : 220, ctx.currentTime + 0.045);
        gain.gain.setValueAtTime(isPress ? 0.32 : 0.18, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.048);
        osc.connect(gain).connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.052);
      };

      if (ctx.state === "running") {
        fire();
      } else if (ctx.state === "suspended") {
        ctx.resume().then(() => {
          if (ctx.state === "running") fire();
        }).catch(() => {});
      }
    };

    const KEY_CODES = [
      "KeyQ", "KeyW", "KeyE", "KeyR", "KeyT",
      "KeyA", "KeyS", "KeyD", "KeyF", "KeyG",
      "KeyZ", "KeyX", "KeyC", "KeyV", "KeyB",
    ];
    const keyMap = new Map();
    keyButtons.forEach((btn, idx) => {
      if (KEY_CODES[idx]) keyMap.set(KEY_CODES[idx], btn);
    });

    keyButtons.forEach((btn) => {
      const activate = () => {
        keyTitle.textContent = btn.getAttribute("data-label") || "Skill";
        keyDesc.textContent = btn.getAttribute("data-desc") || "";
      };

      btn.addEventListener("mouseenter", activate);
      btn.addEventListener("focus", activate);
      btn.addEventListener("pointerdown", () => {
        btn.classList.add("pressed");
        activate();
        playKeyClick(true);
      });
      btn.addEventListener("pointerup", () => {
        btn.classList.remove("pressed");
        playKeyClick(false);
      });
      btn.addEventListener("mouseleave", () => {
        btn.classList.remove("pressed");
      });
    });

    window.addEventListener("keydown", (e) => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
      const tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : "";
      if (tag === "input" || tag === "textarea" || tag === "select") return;
      const btn = keyMap.get(e.code);
      if (btn) {
        btn.classList.add("pressed");
        keyTitle.textContent = btn.getAttribute("data-label") || "Skill";
        keyDesc.textContent = btn.getAttribute("data-desc") || "";
        playKeyClick(true);
      }
    });
    window.addEventListener("keyup", (e) => {
      const btn = keyMap.get(e.code);
      if (btn) {
        btn.classList.remove("pressed");
        playKeyClick(false);
      }
    });
  }

  // 6. 3D Mouse Tilt on Project Cards
  const projectCards = document.querySelectorAll(".project-card");
  projectCards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(1000px) rotateX(${(-py * 7).toFixed(2)}deg) rotateY(${(px * 7).toFixed(2)}deg)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)";
    });
  });

  // 7. Nyan Cat Easter Egg (press 'n' outside inputs)
  window.addEventListener("keydown", (e) => {
    const tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : "";
    if (tag === "input" || tag === "textarea" || tag === "select") return;
    if (e.key === "n" || e.key === "N") {
      const img = document.createElement("img");
      img.src = "assets/nyan-cat.gif";
      img.alt = "Nyan Cat";
      img.style.position = "fixed";
      img.style.top = Math.random() * 75 + 5 + "vh";
      img.style.left = "-180px";
      img.style.height = "110px";
      img.style.zIndex = "500";
      img.style.pointerEvents = "none";
      img.style.transition = "transform 4.5s linear";
      document.body.appendChild(img);
      requestAnimationFrame(() => {
        img.style.transform = `translateX(${window.innerWidth + 320}px)`;
      });
      setTimeout(() => img.remove(), 4700);
    }
  });

  // 8. Contact Form Validation, Reset, and JS Alert Button
  const contactForm = document.getElementById("contact-form");
  const alertBtn = document.getElementById("alert-btn");
  const formStatus = document.getElementById("form-status");

  if (contactForm) {
    const nameEl = document.getElementById("name");
    const emailEl = document.getElementById("email");
    const deptEl = document.getElementById("department");
    const messageEl = document.getElementById("message");

    const setErr = (id, msg) => {
      const el = document.getElementById(id);
      if (el) el.textContent = msg;
    };

    const clearErrors = () => {
      setErr("error-name", "");
      setErr("error-email", "");
      setErr("error-department", "");
      setErr("error-method", "");
      setErr("error-message", "");
    };

    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      clearErrors();
      if (formStatus) {
        formStatus.classList.remove("visible");
        formStatus.innerHTML = "";
      }

      const nameVal = nameEl.value.trim();
      const emailVal = emailEl.value.trim();
      const deptVal = deptEl.value;
      const msgVal = messageEl.value.trim();

      let valid = true;
      if (nameVal.length < 2) {
        setErr("error-name", "Please enter your name (at least 2 characters).");
        valid = false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        setErr("error-email", "Please enter a valid email address.");
        valid = false;
      }
      if (!deptVal) {
        setErr("error-department", "Please choose a subject or topic.");
        valid = false;
      }
      if (msgVal.length < 10) {
        setErr("error-message", "Please enter a message of at least 10 characters.");
        valid = false;
      }

      if (!valid) return;

      const subject = encodeURIComponent(`Portfolio Inquiry: ${deptVal} — ${nameVal}`);
      const body = encodeURIComponent(
        `Name: ${nameVal}\nEmail: ${emailVal}\nTopic: ${deptVal}\n\nMessage:\n${msgVal}`
      );
      const mailto = `mailto:mumshadchowdhurymahdi@gmail.com?subject=${subject}&body=${body}`;

      if (formStatus) {
        formStatus.innerHTML =
          `<strong>Message draft ready!</strong> Because this is a static website without a backend email server, ` +
          `click below to open your pre-filled email draft directly:<br><br>` +
          `<a class="btn btn-primary" href="${mailto}">Open Email Draft to mumshadchowdhurymahdi@gmail.com</a>`;
        formStatus.classList.add("visible");
      }
    });

    contactForm.addEventListener("reset", () => {
      setTimeout(() => {
        clearErrors();
        if (formStatus) {
          formStatus.classList.remove("visible");
          formStatus.innerHTML = "";
        }
      }, 0);
    });

    if (alertBtn) {
      alertBtn.addEventListener("click", () => {
        const visitor = nameEl.value.trim() || "Visitor";
        const checkedInterests = Array.from(
          contactForm.querySelectorAll('input[name="interests"]:checked')
        ).map((cb) => cb.value);
        const methodChecked = contactForm.querySelector('input[name="contactMethod"]:checked');
        window.alert(
          `Hello ${visitor}!\n\n` +
            `Portfolio Owner: Mumshad Chowdhury Mahdi\n` +
            `Email: mumshadchowdhurymahdi@gmail.com\n` +
            `Phone: +8801861376811\n` +
            `Selected Interests: ${checkedInterests.length ? checkedInterests.join(", ") : "None"}\n` +
            `Preferred Contact Method: ${methodChecked ? methodChecked.value : "Not selected"}`
        );
      });
    }
  }
})();
