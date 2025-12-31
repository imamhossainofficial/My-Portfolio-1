document.addEventListener("mousemove", (e) => {
        const bg = document.querySelector(".light-bg");
        bg.style.background = `radial-gradient(circle at ${e.clientX}px ${e.clientY}px, rgba(0,255,255,0.12), transparent 60%)`;
      });