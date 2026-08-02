// scripts/main.js

import { initTitleAnimation } from './randomize_title.js';

initTitleAnimation();

(function () {
    var canvas = document.getElementById("particles");
    if (!canvas) return;

    var ctx = canvas.getContext("2d");

    var DPR = Math.min(window.devicePixelRatio || 1, 2);
    var W, H;
    var particles = [];
    var mouse = { x: -9999, y: -9999 };
    var COUNT = 90;
    var REACT_RADIUS = 150;

    function resize() {
        W = window.innerWidth;
        H = window.innerHeight;
        canvas.width = W * DPR;
        canvas.height = H * DPR;
        canvas.style.width = W + "px";
        canvas.style.height = H + "px";
        ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    }

    function makeParticle() {
        var r = Math.random() * 2.2 + 1.2;
        return {
            x: Math.random() * W,
            y: Math.random() * H,
            r: r,
            baseR: r,
            vy: Math.random() * 0.35 + 0.12,
            vx: (Math.random() - 0.5) * 0.12,
            swayOffset: Math.random() * Math.PI * 2,
            swaySpeed: Math.random() * 0.01 + 0.004,
            baseAlpha: Math.random() * 0.4 + 0.5,
        };
    }

    function init() {
        resize();
        particles = [];
        for (var i = 0; i < COUNT; i++) particles.push(makeParticle());
    }

    var particleColor = getComputedStyle(document.documentElement)
        .getPropertyValue("--particle")
        .trim() || "#ffffff";
    var hoverColor = getComputedStyle(document.documentElement)
        .getPropertyValue("--particle-hover")
        .trim() || "#ffffff";

    function draw() {
        ctx.clearRect(0, 0, W, H);

        for (var i = 0; i < particles.length; i++) {
            var p = particles[i];

            p.y += p.vy;
            p.swayOffset += p.swaySpeed;
            p.x += p.vx + Math.sin(p.swayOffset) * 0.15;

            if (p.y - p.r > H) {
                p.y = -p.r;
                p.x = Math.random() * W;
            }
            if (p.x < -10) p.x = W + 10;
            if (p.x > W + 10) p.x = -10;

            var dx = p.x - mouse.x;
            var dy = p.y - mouse.y;
            var dist = Math.sqrt(dx * dx + dy * dy);

            var targetR = p.baseR;
            var alpha = p.baseAlpha;
            var color = particleColor;

            if (dist < REACT_RADIUS) {
                var force = 1 - dist / REACT_RADIUS;
                var pushX = (dx / (dist || 1)) * force * 1.8;
                var pushY = (dy / (dist || 1)) * force * 1.8;
                p.x += pushX;
                p.y += pushY;

                targetR = p.baseR + force * 2.2;
                alpha = Math.min(1, p.baseAlpha + force * 0.7);
                color = hoverColor;
            }

            ctx.beginPath();
            ctx.fillStyle = color;
            ctx.globalAlpha = alpha;
            ctx.shadowColor = color;
            ctx.shadowBlur = dist < REACT_RADIUS ? 8 : 3;
            ctx.arc(p.x, p.y, targetR, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
        }
        ctx.globalAlpha = 1;

        requestAnimationFrame(draw);
    }

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", function (e) {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });
    window.addEventListener("mouseleave", function () {
        mouse.x = -9999;
        mouse.y = -9999;
    });
    window.addEventListener("touchmove", function (e) {
        if (e.touches && e.touches[0]) {
            mouse.x = e.touches[0].clientX;
            mouse.y = e.touches[0].clientY;
        }
    }, { passive: true });

    init();
    requestAnimationFrame(draw);
})();
