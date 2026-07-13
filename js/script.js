const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");
const siteNav = document.querySelector(".site-nav");
const benefitsSection = document.querySelector(".benefits");
const designedExploreSection = document.querySelector(".designed-explore");
const explorationSection = document.querySelector(".exploration");
const featuresSection = document.querySelector(".features");
const detailSection = document.querySelector(".detail");
const amphionDetailsSection = document.querySelector(".amphion-details");
const productsSection = document.querySelector(".products");
const experienceSection = document.querySelector(".experience");
const footerSection = document.querySelector(".footer");

const updateHeaderBackground = () => {
  if (!siteNav) return;
  siteNav.classList.toggle("is-scrolled", window.scrollY > 80);
};

updateHeaderBackground();
window.addEventListener("scroll", updateHeaderBackground, { passive: true });

if (benefitsSection) {
  if ("IntersectionObserver" in window) {
    const benefitsObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.35 }
    );

    benefitsObserver.observe(benefitsSection);
  } else {
    benefitsSection.classList.add("is-visible");
  }
}

if (designedExploreSection) {
  if ("IntersectionObserver" in window) {
    const designedExploreObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.28 }
    );

    designedExploreObserver.observe(designedExploreSection);
  } else {
    designedExploreSection.classList.add("is-visible");
  }
}

if (explorationSection) {
  if ("IntersectionObserver" in window) {
    const explorationObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.35 }
    );

    explorationObserver.observe(explorationSection);
  } else {
    explorationSection.classList.add("is-visible");
  }
}

if (featuresSection) {
  if ("IntersectionObserver" in window) {
    const featuresObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.3 }
    );

    featuresObserver.observe(featuresSection);
  } else {
    featuresSection.classList.add("is-visible");
  }
}

const featureCards = Array.from(document.querySelectorAll("[data-feature-card]"));
const featureMarkers = Array.from(document.querySelectorAll("[data-feature-marker]"));

const setFeatureHover = (feature, active) => {
  featureCards.forEach((card) => {
    card.classList.toggle("is-linked-hover", card.dataset.featureCard === feature && active);
  });
  featureMarkers.forEach((marker) => {
    marker.classList.toggle("is-linked-hover", marker.dataset.featureMarker === feature && active);
  });
};

[...featureCards, ...featureMarkers].forEach((item) => {
  const feature = item.dataset.featureCard || item.dataset.featureMarker;
  if (!feature) return;
  item.addEventListener("mouseenter", () => setFeatureHover(feature, true));
  item.addEventListener("mouseleave", () => setFeatureHover(feature, false));
});

const featureCardStack = document.querySelector(".feature-card-stack");
const featurePrevButton = document.querySelector(".feature-carousel-button--prev");
const featureNextButton = document.querySelector(".feature-carousel-button--next");
const featureDots = Array.from(document.querySelectorAll(".feature-carousel-dots span"));
let featureSlideIndex = 0;

const updateFeatureCarousel = () => {
  if (!featureCardStack || !featureCards.length) return;
  featureCardStack.style.setProperty("--feature-slide", featureSlideIndex);
  featureDots.forEach((dot, index) => dot.classList.toggle("active", index === featureSlideIndex));
  const activeFeature = featureCards[featureSlideIndex]?.dataset.featureCard;
  featureMarkers.forEach((marker) => {
    marker.classList.toggle("is-carousel-active", marker.dataset.featureMarker === activeFeature);
  });
};

const updateFeatureCarouselFromScroll = () => {
  if (!featureCardStack || !featureCards.length) return;
  const activeIndex = featureCards.reduce((closestIndex, card, index) => {
    const currentDistance = Math.abs(card.offsetLeft - featureCardStack.scrollLeft);
    const closestDistance = Math.abs(featureCards[closestIndex].offsetLeft - featureCardStack.scrollLeft);
    return currentDistance < closestDistance ? index : closestIndex;
  }, 0);
  featureSlideIndex = Math.max(0, Math.min(featureCards.length - 1, activeIndex));
  updateFeatureCarousel();
};

