let btn = document.querySelector("button");
let clickSound = document.querySelector("#clickSound");
let shareBtn = document.querySelector("#shareBtn");

btn.addEventListener("click", async () => {
  clickSound.currentTime = 0;
  clickSound.play();

  let fact = await getFacts();
  let p = document.querySelector("#result");
  p.innerText = fact;

  // Show share button after fact appears
  shareBtn.style.display = "inline-block";
});

// Share button logic
shareBtn.addEventListener("click", () => {
  clickSound.currentTime = 0;
  clickSound.play();

  const fact = document.querySelector("#result").innerText;
  const shareText = `${fact}\n\n🐱 For more facts: https://random-cat-facts.apoorvdarshan.com`;

  if (navigator.share) {
    navigator
      .share({
        title: "Cat Fact",
        text: shareText,
        // 🚫 do NOT include the url field here — it overrides text on mobile!
      })
      .catch((err) => console.log("Sharing failed:", err));
  } else {
    const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
      shareText
    )}`;
    window.open(twitterUrl, "_blank");
  }
});

let url = "https://catfact.ninja/fact";

async function getFacts() {
  try {
    let res = await axios.get(url);
    return res.data.fact;
  } catch (e) {
    return "No fact found";
  }
}

// Add click sound to social media icons
document.querySelectorAll(".social-click").forEach((link) => {
  link.addEventListener("click", () => {
    clickSound.currentTime = 0;
    clickSound.play();
  });
});

// Public visitor count from visits.apoorvdarshan.com, shown under the footer
// credit. Runs only on the deployed site and counts this browser at most once
// a day (UTC); if the count can't be loaded, nothing is shown.
const VISITS_URL = "https://visits.apoorvdarshan.com/v1/random-cat-facts";
const VISIT_DAY_KEY = "visit-day";

function loadVisits(onCount) {
  if (
    location.protocol !== "https:" ||
    /^(localhost|127\.|\[::1\])/.test(location.hostname)
  ) {
    return;
  }
  const today = new Date().toISOString().slice(0, 10);
  let counted;
  try {
    counted = localStorage.getItem(VISIT_DAY_KEY) === today;
  } catch (e) {
    // Storage blocked: only read the count, so this browser can't inflate it.
    counted = true;
  }
  fetch(VISITS_URL, {
    method: counted ? "GET" : "POST",
    headers: { Accept: "application/json" },
  })
    .then((response) => (response.ok ? response.json() : null))
    .then((data) => {
      if (!data || !Number.isFinite(data.visits) || data.visits <= 0) return;
      try {
        localStorage.setItem(VISIT_DAY_KEY, today);
      } catch (e) {
        // Storage blocked: still show the count.
      }
      onCount(data.visits);
    })
    .catch(() => {});
}

function formatVisits(n) {
  return (
    new Intl.NumberFormat("en-US").format(n) +
    (n === 1 ? " visitor" : " visitors")
  );
}

loadVisits((visits) => {
  let visitCount = document.querySelector("#visitCount");
  if (!visitCount) return;
  visitCount.textContent = formatVisits(visits);
  visitCount.hidden = false;
});
