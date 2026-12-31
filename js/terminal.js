import { PROJECTS } from "./projects.js?v=302d4ca11e";
import { perRepo, calendar } from "./github.js?v=302d4ca11e";

// ctx: { lang(), data(), setLang(), toggleTheme(), openProject(), horn(), celebrate(), rain(), tonight(name) }
export function createTerminal(root, ctx) {
  const out = root.querySelector("[data-out]"),
    form = root.querySelector("form"),
    input = root.querySelector("input");
  const past = [];
  let cursor = 0;
  const t = (tr, en) => (ctx.lang() === "tr" ? tr : en);

  function print(text, cls = "") {
    const line = document.createElement("div");
    if (cls) line.className = cls;
    line.textContent = text;
    out.append(line);
    return line;
  }
  function printLink(label, href) {
    const line = print(""),
      a = document.createElement("a");
    a.href = href;
    a.textContent = label;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    line.append(a);
  }
  const pad = (s, n) => String(s).padEnd(n, " ");
  const find = (name) => PROJECTS.find((p) => p.id === (name || "").toLowerCase());
  const missing = (cmd) =>
    print(
      t(`Proje adı gerekli. Örnek: ${cmd} hangieasy`, `A project name is needed. Example: ${cmd} hangieasy`),
      "err",
    );

  const commands = {
    help: () =>
      [
        ["whoami", t("kısaca ben", "about me")],
        ["ls", t("projeler", "projects")],
        ["cat <proje>", t("proje özeti", "project summary")],
        ["open <proje>", t("projeye git", "go to the project")],
        ["git log", t("son commit'ler", "latest commits")],
        ["git stats", t("commit özeti", "commit summary")],
        ["contact", t("iletişim", "contact links")],
        ["cv", t("özgeçmiş, PDF", "my CV, PDF")],
        ["theme", t("gece / gündüz", "night / day")],
        ["lang", t("switch to English", "Türkçeye geç")],
        ["vapur", t("düdük çal", "sound the ferry horn")],
        ["kutla", t("havai fişek", "fireworks")],
        ["gece <olay>", t("sis, dolunay, 42", "sis = fog, dolunay = full moon, 42")],
        ["sehir", t("şehre in", "walk the city")],
        ["yagmur", t("yağmuru aç / kapat", "rain on / off")],
        ["clear", t("ekranı temizle", "clear the screen")],
      ].forEach(([a, b]) => print(`${pad(a, 15)}${b}`)),
    whoami: () =>
      print(
        t(
          "Mustafa Onur Çakal. Doğuş Üniversitesi Yazılım Mühendisliği öğrencisi, HangiEasy'nin kurucusu, OLTVIA'nın kurucu ortağı. İstanbul.",
          "Mustafa Onur Çakal. Software Engineering student at Doğuş University, founder of HangiEasy, co-founder of OLTVIA. Istanbul.",
        ),
      ),
    ls: () =>
      PROJECTS.forEach((p) =>
        print(
          `${pad(p.id, 15)}${p.spec ? [p.spec[0][1]].flat()[ctx.lang() === "en" ? 1 : 0] || p.spec[0][1] : t(...p.state)}`,
        ),
      ),
    cat: (name) => {
      const p = find(name);
      if (!p) return missing("cat");
      print(p.name, "hi");
      print(t(...p.about));
      if (p.steps) print(p.steps.map(([f]) => t(...f)).join(p.ordered ? " > " : ", "), "dim");
    },
    open: (name) => {
      const p = find(name);
      if (!p) return missing("open");
      ctx.openProject(p.id);
    },
    git: (sub) => {
      const data = ctx.data();
      if (!data) return print(t("Commit verisi yüklenemedi.", "Commit data could not be loaded."), "err");
      if (sub === "log")
        return data.commits
          .filter((c) => c.message)
          .slice(0, 8)
          .forEach((c) => print(`${c.sha}  ${c.date.slice(0, 10)}  ${c.message}`));
      if (sub === "stats") {
        print(`${data.commits.length} commit, ${perRepo(data).length} repo`, "hi");
        const top = perRepo(data),
          max = top[0][1];
        top.forEach(([name, n]) =>
          print(`${pad(name, 28)}${pad("█".repeat(Math.max(1, Math.round((n / max) * 18))), 19)}${n}`),
        );
        return print(
          t("Son 53 hafta: ", "Last 53 weeks: ") +
            calendar(data)
              .map((w) => " ▁▂▃▄▅▆▇█"[Math.min(8, Math.ceil(w.count / 9))])
              .join(""),
          "dim",
        );
      }
      print("git log | git stats", "err");
    },
    contact: () =>
      [
        ["musonur2007@gmail.com", "mailto:musonur2007@gmail.com"],
        ["LinkedIn", "https://linkedin.com/in/onurcakal"],
        ["GitHub", "https://github.com/onurcakal0"],
        ["Instagram", "https://instagram.com/onurcakal9"],
      ].forEach((l) => printLink(...l)),
    cv: () => printLink(t("Özgeçmiş (PDF)", "CV (PDF)"), `/assets/cv-mustafa-onur-cakal-${ctx.lang()}.pdf`),
    theme: () => {
      ctx.toggleTheme();
      print("ok", "dim");
    },
    lang: () => {
      ctx.setLang(ctx.lang() === "tr" ? "en" : "tr");
      print("ok", "dim");
    },
    vapur: () => {
      ctx.horn();
      print(t("Düüüt. Martılar havalandı.", "Tooot. The gulls took off."), "dim");
    },
    kutla: () =>
      print(
        ctx.celebrate()
          ? t("Havai fişekler başladı. Yukarı çık ve bak.", "Fireworks are on. Scroll up and look.")
          : t("Gökyüzü sakin.", "The sky is quiet again."),
        "dim",
      ),
    yagmur: () =>
      print(
        ctx.rain()
          ? t("Yağmur başladı. Yukarı çık ve bak.", "It started to rain. Scroll up and look.")
          : t("Yağmur dindi.", "The rain stopped."),
        "dim",
      ),
    gece: (what) =>
      ctx.tonight(what)
        ? print(t("Gece değişti. Şehre bak.", "The night has changed. Look at the city."), "dim")
        : print("gece sis | gece dolunay | gece 42", "err"),
    sehir: () => {
      location.href = "/sehir/";
    },
    clear: () => out.replaceChildren(),
  };
  const words = [
    ...Object.keys(commands).filter((c) => c !== "git"),
    "git log",
    "git stats",
    ...PROJECTS.flatMap((p) => [`cat ${p.id}`, `open ${p.id}`]),
  ];

  function run(raw) {
    const line = raw.trim();
    if (!line) return;
    past.push(line);
    cursor = past.length;
    print(`$ ${line}`, "cmd");
    const [name, ...args] = line.split(/\s+/),
      key = name.toLowerCase();
    if (Object.hasOwn(commands, key)) commands[key](...args);
    else
      print(
        t(
          `${name}: böyle bir komut yok. "help" yazarak listeyi gör.`,
          `${name}: no such command. Type "help" to see the list.`,
        ),
        "err",
      );
    out.scrollTop = out.scrollHeight;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    run(input.value);
    input.value = "";
  });
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      cursor = Math.max(0, Math.min(past.length, cursor + (e.key === "ArrowUp" ? -1 : 1)));
      input.value = past[cursor] || "";
    } else if (e.key === "Tab" && !e.shiftKey && input.value) {
      const hit = words.find((w) => w.startsWith(input.value.toLowerCase()) && w !== input.value);
      if (hit) {
        e.preventDefault();
        input.value = hit;
      }
    }
  });
  root.addEventListener("click", (e) => {
    const chip = e.target.closest("[data-run]");
    if (chip) run(chip.dataset.run);
    else if (!e.target.closest("a") && !getSelection().toString()) input.focus({ preventScroll: true });
  });
  return { run };
}
