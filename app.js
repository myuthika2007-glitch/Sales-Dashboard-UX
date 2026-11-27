/* ==========================================================
   SalesPulse CRM – app.js
   1. Sample data   2. Helpers   3. Navigation   4. Pages
   5. Pipeline form   6. Reports / CSV export
   ========================================================== */

/* ---------- 1. SAMPLE DATA (edit these to change what the dashboard shows) ---------- */
const COLORS = { orange: "#FF6B35", blue: "#1A73E8", green: "#10B981", yellow: "#FACC15", gray: "#9CA3AF" };
const months = ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov"];
const revenueThisYear = [310, 340, 325, 390, 420, 468];   // ₹ thousand
const revenueLastYear = [280, 295, 300, 330, 350, 372];

const reps = [
  { name: "Ravi Kumar",  sales: 412, target: 380, deals: 52 },
  { name: "Meera Iyer",  sales: 386, target: 360, deals: 47 },
  { name: "Arjun Das",   sales: 341, target: 350, deals: 39 },
  { name: "Sara Khan",   sales: 298, target: 340, deals: 33 },
  { name: "Neha Patel",  sales: 262, target: 320, deals: 28 }
];

const products = [
  { name: "CloudSuite Pro",   units: 1240, revenue: 58.2, growth: 14.2 },
  { name: "Analytics Add-on", units: 960,  revenue: 41.7, growth: 9.8 },
  { name: "Support Plus",     units: 1520, revenue: 32.4, growth: 6.1 },
  { name: "Onboarding Pack",  units: 610,  revenue: 18.9, growth: -3.4 }
];

const deals = [
  { name: "Orbit Retail renewal", contact: "Asha Nair",   value: 450000, stage: "Qualified",   status: "On track" },
  { name: "Nimbus Labs upgrade",  contact: "Dev Menon",   value: 820000, stage: "Proposal",    status: "On track" },
  { name: "Kaveri Foods rollout", contact: "Lata Rao",    value: 610000, stage: "Negotiation", status: "At risk" },
  { name: "Zenith Bank support",  contact: "Imran Sheikh", value: 950000, stage: "Won",        status: "On track" }
];
const STAGES = ["Qualified", "Proposal", "Negotiation", "Won"];

/* ---------- 2. HELPERS ---------- */

// Show a small message at the bottom right for 2.5 seconds
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2500);
}

// Stop users from injecting HTML through the form
function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

const formatRupees = n => "₹" + Number(n).toLocaleString("en-IN");
const percent = (a, b) => Math.round((a / b) * 100);

// Build a row of KPI cards. items = [{label, value, change, good}]
function renderKpis(containerId, items) {
  document.getElementById(containerId).innerHTML = items.map(item => `
    <div class="card">
      <div class="kpi-label">${item.label}</div>
      <div class="kpi-value">${item.value}</div>
      <div class="${item.good ? "up" : "warn"}">${item.good ? "▲" : "▼"} ${item.change}</div>
    </div>`).join("");
}

// Create a Chart.js chart with shared options
function makeChart(canvasId, type, data, extraOptions = {}) {
  return new Chart(document.getElementById(canvasId), {
    type,
    data,
    options: { responsive: true, maintainAspectRatio: false, ...extraOptions }
  });
}

const growthText = g => `<span class="${g >= 0 ? "up" : "warn"}">${g >= 0 ? "▲" : "▼"} ${Math.abs(g)}%</span>`;
const progressBar = p => `<div class="progress"><i class="${p < 100 ? "low" : ""}" style="width:${Math.min(p, 100)}%"></i></div>`;

/* ---------- 3. NAVIGATION ---------- */
const pageTitles = {
  overview: "Dashboard Overview", revenue: "Revenue Analytics", team: "Team Performance",
  forecast: "Sales Forecasting", pipeline: "Sales Pipeline", products: "Product Performance",
  customers: "Customer Analytics", reports: "Reports & Export"
};
const pageStarted = {};   // remembers which pages already built their charts

