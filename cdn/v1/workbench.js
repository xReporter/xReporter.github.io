// packages/npm/kit/site/workbench.ts
import { portableDashboard, fromFiles, groupDashboardInputs } from "./xreporter.js";
var byId = (id) => document.getElementById(id);
function download(link, value, name, type) {
  if (link.href.startsWith("blob:")) URL.revokeObjectURL(link.href);
  link.href = URL.createObjectURL(new Blob([value], { type }));
  link.download = name;
  link.hidden = false;
}
var extras = byId("reporter-downloads");
function clearExtras() {
  for (const link of extras.querySelectorAll("a")) URL.revokeObjectURL(link.href);
  extras.replaceChildren();
}
var version = 0;
async function report(event) {
  const files = event.currentTarget?.files || document.querySelector("#files").files;
  if (!files.length) return;
  const current = ++version;
  const status = byId("report-status");
  byId("portable-download").hidden = true;
  byId("report-download").hidden = true;
  byId("run-download").hidden = true;
  clearExtras();
  status.textContent = "Reading results\u2026";
  try {
    const config = document.querySelector("#reporter-config").files[0];
    const settings = config ? JSON.parse(await config.text()) : {};
    const result = await fromFiles(files, { reporters: settings.reporters });
    if (current !== version) return;
    status.textContent = `${result.report.files.length} files \xB7 ${result.summary.testMetrics?.total ?? 0} recorded tests \xB7 ${result.diagnostics.length} import notes`;
    download(byId("report-download"), result.html, result.fileName, "text/html");
    download(byId("portable-download"), result.json, result.fileName.replace(/\.html$/, ".xreporter.json"), "application/json");
    download(byId("run-download"), JSON.stringify(result.summary, null, 2), result.fileName.replace(/\.html$/, ".run.json"), "application/json");
    for (const output of result.reporterOutputs) {
      const link = document.createElement("a");
      link.className = "download";
      link.textContent = `Download ${{ teams: "Teams", slack: "Slack", email: "email draft" }[output.channel]}`;
      download(link, output.content, result.fileName.replace(/\.html$/, output.suffix), output.mime);
      extras.appendChild(link);
    }
  } catch (error) {
    if (current === version) status.textContent = error.message;
  }
}
var currentInput;
for (const id of ["folder", "files"]) byId(id).addEventListener("change", (event) => {
  currentInput = event.currentTarget;
  report(event);
});
byId("reporter-config").addEventListener("change", () => {
  if (currentInput) report({ currentTarget: currentInput });
});
byId("runs").addEventListener("change", async (event) => {
  const status = byId("dash-status");
  byId("dash-data").hidden = true;
  byId("dash-download").hidden = true;
  try {
    if (!(event.currentTarget instanceof HTMLInputElement)) return;
    const { runs, gates } = groupDashboardInputs(await Promise.all([...event.currentTarget.files].map(async (file) => JSON.parse(await file.text()))));
    if (!runs.length && !gates.length) {
      status.textContent = "";
      return;
    }
    const output = portableDashboard(runs, { gates });
    download(byId("dash-data"), output.json, "runs.runs.json", "application/json");
    download(byId("dash-download"), output.viewer, "runs.html", "text/html");
    status.textContent = `${runs.length} ${runs.length === 1 ? "run summary" : "run summaries"} \xB7 ${gates.length} ${gates.length === 1 ? "gate result" : "gate results"}`;
  } catch (error) {
    status.textContent = error.message;
  }
});
