export function setupBooking(root, update, status) {
  let step = 1;
  const hired = () => mode.value === "skippered";
  const modal = document.querySelector("[data-service-modal]");
  const form = modal.querySelector("form[data-yacht-booking]");
  const el = (name) => form.elements.namedItem(name);
  const grid = form.querySelector(".form-grid");
  const mode = el("charter_format"),
    adults = el("adults"),
    kids = el("children");
  const start = el("requested_start"),
    end = el("requested_end");
  const title = form.querySelector("[data-modal-title]");
  const card = modal.querySelector(".service-modal__card");
  modal.classList.add("zeus-request");

  const context = {};
  for (const name of [
    "selected_extras",
    "estimated_extras",
    "mandatory_extras",
    "estimated_total",
    "hold_fee",
    "booking_advance",
    "booking_balance",
    "balance_due",
    "refundable_deposit",
    "currency",
    "yacht_id",
    "yacht_name",
    "base",
    "final_price",
    "offer_id",
  ]) {
    const input = el(name) || document.createElement("input");
    input.type = "hidden";
    input.name = name;
    input.dataset.context = "";
    if (!input.parentNode) form.append(input);
    context[name] = input;
  }
  const next = document.createElement("button"),
    back = document.createElement("button");
  next.type = back.type = "button";
  next.className = "zd-next";
  back.className = "zd-back";
  back.textContent = "← Назад";
  grid.append(back, next);
  const fields = [
    "requested_start",
    "requested_end",
    "requested_base",
    "budget_eur",
    "adults",
    "children",
    "charter_format",
    "skipper_qualification",
    "name",
    "phone",
    "email",
    "message",
  ];
  const labels = Object.fromEntries(
    fields.map((k) => [k, el(k).closest("label")]),
  );
  start.type = end.type = "hidden";
  const action = form.querySelector(".form-action"),
    consent = form.querySelector(".form-consent");
  const heading = form.querySelector(".eyebrow");
  const parts = root
    .querySelector("[data-charter-steps]")
    .content.cloneNode(true);
  const part = (k) => parts.querySelector("[data-" + k + "]");
  const progress = part("progress"),
    doc = part("document"),
    review = part("review"),
    note = part("step-note");
  const level = part("level"),
    file = part("license"),
    clear = part("clear"),
    permission = part("permission");
  const overview = part("overview"),
    deposit = part("deposit");
  const local = ["localhost", "127.0.0.1"].includes(location.hostname);
  // File transfer requires both the dedicated worker and Studio intake.
  const staged = import.meta.env.PUBLIC_CHARTER_STAGED_INTAKE === "1";
  if (!staged && !local) file.closest("label").remove();
  const bookingId = crypto.randomUUID();
  const endpoint = "https://forms.navi.training/api/public/charter";
  let saving = false;
  title.tabIndex = -1;
  title.before(progress);
  labels.skipper_qualification.after(doc);
  consent.before(review);
  back.before(note);
  labels.message.querySelector("span").textContent =
    "Особые пожелания · необязательно";
  el("message").placeholder =
    "Например, время прилёта, детские жилеты или помощь с трансфером";
  el("message").maxLength = 3000;
  file.onchange = () => {
    const f = file.files[0];
    doc.querySelector("[data-filename]").textContent = f
      ? f.name
      : "Выбрать файл";
    file.setCustomValidity(
      !f
        ? ""
        : f.size > 5 * 1024 * 1024 || !f.size
          ? "Выберите непустой файл до 5 МБ"
          : !["image/jpeg", "image/png", "application/pdf"].includes(f.type)
            ? "Выберите PDF, JPG или PNG"
            : "",
    );
    permission.checked = false;
    permission.closest("label").hidden = clear.hidden = !f;
    permission.required = !!f;
    file.reportValidity();
  };
  clear.onclick = () => {
    file.value = "";
    file.onchange();
  };
  function showStep(number, focus = true) {
    if (!form.contains(grid)) return;
    step = number;
    heading.textContent = el("yacht_name").value + " · Шаг " + step + " из 4";
    [...progress.children].forEach((bar, i) =>
      bar.classList.toggle("done", i < step),
    );
    title.textContent = [
      "Ваши контакты",
      hired() ? "Гости" : "Гости и шкипер",
      "Особые пожелания",
      "Условия и заявка",
    ][step - 1];
    const visible = [
      ["name", "phone", "email"],
      ["adults", "children"],
      ["message"],
      [],
    ][step - 1];
    for (const key of fields) labels[key].hidden = !visible.includes(key);
    doc.hidden = step !== 2 || hired();
    level.disabled = file.disabled = permission.disabled = hired();
    review.hidden = action.hidden = step !== 4;
    consent.hidden = step !== 1;
    next.hidden = step === 4;
    back.hidden = step === 1;
    next.textContent =
      [staged ? "Сохранить и продолжить →" : "Далее · Гости →", "Далее · Пожелания →", "Проверить заявку →"][
        step - 1
      ] || "";
    note.textContent =
      step === 1
        ? local
          ? "Предпросмотр. Контакты и файлы останутся в браузере."
          : staged ? "Сохраним контакты, чтобы связаться с вами по этой заявке." : "Отправим заявку на последнем шаге."
        : "";
    if (focus) {
      card.scrollTop = 0;
      title.focus({ preventScroll: true });
    }
  }

  async function sendStage(stage, payload) {
    if (local) return;
    const body = new FormData();
    body.append(
      "payload",
      JSON.stringify({
        ...payload,
        submissionId: bookingId,
        stage,
        licenceConsent: !hired() && permission.checked,
      }),
    );
    if (stage === "complete" && !hired() && file.files[0] && permission.checked)
      body.append("licence", file.files[0]);
    const response = await fetch(endpoint, {
      method: "POST",
      body,
      signal: AbortSignal.timeout(30000),
    });
    if (!response.ok || !(await response.json()).ok) throw Error("charter");
  }
  form.charterSubmit = async (payload) => {
    if (staged) await sendStage("complete", payload);
    else if (!local) {
      const result = await fetch("https://forms.navi.training/api/public/leads", {
        method:"POST", headers:{"Content-Type":"application/json"},
        signal:AbortSignal.timeout(20000), body:JSON.stringify(payload)
      });
      if (!result.ok || !(await result.json()).ok) throw Error("charter");
    }
    return local
      ? "Предпросмотр завершён. Заявка и файл не отправлены. Оплата не проводилась."
      : "Заявка получена. После проверки пришлём ссылку на оплату.";
  };
  const go = (n) => {
    showStep(n);
    update();
  };
  next.onclick = async () => {
    if (saving || next.disabled) return;
    if (step === 1) {
      if (
        ![el("name"), el("phone"), el("email"), el("consent")].every((e) =>
          e.reportValidity(),
        )
      )
        return;
      if (!staged) return go(2);
      saving = next.disabled = true;
      note.textContent = "Сохраняем контакты…";
      try {
        await sendStage("contact", {
          kind: "contact",
          firstName: el("name").value,
          phone: el("phone").value,
          email: el("email").value,
          service: form.dataset.service,
          company: el("company").value,
          consent: el("consent").checked,
          locale: "ru",
          sourceUrl: location.origin + location.pathname,
          context: {
            yacht_id: el("yacht_id").value,
            yacht_name: el("yacht_name").value,
            requested_start: start.value,
            requested_end: end.value,
            requested_base: el("requested_base").value,
            charter_format: mode.value,
            booking_action: el("booking_action").value,
            adults: adults.value,
            children: kids.value || "0",
            currency: "EUR",
            final_price: context.final_price.value,
            hold_fee: context.hold_fee.value,
          },
        });
      } catch {
        note.textContent =
          "Не удалось сохранить контакты. Проверьте соединение и повторите.";
        return;
      } finally {
        saving = next.disabled = false;
      }
    }
    if (
      step === 2 &&
      ![adults, kids, level, file, permission].every((e) => e.reportValidity())
    )
      return;
    if (step < 4) go(step + 1);
  };
  back.onclick = () => go(Math.max(1, step - 1));
  form.addEventListener("formdata", (e) => {
    if (hired()) e.formData.set("skipper_qualification", "");
  });
  form.addEventListener("keydown", (e) => {
    if (step < 4 && e.key === "Enter" && e.target.tagName === "INPUT") {
      e.preventDefault();
      next.click();
    }
  });
  form.addEventListener(
    "submit",
    (e) => {
      update();
      if (step !== 4 || status()!=="priced") {
        e.preventDefault();
        e.stopImmediatePropagation();
      }
    },
    true,
  );
  for (const input of [adults, kids]) input.addEventListener("input", update);
  mode.addEventListener("change", update);
  document.querySelectorAll("[data-open-service-form]").forEach((b) =>
    b.addEventListener("click", () => {
      if (form.contains(grid)) go(1);
    }),
  );
  return {
    modal,
    form,
    el,
    grid,
    mode,
    adults,
    kids,
    start,
    end,
    context,
    labels,
    level,
    file,
    review,
    overview,
    deposit,
    next,
    local,
    showStep,
    get step() {
      return step;
    },
    get saving() {
      return saving;
    },
  };
}
