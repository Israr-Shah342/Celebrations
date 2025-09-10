
document.addEventListener('DOMContentLoaded', function () {
    const startBtn = document.getElementById('startBtn');
    const stopBtn = document.getElementById('stopBtn');
    const birthdayMessage = document.getElementById('birthdayMessage');
    const body = document.body;

    let firecrackerInterval;
    let isAnimating = false;

    // Colors for firecrackers and explosions
    const colors = ['#FF0000', '#FF8C00', '#FFD700', '#00FF00', '#0000FF', '#4B0082', '#8A2BE2'];

    // Start the firecracker animation
    startBtn.addEventListener('click', function () {
        if (isAnimating) return;

        isAnimating = true;
        birthdayMessage.style.opacity = '1';

        // Clear any existing interval
        if (firecrackerInterval) clearInterval(firecrackerInterval);

        // Create initial burst
        createFirecrackerBurst();

        // Set up interval for continuous fireworks
        firecrackerInterval = setInterval(function () {
            if (!isAnimating) return;
            createFirecrackerBurst();
        }, 800);
    });

    // Stop the animation
    stopBtn.addEventListener('click', function () {
        isAnimating = false;
        birthdayMessage.style.opacity = '0';
        clearInterval(firecrackerInterval);
    });

    // Create a burst of firecrackers
    function createFirecrackerBurst() {
        const count = 3 + Math.floor(Math.random() * 4);

        for (let i = 0; i < count; i++) {
            setTimeout(() => {
                createFirecracker();
            }, i * 300);
        }
    }

    // Create a single firecracker
    function createFirecracker() {
        const firecracker = document.createElement('div');
        firecracker.className = 'firecracker';

        // Random horizontal position
        const leftPos = Math.random() * window.innerWidth;
        firecracker.style.left = leftPos + 'px';

        // Random color
        const color = colors[Math.floor(Math.random() * colors.length)];
        firecracker.style.background = `linear-gradient(to bottom, ${color}, #FF4500)`;

        body.appendChild(firecracker);

        // Animate the firecracker rising
        let position = 0;
        const riseInterval = setInterval(() => {
            position += 2;
            firecracker.style.bottom = position + 'px';

            // When it reaches explosion height
            if (position > Math.random() * 200 + 100) {
                clearInterval(riseInterval);
                explodeFirecracker(leftPos, position, color);
                body.removeChild(firecracker);
            }
        }, 16);
    }

    // Create explosion effect
    function explodeFirecracker(x, y, color) {
        // Create explosion
        const explosion = document.createElement('div');
        explosion.className = 'explosion';
        explosion.style.left = x + 'px';
        explosion.style.bottom = y + 'px';
        explosion.style.backgroundColor = color;
        explosion.style.boxShadow = `0 0 20px ${color}`;

        body.appendChild(explosion);

        // Animate explosion expanding
        let size = 0;
        const expandInterval = setInterval(() => {
            size += 4;
            explosion.style.width = size + 'px';
            explosion.style.height = size + 'px';
            explosion.style.opacity = (1 - size / 100).toString();

            if (size > 100) {
                clearInterval(expandInterval);
                body.removeChild(explosion);

                // Create sparks
                createSparks(x, y, color);
            }
        }, 16);

        // Create celebration text randomly
        if (Math.random() > 0.7) {
            createCelebrationText(x, y + 50);
        }
    }

    // Create sparks after explosion
    function createSparks(x, y, color) {
        const sparkCount = 30 + Math.floor(Math.random() * 30);

        for (let i = 0; i < sparkCount; i++) {
            const spark = document.createElement('div');
            spark.className = 'spark';
            spark.style.left = x + 'px';
            spark.style.bottom = y + 'px';
            spark.style.backgroundColor = color;

            body.appendChild(spark);

            // Random angle and distance
            const angle = Math.random() * Math.PI * 2;
            const distance = 50 + Math.random() * 100;
            const duration = 1000 + Math.random() * 1000;

            // Animate spark
            const startTime = Date.now();

            function animateSpark() {
                const elapsed = Date.now() - startTime;
                const progress = elapsed / duration;

                if (progress >= 1) {
                    body.removeChild(spark);
                    return;
                }

                // Move spark along the angle
                const currentDistance = distance * (1 - progress);
                const xPos = x + Math.cos(angle) * currentDistance;
                const yPos = y + Math.sin(angle) * currentDistance;

                spark.style.left = xPos + 'px';
                spark.style.bottom = yPos + 'px';
                spark.style.opacity = (1 - progress).toString();

                requestAnimationFrame(animateSpark);
            }

            requestAnimationFrame(animateSpark);
        }
    }

    // Create celebration text
    function createCelebrationText(x, y) {
        const texts = ['Happy Birthday!', 'Enjoy Every Moments Of Life', 'Congratulations!'];
        const text = texts[Math.floor(Math.random() * texts.length)];

        const textElement = document.createElement('div');
        textElement.className = 'celebration-text';
        textElement.textContent = text;
        textElement.style.left = x + 'px';
        textElement.style.bottom = y + 'px';

        body.appendChild(textElement);

        // Animate text
        let opacity = 0;
        let position = y;
        const animateInterval = setInterval(() => {
            opacity += 0.05;
            position += 2;

            textElement.style.opacity = opacity.toString();
            textElement.style.bottom = position + 'px';

            if (opacity >= 1) {
                clearInterval(animateInterval);

                // Start fading out after a delay
                setTimeout(() => {
                    const fadeInterval = setInterval(() => {
                        opacity -= 0.05;
                        textElement.style.opacity = opacity.toString();

                        if (opacity <= 0) {
                            clearInterval(fadeInterval);
                            body.removeChild(textElement);
                        }
                    }, 100);
                }, 1000);
            }
        }, 100);
    }

    // Start some initial fireworks
    setTimeout(() => {
        if (!isAnimating) {
            createFirecrackerBurst();
        }
    }, 1000);
});
