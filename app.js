// ============================================================
// app.js — All interaction logic and result rendering
// Depends on: data.js (must be loaded first via <script> in HTML)
// No frameworks. No imports. Vanilla JS.
// ============================================================

// ─────────────────────────────────────────────────────────
// STATE — tracks what the user has selected
// ─────────────────────────────────────────────────────────
const selections = {
  stage:  null,
  team:   null,
  budget: null,
  sector: null
};

// ─────────────────────────────────────────────────────────
// OPTION BUTTON INTERACTIONS
// ─────────────────────────────────────────────────────────
function setupOptionButtons() {
  const buttons = document.querySelectorAll(".option-btn");

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var group = btn.dataset.group;
      var val   = btn.dataset.val;

      // Deselect all buttons in this group
      document.querySelectorAll('[data-group="' + group + '"]').forEach(function (b) {
        b.classList.remove("selected");
      });

      // Select this one
      btn.classList.add("selected");
      selections[group] = val;

      updateProgressDots();
      updateGenerateButton();
    });
  });
}

// ─────────────────────────────────────────────────────────
// PROGRESS DOTS — fill as user completes each step
// ─────────────────────────────────────────────────────────
function updateProgressDots() {
  var keys = ["stage", "team", "budget", "sector"];
  keys.forEach(function (key, index) {
    var dot = document.getElementById("pd" + (index + 1));
    if (dot) {
      if (selections[key]) {
        dot.classList.add("filled");
      } else {
        dot.classList.remove("filled");
      }
    }
  });
}

// ─────────────────────────────────────────────────────────
// ENABLE/DISABLE GENERATE BUTTON
// ─────────────────────────────────────────────────────────
function updateGenerateButton() {
  var btn = document.getElementById("generateBtn");
  var allSelected = selections.stage && selections.team && selections.budget && selections.sector;
  btn.disabled = !allSelected;
}

// ─────────────────────────────────────────────────────────
// GENERATE — called when user clicks the button
// ─────────────────────────────────────────────────────────
function generateStack() {
  var key  = resolveStackKey(selections.stage, selections.team, selections.budget, selections.sector);
  var data = STACKS[key];

  if (!data) {
    console.error("No stack found for key:", key);
    return;
  }

  // Hide empty state
  document.getElementById("emptyState").style.display = "none";

  // Render and show result
  var resultContent = document.getElementById("resultContent");
  resultContent.classList.remove("visible");
  resultContent.innerHTML = buildResultHTML(data);

  // Trigger animation on next frame
  requestAnimationFrame(function () {
    resultContent.classList.add("visible");
  });

  // Scroll result panel to top
  document.getElementById("resultPanel").scrollTo({ top: 0, behavior: "smooth" });
}

// ─────────────────────────────────────────────────────────
// LABEL MAPS — human-readable labels for selections
// ─────────────────────────────────────────────────────────
var STAGE_LABELS = {
  idea:   "Pre-MVP",
  mvp:    "MVP / Seed",
  growth: "Growth / Series A",
  scale:  "Scale / Series B+"
};

var TEAM_LABELS = {
  solo:   "Solo / 1–2 engineers",
  small:  "Small team (3–8)",
  medium: "Medium team (9–25)",
  large:  "Large team (25+)"
};

var BUDGET_LABELS = {
  zero: "₹0–₹5K / mo",
  low:  "₹5K–₹25K / mo",
  mid:  "₹25K–₹1.5L / mo",
  high: "₹1.5L+ / mo"
};

var SECTOR_LABELS = {
  fintech:    "💳 Fintech",
  healthtech: "🏥 Healthtech",
  ecommerce:  "🛒 E-commerce",
  saas:       "⚙️ B2B SaaS",
  edtech:     "📚 Edtech",
  agritech:   "🌾 Agritech"
};

// ─────────────────────────────────────────────────────────
// HTML BUILDERS — each section is its own function
// ─────────────────────────────────────────────────────────

function buildComboTag() {
  return [
    SECTOR_LABELS[selections.sector],
    STAGE_LABELS[selections.stage],
    TEAM_LABELS[selections.team],
    BUDGET_LABELS[selections.budget]
  ].join(" · ");
}

function buildStartupBanner(startup) {
  return (
    '<div class="startup-banner">' +
      '<div class="banner-label">📍 Real Indian Startup Reference</div>' +
      '<div class="startup-name">' + startup.name + '</div>' +
      '<div class="startup-desc">' + startup.desc + '</div>' +
      '<div class="startup-meta">' +
        '<a href="' + startup.link + '" target="_blank" rel="noopener">→ ' + startup.link.replace("https://", "").split("/")[0] + '</a>' +
        '<span class="startup-observation">💡 ' + startup.observation + '</span>' +
      '</div>' +
    '</div>'
  );
}