function showPage(pageId) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.getElementById(pageId).classList.add("active");
  document.querySelectorAll(".nav-link").forEach(l => l.classList.toggle("active", l.dataset.page === pageId));
  document.getElementById("pageTitle").textContent = pageTitles[pageId];
  document.getElementById("breadcrumb").textContent = "SalesPulse / " + pageTitles[pageId];
  document.getElementById("sidebar").classList.remove("open");

  // Build each page's charts only the first time it is opened
  if (!pageStarted[pageId]) { pageBuilders[pageId](); pageStarted[pageId] = true; }
}

document.querySelectorAll(".nav-link").forEach(link =>
  link.addEventListener("click", () => showPage(link.dataset.page)));
document.getElementById("menuBtn").addEventListener("click", () =>
  document.getElementById("sidebar").classList.toggle("open"));
document.getElementById("bellBtn").addEventListener("click", () => showToast("You have 3 new notifications"));
document.getElementById("dateRange").addEventListener("change", e => showToast("Date range: " + e.target.value));
document.getElementById("searchBox").addEventListener("input", renderDeals);   // search filters the deals table

/* ---------- 4. PAGE BUILDERS (one function per screen) ---------- */
const pageBuilders = {

  overview() {
    renderKpis("overviewKpis", [
      { label: "Total revenue",   value: "₹1.51Cr", change: "12.8% vs last period", good: true },
      { label: "Total sales",     value: "2,847",   change: "8.4% vs last period",  good: true },
      { label: "Active deals",    value: deals.filter(d => d.stage !== "Won").length, change: "2 new this week", good: true },
      { label: "Conversion rate", value: "24.6%",   change: "1.2 pts vs last period", good: false },
      { label: "New customers",   value: "214",     change: "12% vs last period",   good: true },
      { label: "Target reached",  value: "87%",     change: "Needs attention",      good: false }
    ]);
    makeChart("overviewRevenue", "line", {
      labels: months,
      datasets: [
        { label: "This year", data: revenueThisYear, borderColor: COLORS.orange, tension: 0.3 },
        { label: "Last year", data: revenueLastYear, borderColor: COLORS.gray, borderDash: [6, 5], tension: 0.3 }
      ]
    });
    makeChart("overviewReps", "bar", {
      labels: reps.map(r => r.name.split(" ")[0]),
      datasets: [{ label: "Sales (₹ lakh)", data: reps.map(r => r.sales), backgroundColor: COLORS.blue, borderRadius: 6 }]
    });
    makeChart("overviewDonut", "doughnut", {
      labels: ["Software", "Services", "Support", "Training"],
      datasets: [{ data: [46, 24, 18, 12], backgroundColor: [COLORS.orange, COLORS.blue, COLORS.green, COLORS.yellow] }]
    });
    renderPipelineSummary();
  },

  revenue() {
    renderKpis("revenueKpis", [
      { label: "Total revenue",       value: "₹1.51Cr", change: "12.8%", good: true },
      { label: "Monthly recurring",   value: "₹38.4L",  change: "6.2%",  good: true },
      { label: "Sales growth",        value: "18.2%",   change: "3.1 pts", good: true },
      { label: "Average per sale",    value: "₹5.3L",   change: "4.9%",  good: true }
    ]);
    makeChart("revTrend", "line", {
      labels: months,
      datasets: [
        { label: "This year", data: revenueThisYear, borderColor: COLORS.orange, tension: 0.3 },
        { label: "Last year", data: revenueLastYear, borderColor: COLORS.blue, tension: 0.3 }
      ]
    });
    makeChart("revMonthly", "bar", {
      labels: months,
      datasets: [
        { label: "This year", data: revenueThisYear, backgroundColor: COLORS.orange, borderRadius: 6 },
        { label: "Last year", data: revenueLastYear, backgroundColor: COLORS.blue, borderRadius: 6 }
      ]
    });
  },

  team() {
    const totalSales = reps.reduce((sum, r) => sum + r.sales, 0);
    const totalTarget = reps.reduce((sum, r) => sum + r.target, 0);
    renderKpis("teamKpis", [
      { label: "Total team sales", value: "₹" + (totalSales / 100).toFixed(2) + "Cr", change: "9.1%", good: true },
      { label: "Team target achieved", value: percent(totalSales, totalTarget) + "%", change: "of target", good: totalSales >= totalTarget },
      { label: "Top performer", value: reps[0].name, change: percent(reps[0].sales, reps[0].target) + "% of target", good: true },
      { label: "Reps on target", value: reps.filter(r => r.sales >= r.target).length + " of " + reps.length, change: "Some below target", good: false }
    ]);
    makeChart("teamChart", "bar", {
      labels: reps.map(r => r.name.split(" ")[0]),
      datasets: [
        { label: "Sales", data: reps.map(r => r.sales), backgroundColor: COLORS.green, borderRadius: 6 },
        { label: "Target", data: reps.map(r => r.target), backgroundColor: COLORS.gray, borderRadius: 6 }
      ]
    });
    document.getElementById("teamTable").innerHTML =
      "<thead><tr><th>Rank</th><th>Rep</th><th>Achievement</th><th>Deals</th></tr></thead><tbody>" +
      reps.map((r, i) => {
        const p = percent(r.sales, r.target);
        return `<tr><td>${i + 1}</td><td>${r.name}</td><td>${progressBar(p)} ${p}%</td><td>${r.deals}</td></tr>`;
      }).join("") + "</tbody>";
  },

  forecast() {
    renderKpis("forecastKpis", [
      { label: "Predicted revenue (next quarter)", value: "₹1.86Cr", change: "14.3%", good: true },
      { label: "Forecasted sales", value: "3,120", change: "9.6%", good: true },
      { label: "Expected growth", value: "15.4%", change: "vs 12.8% now", good: true }
    ]);
    // "null" leaves a gap, so actual and forecast lines join at October
    const allMonths = [...months, "Dec", "Jan", "Feb"];
    makeChart("forecastChart", "line", {
      labels: allMonths,
      datasets: [
        { label: "Actual", data: [...revenueThisYear, null, null, null], borderColor: COLORS.orange, tension: 0.3 },
        { label: "Forecast", data: [null, null, null, null, null, 468, 505, 540, 578], borderColor: COLORS.blue, borderDash: [6, 5], tension: 0.3 }
      ]
    });
  },

  pipeline() { renderDeals(); },

  products() {
    const labels = products.map(p => p.name);
    makeChart("productRevenue", "bar", { labels, datasets: [{ label: "Revenue (₹ lakh)", data: products.map(p => p.revenue), backgroundColor: COLORS.orange, borderRadius: 6 }] });
    makeChart("productUnits", "bar", { labels, datasets: [{ label: "Units sold", data: products.map(p => p.units), backgroundColor: COLORS.blue, borderRadius: 6 }] });
    document.getElementById("productTable").innerHTML =
      "<thead><tr><th>Product</th><th>Units sold</th><th>Revenue</th><th>Growth</th></tr></thead><tbody>" +
      products.map(p => `<tr><td>${p.name}</td><td>${p.units}</td><td>₹${p.revenue}L</td><td>${growthText(p.growth)}</td></tr>`).join("") + "</tbody>";
  },

  customers() {
    renderKpis("customerKpis", [
      { label: "Total customers", value: "3,482", change: "6.4%", good: true },
      { label: "New customers",   value: "214",   change: "12%", good: true },
      { label: "Retention rate",  value: "91.3%", change: "1.1 pts", good: true },
      { label: "Acquisition cost", value: "₹8.2K", change: "3% higher", good: false }
    ]);
    makeChart("customerGrowth", "line", { labels: months, datasets: [{ label: "Customers", data: [2900, 3010, 3120, 3240, 3360, 3482], borderColor: COLORS.blue, tension: 0.3 }] });
    makeChart("customerSegments", "doughnut", { labels: ["Enterprise", "Mid-market", "Small business"], datasets: [{ data: [34, 41, 25], backgroundColor: [COLORS.orange, COLORS.blue, COLORS.green] }] });
  },

  reports() { renderReports(); }
};

