const article = document.querySelector(".doc-article");
const desktopReading = window.matchMedia("(min-width: 56rem) and (min-height: 28rem)");
const scrollThreshold = 32;

let scrollReference = article.scrollTop;
let articleHeight = article.clientHeight;

article.addEventListener("scroll", () => {
  if (!desktopReading.matches) return;

  const scrollPosition = Math.max(0, article.scrollTop);
  const height = article.clientHeight;

  // Growing the article can move its scroll position near the bottom.
  if (height !== articleHeight) {
    articleHeight = height;
    scrollReference = scrollPosition;
    return;
  }

  if (scrollPosition <= 8 || scrollPosition <= scrollReference - scrollThreshold) {
    document.body.classList.remove("bars-hidden");
    scrollReference = scrollPosition;
  } else if (scrollPosition >= scrollReference + scrollThreshold) {
    document.body.classList.add("bars-hidden");
    scrollReference = scrollPosition;
  }
}, { passive: true });

desktopReading.addEventListener("change", () => {
  document.body.classList.remove("bars-hidden");
  scrollReference = article.scrollTop;
  articleHeight = article.clientHeight;
});
