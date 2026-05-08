(function () {
    'use strict';

    const STORAGE_KEY = 'playcsModPackMegaConfig';
    const FIRST_RUN_MENU_KEY = 'playcsModPackFirstRunMenuShown';

    let config;

    const savedConfig = localStorage.getItem(STORAGE_KEY);

    if (savedConfig) {
        try {
            config = JSON.parse(savedConfig);
        } catch (err) {
            config = null;
        }
    }

    if (!config) {
        config = {
            crosshair: true,
            cleanHUD: true,
            nightVision: true,
            radio: true,
            starCrosshair: false,
            bodycam: false,

            crosshairConfig: {
                length: 7,
                thickness: 1,
                gap: 2,
                color: '#39ff14',
                opacity: 1.0
            }
        };

        localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    }

    if (typeof config.bodycam === 'undefined') config.bodycam = false;
    if (typeof config.starCrosshair === 'undefined') config.starCrosshair = false;
    if (typeof config.nightVision === 'undefined') config.nightVision = true;
    if (typeof config.radio === 'undefined') config.radio = true;
    if (typeof config.cleanHUD === 'undefined') config.cleanHUD = true;
    if (typeof config.crosshair === 'undefined') config.crosshair = true;
    if (!config.crosshairConfig) {
        config.crosshairConfig = {
            length: 7,
            thickness: 1,
            gap: 2,
            color: '#39ff14',
            opacity: 1.0
        };
    }

    function save() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
        } catch (err) {
            console.warn('[ICE] Could not save config:', err);
        }
    }

    // Wait for body to exist before injecting anything
    function ready(fn) {
        if (document.body) {
            fn();
        } else {
            const obs = new MutationObserver(() => {
                if (document.body) {
                    obs.disconnect();
                    fn();
                }
            });
            obs.observe(document.documentElement, { childList: true, subtree: true });
        }
    }

    ready(init);

    function init() {

    // --------------------
    // [ICE] TACTICAL BOOT LOADER
    // --------------------

    function showBootLoader() {
        const old = document.getElementById('ice-boot-loader');
        if (old) old.remove();

        const oldStyle = document.getElementById('ice-boot-loader-style');
        if (oldStyle) oldStyle.remove();

        const style = document.createElement('style');
        style.id = 'ice-boot-loader-style';
        style.textContent = `
            @keyframes iceBootFlickerIn {
                0% { opacity: 0; filter: brightness(3) contrast(2); transform: scale(1.02); }
                8% { opacity: 1; }
                12% { opacity: 0.25; }
                18% { opacity: 1; transform: scale(1); }
                22% { opacity: 0.55; }
                28% { opacity: 1; }
                100% { opacity: 1; filter: brightness(1) contrast(1); }
            }

            @keyframes iceBootGlitch {
                0% { transform: translate(0,0); text-shadow: 0 0 8px #00ff66; }
                20% { transform: translate(-2px,1px); text-shadow: 2px 0 #00ffff, -2px 0 #ff0033; }
                40% { transform: translate(2px,-1px); text-shadow: -2px 0 #00ffff, 2px 0 #ff0033; }
                60% { transform: translate(-1px,-1px); }
                80% { transform: translate(1px,2px); }
                100% { transform: translate(0,0); text-shadow: 0 0 8px #00ff66; }
            }

            @keyframes iceBootScan {
                0% { transform: translateY(-100%); opacity: 0; }
                20% { opacity: 0.35; }
                100% { transform: translateY(100%); opacity: 0; }
            }

            @keyframes iceBootFlickerOut {
                0% { opacity: 1; filter: brightness(1); }
                15% { opacity: 0.25; filter: brightness(2.4); }
                28% { opacity: 1; }
                45% { opacity: 0.35; transform: scale(1.01); }
                60% { opacity: 0.85; }
                100% { opacity: 0; filter: brightness(0.4); transform: scale(1.015); }
            }

            @keyframes iceLineAppear {
                0% {
                    opacity: 0;
                    transform: translateY(4px);
                    filter: blur(3px);
                }

                100% {
                    opacity: 1;
                    transform: translateY(0);
                    filter: blur(0);
                }
            }
        `;
        document.head.appendChild(style);

        const boot = document.createElement('div');
        boot.id = 'ice-boot-loader';

        Object.assign(boot.style, {
            position: 'fixed',
            inset: '0',
            zIndex: '2147483647',
            background: 'rgba(0, 15, 8, 0.72)',
            color: '#9dff9d',
            fontFamily: 'monospace',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            pointerEvents: 'none',
            backdropFilter: 'blur(2px)',
            WebkitBackdropFilter: 'blur(2px)',
            animation: 'iceBootFlickerIn 650ms ease-out'
        });

        boot.innerHTML = `
            <div style="
                position:absolute;
                inset:0;
                background:
                    repeating-linear-gradient(
                        to bottom,
                        rgba(0,255,0,0.05) 0px,
                        rgba(0,255,0,0.05) 1px,
                        transparent 2px,
                        transparent 5px
                    );
                opacity:0.35;
            "></div>

            <div style="
                position:absolute;
                left:0;
                right:0;
                height:120px;
                background:linear-gradient(
                    to bottom,
                    transparent,
                    rgba(0,255,100,0.18),
                    transparent
                );
                animation: iceBootScan 1.4s ease-out;
            "></div>

            <div id="ice-boot-panel" style="
                position:relative;
                width:520px;
                max-width:82vw;
                padding:28px;
                border:1px solid rgba(120,255,120,0.35);
                border-radius:14px;
                background:rgba(0,0,0,0.38);
                box-shadow:0 0 28px rgba(0,255,0,0.22);
                text-align:left;
                animation: iceBootGlitch 420ms ease-in-out 2;
            ">

                <div style="
                    font-size:22px;
                    font-weight:bold;
                    letter-spacing:1px;
                    margin-bottom:4px;
                    color:#b7ffb7;
                ">
                    [ICE] OFFICER CLIENT
                </div>

                <div style="
                    opacity:0.55;
                    margin-bottom:18px;
                    letter-spacing:2px;
                ">
                    ==============================
                </div>

                <div style="opacity:0;animation: iceLineAppear 0.15s forwards;animation-delay: 0.25s;margin-bottom:8px;">
                    ESTABLISHING SECURE CONNECTION
                </div>

                <div style="opacity:0;animation: iceLineAppear 0.15s forwards;animation-delay: 0.65s;margin-bottom:8px;">
                    AUTHENTICATING OFFICER...
                </div>

                <div style="opacity:0;animation: iceLineAppear 0.15s forwards;animation-delay: 1.05s;color:#ffffff;">
                    ACCESS GRANTED
                </div>

                <div style="
                    margin-top:28px;
                    padding-top:12px;
                    border-top:1px solid rgba(120,255,120,0.18);
                    opacity:0;
                    font-size:11px;
                    animation: iceLineAppear 0.2s forwards;
                    animation-delay:1.45s;
                ">
                    Press <b>;</b> anytime to open the [ICE] Mod Menu
                </div>
            </div>
        `;

        document.body.appendChild(boot);

        setTimeout(() => {
            boot.style.animation = 'iceBootFlickerOut 700ms ease-in forwards';
        }, 3000);

        setTimeout(() => {
            boot.remove();
            style.remove();
        }, 3800);
    }

    // --------------------
    // CLEAN HUD
    // --------------------

    const HUD_SELECTORS = [
        '#exit-to-lobby',
        '#complain_button',
        '#votekick_button',
        '#adminmenu',
        '#reload_config',
        '.exit-button',
        '.user-button',
        '.invite-button',
        '.fullscreen-button',
        '[title="Exit to lobby"]',
        '[title="Complain"]',
        '[title="Vote for player kick"]',
        '[title="Admin menu"]',
        '[title="Reload config"]',
        '[title="Fullscreen"]',
        '[title="Invite friends"]'
    ];

    function applyCleanHUD() {
        if (!config.cleanHUD) return;

        HUD_SELECTORS.forEach(selector => {
            document.querySelectorAll(selector).forEach(el => {
                el.style.setProperty('display', 'none', 'important');
            });
        });
    }

    const hudObserver = new MutationObserver(applyCleanHUD);
    hudObserver.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true
    });

    // --------------------
    // NORMAL CROSSHAIR
    // --------------------

    const crosshair = document.createElement('div');
    crosshair.id = 'custom-crosshair-lines';
    document.body.appendChild(crosshair);

    function renderCrosshair() {
        crosshair.innerHTML = '';

        const shouldShow = config.crosshair && !config.starCrosshair && !config.bodycam;
        crosshair.style.display = shouldShow ? 'block' : 'none';

        if (!shouldShow) return;

        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;

        const { length, thickness, gap, color, opacity } = config.crosshairConfig;

        const createLine = (top, left, width, height) => {
            const line = document.createElement('div');

            Object.assign(line.style, {
                position: 'fixed',
                top: `${top}px`,
                left: `${left}px`,
                width: `${width}px`,
                height: `${height}px`,
                backgroundColor: color,
                opacity: opacity,
                zIndex: 2147483646,
                pointerEvents: 'none'
            });

            crosshair.appendChild(line);
        };

        createLine(centerY - gap - length, centerX - thickness / 2, thickness, length);
        createLine(centerY + gap, centerX - thickness / 2, thickness, length);
        createLine(centerY - thickness / 2, centerX - gap - length, length, thickness);
        createLine(centerY - thickness / 2, centerX + gap, length, thickness);
    }

    window.addEventListener('resize', renderCrosshair);

    // --------------------
    // STAR CROSSHAIR
    // --------------------

    let starCanvas = null;
    let starCtx = null;
    let starAnimationFrame = null;

    const starConfig = {
        size: 14,
        thickness: 2,
        color: '#00ffff',
        opacity: 1
    };

    function createStarCanvas() {
        const old = document.getElementById('star-crosshair-overlay');
        if (old) old.remove();

        starCanvas = document.createElement('canvas');
        starCanvas.id = 'star-crosshair-overlay';

        Object.assign(starCanvas.style, {
            position: 'fixed',
            top: '0',
            left: '0',
            width: '100vw',
            height: '100vh',
            pointerEvents: 'none',
            zIndex: '2147483647',
            background: 'transparent'
        });

        document.documentElement.appendChild(starCanvas);
        starCtx = starCanvas.getContext('2d');
        resizeStarCanvas();
    }

    function resizeStarCanvas() {
        if (!starCanvas) return;
        starCanvas.width = window.innerWidth;
        starCanvas.height = window.innerHeight;
    }

    function drawTriangle(cx, cy, radius, rotation) {
        starCtx.beginPath();

        for (let i = 0; i < 3; i++) {
            const angle = rotation + (i * Math.PI * 2 / 3);
            const x = cx + radius * Math.cos(angle);
            const y = cy + radius * Math.sin(angle);

            if (i === 0) starCtx.moveTo(x, y);
            else starCtx.lineTo(x, y);
        }

        starCtx.closePath();
        starCtx.stroke();
    }

    function drawStarCrosshair() {
        if (!config.starCrosshair || config.bodycam) return;

        if (!document.getElementById('star-crosshair-overlay')) {
            createStarCanvas();
        }

        resizeStarCanvas();

        starCtx.clearRect(0, 0, starCanvas.width, starCanvas.height);

        const cx = starCanvas.width / 2;
        const cy = starCanvas.height / 2;

        starCtx.globalAlpha = starConfig.opacity;
        starCtx.strokeStyle = starConfig.color;
        starCtx.fillStyle = starConfig.color;
        starCtx.lineWidth = starConfig.thickness;

        drawTriangle(cx, cy, starConfig.size, -Math.PI / 2);
        drawTriangle(cx, cy, starConfig.size, Math.PI / 2);

        starCtx.beginPath();
        starCtx.arc(cx, cy, 1.5, 0, Math.PI * 2);
        starCtx.fill();

        starAnimationFrame = requestAnimationFrame(drawStarCrosshair);
    }

    function applyStarCrosshair() {
        if (config.starCrosshair && !config.bodycam) {
            config.crosshair = false;
            save();
            renderCrosshair();

            if (!starCanvas) createStarCanvas();

            if (starAnimationFrame) {
                cancelAnimationFrame(starAnimationFrame);
            }

            drawStarCrosshair();
        } else {
            if (starAnimationFrame) {
                cancelAnimationFrame(starAnimationFrame);
                starAnimationFrame = null;
            }

            const old = document.getElementById('star-crosshair-overlay');
            if (old) old.remove();

            starCanvas = null;
            starCtx = null;
        }
    }

    window.addEventListener('resize', resizeStarCanvas);

    // --------------------
    // NIGHT VISION
    // --------------------

    const nvParts = {};

    function createNVPart(id, styles) {
        const old = document.getElementById(id);
        if (old) old.remove();

        const el = document.createElement('div');
        el.id = id;

        Object.assign(el.style, {
            position: 'fixed',
            inset: '0',
            pointerEvents: 'none',
            display: 'none',
            ...styles
        });

        document.body.appendChild(el);
        return el;
    }

    nvParts.noise = createNVPart('night-vision-noise', {
        zIndex: '999997',
        opacity: '0.08',
        backgroundImage: `
            repeating-radial-gradient(
                circle at 20% 30%,
                rgba(255,255,255,0.25) 0px,
                rgba(255,255,255,0.25) 1px,
                transparent 2px,
                transparent 4px
            )
        `,
        mixBlendMode: 'screen'
    });

    nvParts.overlay = createNVPart('night-vision-overlay', {
        zIndex: '999998',
        background: `
            radial-gradient(circle at center,
                rgba(120,255,120,0.10) 0%,
                rgba(50,180,50,0.16) 45%,
                rgba(0,40,0,0.55) 100%
            )
        `,
        mixBlendMode: 'screen'
    });

    nvParts.scanlines = createNVPart('night-vision-scanlines', {
        zIndex: '999999',
        background: `
            repeating-linear-gradient(
                to bottom,
                rgba(0,255,0,0.05) 0px,
                rgba(0,255,0,0.05) 1px,
                transparent 2px,
                transparent 4px
            )
        `,
        opacity: '0.35'
    });

    nvParts.vignette = createNVPart('night-vision-vignette', {
        zIndex: '1000000',
        background: `
            radial-gradient(circle at center,
                transparent 35%,
                rgba(0,0,0,0.45) 72%,
                rgba(0,0,0,0.85) 100%
            )
        `
    });

    nvParts.redFlash = createNVPart('night-vision-red-flash', {
        zIndex: '1000001',
        background: 'rgba(255,0,0,0.22)',
        opacity: '0',
        transition: 'opacity 80ms ease-out'
    });

    const oldNvStyle = document.getElementById('night-vision-plus-style');
    if (oldNvStyle) oldNvStyle.remove();

    const nvStyle = document.createElement('style');
    nvStyle.id = 'night-vision-plus-style';
    nvStyle.textContent = `
        html.night-vision-mode:not(.bodycam-mode) {
            filter: brightness(1.25) contrast(1.35) saturate(0.55) hue-rotate(65deg);
        }

        @keyframes nvPulse {
            0% { opacity: 0.95; }
            50% { opacity: 0.75; }
            100% { opacity: 0.95; }
        }

        @keyframes nvFlicker {
            0% { opacity: 0.95; }
            92% { opacity: 0.95; }
            94% { opacity: 0.35; }
            96% { opacity: 0.95; }
            98% { opacity: 0.6; }
            100% { opacity: 0.95; }
        }

        @keyframes nvNoiseMove {
            0% { transform: translate(0, 0); }
            25% { transform: translate(-2px, 1px); }
            50% { transform: translate(2px, -1px); }
            75% { transform: translate(-1px, -2px); }
            100% { transform: translate(0, 0); }
        }

        #night-vision-overlay {
            animation: nvPulse 2.5s infinite ease-in-out,
                       nvFlicker 6s infinite;
        }

        #night-vision-noise {
            animation: nvNoiseMove 0.18s infinite;
        }

        html.night-vision-mode:not(.bodycam-mode) #custom-crosshair-lines div {
            box-shadow: 0 0 8px #00ff00 !important;
        }
    `;
    document.head.appendChild(nvStyle);

    function applyNightVision() {
        const shouldShow = config.nightVision && !config.bodycam;
        const display = shouldShow ? 'block' : 'none';

        Object.values(nvParts).forEach(el => {
            el.style.display = display;
        });

        document.documentElement.classList.toggle('night-vision-mode', shouldShow);
    }

    document.addEventListener('mousedown', () => {
        if (!config.nightVision || config.bodycam) return;

        nvParts.redFlash.style.opacity = '1';

        setTimeout(() => {
            nvParts.redFlash.style.opacity = '0';
        }, 90);
    });

    // --------------------
    // RADIO
    // --------------------

    const stations = [
        { name: "Psytrance", url: "https://cast.magicstreams.gr:9111/stream?type=http&nocache=18632" },
        { name: "Classic Metal", url: "https://ice6.somafm.com/metal-128-mp3" },
        { name: "Classical", url: "https://icecast.walmradio.com:8443/classic" },
        { name: "Rock", url: "https://stream.radioparadise.com/rock-128" },
        { name: "Dubstep", url: "https://ice6.somafm.com/dubstep-128-mp3" },
        { name: "Drum & Bass", url: "https://listen.uturnradio.com:7000/drum_and_bass" },
        { name: "Metal", url: "https://kathy.torontocast.com:2820/;?type=http&nocache=58209" },
        { name: "Grooves", url: "https://ice5.somafm.com/groovesalad-128-mp3" },
        { name: "Jazz", url: "https://ice4.somafm.com/secretagent-128-mp3" },
        { name: "Classics", url: "https://ice6.somafm.com/lush-128-mp3" },
        { name: "Liquid DnB", url: "https://azura.drmnbss.org/radio/8010/radio.mp3" },
        { name: "Oldies", url: "https://22713.live.streamtheworld.com/KINK_DNA.mp3" }
    ];

    let currentStation = 0;
    let radioVisible = true;
    let radioStatus = "Ready";

    const audio = new Audio();
    audio.volume = 0.5;
    audio.crossOrigin = "anonymous";

    const radio = document.createElement('div');
    radio.id = 'modpack-radio';

    Object.assign(radio.style, {
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        width: '280px',
        background: 'rgba(8,18,12,0.55)',
        color: '#9dff9d',
        padding: '12px',
        borderRadius: '14px',
        fontSize: '12px',
        fontFamily: 'monospace',
        zIndex: '1000000',
        border: '1px solid rgba(120,255,120,0.28)',
        boxShadow: '0 0 18px rgba(0,255,0,0.18)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        opacity: '0.86',
        userSelect: 'none'
    });

    document.body.appendChild(radio);

    function pressButton(btn) {
        btn.style.transform = 'scale(0.92)';
        btn.style.background = 'rgba(120,255,120,0.25)';

        setTimeout(() => {
            btn.style.transform = '';
            btn.style.background = 'rgba(0,0,0,0.35)';
        }, 120);
    }

    function renderRadio() {
        radio.style.display = config.radio && radioVisible ? 'block' : 'none';

        radio.innerHTML = `
            <div style="display:flex;justify-content:space-between;align-items:center;">
                <b>📻 [ICE.FM] RADIO</b>
                <span style="opacity:0.6;">= hide</span>
            </div>

            <div style="margin:6px 0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                ${stations[currentStation].name}
            </div>

            <div style="opacity:0.5;margin-bottom:8px;">
                ${radioStatus}
            </div>

            <div style="display:flex;gap:6px;">
                <button id="radio-prev">◀</button>
                <button id="radio-play">${audio.paused ? '▶' : '⏸'}</button>
                <button id="radio-next">▶</button>
            </div>

            <input id="radio-vol" type="range" min="0" max="1" step="0.05" value="${audio.volume}" style="width:100%;margin-top:8px;">
        `;

        radio.querySelectorAll('button').forEach(btn => {
            Object.assign(btn.style, {
                flex: '1',
                background: 'rgba(0,0,0,0.35)',
                color: '#9dff9d',
                border: '1px solid rgba(120,255,120,0.25)',
                borderRadius: '8px',
                cursor: 'pointer',
                transition: 'transform 80ms ease, background 80ms ease',
                fontFamily: 'monospace'
            });
        });

        const prev = radio.querySelector('#radio-prev');
        const play = radio.querySelector('#radio-play');
        const next = radio.querySelector('#radio-next');

        prev.onclick = () => {
            pressButton(prev);
            prevStation();
        };

        play.onclick = () => {
            pressButton(play);
            toggleRadioPlay();
        };

        next.onclick = () => {
            pressButton(next);
            nextStation();
        };

        radio.querySelector('#radio-vol').oninput = e => {
            audio.volume = parseFloat(e.target.value);
        };
    }

    let radioAutoplayStarted = false;

    function tryRadioAutoplay() {
        if (radioAutoplayStarted) return;

        radioAutoplayStarted = true;

        if (config.radio) {
            playStation();
        }
    }

    function playStation() {
        if (!config.radio) return;

        radioStatus = "Loading...";
        renderRadio();

        audio.pause();
        audio.src = stations[currentStation].url;
        audio.load();

        audio.play()
            .then(() => {
                radioStatus = "Playing";
                renderRadio();
            })
            .catch(() => {
                radioStatus = "Blocked / failed";
                renderRadio();
            });
    }

    function toggleRadioPlay() {
        if (!config.radio) return;

        if (audio.paused) {
            playStation();
        } else {
            audio.pause();
            radioStatus = "Paused";
            renderRadio();
        }
    }

    function nextStation() {
        currentStation = (currentStation + 1) % stations.length;
        playStation();
    }

    function prevStation() {
        currentStation = (currentStation - 1 + stations.length) % stations.length;
        playStation();
    }

    audio.addEventListener('playing', () => {
        radioStatus = "Playing";
        renderRadio();
    });

    audio.addEventListener('pause', () => {
        radioStatus = "Paused";
        renderRadio();
    });

    audio.addEventListener('error', () => {
        radioStatus = "Error";
        renderRadio();
    });

    document.addEventListener('click', tryRadioAutoplay, { once: true });
    document.addEventListener('keydown', tryRadioAutoplay, { once: true });
    document.addEventListener('mousemove', tryRadioAutoplay, { once: true });

    // --------------------
    // BODYCAM MODE
    // --------------------

    const bodycamStyle = document.createElement('style');
    bodycamStyle.textContent = `
        html.bodycam-mode {
            filter: contrast(1.25) saturate(0.65) brightness(0.92);
        }

        @keyframes bodycamShake {
            0% { transform: translate(0, 0) rotate(0deg); }
            25% { transform: translate(1px, -1px) rotate(-0.15deg); }
            50% { transform: translate(-1px, 1px) rotate(0.15deg); }
            75% { transform: translate(1px, 1px) rotate(-0.1deg); }
            100% { transform: translate(0, 0) rotate(0deg); }
        }

        #bodycam-overlay.shake {
            animation: bodycamShake 120ms ease-out;
        }

        @keyframes recBlink {
            0%, 55% { opacity: 1; }
            56%, 100% { opacity: 0.25; }
        }

        #bodycam-rec-dot {
            animation: recBlink 1.2s infinite;
        }
    `;
    document.head.appendChild(bodycamStyle);

    const bodycamOverlay = document.createElement('div');
    bodycamOverlay.id = 'bodycam-overlay';

    Object.assign(bodycamOverlay.style, {
        position: 'fixed',
        inset: '0',
        pointerEvents: 'none',
        zIndex: '2147483646',
        display: 'none',
        color: 'rgba(255,255,255,0.88)',
        fontFamily: 'monospace',
        fontSize: '13px',
        textShadow: '0 0 4px rgba(0,0,0,0.9)'
    });

    bodycamOverlay.innerHTML = `
        <div style="
            position:absolute;
            inset:0;
            background:
                radial-gradient(circle at center, transparent 45%, rgba(0,0,0,0.28) 100%),
                repeating-linear-gradient(
                    to bottom,
                    rgba(255,255,255,0.035) 0px,
                    rgba(255,255,255,0.035) 1px,
                    transparent 2px,
                    transparent 5px
                );
            opacity:0.75;
        "></div>

        <div style="position:absolute;top:calc(50% - 70px);left:calc(50% - 70px);width:38px;height:38px;border-top:2px solid rgba(255,255,255,0.95);border-left:2px solid rgba(255,255,255,0.95);"></div>
        <div style="position:absolute;top:calc(50% - 70px);right:calc(50% - 70px);width:38px;height:38px;border-top:2px solid rgba(255,255,255,0.95);border-right:2px solid rgba(255,255,255,0.95);"></div>
        <div style="position:absolute;bottom:calc(50% - 70px);left:calc(50% - 70px);width:38px;height:38px;border-bottom:2px solid rgba(255,255,255,0.95);border-left:2px solid rgba(255,255,255,0.95);"></div>
        <div style="position:absolute;bottom:calc(50% - 70px);right:calc(50% - 70px);width:38px;height:38px;border-bottom:2px solid rgba(255,255,255,0.95);border-right:2px solid rgba(255,255,255,0.95);"></div>

        <div style="position:absolute;top:50%;left:50%;width:14px;height:14px;transform:translate(-50%, -50%);">
            <div style="position:absolute;top:6px;left:0;width:14px;height:1px;background:rgba(255,255,255,0.95);"></div>
            <div style="position:absolute;top:0;left:6px;width:1px;height:14px;background:rgba(255,255,255,0.95);"></div>
        </div>

        <div style="position:absolute;top:18px;left:22px;line-height:1.45;letter-spacing:0.5px;">
            <div><span id="bodycam-rec-dot" style="color:#ff3333;">●</span> REC</div>
            <div id="bodycam-time">0000-00-00 00:00:00</div>
            <div>[ICE] OFFICER UNIT</div>
        </div>

        <div style="position:absolute;top:18px;right:22px;text-align:right;line-height:1.45;opacity:0.82;">
            <div>BODYCAM ACTIVE</div>
            <div>AXON BODY 3</div>
            <div>1080P / AUTO</div>
        </div>
    `;

    document.body.appendChild(bodycamOverlay);

    function updateBodycamClock() {
        const el = document.getElementById('bodycam-time');
        if (!el) return;

        const now = new Date();

        el.textContent =
            now.getFullYear() + '-' +
            String(now.getMonth() + 1).padStart(2, '0') + '-' +
            String(now.getDate()).padStart(2, '0') + ' ' +
            String(now.getHours()).padStart(2, '0') + ':' +
            String(now.getMinutes()).padStart(2, '0') + ':' +
            String(now.getSeconds()).padStart(2, '0');
    }

    function applyBodycam() {
        bodycamOverlay.style.display = config.bodycam ? 'block' : 'none';
        document.documentElement.classList.toggle('bodycam-mode', config.bodycam);

        applyNightVision();
        renderCrosshair();
        applyStarCrosshair();
    }

    document.addEventListener('mousedown', () => {
        if (!config.bodycam) return;

        bodycamOverlay.classList.remove('shake');
        void bodycamOverlay.offsetWidth;
        bodycamOverlay.classList.add('shake');
    });

    updateBodycamClock();
    setInterval(updateBodycamClock, 1000);

    // --------------------
    // MASTER MENU
    // --------------------

    const menu = document.createElement('div');
    menu.id = 'modpack-menu';

    Object.assign(menu.style, {
        position: 'fixed',
        top: '70px',
        right: '24px',
        width: '340px',
        maxHeight: '80vh',
        overflowY: 'auto',
        background: 'rgba(5,10,7,0.90)',
        color: '#9dff9d',
        padding: '14px',
        borderRadius: '14px',
        fontFamily: 'monospace',
        fontSize: '12px',
        zIndex: '1000002',
        border: '1px solid rgba(120,255,120,0.35)',
        boxShadow: '0 0 24px rgba(0,255,0,0.25)',
        display: 'none',
        userSelect: 'none'
    });

    document.body.appendChild(menu);

    function renderMenu() {
        menu.innerHTML = `
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
                <b>[ICE] OFFICER MOD PACK</b>
                <span style="opacity:0.6;">; close</span>
            </div>

            <details open style="margin-bottom:10px;">
                <summary style="cursor:pointer;">
                    <label>
                        <input type="checkbox" id="toggle-crosshair" ${config.crosshair && !config.starCrosshair && !config.bodycam ? 'checked' : ''}>
                        🎯 Custom Crosshair
                    </label>
                </summary>

                <div style="margin-top:8px;padding-left:10px;line-height:1.8;">
                    <label>Line Length
                        <input id="ch-length" type="range" min="2" max="50" value="${config.crosshairConfig.length}">
                    </label><br>

                    <label>Thickness
                        <input id="ch-thickness" type="range" min="1" max="10" value="${config.crosshairConfig.thickness}">
                    </label><br>

                    <label>Gap
                        <input id="ch-gap" type="range" min="0" max="20" value="${config.crosshairConfig.gap}">
                    </label><br>

                    <label>Opacity
                        <input id="ch-opacity" type="range" min="0.1" max="1.0" step="0.1" value="${config.crosshairConfig.opacity}">
                    </label><br>

                    <label>Color
                        <input id="ch-color" type="color" value="${config.crosshairConfig.color}">
                    </label>
                </div>
            </details>

            <label><input type="checkbox" id="toggle-cleanHUD" ${config.cleanHUD ? 'checked' : ''}> Clean HUD</label><br>
            <label><input type="checkbox" id="toggle-nightVision" ${config.nightVision ? 'checked' : ''}> Night Vision</label><br>
            <label><input type="checkbox" id="toggle-radio" ${config.radio ? 'checked' : ''}> Radio HUD</label>

            <hr style="border-color:rgba(120,255,120,0.18);">

            <details style="margin-top:6px;">
                <summary style="cursor:pointer;color:#f0c850;">⚙ Required Game Setup</summary>
                <div style="margin-top:6px;padding:8px;border:1px solid rgba(212,175,55,0.35);border-radius:8px;background:rgba(40,30,0,0.35);line-height:1.6;">
                    On the <a href="https://play-cs.com/en/settings" target="_blank" style="color:#f0c850;text-decoration:underline;">game settings page</a>, set the following so the built-in crosshair doesn't interfere:
                    <ul style="margin:6px 0 0 16px;padding:0;">
                        <li>Crosshair size: <b>Small</b></li>
                        <li>Crosshair color: <b>Black</b></li>
                        <li>Translucent crosshair: <b>ON</b></li>
                        <li>Dynamic crosshair: <b>OFF</b></li>
                    </ul>
                </div>
            </details>

            <details open>
                <summary style="cursor:pointer;">⌨ Hotkeys</summary>
                <div style="opacity:0.8;line-height:1.6;margin-top:6px;">
                    <b>;</b> Master Menu<br>
                    <b>N</b> Night Vision<br>
                    <b>,</b> Previous Station<br>
                    <b>.</b> Next Station<br>
                    <b>/</b> Play / Pause Radio<br>
                    <b>=</b> Show / Hide Radio
                </div>
            </details>

            <hr style="border-color:rgba(0,255,255,0.25);">

            <label style="
                display:block;
                margin-top:10px;
                padding:10px;
                border-radius:10px;
                border:1px solid rgba(255,255,255,0.45);
                background:linear-gradient(135deg, rgba(255,255,255,0.12), rgba(120,120,120,0.10));
                box-shadow:0 0 16px rgba(255,255,255,0.12);
                color:#ffffff;
                cursor:pointer;
            ">
                <input type="checkbox" id="toggle-bodycam" ${config.bodycam ? 'checked' : ''}>
                📹 Bodycam Mode
                <div style="font-size:10px;opacity:0.65;margin-top:4px;">
                    Overrides Night Vision and normal crosshairs
                </div>
            </label>

            <label style="
                display:block;
                margin-top:10px;
                padding:10px;
                border-radius:10px;
                border:1px solid rgba(0,255,255,0.55);
                background:linear-gradient(135deg, rgba(0,255,255,0.15), rgba(0,80,255,0.12));
                box-shadow:0 0 16px rgba(0,255,255,0.22);
                color:#8fffff;
                cursor:pointer;
            ">
                <input type="checkbox" id="toggle-starCrosshair" ${config.starCrosshair && !config.bodycam ? 'checked' : ''}>
                ✡ Star Crosshair
                <div style="font-size:10px;opacity:0.65;margin-top:4px;">
                    Overrides normal crosshair
                </div>
            </label>
        `;

        bindMenuControls();
    }

    function bindMenuControls() {
        menu.querySelector('#toggle-crosshair').onchange = e => {
            config.crosshair = e.target.checked;

            if (config.crosshair) {
                config.starCrosshair = false;
                config.bodycam = false;
                applyBodycam();
                applyStarCrosshair();
            }

            save();
            renderCrosshair();
            renderMenu();
        };

        function bindCrosshairInput(id, key, isColor = false) {
            menu.querySelector(id).oninput = e => {
                config.crosshairConfig[key] = isColor ? e.target.value : parseFloat(e.target.value);
                save();
                renderCrosshair();
            };
        }

        bindCrosshairInput('#ch-length', 'length');
        bindCrosshairInput('#ch-thickness', 'thickness');
        bindCrosshairInput('#ch-gap', 'gap');
        bindCrosshairInput('#ch-opacity', 'opacity');
        bindCrosshairInput('#ch-color', 'color', true);

        menu.querySelector('#toggle-cleanHUD').onchange = e => {
            config.cleanHUD = e.target.checked;
            save();
            applyCleanHUD();
        };

        menu.querySelector('#toggle-nightVision').onchange = e => {
            config.nightVision = e.target.checked;
            save();
            applyNightVision();
        };

        menu.querySelector('#toggle-radio').onchange = e => {
            config.radio = e.target.checked;

            if (!config.radio) {
                audio.pause();
                radioStatus = "Paused";
            }

            save();
            renderRadio();
        };

        menu.querySelector('#toggle-bodycam').onchange = e => {
            config.bodycam = e.target.checked;

            save();
            applyBodycam();
            renderMenu();
        };

        menu.querySelector('#toggle-starCrosshair').onchange = e => {
            config.starCrosshair = e.target.checked;

            if (config.starCrosshair) {
                config.crosshair = false;
                config.bodycam = false;
                applyBodycam();
            }

            save();
            applyStarCrosshair();
            renderCrosshair();
            renderMenu();
        };
    }

    function openMenuFirstRunOnly() {
        const alreadyShown = localStorage.getItem(FIRST_RUN_MENU_KEY);

        if (alreadyShown) return;

        setTimeout(() => {
            menu.style.display = 'block';
            localStorage.setItem(FIRST_RUN_MENU_KEY, 'true');
        }, 4200);
    }

    // --------------------
    // HOTKEYS
    // --------------------

    document.addEventListener('keydown', e => {
        if (e.key === ';') {
            menu.style.display = menu.style.display === 'none' ? 'block' : 'none';
        }

        if (e.key.toLowerCase() === 'n') {
            config.nightVision = !config.nightVision;
            save();
            applyNightVision();
            renderMenu();
        }

        if (e.key === ',') prevStation();
        if (e.key === '.') nextStation();
        if (e.key === '/') toggleRadioPlay();

        if (e.key === '=') {
            radioVisible = !radioVisible;
            renderRadio();
        }
    });

    // --------------------
    // INIT
    // --------------------

    showBootLoader();
    renderMenu();
    applyCleanHUD();
    renderCrosshair();
    applyStarCrosshair();
    applyNightVision();
    applyBodycam();
    renderRadio();
    openMenuFirstRunOnly();

    setTimeout(() => {
        tryRadioAutoplay();
    }, 1500);

    } // end init()

})();
