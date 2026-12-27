export async function openProposal() {
  const token = location.hash.slice(1);
  const el = (k) => document.querySelector("[data-" + k + "]");
  const request = async (action, options = []) => {
    const res = await fetch("/api/charter-choice", {
      method: "POST",
      referrerPolicy: "no-referrer",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token,
      },
      body: JSON.stringify({ action, options }),
    });
    if (!res.ok) throw Error();
    return res.json();
  };
  const line = (parent, name, value, check) => {
    const row = document.createElement(check ? "label" : "div");
    row.className = "charge";
    if (check) row.append(check);
    const price = document.createElement("strong");
    price.textContent = value;
    row.append(name, price);
    parent.append(row);
  };
  const output = (data) => {
    for (const [k, rows] of [
      ["totals", data.totals],
      ["pay", data.pay],
    ]) {
      el(k).replaceChildren();
      for (const [name, value] of rows) line(el(k), name, value);
    }
  };
  try {
    const data = await request("read");
    el("state").hidden = true;
    el("details").hidden = false;
    for (const k of ["client", "title", "dates", "description", "package"])
      el(k).textContent = data[k];
    el("photo").src = data.image;
    el("photo").alt = data.title;
    output(data);
    let pending = false;
    const update = async (action) => {
      if (pending) return;
      pending = true;
      const inputs = [...el("extras").querySelectorAll("input")];
      const options = inputs
        .filter((x) => x.checked)
        .map((x) => Number(x.value));
      inputs.forEach((x) => (x.disabled = true));
      el("check").disabled = true;
      try {
        const updated = await request(action, options);
        output(updated);
        el("reply").textContent = updated.message || "";
        if (updated.done) return;
        el("check").disabled = false;
      } catch {
        el("reply").textContent =
          "Не удалось обновить расчёт. Откройте ссылку из письма ещё раз.";
      } finally {
        pending = false;
      }
      inputs.forEach((x) => (x.disabled = false));
    };
    data.extras.forEach(([name, price], index) => {
      const check = document.createElement("input");
      check.type = "checkbox";
      check.value = index;
      check.checked = data.options.includes(index);
      check.onchange = () => update("quote");
      line(el("extras"), name, price, check);
    });
    if (!data.extras.length)
      el("extras").textContent = "Варианты услуг и стоимость уточнит оператор.";
    el("check").onclick = () => update("request");
    if (data.done) {
      el("check").disabled = true;
      el("reply").textContent = data.message;
      el("extras")
        .querySelectorAll("input")
        .forEach((x, i) => {
          x.checked = data.options.includes(i);
          x.disabled = true;
        });
    }
  } catch {
    el("state").textContent =
      "Ссылка недействительна или срок предложения истёк. Запросите обновлённый расчёт.";
  }
}