/* ---------- 5. PIPELINE: deals table + add-deal form ---------- */

// Redraw the deals table from the "deals" array (also applies the search box)
function renderDeals() {
  const table = document.getElementById("dealsTable");
  const search = document.getElementById("searchBox").value.toLowerCase();
  const visible = deals.filter(d => (d.name + d.contact).toLowerCase().includes(search));

  table.innerHTML =
    "<thead><tr><th>Deal</th><th>Contact</th><th>Value</th><th>Stage</th><th>Status</th><th>Action</th></tr></thead><tbody>" +
    (visible.length ? visible.map(d => {
      const index = deals.indexOf(d);
      const statusClass = d.stage === "Won" ? "green" : d.status === "At risk" ? "yellow" : "blue";
      const action = d.stage === "Won" ? "Completed"
        : `<button class="btn secondary" onclick="advanceDeal(${index})">Move to next stage</button>`;
      return `<tr><td>${escapeHtml(d.name)}</td><td>${escapeHtml(d.contact)}</td><td>${formatRupees(d.value)}</td>
        <td>${d.stage}</td><td><span class="pill ${statusClass}">${d.stage === "Won" ? "Won" : d.status}</span></td><td>${action}</td></tr>`;
    }).join("") : `<tr><td colspan="6" class="muted">No deals match your search.</td></tr>`) + "</tbody>";

  // Update the pipeline KPI cards and the overview summary
  const active = deals.filter(d => d.stage !== "Won");
  const pipelineValue = active.reduce((sum, d) => sum + d.value, 0);
  renderKpis("pipelineKpis", [
    { label: "Pipeline value", value: formatRupees(pipelineValue), change: "open deals", good: true },
    { label: "Active deals", value: active.length, change: "not yet won", good: true },
    { label: "Average deal size", value: formatRupees(Math.round(deals.reduce((s, d) => s + d.value, 0) / deals.length)), change: "all deals", good: true },
    { label: "Deals won", value: deals.length - active.length, change: "closed", good: true }
  ]);
  renderPipelineSummary();
}

