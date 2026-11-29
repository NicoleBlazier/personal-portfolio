/**
 * Initializes the hero particle animation.
 * Returns a cleanup function for releasing animation resources.
 */
function startHeroParticles() {
    const canvas = document.querySelector("#hero-particles");
    const ctx = canvas?.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const particles = Array.from(
        {length: PARTICLE_CONFIG.count},
        () => ({
            x: Math.random(),
            y: Math.random(),
            radius: PARTICLE_CONFIG.minRadius +
                Math.random() * (PARTICLE_CONFIG.maxRadius - PARTICLE_CONFIG.minRadius),
            speed: PARTICLE_CONFIG.minSpeed +
                Math.random() * (PARTICLE_CONFIG.maxSpeed - PARTICLE_CONFIG.minSpeed),
        })
    );

    let width = 0;
    let height = 0;
    let frameId;
    let lastTime;

    // Render particles at their current positions.
    function draw() {
        ctx.clearRect(0, 0, width, height);
        ctx.fillStyle = PARTICLE_CONFIG.color;

        for (const dot of particles) {
            ctx.beginPath();
            ctx.arc(dot.x * width, dot.y * height, dot.radius, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    // Synchronize canvas dimensions and account for high-DPI displays.
    function resize() {
        const bounds = canvas.getBoundingClientRect();
        width = bounds.width;
        height = bounds.height;
        // Limit pixel density to balance rendering quality and performance.
        const scale = Math.min(
            window.devicePixelRatio || 1,
            PARTICLE_CONFIG.maxPixelRatio
        );

        canvas.width = Math.round(width * scale);
        canvas.height = Math.round(height * scale);
        ctx.setTransform(scale, 0, 0, scale, 0, 0);
        draw();
    }

    // Update particle positions using elapsed time for frame-rate independence.
    function animate(time) {
        const elapsed = Math.min(
            // Cap elapsed time to prevent large movement jumps after interruptions.
            (time - (lastTime ?? time)) / 1000,
            PARTICLE_CONFIG.maxElapsedTime
        );
        lastTime = time;

        for (const dot of particles) {
            dot.y = (dot.y - dot.speed * elapsed + 1) % 1;
        }

        draw();
        frameId = requestAnimationFrame(animate);
    }

    // Manage animation playback based on visibility and motion preferences.
    function updateMotion() {
        cancelAnimationFrame(frameId);
        frameId = undefined;
        lastTime = undefined;

        if (document.hidden) return;

        draw();

        if (!reducedMotion.matches) {
            frameId = requestAnimationFrame(animate);
        }
    }

    // Release animation frames, observers, and event listeners.
    function cleanup() {
        cancelAnimationFrame(frameId);
        frameId = undefined;
        lastTime = undefined;

        resizeObserver.disconnect();

        reducedMotion.removeEventListener("change", updateMotion);
        document.removeEventListener("visibilitychange", updateMotion);
    }

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    reducedMotion.addEventListener("change", updateMotion);
    document.addEventListener("visibilitychange", updateMotion);

    resize();
    updateMotion();

    return cleanup;
}

// Particle appearance, movement, and rendering configuration.
const PARTICLE_CONFIG = {
    count: 36,
    minRadius: 0.8,
    maxRadius: 2.2,
    minSpeed: 0.01,
    maxSpeed: 0.03,
    color: "rgba(107, 65, 175, 0.65)",
    maxPixelRatio: 2,
    maxElapsedTime: 0.05,
};

startHeroParticles();
