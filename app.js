const $ = selector => document.querySelector(selector);
const dialog = $("dialog");
const form = $("form");
let projects = [];
let editing = null;
let focused = false;
let revision = 0;

for (const option of form.elements.status.options) {
  $("#filter").append(option.cloneNode(true));
}

async function request(path = "", method = "GET", data) {
  const response = await fetch("http://127.0.0.1:5000/projects/" + path, {
    method,
    headers: data ? {"Content-Type": "application/json"} : {},
    body: JSON.stringify(data)
  });
  if (!response.ok) {
    const problem = await response.json().catch(() => ({}));
    throw new Error(problem.message || "Erro HTTP " + response.status);
  }
  if (response.status !== 204) return response.json();
}

function report(error) {
  const message = error instanceof TypeError ? "Confira se a API está ativa e tente novamente." : error.message;
  $(dialog.open ? "[role=alert]" : "#notice").textContent = message;
}

function render() {
  const term = $("#search").value.trim().toLowerCase();
  const status = $("#filter").value;
  const cards = $("#cards");
  cards.replaceChildren();
  for (const p of projects) {
    if (!p.title.toLowerCase().includes(term) || (status && status !== p.status)) continue;
    const card = $("template").content.firstElementChild.cloneNode(true);
    card.querySelector("small").textContent = p.status + " · Prioridade " + p.priority;
    card.querySelector("h2").textContent = p.title;
    card.querySelector("time").textContent = "Prazo em " + p.deadline.split("-").reverse().join("/");
    card.querySelector("button").onclick = () => openEditor(p.id).catch(report);
    card.querySelector(".delete").onclick = async () => {
      if (!confirm("Excluir " + p.title + "?")) return;
      try {
        await request(p.id, "DELETE");
        await refresh();
      } catch (error) { report(error); }
    };
    cards.append(card);
  }
  $("#notice").textContent = cards.childElementCount ? "" : "Nenhum projeto nesta seleção.";
}

async function refresh() {
  const current = ++revision;
  try {
    const [list, stats] = await Promise.all([request(focused ? "focus" : ""), request("summary")]);
    if (current !== revision) return;
    projects = list;
    for (const key of ["total", "done", "late"]) $("#" + key).textContent = stats[key];
    render();
  } catch (error) {
    if (current === revision) report(error);
  }
}

async function openEditor(id = null) {
  const item = id ? await request(id) : null;
  form.reset();
  editing = id;
  $("form h2").textContent = item ? "Editar projeto" : "Novo projeto";
  for (const key of ["title", "deadline", "priority", "status"]) {
    if (item) form.elements.namedItem(key).value = item[key];
  }
  $("[role=alert]").textContent = "";
  dialog.showModal();
}

form.onsubmit = async event => {
  event.preventDefault();
  $("#save").disabled = true;
  try {
    await request(editing || "", editing ? "PUT" : "POST", Object.fromEntries(new FormData(form)));
    dialog.close();
    await refresh();
  } catch (error) { report(error); }
  finally { $("#save").disabled = false; }
};

$("#new").onclick = () => openEditor();
$("#cancel").onclick = () => dialog.close();
$("#search").oninput = render;
$("#filter").onchange = render;
$("#reload").onclick = refresh;
$("#focus").onclick = () => {
  focused = !focused;
  $("#focus").setAttribute("aria-pressed", String(focused));
  refresh();
};
refresh();
