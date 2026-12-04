document.documentElement.classList.add("js-enabled");

const wedding = {
  bride: "Risha",
  groom: "Sooraj",
  date: "2026-12-24T11:30:00+05:30",
  venue: "Municipal City Hall",
  address: "Thalassery, Kerala",
  mapLink: "https://maps.app.goo.gl/f1vQrpvfomSSjxYh6",
  brideBrother: "Hrithik Raveendran",
  durationMinutes: 30
};

const eventDate = new Date(wedding.date);
const dateOptions = { timeZone: "Asia/Kolkata", weekday: "long", day: "numeric", month: "long", year: "numeric" };
const formattedDate = new Intl.DateTimeFormat("en-IN", dateOptions).format(eventDate);
document.title = `${wedding.bride} & ${wedding.groom} — Wedding Invitation`;
document.querySelector("meta[name='description']").content = `Join us for ${wedding.bride} and ${wedding.groom}'s wedding on ${formattedDate} at ${wedding.venue}, Thalassery.`;
document.getElementById("hero-bride").textContent = wedding.bride;
document.getElementById("hero-groom").textContent = wedding.groom;
document.getElementById("hero-date").innerHTML = `${formattedDate.toUpperCase().replace(",", "")} <i>·</i> THALASSERY`;
document.getElementById("event-date").textContent = formattedDate;
document.getElementById("bride-brother").textContent = wedding.brideBrother;

const toCalendarUtc = value => value.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
const calendarStart = toCalendarUtc(eventDate);
const calendarEnd = toCalendarUtc(new Date(eventDate.getTime() + wedding.durationMinutes * 60000));
const calendarLink = new URL("https://calendar.google.com/calendar/render");
calendarLink.search = new URLSearchParams({
  action: "TEMPLATE",
  text: `Wedding of ${wedding.bride} & ${wedding.groom}`,
  dates: `${calendarStart}/${calendarEnd}`,
  details: `Muhurtham: 11:30 a.m. – 12:00 p.m.\nWith the blessings of the bride's family.`,
  location: `${wedding.venue}, ${wedding.address}`
});
document.getElementById("calendar-link").href = calendarLink;
document.getElementById("map-link").href = wedding.mapLink;

const pad = value => String(value).padStart(2, "0");
function updateCountdown() {
  let ms = Math.max(0, eventDate.getTime() - Date.now());
  const days = Math.floor(ms / 86400000); ms %= 86400000;
  const hours = Math.floor(ms / 3600000); ms %= 3600000;
  const minutes = Math.floor(ms / 60000); ms %= 60000;
  const seconds = Math.floor(ms / 1000);
  document.getElementById("days").textContent = String(days).padStart(3, "0");
  document.getElementById("hours").textContent = pad(hours);
  document.getElementById("minutes").textContent = pad(minutes);
  document.getElementById("seconds").textContent = pad(seconds);
}
updateCountdown();
window.setInterval(updateCountdown, 1000);

const toggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");
toggle.addEventListener("click", () => {
  const expanded = toggle.getAttribute("aria-expanded") === "true";
  toggle.setAttribute("aria-expanded", String(!expanded));
  toggle.setAttribute("aria-label", expanded ? "Open navigation" : "Close navigation");
  navigation.classList.toggle("open", !expanded);
});
navigation.addEventListener("click", event => {
  if (event.target.closest("a")) {
    navigation.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation");
  }
});
window.addEventListener("scroll", () => document.querySelector(".site-header").classList.toggle("scrolled", window.scrollY > 20), { passive: true });

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.13 });
  document.querySelectorAll(".reveal").forEach(element => observer.observe(element));
} else {
  document.querySelectorAll(".reveal").forEach(element => element.classList.add("in-view"));
}