if (featurePrevButton && featureNextButton && featureCards.length) {
  featurePrevButton.addEventListener("click", () => {
    featureSlideIndex = (featureSlideIndex - 1 + featureCards.length) % featureCards.length;
    featureCardStack?.scrollTo({ left: featureCards[featureSlideIndex].offsetLeft, behavior: "smooth" });
    updateFeatureCarousel();
  });

  featureNextButton.addEventListener("click", () => {
    featureSlideIndex = (featureSlideIndex + 1) % featureCards.length;
    featureCardStack?.scrollTo({ left: featureCards[featureSlideIndex].offsetLeft, behavior: "smooth" });
    updateFeatureCarousel();
  });

  updateFeatureCarousel();
}

if (featureCardStack && featureDots.length) {
  featureCardStack.addEventListener("scroll", updateFeatureCarouselFromScroll, { passive: true });
  updateFeatureCarousel();
}

document.querySelectorAll('.nav-menu a[href="#caracteristicas"], .footer-links a[href="#caracteristicas"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector("#caracteristicas");
    if (!target) return;
    event.preventDefault();
    const headerOffset = siteNav ? siteNav.getBoundingClientRect().height : 0;
    const targetTop = target.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.scrollTo({ top: targetTop, behavior: "smooth" });
    history.pushState(null, "", "#caracteristicas");
  });
});

document.querySelectorAll('.nav-menu a[href="#explorar"], .footer-links a[href="#explorar"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector("#explorar");
    if (!target) return;
    event.preventDefault();
    const targetRect = target.getBoundingClientRect();
    const centeredOffset = Math.max((window.innerHeight - targetRect.height) / 2, 0);
    const targetTop = targetRect.top + window.scrollY - centeredOffset - 48;
    window.scrollTo({ top: targetTop, behavior: "smooth" });
    history.pushState(null, "", "#explorar");
  });
});

document.querySelectorAll('.nav-menu a[href="#modelos"], .footer-links a[href="#modelos"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector("#modelos");
    if (!target) return;
    event.preventDefault();
    const targetRect = target.getBoundingClientRect();
    const centeredOffset = Math.max((window.innerHeight - targetRect.height) / 2, 0);
    const targetTop = targetRect.top + window.scrollY - centeredOffset - 44;
    window.scrollTo({ top: targetTop, behavior: "smooth" });
    history.pushState(null, "", "#modelos");
  });
});

document.querySelectorAll('.nav-menu a[href="#accesorios"], .footer-links a[href="#accesorios"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector("#accesorios");
    if (!target) return;
    event.preventDefault();
    const targetRect = target.getBoundingClientRect();
    const centeredOffset = Math.max((window.innerHeight - targetRect.height) / 2, 0);
    const targetTop = targetRect.top + window.scrollY - centeredOffset - 52;
    window.scrollTo({ top: targetTop, behavior: "smooth" });
    history.pushState(null, "", "#accesorios");
  });
});

document.querySelectorAll('.primary-button[href="#beneficios"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector("#beneficios");
    if (!target) return;
    event.preventDefault();
    const headerOffset = siteNav ? siteNav.getBoundingClientRect().height : 0;
    const targetTop = target.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.scrollTo({ top: targetTop, behavior: "smooth" });
    history.pushState(null, "", "#beneficios");
  });
});

if (detailSection) {
  if ("IntersectionObserver" in window) {
    const detailObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.25 }
    );

    detailObserver.observe(detailSection);
  } else {
    detailSection.classList.add("is-visible");
  }
}

if (amphionDetailsSection) {
  const enableAmphionDetailsHover = () => {
    window.setTimeout(() => {
      amphionDetailsSection.classList.add("is-hover-ready");
    }, 900);
  };

  if ("IntersectionObserver" in window) {
    const amphionDetailsObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          enableAmphionDetailsHover();
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.25 }
    );

    amphionDetailsObserver.observe(amphionDetailsSection);
  } else {
    amphionDetailsSection.classList.add("is-visible");
    enableAmphionDetailsHover();
  }
}

if (productsSection) {
  if ("IntersectionObserver" in window) {
    const productsObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.3 }
    );

    productsObserver.observe(productsSection);
  } else {
    productsSection.classList.add("is-visible");
  }
}

if (experienceSection) {
  if ("IntersectionObserver" in window) {
    const experienceObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.35 }
    );

    experienceObserver.observe(experienceSection);
  } else {
    experienceSection.classList.add("is-visible");
  }
}

