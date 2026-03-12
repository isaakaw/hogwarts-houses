function startParticles() {
  const canvas = document.createElement("canvas");
  document.getElementById("particles").appendChild(canvas);

  const ctx = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  let mouse = { x: null, y: null };

  window.addEventListener("mousemove", (e) => {
    mouse.x = e.x;
    mouse.y = e.y;
  });

  let particles = [];

  for (let i = 0; i < 120; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 2 + 1,
      speed: Math.random() * 0.5 + 0.2,
      opacity: Math.random(),
      depth: Math.random() * 2,
    });
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);


    if (!document.body.classList.contains("dark")) {
      requestAnimationFrame(animate);
      return;
    }

    particles.forEach((p) => {
      // estrelas piscando
      p.opacity += (Math.random() - 0.5) * 0.05;
      if (p.opacity < 0.2) p.opacity = 0.2;
      if (p.opacity > 1) p.opacity = 1;

      // reação ao mouse
      if (mouse.x && mouse.y) {
        let dx = p.x - mouse.x;
        let dy = p.y - mouse.y;
        let dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 100) {
          p.x += dx * 0.02;
          p.y += dy * 0.02;
        }
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);

      ctx.fillStyle = `rgba(255,255,255,${p.opacity})`;
      ctx.shadowBlur = 10;
      ctx.shadowColor = "white";

      ctx.fill();

      p.y -= p.speed * p.depth;

      if (p.y < 0) {
        p.y = canvas.height;
        p.x = Math.random() * canvas.width;
      }
    });

    requestAnimationFrame(animate);
  }

  animate();

  window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });
}