function buildStackCard(item) {
  var isContrarian = item.contrarian === true;
  var cardClass    = "stack-card" + (isContrarian ? " contrarian" : "");

  var contrarianBadge = isContrarian
    ? '<div class="contrarian-badge">⚡ Contrarian Pick</div>'
    : "";

  var contrarianNote = (isContrarian && item.contrarianNote)
    ? '<div class="card-contrarian-note">📊 ' + item.contrarianNote + '</div>'
    : "";

  var costBadge = item.cost
    ? '<div class="card-cost">' + item.cost + '</div>'
    : "";

  return (
    '<div class="' + cardClass + '">' +
      contrarianBadge +
      '<div class="card-label">' + item.label + '</div>' +
      '<div class="card-tool">' + item.tool + '</div>' +
      '<div class="card-reason">' + item.reason + '</div>' +
      costBadge +
      contrarianNote +
    '</div>'
  );
}

function buildStackGrid(stack) {
  var order = ["hosting", "frontend", "backend", "database", "auth", "payments"];
  var cards = order.map(function (key) {
    return stack[key] ? buildStackCard(stack[key]) : "";
  }).join("");

  return '<div class="stack-grid">' + cards + '</div>';
}

function buildIndiaBlock(india) {
  return (
    '<div class="india-block">' +
      '<div class="india-label">🇮🇳 Mandatory India Integration</div>' +
      '<div class="india-tool">' + india.tool + '</div>' +
      '<div class="india-desc">' + india.desc + '</div>' +
      '<a class="india-link" href="' + india.link + '" target="_blank" rel="noopener">→ Official docs: ' + india.link + '</a>' +
    '</div>'
  );
}

function buildCostRow(cost) {
  return (
    '<div class="cost-row">' +
      '<div>' +
        '<div class="cost-item-name">' + cost.item + '</div>' +
        '<div class="cost-item-desc">' + cost.desc + '</div>' +
      '</div>' +
      '<div class="cost-inr">' + cost.inr + '</div>' +
    '</div>'
  );
}

function buildCostBlock(costs, totalRange) {
  var rows = costs.map(buildCostRow).join("");
  return (
    '<div class="cost-block">' +
      '<div class="cost-block-label">// Monthly infrastructure costs (INR)</div>' +
      rows +
      '<div class="cost-total">' +
        '<span>Estimated Total Range</span>' +
        '<span class="cost-total-inr">' + totalRange + '</span>' +
      '</div>' +
    '</div>'
  );
}

function buildRedflagBlock(redflag) {
  return (
    '<div class="redflag-block">' +
      '<div class="redflag-label">⚠ Critical Risk for This Combination</div>' +
      '<div class="redflag-title">' + redflag.title + '</div>' +
      '<div class="redflag-desc">' + redflag.desc + '</div>' +
    '</div>'
  );
}

function buildSourceItem(source, index) {
  return (
    '<div class="source-item">' +
      '<span class="source-num">[' + (index + 1) + ']</span>' +
      '<span class="source-text">' +
        '<a href="' + source.url + '" target="_blank" rel="noopener">' +
          source.url.replace("https://", "").split("/")[0] +
        '</a> — ' + source.text +
      '</span>' +
    '</div>'
  );
}

function buildSourcesBlock(sources) {
  var items = sources.map(buildSourceItem).join("");
  return (
    '<div class="sources-block">' +
      '<div class="sources-label">Research Sources</div>' +
      items +
    '</div>'
  );
}

function buildSectionHeading(label) {
  return '<div class="section-heading">' + label + '</div>';
}

// ─────────────────────────────────────────────────────────
// MAIN RENDER FUNCTION — assembles all sections
// ─────────────────────────────────────────────────────────
function buildResultHTML(data) {
  return (
    // Header
    '<div class="result-header">' +
      '<div class="combo-tag">' + buildComboTag() + '</div>' +
      '<div class="result-title">' + data.title + '</div>' +
      '<div class="result-subtitle">' + data.subtitle + '</div>' +
    '</div>' +

    // Real startup reference
    buildStartupBanner(data.realStartup) +

    // Stack recommendations
    buildSectionHeading("Recommended Stack") +
    buildStackGrid(data.stack) +

    // India-specific integration
    buildSectionHeading("India-Specific Integration") +
    buildIndiaBlock(data.india) +

    // Cost breakdown
    buildSectionHeading("Cost Breakdown (INR / mo)") +
    buildCostBlock(data.costs, data.totalRange) +

    // Red flag
    buildSectionHeading("Red Flag / Critical Constraint") +
    buildRedflagBlock(data.redflag) +

    // Sources
    buildSourcesBlock(data.sources)
  );
}

// ─────────────────────────────────────────────────────────
// INIT — wire up the generate button and option buttons
// ─────────────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", function () {
  setupOptionButtons();

  document.getElementById("generateBtn").addEventListener("click", generateStack);
});
