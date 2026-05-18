import gsap from "gsap";
import CustomEase from "gsap/CustomEase";
import SplitType from "split-type";

import "./style.css";

gsap.registerPlugin(CustomEase);

CustomEase.create("hop", "0.9, 0, 0.1, 1");
CustomEase.create("glide", "0.8, 0, 0.2, 1");

document.addEventListener("DOMContentLoaded", () => {
  const introImages = document.querySelectorAll(".intro-img");
  const introImgScale = 0.2;
  const introImgGap = 40;
  const introImgRotations = [-15, 5, -7.5, 10, -2.5];

  const introImgScaledWidth = window.innerWidth * introImgScale;
  const introImgRowWidth = introImgScaledWidth * 5 + introImgGap * 4;
  const introImgCenteredX = (window.innerWidth - introImgRowWidth) / 2;
  const introImgOffScreenX = introImgCenteredX - window.innerWidth * 1.3;

  introImages.forEach((img, i) => {
    const centeredX =
      introImgCenteredX +
      i * (introImgScaledWidth + introImgGap) +
      introImgScaledWidth / 2 -
      window.innerWidth / 2;

    const offScreenX =
      introImgOffScreenX +
      i * (introImgScaledWidth + introImgGap) +
      introImgScaledWidth / 2 -
      window.innerWidth / 2;

    gsap.set(img, {
      scale: introImgScale,
      x: offScreenX,
      rotation: introImgRotations[i],
      borderRadius: "2.5rem",
    });

    img.dataset.centeredX = centeredX;
  });

  // SplitType replaces GSAP SplitText (free alternative)
  const split = new SplitType("nav a, .hero-header h1, .hero-social p, .hero-social a", {
    types: "lines",
    lineClass: "line",
  });

  // Manually wrap each line in an overflow:hidden mask div
  // — replicates SplitText's built-in mask:"lines" behaviour
  split.lines.forEach((line) => {
    const mask = document.createElement("div");
    mask.classList.add("line-mask");
    line.parentNode.insertBefore(mask, line);
    mask.appendChild(line);
  });

  gsap.set(".line", { y: "125%" });

  const tl = gsap.timeline({ delay: 1 });

  tl.to(".preloader", {
    scaleX: 1,
    duration: 1.5,
    ease: "glide",
    onComplete: () => {
      gsap.set(".preloader", { transformOrigin: "right" });
    },
  });

  tl.to(".preloader", {
    scaleX: 0,
    duration: 1.25,
    ease: "hop",
  });

  tl.to(
    ".preloader-overlay",
    {
      clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
      duration: 1,
      ease: "hop",
    },
    "<0.75",
  );

  tl.to(
    introImages,
    {
      x: (i, el) => parseFloat(el.dataset.centeredX),
      duration: 1.5,
      ease: "glide",
      stagger: 0.025,
    },
    "<",
  );

  tl.to(
    ".intro-img:nth-child(1), .intro-img:nth-child(2)",
    { x: "-100vw", duration: 1.5, ease: "glide" },
    "spread",
  );
  tl.to(
    ".intro-img:nth-child(4), .intro-img:nth-child(5)",
    { x: "100vw", duration: 1.5, ease: "glide" },
    "spread",
  );

  tl.to(
    ".hero-img",
    {
      scale: 1,
      x: 0,
      rotation: 0,
      borderRadius: 0,
      duration: 1.5,
      ease: "glide",
    },
    "<",
  );

  tl.to(
    "nav .line",
    {
      y: "0%",
      duration: 1,
      stagger: 0.1,
      ease: "power3.out",
    },
    "<1",
  );

  tl.to(
    ".hero-header .line",
    {
      y: "0%",
      duration: 1,
      stagger: 0.1,
      ease: "power3.out",
    },
    "<",
  );

  tl.to(
    ".hero-social .line",
    {
      y: "0%",
      duration: 1,
      stagger: 0.1,
      ease: "power3.out",
    },
    "<0.25",
  );
});