// Overview card: number of deals and total value in each stage
function renderPipelineSummary() {
  const box = document.getElementById("pipelineSummary");
  box.innerHTML = STAGES.map(stage => {
    const inStage = deals.filter(d => d.stage === stage);
    const total = inStage.reduce((sum, d) => sum + d.value, 0);
    return `<div class="summary-row"><span>${stage}</span><span><strong>${inStage.length}</strong> deals · ${formatRupees(total)}</span></div>`;
  }).join("");
}

// Move a deal to the next stage (called by the button in each row)
function advanceDeal(index) {
  const next = STAGES.indexOf(deals[index].stage) + 1;
  if (next < STAGES.length) {
    deals[index].stage = STAGES[next];
    renderDeals();
    showToast(`"${deals[index].name}" moved to ${STAGES[next]}`);
  }
}

// Add-deal form: validate first, then save
document.getElementById("dealForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.target;
  const error = document.getElementById("formError");
  const name = form.dealName.value.trim();
  const contact = form.contactName.value.trim();
  const value = Number(form.dealValue.value);

  if (name.length < 3) { error.textContent = "Enter a deal name with at least 3 characters."; return; }
  if (contact.length < 2) { error.textContent = "Enter a contact name."; return; }
  if (!(value > 0)) { error.textContent = "Enter a deal value greater than 0."; return; }

  error.textContent = "";
  deals.push({ name, contact, value, stage: form.dealStage.value, status: form.dealStatus.value });
  renderDeals();
  form.reset();
  showToast("Deal added to the pipeline");
});

/* ---------- 6. REPORTS: create reports and export as CSV, Excel or PDF ---------- */

// The data each report can use. "rows" returns an array of objects (one per table row).
const dataSources = {
  "Pipeline":            { type: "Sales",   rows: () => deals.map(d => ({ Deal: d.name, Contact: d.contact, Value_INR: d.value, Stage: d.stage, Status: d.status })) },
  "Team performance":    { type: "Team",    rows: () => reps.map(r => ({ Rep: r.name, Sales_lakh: r.sales, Target_lakh: r.target, Achievement_percent: percent(r.sales, r.target), Deals_closed: r.deals })) },
  "Product performance": { type: "Product", rows: () => products.map(p => ({ Product: p.name, Units_sold: p.units, Revenue_lakh: p.revenue, Growth_percent: p.growth })) },
  "Monthly revenue":     { type: "Revenue", rows: () => months.map((m, i) => ({ Month: m, This_year_thousand: revenueThisYear[i], Last_year_thousand: revenueLastYear[i] })) }
};

