import { mountOrder } from "./direct-order.js";

function revealQuestions() {
  const questions = [...document.querySelectorAll("[data-trip-question]")];
  if (!questions.length || !window.IntersectionObserver ||
      matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let timer;
  const observer = new IntersectionObserver(([entry]) => {
    clearTimeout(timer);
    if (!entry.isIntersecting) return;
    let index = 0;
    const reveal = () => {
      while (questions[index]?.open) index++;
      if (index >= questions.length) return observer.disconnect();
      questions[index++].open = true;
      timer = setTimeout(reveal, 550);
    };
    timer = setTimeout(reveal, 180);
  }, {rootMargin:"0px 0px -15% 0px"});
  for (const q of questions) q.addEventListener("click", () => {
    clearTimeout(timer);
    observer.disconnect();
  });
  observer.observe(questions[0].parentElement);
}

export function initProfile() {
  revealQuestions();
  const template = document.querySelector("[data-next-form]");
  if (!template) return;
  const switches = document.querySelectorAll("[data-season]");
  const panels = document.querySelectorAll("[data-season-panel]");
  function select(year) {
    for (const button of switches) button.setAttribute("aria-pressed", String(button.dataset.season===year));
    for (const panel of panels) panel.hidden = panel.dataset.seasonPanel!==year;
  }
  for (const button of switches) button.onclick=()=>select(button.dataset.season);
  const query = new URLSearchParams(location.search);
  const requested = query.get("s") || query.get("start");
  const dates = [...document.querySelectorAll("[data-next-date]")];
  if (dates.some(button=>button.dataset.nextDate===requested)) select("2028");
  let open;
  for (const button of dates) button.onclick = () => {
    if (!open) {
      const form = template.content.querySelector("form");
      for (const el of form.querySelectorAll("[id],[aria-describedby]")) {
        for (const attr of ["id","aria-describedby"]) {
          if (el.hasAttribute(attr)) el.setAttribute(attr,el.getAttribute(attr)+"-next");
        }
      }
      form.id += "-next";
      open = mountOrder([], query, () => {}, form);
    }
    open(button.dataset.nextDate,1);
  };
}
