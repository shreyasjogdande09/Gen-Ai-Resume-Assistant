const resumeEl = document.getElementById("resume");
const jdEl = document.getElementById("jd");
const analyzeBtn = document.getElementById("analyzeBtn");
const recruiterBtn = document.getElementById("recruiterBtn");
const statusEl = document.getElementById("status");
const tabs = document.getElementById("tabs");
const analysisPanel = document.getElementById("analysisPanel");
const recruiterPanel = document.getElementById("recruiterPanel");

let analysisData = null;
let recruiterData = null;

function setStatus(msg) {
  statusEl.textContent = msg || "";
}

function getInputs() {
  const resume = resumeEl.value.trim();
  const jobDescription = jdEl.value.trim();
  if (!resume || !jobDescription) {
    setStatus("Paste both your resume and the job description first.");
    return null;
  }
  setStatus("");
  return { resume, jobDescription };
}

function showTab(name) {
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === name);
  });
  analysisPanel.classList.toggle("hidden", name !== "analysis");
  recruiterPanel.classList.toggle("hidden", name !== "recruiter");
}

document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => showTab(btn.dataset.tab));
});

async function callApi(endpoint, body) {
  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Request failed");
  return data;
}

function renderAnalysis(data) {
  const { ats_score, overall_fit_score, jd_summary, skill_gap, mismatch_flags, recommendations, bullet_rewrites } = data;

  analysisPanel.innerHTML = `
    <div class="score-row">
      <div class="score-block">
        <div class="score-num">${ats_score}</div>
        <div class="score-label">ATS score</div>
      </div>
      <div class="score-block">
        <div class="score-num">${overall_fit_score}</div>
        <div class="score-label">Overall fit</div>
      </div>
    </div>

    <div class="card">
      <h3>Role summary — ${jd_summary.role_title || ""}</h3>
      <div class="score-label" style="margin-bottom:6px;">Core responsibilities</div>
      <ul>${(jd_summary.core_responsibilities || []).map((r) => `<li>${escapeHtml(r)}</li>`).join("")}</ul>
    </div>

    <div class="card">
      <h3>Skill gap</h3>
      <div class="score-label" style="margin-bottom:6px;">Matched</div>
      <div class="pill-list" style="margin-bottom:12px;">
        ${(skill_gap.matched_skills || []).map((s) => `<span class="pill matched">${escapeHtml(s)}</span>`).join("")}
      </div>
      <div class="score-label" style="margin-bottom:6px;">Missing</div>
      <div class="pill-list" style="margin-bottom:12px;">
        ${(skill_gap.missing_skills || []).map((s) => `<span class="pill missing">${escapeHtml(s)}</span>`).join("")}
      </div>
      ${
        skill_gap.transferable_skills && skill_gap.transferable_skills.length
          ? `<div class="score-label" style="margin-bottom:6px;">Transferable</div>
             <ul>${skill_gap.transferable_skills.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ul>`
          : ""
      }
    </div>

    ${
      mismatch_flags && mismatch_flags.length
        ? `<div class="card">
            <h3>Mismatch flags</h3>
            <ul>${mismatch_flags.map((m) => `<li>${escapeHtml(m)}</li>`).join("")}</ul>
          </div>`
        : ""
    }

    <div class="card">
      <h3>Recommendations</h3>
      ${(recommendations || [])
        .map(
          (r) => `<div style="margin-bottom:10px;">
            <div style="font-family:Georgia,serif;">${escapeHtml(r.action)}</div>
            <div style="font-size:12px;color:var(--pencil);">${escapeHtml(r.impact)}</div>
          </div>`
        )
        .join("")}
    </div>

    <div class="card">
      <h3>Redlines</h3>
      ${(bullet_rewrites || [])
        .map(
          (b) => `<div style="margin-bottom:14px;">
            <div class="bullet-orig">${escapeHtml(b.original)}</div>
            <div class="bullet-rev">${escapeHtml(b.revised)}</div>
          </div>`
        )
        .join("")}
    </div>
  `;
}

function renderRecruiterSim(data) {
  const { recruiter_verdict, fit_score, first_impression, strengths, concerns, likely_screen_questions, candidate_insights } = data;

  recruiterPanel.innerHTML = `
    <div class="card">
      <span class="verdict">${escapeHtml(recruiter_verdict)}</span>
      <div class="score-num" style="display:inline-block; margin-left:16px;">${fit_score}</div>
      <span class="score-label" style="margin-left:6px;">/ 100</span>
      <p style="font-family:Georgia,serif; font-size:15px; margin-top:12px;">${escapeHtml(first_impression)}</p>
    </div>

    <div class="card">
      <h3>Strengths</h3>
      <ul>${(strengths || []).map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ul>
    </div>

    <div class="card">
      <h3>Concerns</h3>
      <ul>${(concerns || []).map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ul>
    </div>

    <div class="card">
      <h3>Likely screen questions</h3>
      <ul>${(likely_screen_questions || []).map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ul>
    </div>

    <div class="card">
      <h3>Candidate insights</h3>
      <ul>${(candidate_insights || []).map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ul>
    </div>
  `;
}

function escapeHtml(str) {
  if (typeof str !== "string") return str;
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

analyzeBtn.addEventListener("click", async () => {
  const inputs = getInputs();
  if (!inputs) return;
  analyzeBtn.disabled = true;
  setStatus("Analyzing...");
  try {
    analysisData = await callApi("/api/analyze", inputs);
    renderAnalysis(analysisData);
    tabs.classList.remove("hidden");
    analysisPanel.classList.remove("hidden");
    showTab("analysis");
    setStatus("");
  } catch (e) {
    setStatus(e.message);
  } finally {
    analyzeBtn.disabled = false;
  }
});

recruiterBtn.addEventListener("click", async () => {
  const inputs = getInputs();
  if (!inputs) return;
  recruiterBtn.disabled = true;
  setStatus("Running recruiter simulation...");
  try {
    recruiterData = await callApi("/api/recruiter-simulation", inputs);
    renderRecruiterSim(recruiterData);
    tabs.classList.remove("hidden");
    showTab("recruiter");
    setStatus("");
  } catch (e) {
    setStatus(e.message);
  } finally {
    recruiterBtn.disabled = false;
  }
});