const today = () => new Date().toLocaleDateString("en-IN");

// Saved reports (new ones are added to this list by the form)
const reportList = [
  { name: "Pipeline report",            source: "Pipeline",            created: today() },
  { name: "Team performance report",    source: "Team performance",    created: today() },
  { name: "Product performance report", source: "Product performance", created: today() },
  { name: "Monthly revenue report",     source: "Monthly revenue",     created: today() }
];

// Fill the "Data" dropdown in the form
document.querySelector("#reportForm [name=reportSource]").innerHTML =
  Object.keys(dataSources).map(s => `<option>${s}</option>`).join("");

function renderReports() {
  document.getElementById("reportsTable").innerHTML =
    "<thead><tr><th>Report</th><th>Type</th><th>Date created</th><th>Export</th></tr></thead><tbody>" +
    reportList.map((r, i) => `<tr>
      <td>${escapeHtml(r.name)}</td><td>${dataSources[r.source].type}</td><td>${r.created}</td>
      <td><div class="btn-group">
        <button class="btn primary" onclick="exportReport(${i}, 'csv')">CSV</button>
        <button class="btn secondary" onclick="exportReport(${i}, 'excel')">Excel</button>
        <button class="btn secondary" onclick="exportReport(${i}, 'pdf')">PDF</button>
      </div></td></tr>`).join("") + "</tbody>";
}

// Create-report form: validate, then add to the list
document.getElementById("reportForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.target;
  const error = document.getElementById("reportError");
  const name = form.reportName.value.trim();
  if (name.length < 3) { error.textContent = "Enter a report name with at least 3 characters."; return; }
  error.textContent = "";
  reportList.unshift({ name, source: form.reportSource.value, created: today() });
  renderReports();
  form.reset();
  showToast("Report added");
});

// Export one report in the chosen format ("csv", "excel" or "pdf")
function exportReport(index, format) {
  const report = reportList[index];
  const rows = dataSources[report.source].rows();
  const fileName = report.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  if (format === "csv") downloadCSV(fileName + ".csv", rows);
  else if (format === "excel") downloadExcel(fileName + ".xlsx", report.name, rows);
  else downloadPDF(fileName + ".pdf", report.name, rows);
}

// CSV: plain text file that opens in Excel or Google Sheets
function downloadCSV(filename, rows) {
  const headers = Object.keys(rows[0]);
  const quote = value => `"${String(value).replace(/"/g, '""')}"`;   // quotes protect commas inside values
  const lines = [headers.join(","), ...rows.map(row => headers.map(h => quote(row[h])).join(","))];
  const blob = new Blob([lines.join("\n")], { type: "text/csv" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
  URL.revokeObjectURL(link.href);
  showToast("CSV downloaded");
}

// Excel: uses the SheetJS library (loaded in index.html)
function downloadExcel(filename, title, rows) {
  if (!window.XLSX) { showToast("Excel library did not load. Check your internet connection."); return; }
  const sheet = XLSX.utils.json_to_sheet(rows);
  const book = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(book, sheet, title.slice(0, 31));   // sheet names max 31 characters
  XLSX.writeFile(book, filename);
  showToast("Excel file downloaded");
}

// PDF: uses jsPDF and the autoTable plugin (loaded in index.html)
function downloadPDF(filename, title, rows) {
  if (!window.jspdf) { showToast("PDF library did not load. Check your internet connection."); return; }
  const doc = new window.jspdf.jsPDF();
  doc.setFontSize(16);
  doc.text(title, 14, 18);
  doc.setFontSize(10);
  doc.text("SalesPulse CRM  |  Generated " + today(), 14, 25);
  doc.autoTable({
    startY: 30,
    head: [Object.keys(rows[0]).map(h => h.replace(/_/g, " "))],
    body: rows.map(r => Object.values(r)),
    headStyles: { fillColor: [255, 107, 53] }   // brand orange
  });
  doc.save(filename);
  showToast("PDF downloaded");
}

/* ---------- START: open the overview page ---------- */
showPage("overview");
