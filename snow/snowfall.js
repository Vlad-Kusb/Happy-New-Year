(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    const canvas = document.querySelector("#snow");
    const context = canvas.getContext("2d");
    const flakes = [];
    const mobile = window.matchMedia("(pointer: coarse)").matches;

    function resize() {
        const ratio = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = window.innerWidth * ratio;
        canvas.height = window.innerHeight * ratio;
        canvas.style.width = window.innerWidth + "px";
        canvas.style.height = window.innerHeight + "px";
        context.setTransform(ratio, 0, 0, ratio, 0, 0);
    }

    function resetFlake(flake, fromTop = false) {
        flake.x = Math.random() * window.innerWidth;
        flake.y = fromTop ? -20 : Math.random() * window.innerHeight;
        flake.radius = 1 + Math.random() * 2.2;
        flake.speed = 0.45 + Math.random() * 1.35;
        flake.drift = -0.35 + Math.random() * 0.7;
    }

    function createFlakes() {
        flakes.length = 0;
        const count = mobile ? 60 : 110;
        for (let index = 0; index < count; index += 1) {
            const flake = {};
            resetFlake(flake);
            flakes.push(flake);
        }
    }

    function draw() {
        context.clearRect(0, 0, window.innerWidth, window.innerHeight);
        for (const flake of flakes) {
            flake.y += flake.speed;
            flake.x += flake.drift;
            if (flake.y > window.innerHeight + 20) resetFlake(flake, true);
            if (flake.x > window.innerWidth + 20) flake.x = -20;
            if (flake.x < -20) flake.x = window.innerWidth + 20;

            context.beginPath();
            context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
            context.fillStyle = "rgba(255, 255, 255, 0.82)";
            context.fill();
        }
        requestAnimationFrame(draw);
    }

    resize();
    createFlakes();
    draw();
    window.addEventListener("resize", () => {
        resize();
        createFlakes();
    });
})();
