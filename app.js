(() => {
  "use strict";

  const main = document.querySelector("#main");
  const profilePicker = document.querySelector("#profile");
  const { order, short, schedule, resources, cards } = window.course;
  const content = [window.rules, window.airspaceWeather, window.operations].filter(Boolean);
  const lessons = new Map(content.flatMap(group => group.lessons).map(lesson => [lesson.id, lesson]));
  const bank = content.flatMap(group => group.questions).map((question, index) => ({ ...question, id: `q${index + 1}` }));
  const byId = new Map(bank.map(question => [question.id, question]));
  const topicBank = topic => bank.filter(question => question.topic === topic);
  const figures = bank.filter(question => question.figure);
  const storageKey = "part107-flight-school-v1";
  const blankProfile = () => ({ completed: [], history: [], attempt: null, last: null });

  function loadData() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey));
      return {
        active: saved?.active === "two" ? "two" : "one",
        one: { ...blankProfile(), ...saved?.one },
        two: { ...blankProfile(), ...saved?.two },
      };
    } catch {
      return { active: "one", one: blankProfile(), two: blankProfile() };
    }
  }

  const data = loadData();
  let storageAvailable = true;
  const profile = () => data[data.active];
  const letters = ["A", "B", "C"];
  profilePicker.value = data.active;

  function save() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(data));
    } catch {
      storageAvailable = false;
    }
  }

  const html = value => String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[char]);
  const outbound = (label, url) => `<a href="${html(url)}" target="_blank" rel="noopener noreferrer">${html(label)}</a>`;
  const sourceLinks = sources => `<ul class="side-list">${sources.map(({ label, url }) => `<li>${outbound(label, url)}</li>`).join("")}</ul>`;
  const pageHeading = (label, title, description) => `<header class="page-heading"><p class="eyebrow">${label}</p><h1>${title}</h1><p class="lede">${description}</p></header>`;
  const dateOf = timestamp => new Date(timestamp).toLocaleDateString(undefined, { month: "short", day: "numeric" });
  const scoreOf = result => Math.round(result.correct / result.entries.length * 100);

  function shuffle(items, random = Math.random) {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function mockQuestions(slot) {
    const partition = (questions, count) => questions.slice(slot * count, (slot + 1) * count);
    const chartItems = topicBank("airspace").filter(question => question.figure);
    const plainAirspace = topicBank("airspace").filter(question => !question.figure);
    const chartCount = Math.min(4, Math.floor(chartItems.length / 2));
    const airspaceItems = [...partition(chartItems, chartCount), ...partition(plainAirspace, 13 - chartCount)];
    const operations = ["airport", "planning", "emergencies"].flatMap(topic => {
      const questions = topicBank(topic);
      return questions.filter((_, index) => index % 2 === slot);
    });
    const regulationItems = [
      ...topicBank("rules").slice(slot ? 19 : 0, slot ? 39 : 19),
      ...topicBank("night-people").slice(slot ? 9 : 0, slot ? 17 : 9),
    ];
    const selections = [
      ...regulationItems, ...airspaceItems, ...partition(topicBank("weather"), 3),
      ...partition(topicBank("performance"), 2), ...operations.slice(0, 14),
    ];
    return selections;
  }

  const mockSets = { A: mockQuestions(0), B: mockQuestions(1) };

  function lessonRows() {
    return `<ol class="study-list">${order.filter(id => lessons.has(id)).map(id => {
      const lesson = lessons.get(id);
      const complete = profile().completed.includes(id);
      const number = String(order.indexOf(id) + 1).padStart(2, "0");
      return `<li><a href="#learn/${id}"><span class="module-number" aria-hidden="true">${number}</span><span><strong>${html(short[id])}</strong><small>${html(lesson.summary)}</small></span>${complete ? '<span class="done">Done</span>' : ""}</a></li>`;
    }).join("")}</ol>`;
  }

  function home() {
    const current = profile();
    const next = order.find(id => !current.completed.includes(id));
    const template = document.querySelector("#cover-template");
    main.append(template.content.cloneNode(true));
    const continueLink = main.querySelector(".continue");
    continueLink.href = next ? `#learn/${next}` : "#practice";
    if (current.completed.length) continueLink.textContent = next ? "Continue studying" : "Open practice";
    const best = current.history.filter(result => result.mode === "mock").map(scoreOf);
    main.insertAdjacentHTML("beforeend", `
      <div class="exam-strip" aria-label="UAG exam at a glance">
        <div><strong>60</strong><span>scored questions</span></div><div><strong>120 min</strong><span>testing time</span></div><div><strong>70%</strong><span>passing score</span></div><a href="#reference">Exam details and checklist</a>
      </div>
      <div class="columns">
        <section class="panel"><p class="eyebrow">LESSONS</p><h2>Study curriculum</h2>${lessonRows()}</section>
        <aside>
          <section class="panel"><div class="progress-heading"><h2>Your progress</h2><span class="mono">${current.completed.length}/${order.length}</span></div>
            <progress value="${current.completed.length}" max="${order.length}" aria-label="Lessons completed"></progress>
            <p>${best.length ? `Best mock exam score <strong>${Math.max(...best)}%</strong>.` : "Your mock exam scores will appear here."}</p>
            <small>${storageAvailable ? "Choose Pilot 1 or Pilot 2 to track progress separately in this browser." : "Browser storage is unavailable. Progress lasts for this visit."}</small></section>
          <section class="panel"><h2>Two-week study plan</h2><p class="muted">Set aside about 25–40 minutes per study day and two hours per mock. Compare your reasoning after you each answer.</p>
            <ol class="study-plan">${schedule.map(([day, title, activity, url]) => `<li><strong>${day}</strong><a href="${url}">${title}</a><div>${activity}</div></li>`).join("")}</ol></section>
        </aside>
      </div>`);
  }

  function learn(id) {
    const lesson = lessons.get(id);
    if (!lesson) {
      main.innerHTML = `${pageHeading("STUDY GUIDE", "Lessons", "Work through all eight lessons in order, or jump to a topic you want to review.")}<section class="panel">${lessonRows()}</section>`;
      return;
    }
    const next = order[order.indexOf(id) + 1];
    const complete = profile().completed.includes(id);
    main.innerHTML = `
      <a class="back" href="#learn">All lessons</a>
      ${pageHeading(`LESSON ${order.indexOf(id) + 1} OF ${order.length}`, html(lesson.title), html(lesson.summary))}
      <div class="lesson-layout">
        <article class="lesson"><h2>What to remember</h2><ul class="takeaways">${lesson.takeaways.map(item => `<li>${html(item)}</li>`).join("")}</ul>
          ${lesson.sections.map(({ title, body }, index) => `<section class="lesson-section" id="lesson-section-${index}"><h2>${html(title)}</h2>${body}</section>`).join("")}
          <div class="actions lesson-end"><button class="button primary" data-action="complete" data-id="${id}" aria-pressed="${complete}">${complete ? "Completed · undo" : "Mark complete"}</button><button class="button dark" data-action="drill" data-id="${id}">Practice this topic</button><a class="button outline" href="${next ? `#learn/${next}` : "#practice"}">${next ? "Next lesson" : "Open practice tests"}</a></div>
        </article>
        <aside class="sidebar"><section class="panel"><details${matchMedia("(min-width: 781px)").matches ? " open" : ""}><summary>In this lesson</summary><ul class="side-list">${lesson.sections.map(({ title }, index) => `<li><button class="section-link" data-action="section" data-index="${index}">${html(title)}</button></li>`).join("")}</ul></details></section>
        <section class="panel"><details${matchMedia("(min-width: 781px)").matches ? " open" : ""}><summary>Sources</summary>${sourceLinks(lesson.sources)}</details></section></aside>
      </div>`;
    for (const table of main.querySelectorAll(".lesson-section table")) {
      if (table.parentElement.classList.contains("table-wrap")) continue;
      const wrapper = document.createElement("div");
      wrapper.className = "table-wrap";
      table.before(wrapper);
      wrapper.append(table);
    }
  }

  function practice() {
    const current = profile();
    const attempt = current.attempt;
    main.innerHTML = `
      ${pageHeading("EXAM PREP", "Practice tests", "Use short drills to learn, then take two timed mock exams to see what you can recall on your own.")}
      ${attempt ? `<div class="callout"><p><strong>${html(attempt.title)}</strong> · ${Object.keys(attempt.answers).length} of ${attempt.items.length} answered</p><div class="actions"><a href="#quiz" class="button dark">Resume practice</a><button class="button outline" data-action="discard">Discard attempt</button></div></div>` : ""}
      <div class="test-grid">${["A", "B"].map((letter, index) => `<section class="test-card"><p class="eyebrow">60 QUESTIONS · 120 MINUTES</p><h2>Mock exam ${letter}</h2><p>${index ? "Take a fresh set after reviewing your weak topics. See when you’ve reached the practice passing score." : "Get a baseline under timed conditions. Flag uncertain answers for a second pass before submitting."}</p><button class="button primary" data-action="mock" data-id="${letter}"${mockSets[letter].length < 60 ? " disabled" : ""}>Start mock ${letter}</button></section>`).join("")}</div>
      <div class="columns">
        <section class="panel"><h2>Topic drills</h2><p>Check each answer for immediate feedback, then read the explanation. The longer topic banks rotate through up to 12 questions per drill.</p>
          <div class="actions"><button class="button dark" data-action="drill" data-id="mixed">Mixed warm-up</button>${figures.length ? `<button class="button outline" data-action="drill" data-id="charts">Chart figures</button>` : ""}</div>
          <div class="drill-list">${order.filter(id => topicBank(id).length).map(id => `<button data-action="drill" data-id="${id}"><span>${html(short[id])}</span><small>${topicBank(id).length} in bank</small></button>`).join("")}</div>
        </section>
        <section class="panel"><h2>Attempt history</h2>${current.history.length ? `<ul class="resource-list">${current.history.map(result => `<li><a href="#results/${result.id}"><strong>${html(result.title)}</strong></a><small>${dateOf(result.finished)} · ${result.correct}/${result.entries.length} correct (${scoreOf(result)}%)</small></li>`).join("")}</ul>` : '<p class="muted">Completed tests and drills will appear here.</p>'}</section>
      </div>`;
  }

  function reference() {
    const bulletin = resources[1];
    const advisories = "https://www.faa.gov/training_testing/testing/November_2026_Special_Edition_ATCA.pdf#page=6";
    main.innerHTML = `
      ${pageHeading("EXAM DAY AND QUICK REVIEW", "Reference", "Use the official links for exam logistics and the recall cards for a quick review together.")}
      <div class="columns"><div>
        <section class="panel"><h2>Certification checklist</h2><ol>
          <li>Create an ${outbound("IACRA account", "https://iacra.faa.gov/IACRA/Default.aspx")} and record your FAA Tracking Number (FTN).</li>
          <li>At age 14 or older you can take the UAG test. Use ${outbound("PSI’s FAA portal", "https://faa.psiexams.com/")} to schedule the test at an approved center. Confirm the acceptable ID, exact name match, appointment details, and permitted materials in the ${outbound(bulletin[0], bulletin[2])}.</li>
          <li>Take the test and save the Airman Knowledge Test Report. If you need to retest after a failure, wait 14 days and use the prior report as the FAA directs.</li>
          <li>At age 16 or older, apply in IACRA using FAA Form 8710-13 and your knowledge test ID. The temporary certificate becomes available after processing and the TSA security vetting step. The FAA mails the permanent certificate.</li>
          <li>Maintain currency by completing an applicable FAA training or test within the previous 24 calendar months. The FAA offers free online recurrent training through its ${outbound("certification page", resources[0][2])}.</li>
        </ol><p>If you already hold a qualifying non-student Part 61 pilot certificate and have a current flight review, the FAA offers an initial online course and a separate application path.</p></section>
        <section class="panel"><h2>What to expect on test day</h2><p>The UAG exam has 60 scored items and 5 unscored validation items, with 120 minutes total. The passing score is 70%. Treat every item as scored. Mock A and Mock B each use a different set of 60 questions and a two-hour timer.</p>
          <div class="table-wrap"><table><thead><tr><th scope="col">Topic</th><th scope="col">Current PSI blueprint</th></tr></thead><tbody><tr><td>Regulations</td><td>48%</td></tr><tr><td>Airspace and requirements</td><td>20%</td></tr><tr><td>Weather</td><td>5%</td></tr><tr><td>Loading and performance</td><td>2%</td></tr><tr><td>Operations</td><td>25%</td></tr></tbody></table></div>
          <p>The practice exams approximate those weights and include at least two loading and performance questions per mock. Use the ACS to check topic coverage and ${outbound("PSI’s current blueprint", bulletin[2])} for weighting.</p>
          <div class="callout"><p><strong>Chart questions.</strong> UAG began including embedded chart images outside the printed testing supplement on October 26, 2026. The FAA says the supplement remains available until it announces its removal. Practice reading unfamiliar excerpts as well as the supplement figures. ${outbound("FAA November 2026 advisory", advisories)}</p></div>
        </section>
        <section class="panel"><h2>Recall cards</h2><p>Answer aloud before opening each card.</p>${cards.map(([prompt, answer]) => `<details><summary>${html(prompt)}</summary><p>${html(answer)}</p></details>`).join("")}</section>
      </div><aside class="panel"><h2>Official resources</h2><ul class="resource-list">${resources.map(([title, desc, url]) => `<li>${outbound(title, url)}<small>${html(desc)}</small></li>`).join("")}</ul></aside></div>`;
  }

  function start(questions, title, mode) {
    if (!questions.length) return;
    if (profile().attempt) {
      confirmAction("Replace this attempt?", "Your in-progress answers for this profile will be cleared.", "Replace and start", () => begin(questions, title, mode));
      return;
    }
    begin(questions, title, mode);
  }

  function begin(questions, title, mode) {
    profile().attempt = {
      title, mode, index: 0, answers: {}, checked: {}, flags: {},
      items: shuffle(questions).map(question => ({ id: question.id, choices: shuffle([0, 1, 2]) })),
      deadline: mode === "mock" ? Date.now() + 120 * 60 * 1000 : null,
    };
    save();
    navigate("#quiz");
  }

  function quiz() {
    const attempt = profile().attempt;
    if (!attempt) {
      practice();
      return;
    }
    if (attempt.deadline !== null && Date.now() >= attempt.deadline) {
      finish(true);
      return;
    }
    const { index, items, answers, checked, flags } = attempt;
    const item = items[index];
    const question = byId.get(item.id);
    const answered = Object.keys(answers).length;
    const scored = checked[item.id];
    const mock = attempt.mode === "mock";
    const selected = answers[item.id];
    const correct = selected === question.answer;
    main.innerHTML = `<section class="quiz-shell"><a class="back" href="#practice">Save and exit</a>
      <div class="quiz"><header class="quiz-head"><p class="eyebrow">${html(attempt.title)}</p>${mock ? '<span class="timer" id="timer" role="timer" aria-label="Time remaining"></span>' : ""}</header>
        <progress value="${answered}" max="${items.length}" aria-label="Questions answered"></progress>
        <p class="muted">Question ${index + 1} of ${items.length} · ${answered} answered${mock ? "" : ` · ${html(short[question.topic])}`}</p>
        <h1 class="question" id="question" tabindex="-1">${html(question.prompt)}</h1>${renderFigure(question.figure)}
        <fieldset class="answer-set" aria-labelledby="question">${item.choices.map((choice, choiceIndex) => {
          const feedback = scored && choice === question.answer ? "correct" : scored && choice === selected ? "incorrect" : "";
          return `<label class="answer ${feedback}"><input type="radio" name="answer" value="${choice}"${selected === choice ? " checked" : ""}${scored ? " disabled" : ""}><span><strong>${letters[choiceIndex]}.</strong> ${html(question.choices[choice])}${feedback === "correct" ? '<span class="sr-only"> (correct answer)</span>' : ""}</span></label>`;
        }).join("")}</fieldset>
        ${scored ? `<div class="callout${correct ? "" : " incorrect"}" role="status"><p><strong>${correct ? "Correct" : "Review this one"}</strong></p><p>${html(question.explanation)}</p><p>${outbound(question.source.label, question.source.url)}</p></div>` : ""}
        <div class="actions quiz-actions">
          ${mock || scored ? `<button data-action="previous" class="button outline"${index === 0 ? " disabled" : ""}>Previous</button><button data-action="next" class="button primary"${index === items.length - 1 ? " disabled" : ""}>Next question</button>` : `<button data-action="check" id="check-button" class="button primary"${selected === undefined ? " disabled" : ""}>Check answer</button>${index ? '<button data-action="previous" class="button outline">Previous</button>' : ""}`}
          <button data-action="flag" class="button outline" aria-pressed="${Boolean(flags[item.id])}">${flags[item.id] ? "Flagged · remove" : "Flag for review"}</button>
          <button data-action="submit" class="button dark">${mock ? "Submit exam" : "Finish drill"}</button>
        </div>
        <details class="question-nav"${mock ? " open" : ""}><summary>Question navigator</summary><p class="form-hint">Shaded numbers have answers. Orange underlines mark flagged questions.</p><div class="number-grid">${items.map(({ id }, itemIndex) => `<button data-action="jump" data-index="${itemIndex}" class="${answers[id] !== undefined ? "answered" : ""} ${flags[id] ? "flagged" : ""}" ${itemIndex === index ? 'aria-current="step"' : ""} aria-label="Question ${itemIndex + 1}, ${answers[id] !== undefined ? "answered" : "unanswered"}${flags[id] ? ", flagged" : ""}">${itemIndex + 1}</button>`).join("")}</div></details>
      </div></section>`;
    tick();
  }

  function renderFigure(figure) {
    if (!figure) return "";
    const image = figure.image ? `<button type="button" class="chart-toggle" data-action="zoom-chart" aria-label="Enlarge chart"><img src="${html(figure.image)}" class="chart-image" alt="${html(figure.alt || "Aeronautical chart for this question")}"></button>` : "";
    return `<div class="question-figure">${image}<p class="figure-note">${outbound(figure.label, figure.url)}${image ? " · Tap the image to enlarge." : ""}</p></div>`;
  }

  function finish(expired = false) {
    const current = profile();
    const attempt = current.attempt;
    if (!attempt) return;
    const entries = attempt.items.map(({ id }) => ({ id, choice: attempt.answers[id] ?? null, flag: Boolean(attempt.flags[id]) }));
    const correct = entries.filter(entry => entry.choice === byId.get(entry.id)?.answer).length;
    const finished = Date.now();
    const id = `${finished.toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
    current.history = [{ id, finished, correct, entries, title: attempt.title, mode: attempt.mode, expired }, ...current.history].slice(0, 30);
    current.attempt = null;
    save();
    navigate(`#results/${id}`);
  }

  function results(id) {
    const result = profile().history.find(item => item.id === id);
    if (!result) {
      practice();
      return;
    }
    const score = scoreOf(result);
    const topics = order.map(topic => {
      const entries = result.entries.filter(entry => byId.get(entry.id)?.topic === topic);
      const correct = entries.filter(entry => entry.choice === byId.get(entry.id).answer).length;
      return { topic, total: entries.length, correct };
    }).filter(topic => topic.total);
    const hasMisses = result.correct < result.entries.length;
    main.innerHTML = `<div class="quiz-shell"><a class="back" href="#practice">Practice tests</a>
      ${pageHeading("SCORE REPORT", html(result.title), result.expired ? "Time expired and your saved answers were scored." : "Review your answers and drill the topics you missed.")}
      <section class="panel"><h2>Result</h2><p class="result-score">${score}%</p><p>${result.correct} of ${result.entries.length} correct${result.mode === "mock" ? ` · ${result.correct * 100 >= result.entries.length * 70 ? "Practice passing score reached" : "Below the 70% practice passing score"}` : ""}</p>
      <ul class="result-items">${topics.map(({ topic, total, correct }) => `<li><strong>${html(short[topic])}</strong> · ${correct}/${total} correct · <a href="#learn/${topic}">Review lesson</a></li>`).join("")}</ul>
      <div class="actions">${hasMisses ? `<button class="button primary" data-action="missed" data-id="${id}">Retry missed questions</button>` : ""}<a class="button outline" href="#practice">All practice tests</a></div></section>
      <section class="panel"><h2>Answer review</h2><label>Show <select id="review-filter" class="filter"><option value="${hasMisses ? "missed" : "all"}">${hasMisses ? "Missed and unanswered" : "All questions"}</option><option value="flagged">Flagged</option><option value="${hasMisses ? "all" : "missed"}">${hasMisses ? "All questions" : "Missed and unanswered"}</option></select></label><ol class="result-items" id="review-items"></ol></section></div>`;
    const filter = main.querySelector("#review-filter");
    drawReview(result, filter.value);
    filter.addEventListener("change", () => drawReview(result, filter.value));
  }

  function drawReview(result, filter) {
    const review = main.querySelector("#review-items");
    review.innerHTML = result.entries.map((entry, index) => {
      const question = byId.get(entry.id);
      if (!question) return "";
      const correct = entry.choice === question.answer;
      if ((filter === "missed" && correct) || (filter === "flagged" && !entry.flag)) return "";
      return `<li><details class="review-card"><summary>${index + 1}. ${html(question.prompt)}</summary>${renderFigure(question.figure)}
        <p><strong>Your answer</strong> ${entry.choice === null ? "Unanswered" : html(question.choices[entry.choice])}</p>
        <p><strong>Correct answer</strong> ${html(question.choices[question.answer])}</p><p>${html(question.explanation)}</p><p>${outbound(question.source.label, question.source.url)}</p></details></li>`;
    }).join("") || '<li class="muted">No questions match this filter.</li>';
  }

  function confirmAction(title, message, confirmLabel, onConfirm) {
    const dialog = document.createElement("dialog");
    dialog.className = "dialog";
    dialog.setAttribute("aria-label", title);
    dialog.innerHTML = `<form method="dialog"><h2>${html(title)}</h2><p>${html(message)}</p><div class="actions"><button class="button outline" value="cancel" autofocus>Cancel</button><button class="button primary" value="confirm">${html(confirmLabel)}</button></div></form>`;
    dialog.addEventListener("close", () => {
      dialog.remove();
      if (dialog.returnValue === "confirm") onConfirm();
    }, { once: true });
    document.body.append(dialog);
    dialog.showModal();
  }

  function enlargeChart(button) {
    const dialog = document.createElement("dialog");
    dialog.className = "dialog chart-dialog";
    dialog.setAttribute("aria-label", "Enlarged chart");
    dialog.innerHTML = '<form method="dialog" class="actions"><button class="button outline" autofocus>Close chart</button><button class="button dark" type="button" aria-pressed="false">Zoom in</button></form><div class="chart-scroll" tabindex="0" aria-label="Chart image"></div>';
    const viewport = dialog.querySelector(".chart-scroll");
    viewport.append(button.querySelector("img").cloneNode());
    const zoom = dialog.querySelector('button[type="button"]');
    zoom.addEventListener("click", () => {
      const enlarged = viewport.classList.toggle("enlarged");
      zoom.setAttribute("aria-pressed", String(enlarged));
      zoom.textContent = enlarged ? "Zoom out" : "Zoom in";
    });
    dialog.addEventListener("close", () => dialog.remove(), { once: true });
    document.body.append(dialog);
    dialog.showModal();
  }

  function navigate(hash) {
    if (location.hash === hash) render(true);
    else location.hash = hash;
  }

  function moveQuestion(index) {
    profile().attempt.index = index;
    save();
    quiz();
    window.scrollTo(0, 0);
    main.querySelector("#question")?.focus({ preventScroll: true });
  }

  function tick() {
    const timer = main.querySelector("#timer");
    const attempt = profile().attempt;
    if (!timer || !attempt?.deadline) return;
    const remaining = Math.ceil((attempt.deadline - Date.now()) / 1000);
    if (remaining <= 0) {
      document.querySelector("dialog.dialog[open]")?.close();
      finish(true);
      return;
    }
    timer.textContent = [Math.floor(remaining / 3600), Math.floor((remaining % 3600) / 60), remaining % 60].map(value => String(value).padStart(2, "0")).join(":");
  }

  function render(reset = false) {
    const [route, id] = (location.hash.slice(1) || "home").split("/");
    if (route === "main") return;
    const activeTab = ["quiz", "results"].includes(route) ? "practice" : route;
    for (const item of document.querySelectorAll("[data-tab]")) {
      if (item.dataset.tab === activeTab) item.setAttribute("aria-current", "page");
      else item.removeAttribute("aria-current");
    }
    main.replaceChildren();
    switch (route) {
      case "learn": learn(id); break;
      case "practice": practice(); break;
      case "quiz": quiz(); break;
      case "results": results(id); break;
      case "reference": reference(); break;
      default: home();
    }
    if (reset) {
      window.scrollTo(0, 0);
      main.focus({ preventScroll: true });
    }
  }

  profilePicker.addEventListener("change", () => {
    data.active = profilePicker.value;
    save();
    if (/^#(quiz|results)/.test(location.hash)) navigate("#practice");
    else render();
  });

  main.addEventListener("change", event => {
    if (event.target.name !== "answer") return;
    const attempt = profile().attempt;
    attempt.answers[attempt.items[attempt.index].id] = Number(event.target.value);
    const check = main.querySelector("#check-button");
    if (check) check.disabled = false;
    const details = main.querySelector(".question-nav");
    const selected = details?.querySelector(`[data-index="${attempt.index}"]`);
    selected?.classList.add("answered");
    if (selected) selected.setAttribute("aria-label", selected.getAttribute("aria-label").replace("unanswered", "answered"));
    const answered = Object.keys(attempt.answers).length;
    main.querySelector("progress").value = answered;
    const metadata = main.querySelector(".quiz .muted");
    metadata.textContent = metadata.textContent.replace(/\d+ answered/, `${answered} answered`);
    save();
  });

  main.addEventListener("click", event => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;
    const { action, id, index } = button.dataset;
    const current = profile();
    const attempt = current.attempt;
    const questionId = attempt?.items[attempt.index].id;
    switch (action) {
      case "complete": {
        const complete = !current.completed.includes(id);
        current.completed = complete ? [...current.completed, id] : current.completed.filter(topic => topic !== id);
        save();
        button.setAttribute("aria-pressed", String(complete));
        button.textContent = complete ? "Completed · undo" : "Mark complete";
        break;
      }
      case "section": {
        const section = document.getElementById(`lesson-section-${index}`);
        section.setAttribute("tabindex", "-1");
        section.focus({ preventScroll: true });
        section.scrollIntoView();
        break;
      }
      case "zoom-chart": enlargeChart(button); break;
      case "mock": start(mockSets[id], `Mock exam ${id}`, "mock"); break;
      case "drill": {
        const selected = id === "mixed" ? order.map(topic => shuffle(topicBank(topic))[0]).filter(Boolean) : id === "charts" ? figures : topicBank(id);
        const title = id === "mixed" ? "Mixed warm-up" : id === "charts" ? "Chart figure drill" : `${short[id]} drill`;
        start(shuffle(selected).slice(0, 12), title, "drill");
        break;
      }
      case "missed": {
        const result = current.history.find(item => item.id === id);
        const missed = result.entries.map(entry => byId.get(entry.id)).filter((question, index) => question && question.answer !== result.entries[index].choice);
        start(missed, "Missed question review", "drill");
        break;
      }
      case "discard": confirmAction("Discard this attempt?", "Your in-progress answers will be cleared.", "Discard attempt", () => {
        current.attempt = null;
        save();
        render();
      }); break;
      case "check":
        if (attempt.answers[questionId] !== undefined) {
          attempt.checked[questionId] = true;
          save();
          quiz();
          main.querySelector(".quiz [role=status]")?.setAttribute("tabindex", "-1");
          main.querySelector(".quiz [role=status]")?.focus({ preventScroll: true });
        }
        break;
      case "flag": {
        const flagged = !attempt.flags[questionId];
        attempt.flags[questionId] = flagged;
        save();
        button.setAttribute("aria-pressed", String(flagged));
        button.textContent = flagged ? "Flagged · remove" : "Flag for review";
        const gridButton = main.querySelector(`[data-action="jump"][data-index="${attempt.index}"]`);
        gridButton.classList.toggle("flagged", flagged);
        const label = gridButton.getAttribute("aria-label").replace(/, flagged$/, "");
        gridButton.setAttribute("aria-label", flagged ? `${label}, flagged` : label);
        break;
      }
      case "previous": moveQuestion(attempt.index - 1); break;
      case "next": moveQuestion(attempt.index + 1); break;
      case "jump": moveQuestion(Number(index)); break;
      case "submit": {
        const remaining = attempt.items.length - Object.keys(attempt.answers).length;
        if (remaining) confirmAction("Finish this attempt?", `${remaining} unanswered ${remaining === 1 ? "question will" : "questions will"} count as incorrect.`, "Submit answers", () => finish());
        else finish();
        break;
      }
    }
  });

  save();
  render();
  window.addEventListener("hashchange", () => render(true));
  window.setInterval(tick, 500);
})();
