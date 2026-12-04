const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const upload = document.getElementById("upload");

canvas.width = 500;
canvas.height = 650;

let particles = [];
let originalImage = null;

let blink = 0;
let blinking = false;

let blinkTimer = 0;

const colors = [
    "#ff00cc",
    "#ff1493",
    "#00eaff",
    "#ffff00",
    "#9d00ff",
    "#00ff99",
    "#ff6600",
    "#ffffff"
];

const image = new Image();

upload.addEventListener("change", function(event) {

    const file = event.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = function(e) {

        image.onload = function() {

            createParticles();

        };

        image.src = e.target.result;
    };

    reader.readAsDataURL(file);

});

function createParticles() {

    particles = [];

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.drawImage(
        image,
        0,
        0,
        canvas.width,
        canvas.height
    );

    const imageData = ctx.getImageData(
        0,
        0,
        canvas.width,
        canvas.height
    );

    const pixels = imageData.data;

    const spacing = 5;

    for (let y = 0; y < canvas.height; y += spacing) {

        for (let x = 0; x < canvas.width; x += spacing) {

            const index = (y * canvas.width + x) * 4;

            const r = pixels[index];
            const g = pixels[index + 1];
            const b = pixels[index + 2];

            const brightness = (r + g + b) / 3;

            if (brightness > 15) {

                particles.push({

                    x: x,
                    y: y,

                    originalX: x,
                    originalY: y,

                    radius: Math.random() * 1.8 + 1,

                    color: colors[
                        Math.floor(Math.random() * colors.length)
                    ],

                    speed: Math.random() * 0.5 + 0.1,

                    phase: Math.random() * Math.PI * 2

                });

            }

        }

    }

    animate();
}

function animate() {

    ctx.fillStyle = "rgba(5, 5, 15, 0.25)";

    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    particles.forEach(p => {

        const movement = Math.sin(
            Date.now() * 0.001 * p.speed + p.phase
        );

        const x = p.originalX + movement * 1.5;
        const y = p.originalY + movement * 1.5;

        ctx.beginPath();

        ctx.arc(
            x,
            y,
            p.radius,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = p.color;

        ctx.shadowBlur = 8;
        ctx.shadowColor = p.color;

        ctx.fill();

    });

    ctx.shadowBlur = 0;

    animateBlink();

    requestAnimationFrame(animate);
}

function animateBlink() {

    blinkTimer++;

    if (blinkTimer > 180) {

        blinking = true;

        blink += 0.12;

        if (blink >= 1) {

            blinking = false;
            blink = 0;
            blinkTimer = 0;

        }

    }

    if (blinking) {

        // Eye animation area
        // Adjust these coordinates to match the uploaded photo.

        const eyeY = 260;

        const leftEyeX = 195;
        const rightEyeX = 305;

        const eyeWidth = 40;

        const eyeHeight = 18 * (1 - blink);

        ctx.fillStyle = "#f5b6bd";

        ctx.beginPath();

        ctx.ellipse(
            leftEyeX,
            eyeY,
            eyeWidth,
            Math.max(1, eyeHeight),
            0,
            0,
            Math.PI * 2
        );

        ctx.fill();

        ctx.beginPath();

        ctx.ellipse(
            rightEyeX,
            eyeY,
            eyeWidth,
            Math.max(1, eyeHeight),
            0,
            0,
            Math.PI * 2
        );

        ctx.fill();

    }

}