if (footerSection) {
  if ("IntersectionObserver" in window) {
    const footerObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.25 }
    );

    footerObserver.observe(footerSection);
  } else {
    footerSection.classList.add("is-visible");
  }
}

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navMenu.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      navMenu.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

const detailBike = document.querySelector("[data-color-bike]");
const colorButtons = Array.from(document.querySelectorAll("[data-bike-src]"));
const mobileBikeQuery = window.matchMedia("(max-width: 540px)");
const detailCardsCarousel = document.querySelector(".amphion-details-cards");
const detailCards = Array.from(document.querySelectorAll(".amphion-details-cards article"));
const detailCarouselDots = Array.from(document.querySelectorAll(".amphion-details-dots-mobile span"));
const productCarousel = document.querySelector(".product-grid-new");
const productPrevButton = document.querySelector(".product-carousel-button--prev");
const productNextButton = document.querySelector(".product-carousel-button--next");

const getBikeSource = (button) => {
  if (mobileBikeQuery.matches && button.dataset.bikeSrcMobile) {
    return button.dataset.bikeSrcMobile;
  }

  return button.dataset.bikeSrc;
};

const updateDetailBike = (button) => {
  if (!detailBike || !button) return;
  const nextSource = getBikeSource(button);
  const nextVariant = button.dataset.bikeVariant || "default";
  if (detailBike.getAttribute("src") === nextSource && detailBike.dataset.bikeVariant === nextVariant) return;

  const preload = new Image();
  preload.onload = () => {
    detailBike.classList.add("is-switching");
    requestAnimationFrame(() => {
      detailBike.setAttribute("src", nextSource);
      detailBike.dataset.bikeVariant = nextVariant;
      window.setTimeout(() => {
        detailBike.classList.remove("is-switching");
      }, 120);
    });
  };
  preload.src = nextSource;
};

colorButtons.forEach((button) => {
  button.addEventListener("click", () => {
    updateDetailBike(button);
    colorButtons.forEach((item) => item.classList.toggle("active", item === button));
  });
});

updateDetailBike(colorButtons.find((button) => button.classList.contains("active")) || colorButtons[0]);

mobileBikeQuery.addEventListener("change", () => {
  updateDetailBike(colorButtons.find((button) => button.classList.contains("active")) || colorButtons[0]);
});

const updateDetailCarouselDots = () => {
  if (!detailCardsCarousel || !detailCarouselDots.length) return;
  const thirdCard = detailCardsCarousel.querySelector("article:nth-child(3)");
  const targetScroll = thirdCard ? Math.max(thirdCard.offsetLeft - 72, 1) : detailCardsCarousel.scrollWidth - detailCardsCarousel.clientWidth;
  const activeIndex = detailCardsCarousel.scrollLeft >= targetScroll / 2 ? 1 : 0;
  detailCarouselDots.forEach((dot, index) => dot.classList.toggle("active", index === activeIndex));
};

if (detailCardsCarousel && detailCarouselDots.length) {
  detailCardsCarousel.addEventListener("scroll", updateDetailCarouselDots, { passive: true });
  updateDetailCarouselDots();
}

detailCards.forEach((card) => {
  card.addEventListener("mouseenter", () => {
    card.classList.add("is-pointer-hover");
  });

  card.addEventListener("mouseleave", () => {
    card.classList.remove("is-pointer-hover");
  });

  card.addEventListener("pointerenter", (event) => {
    if (event.pointerType !== "mouse") return;
    card.classList.add("is-pointer-hover");
  });

  card.addEventListener("pointerleave", () => {
    card.classList.remove("is-pointer-hover");
  });

  card.addEventListener("pointerdown", () => {
    card.classList.remove("is-pointer-hover");
  });
});

const scrollProductCarousel = (direction) => {
  if (!productCarousel) return;
  const card = productCarousel.querySelector(".product-card-new");
  if (!card) return;
  const styles = window.getComputedStyle(productCarousel);
  const gap = parseFloat(styles.columnGap || styles.gap) || 0;
  productCarousel.scrollBy({
    left: direction * (card.getBoundingClientRect().width + gap),
    behavior: "smooth",
  });
};

if (productPrevButton) {
  productPrevButton.addEventListener("click", () => scrollProductCarousel(-1));
}

if (productNextButton) {
  productNextButton.addEventListener("click", () => scrollProductCarousel(1));
}
