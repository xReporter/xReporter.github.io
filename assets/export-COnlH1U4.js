import{t as e}from"./context-rows-DYwwJ81I.js";import{c as t,i as n,r,t as i}from"./case-evidence-5YSBmeI2.js";import{B as a,D as o,F as s,I as c,L as l,N as u,O as d,P as f,R as p,S as m,_ as h,a as g,b as _,d as v,g as y,h as b,i as x,k as S,l as C,p as w,u as T,x as E,z as D}from"./qa-CN6K05j9.js";import{S as O,b as k,bt as A,x as j,yt as M}from"./index-BbNtgM4q.js";import{n as N}from"./review-metrics-CPJpjsQK.js";import{i as P,o as F,t as I}from"./highlight-D6fTLxyd.js";import{A as ee,D as L,N as R,k as z,w as B}from"./organize-CbPx8wdj.js";import{r as V}from"./automation-view-DJoWwaW8.js";import{n as H}from"./report-search-DqKILa1c.js";import{c as U}from"./FileRenderer-BVtVTqQU.js";import{t as W}from"./line-diff-CMop4_cR.js";import{n as te}from"./xlsx-export-NdtMQjaW.js";import{n as ne}from"./report-profile-BHv6mmai.js";function G(e,t){var n=document.createElement(`section`);n.className=`fr-panel`;var r=document.querySelector(`.fr-header, main`);r.style.display=`none`;var i=document.createElement(`p`);i.setAttribute(`role`,`status`),i.textContent=`Connect your xReporter root folder, then choose the matching JSON file. A copy will be saved in the root.`;var a=document.createElement(`button`);a.className=`fr-btn`,a.textContent=`Connect root folder`;var o=document.createElement(`input`);o.type=`file`,o.accept=`.json`,o.setAttribute(`aria-label`,`Open xReporter JSON`),o.hidden=!0;var s;a.onclick=async function(){try{s=await window.showDirectoryPicker({mode:`readwrite`,id:`xReporter`}),o.value=``,o.hidden=!1,i.textContent=`Connected to `+s.name+`. Choose the matching report JSON.`}catch{i.textContent=`A writable root is required. Use Chrome or Edge and allow folder access.`}},o.onchange=async function(){var a=o.files?.[0];if(a&&s){o.value=``;try{if(a.size>0xf000000)throw Error(`Report exceeds 240 MB.`);var c=JSON.parse(await a.text());if(e?c.schema!==`xreporter.dashboard.v1`||!Array.isArray(c.runs)||!Array.isArray(c.gates):c.schema!==`xreporter.portable.v1`||!c.doc||!c.doc.root||!Array.isArray(c.doc.files))throw Error(`Choose an xReporter portable JSON report.`);var l=await(await(await s.getDirectoryHandle(`.xreporter`,{create:!0})).getFileHandle(crypto.randomUUID()+(e?`.runs.json`:`.xreporter.json`),{create:!0})).createWritable();await l.write(a),await l.close(),c.localOnly=!0,t(c),n.remove(),r.style.display=``}catch(e){i.textContent=`Could not open report. `+(e instanceof Error?e.message:`Check folder access.`)}}},n.append(i,a,o),document.body.prepend(n)}var K=`
:root {
  color-scheme: light;
  --background: 38 26% 91%;
  --foreground: 60 4% 9%;
  --card: 38 38% 98%;
  --card-foreground: 60 4% 9%;
  --primary: 60 4% 9%;
  --primary-foreground: 40 33% 96%;
  --muted: 38 24% 90%;
  --muted-foreground: 37 5% 38%;
  --subtle: 36 5% 52%;
  --hover: 36 24% 86%;
  --active: 34 27% 81%;
  --destructive: 0 58% 44%;
  --success: 145 64% 29%;
  --warning: 35 62% 38%;
  --info: 30 15% 34%;
  --border: 38 18% 83%;
  --ring: 38 10% 60%;
  --shadow-color: 28 16% 22%;
  --radius-xs: 0.25rem;
  --radius-m: 0.5rem;
  --radius-xl: 0.75rem;
  --radius-2xl: 1rem;
  --size-sm: 1.875rem;
  --size-l: 2.5rem;

  --code-bg: #141414;
  --code-header: #1d1d1d;
  --code-fg: #e8e5de;
  --code-line: #a19e98;
  --code-key: #e6b488;
  --code-string: #d9c478;
  --code-number: #c4a7e7;
  --code-keyword: #bf9af4;
  --code-bool: #e19acb;
  --code-comment: #84927b;
  --code-bracket: #d1cec7;
  --code-error: #f17870;

  --mono: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace;
  --sans: "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
}

html[data-theme="dark"] {
  color-scheme: dark;
  --shadow-color: 0 0% 0%;
  --background: 0 0% 7%;
  --foreground: 40 22% 89%;
  --card: 0 0% 12%;
  --card-foreground: 40 22% 89%;
  --primary: 40 22% 89%;
  --primary-foreground: 0 0% 8%;
  --muted: 0 0% 14%;
  --muted-foreground: 40 8% 68%;
  --subtle: 40 3% 50%;
  --hover: 0 0% 18%;
  --active: 32 15% 21%;
  --destructive: 0 55% 55%;
  --success: 144 48% 62%;
  --warning: 38 62% 58%;
  --info: 38 18% 77%;
  --border: 40 4% 19%;
  --ring: 40 5% 40%;
}

*, *::before, *::after { box-sizing: border-box; border-color: hsl(var(--border)); }
html { -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; text-rendering: optimizeLegibility; }
body { margin: 0; background: hsl(var(--background)); color: hsl(var(--foreground)); font: 14px/1.55 var(--sans); }
a { color: inherit; }
button, input, select { font: inherit; color: inherit; }
::selection { background: hsl(var(--active)); color: hsl(var(--foreground)); }
:focus { outline: none; }
:where(button, a, [role="button"], [role="tab"], [role="menuitem"], [role="option"], summary):focus-visible { background-color: hsl(var(--active)); color: hsl(var(--foreground)); }
:where(button, a):focus-visible { text-decoration: underline; text-underline-offset: 0.2em; }
.tabular { font-variant-numeric: tabular-nums; }
.mono { font-family: var(--mono); }
.hidden { display: none !important; }

/* Scrollbars: zero-space so they never disturb page layout when appearing */
html { overflow-y: scroll; }
* { scrollbar-width: none; -ms-overflow-style: none; }
::-webkit-scrollbar { width: 0; height: 0; }
::-webkit-scrollbar-track, ::-webkit-scrollbar-corner { background: transparent; }
::-webkit-scrollbar-thumb { background: transparent; }
.fr-scroll-thin::-webkit-scrollbar, .fr-scroll-dark::-webkit-scrollbar { width: 0; height: 0; }

/* Header & Tabs (ReportShell) */
.fr-header {
  position: sticky; top: 0; z-index: 30;
  background: hsl(var(--background) / 0.88);
  backdrop-filter: blur(16px);
  box-shadow: 0 1px 2px hsl(var(--shadow-color) / 0.06);
}
.fr-actions {position:relative}
#fr-tools[hidden] {display:none}
#fr-tools {max-height:60vh;overflow:auto}
.fr-actions:has(.active) #fr-actions {background:hsl(var(--active))}
.fr-header-top {
  max-width: 1400px; margin: 0 auto; height: 48px; padding: 0 16px;
  display: flex; align-items: center; gap: 8px;
}
.fr-brand { display: inline-flex; align-items: center; gap: 6px; font-size: 12.5px; color: hsl(var(--subtle)); text-decoration: none; cursor: pointer; background: none; border: 0; padding: 4px; border-radius: 6px; }
.fr-brand:hover { color: hsl(var(--foreground)); }
.fr-sep-slash { color: hsl(var(--border)); }
.fr-title-name { font-size: 13px; font-weight: 500; color: hsl(var(--foreground)); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 380px; }
.fr-ro-pill { font-size: 11px; color: hsl(var(--subtle)); padding: 1px 6px; border-radius: 5px; background: hsl(var(--muted) / 0.8); }
.fr-spacer { flex: 1; }
.fr-icon-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 5px;
  height: 28px; padding: 0 8px; border-radius: 7px; border: 0; background: transparent;
  color: hsl(var(--muted-foreground)); font-size: 12px; font-weight: 500; cursor: pointer;
  transition: background .14s, color .14s;
}
.fr-icon-btn:hover { background: hsl(var(--hover)); color: hsl(var(--foreground)); }
.fr-icon-btn.active { background: hsl(var(--active)); color: hsl(var(--foreground)); }

.fr-tabs-bar { position: relative; max-width: 1400px; margin: 0 auto; padding: 0 16px; display: flex; align-items: center; gap: 4px; overflow-x: auto; border-top: 1px solid hsl(var(--border) / 0.5); }
.fr-tab-slider {
  position: absolute; bottom: 0; left: 0; height: 2px; background: hsl(var(--foreground));
  border-radius: 2px 2px 0 0; pointer-events: none;
  transition: transform 140ms cubic-bezier(0.2, 0.8, 0.2, 1), width 140ms cubic-bezier(0.2, 0.8, 0.2, 1);
}
.fr-tab {
  position: relative; display: inline-flex; align-items: center; gap: 6px;
  height: 28px; margin: 4px 0; padding: 0 10px; border: 0; background: transparent;
  color: hsl(var(--muted-foreground)); font-size: 12.5px; font-weight: 500; cursor: pointer;
  white-space: nowrap; border-radius: 6px; transition: color .14s, background .14s;
}
.fr-tab:hover { color: hsl(var(--foreground)); background: hsl(var(--hover) / 0.7); }
.fr-tab.active { color: hsl(var(--foreground)); }

/* Buttons & Inputs */
.fr-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  height: 28px; padding: 0 10px; border-radius: 7px; border: 0;
  background: hsl(var(--card)); color: hsl(var(--foreground)); font-size: 12px; font-weight: 500; cursor: pointer;
  transition: background .14s, border-color .14s;
}
.fr-btn:hover { background: hsl(var(--hover)); }
.fr-btn.subtle { background: hsl(var(--muted) / 0.75); border-color: transparent; color: hsl(var(--muted-foreground)); }
.fr-btn.subtle:hover { background: hsl(var(--hover)); color: hsl(var(--foreground)); }
.fr-btn.ghost { background: transparent; border-color: transparent; color: hsl(var(--muted-foreground)); }
.fr-btn.ghost:hover { background: hsl(var(--hover)); color: hsl(var(--foreground)); }
.fr-btn.sm { height: 24px; padding: 0 8px; font-size: 11.5px; border-radius: 6px; }
.fr-btn.active { background: hsl(0 0% 8%); color: #eae5dc; border-color: hsl(var(--border)); }
html[data-theme="light"] .fr-btn.active { background: hsl(60 4% 14%); color: #f7f3ed; border-color: hsl(60 4% 14%); }

.fr-input {
  height: 32px; border-radius: 8px; border: 0; background: hsl(var(--muted) / 0.75);
  padding: 0 10px; font-size: 12.5px; color: hsl(var(--foreground)); outline: none;
}
.fr-input::placeholder { color: hsl(var(--subtle)); }
#fr-modal-input { background: transparent; }
.fr-input-wrap { position: relative; display: flex; align-items: center; }
.fr-input-wrap .fr-input-icon { position: absolute; left: 9px; color: hsl(var(--subtle)); pointer-events: none; display: inline-flex; }
.fr-input-wrap .fr-input { padding-left: 28px; width: 100%; }
.fr-select {
  height: 30px; border-radius: 7px; border: 0;
  background: hsl(var(--muted) / 0.75); padding: 0 8px; font-size: 12px; color: hsl(var(--foreground)); outline: none; cursor: pointer;
}
.fr-dd-wrap { position: relative; display: inline-block; }
.fr-dd-btn {
  display: inline-flex; align-items: center; justify-content: space-between; gap: 6px;
  height: 28px; padding: 0 9px; border-radius: 7px; border: 0;
  background: hsl(var(--muted) / 0.8); color: hsl(var(--foreground)); font-size: 12px; cursor: pointer;
}
.fr-dd-btn:hover, .fr-dd-btn.open { background: hsl(var(--hover)); }
.fr-dd-btn.filtered { background: hsl(var(--active)); font-weight: 500; border-color: hsl(var(--border)); }
.fr-dd-menu {
  position: absolute; top: calc(100% + 5px); left: 0; z-index: 50; min-width: 156px; max-height: 260px; overflow-y: auto;
  border-radius: 11px; background: hsl(var(--card)); padding: 4px;
  box-shadow: 0 14px 36px rgba(0,0,0,0.34);
}
.fr-dd-menu.right { left: auto; right: 0; }
.fr-dd-opt {
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
  width: 100%; border: 0; background: transparent; border-radius: 7px;
  padding: 6px 9px; text-align: left; font-size: 12px; color: hsl(var(--foreground)); cursor: pointer;
}
.fr-dd-opt:hover { background: hsl(var(--hover)); }
.fr-dd-opt.active { background: hsl(var(--active)); font-weight: 500; }
.fr-sticky-tabs {
  position: sticky; top: 85px; z-index: 20;
  background: hsl(var(--background) / 0.92); backdrop-filter: blur(10px);
  padding: 10px 0; margin: -10px 0 12px;
}

/* Cards & Panels */
.fr-panel {
  background: hsl(var(--card)); border-radius: 12px; padding: 14px 16px;
  box-shadow: 0 1px 2px hsl(var(--shadow-color) / 0.06);
}
.fr-panel-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 10px; }
.fr-panel-title { font-size: 13px; font-weight: 600; color: hsl(var(--foreground)); margin: 0; }
.fr-stat {
  display: inline-flex; flex-direction: column; align-items: flex-start; justify-content: flex-start; padding: 6px 12px; border-radius: var(--radius-m);
  background: transparent; border: 0; text-align: left;
}
.fr-stat.clickable { cursor: pointer; transition: background .14s; }
.fr-stat.clickable:hover { background: hsl(var(--hover)); }
.fr-stat-label { font-size: 11px; color: hsl(var(--subtle)); }
.fr-stat-val { font-size: 20px; font-weight: 600; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; line-height: 1.25; }
.fr-stat-hint { font-size: 11px; color: hsl(var(--subtle)); }

.fr-segbar { display: flex; height: 6px; width: 100%; overflow: hidden; border-radius: 999px; background: hsl(var(--muted)); }
.fr-segbar > span { height: 100%; transition: width .2s; }

/* Semantic & Kind Colors */
.c-success { color: hsl(var(--success)); }
.c-destructive { color: hsl(var(--destructive)); }
.c-warning { color: hsl(var(--warning)); }
.c-info { color: hsl(var(--info)); }
.c-subtle { color: hsl(var(--subtle)); }
.bg-success { background: hsl(var(--success)); }
.bg-destructive { background: hsl(var(--destructive)); }
.bg-warning { background: hsl(var(--warning)); }
.bg-info { background: hsl(var(--info)); }
.bg-subtle { background: hsl(var(--subtle)); }
.bg-kind-0 { background: var(--code-key); }
.bg-kind-1 { background: var(--code-string); }
.bg-kind-2 { background: var(--code-number); }
.bg-kind-3 { background: var(--code-bool); }
.bg-kind-4 { background: var(--code-comment); }
.bg-kind-5 { background: hsl(var(--subtle)); }

.kind-dot { width: 7px; height: 7px; border-radius: 2px; display: inline-block; flex: none; }
.kind-json { color: var(--code-key); }
.kind-gherkin { color: hsl(var(--success)); }
.kind-xml, .kind-html { color: var(--code-bool); }
.kind-yaml { color: var(--code-number); }
.kind-code { color: var(--code-keyword); }
.kind-md { color: hsl(var(--info)); }
.kind-log, .kind-text { color: hsl(var(--subtle)); }
.kind-csv, .kind-tsv, .kind-xlsx, .kind-har { color: hsl(var(--success)); }
.kind-image, .kind-video, .kind-audio { color: hsl(var(--warning)); }

/* HTTP Methods & Status */
.fr-method {
  display: inline-block; border-radius: 4px; background: hsl(var(--muted));
  padding: 1px 6px; font-family: var(--mono); font-size: 10.5px; font-weight: 600;
}
.m-GET { color: hsl(var(--info)); }
.m-POST { color: hsl(var(--success)); }
.m-PUT { color: hsl(var(--warning)); }
.m-PATCH { color: #8b6cc9; }
.m-DELETE { color: hsl(var(--destructive)); }
.m-HEAD { color: #2f8f86; }
.m-OPTIONS { color: hsl(var(--muted-foreground)); }
.fr-status-code { font-family: var(--mono); font-size: 11px; }
.fr-status-code.ok { color: hsl(var(--success)); }
.fr-status-code.warn { color: hsl(var(--warning)); }

/* Chips / Pills */
.fr-chip {
  display: inline-flex; align-items: center; gap: 4px; border-radius: 5px;
  padding: 1px 6px; font-size: 11px; font-weight: 500;
  background: hsl(var(--muted)); color: hsl(var(--muted-foreground));
}
.fr-chip.success { background: hsl(var(--success) / 0.14); color: hsl(var(--success)); }
.fr-chip.destructive { background: hsl(var(--destructive) / 0.14); color: hsl(var(--destructive)); }
.fr-chip.warning { background: hsl(var(--warning) / 0.14); color: hsl(var(--warning)); }
.fr-chip.info { background: hsl(var(--info) / 0.14); color: hsl(var(--info)); }

/* Segmented control */
.fr-seg { display: inline-flex; border-radius: 8px; background: hsl(var(--muted)); padding: 2px; gap: 2px; }
.fr-seg button {
  border: 0; background: transparent; border-radius: 6px; padding: 4px 10px;
  font-size: 12px; font-weight: 500; color: hsl(var(--muted-foreground)); cursor: pointer;
  transition: background .12s, color .12s;
}
.fr-seg button:hover:not(:disabled) { color: hsl(var(--foreground)); }
.fr-seg button.active { background: hsl(var(--card)); color: hsl(var(--foreground)); box-shadow: 0 1px 2px hsl(var(--shadow-color) / 0.08); }
.fr-seg button:disabled { opacity: 0.4; cursor: not-allowed; }

/* Document View Layout */
.fr-doc-wrap { max-width: 1260px; margin: 0 auto; padding: 20px 24px 96px; display: flex; align-items: flex-start; gap: 28px; }
.fr-outline {
  position: sticky; top: 88px; width: 236px; flex: none;
  height: calc(100vh - 96px); overflow-y: auto; padding: 12px 8px 24px 0;
}
.fr-outline-list { position: relative; }
.fr-doc-wrap .fr-outline-title{display:flex;align-items:center;gap:3px;font-size:12px;text-transform:none;letter-spacing:normal}
.fr-outline-title button:first-child{margin-left:auto}
.fr-outline-title button{display:inline-grid;place-items:center;height:28px;width:28px;padding:0;font-size:16px}
.fr-doc-wrap>[data-outline-toggle]{position:sticky;top:96px}

.fr-outline-pill {
  position: absolute; top: 0; left: 0; right: 0; border-radius: 6px;
  background: hsl(var(--active)); pointer-events: none;
  transition: transform 150ms ease-out, height 150ms ease-out;
}
.fr-outline-title { font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.06em; color: hsl(var(--subtle)); margin: 0 0 8px 8px; }
.fr-outline-item {
  position: relative; z-index: 1; display: flex; align-items: center; gap: 6px; width: 100%; text-align: left;
  border: 0; background: transparent; border-radius: 6px; padding: 5px 10px;
  font-size: 12.5px; color: hsl(var(--muted-foreground)); cursor: pointer; text-decoration: none;
  transition: color .12s;
}
.fr-outline-item:hover { background: hsl(var(--hover) / 0.7); color: hsl(var(--foreground)); }
.fr-outline-item.active { color: hsl(var(--foreground)); font-weight: 500; }
.fr-outline-count { margin-left: auto; font-size: 10.5px; color: hsl(var(--subtle)); font-variant-numeric: tabular-nums; }

.fr-doc-main { flex: 1; min-width: 0; }
.fr-doc-main.focus { margin: 0 auto; max-width: 880px; }
.fr-doc-head { margin-bottom: 24px; }
.fr-doc-title { font-size: 27px; font-weight: 600; letter-spacing: -0.02em; margin: 0 0 6px; line-height: 1.2; }
.fr-metrics { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 8px; font-size: 11.5px; color: hsl(var(--subtle)); font-variant-numeric: tabular-nums; }
.fr-doc-toolbar { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-top: 14px; padding-bottom: 12px; border-bottom: 1px solid hsl(var(--border) / 0.7); }

/* Sections */
.fr-section { margin: 0 0 28px; scroll-margin-top: 104px; }
.fr-section .fr-section { margin: 16px 0 0; }
.fr-sec-head {
  display: flex; align-items: center; gap: 6px; margin-bottom: 10px;
  cursor: pointer; border-radius: 8px; padding: 4px 6px; transition: background .15s;
}
.fr-sec-head:hover { background: hsl(var(--hover) / 0.7); }
.fr-sec-toggle {
  display: inline-flex; align-items: center; justify-content: center; width: 22px; height: 22px;
  border-radius: 5px; border: 0; background: transparent; color: hsl(var(--subtle)); cursor: pointer;
}
.fr-sec-title { font-weight: 600; letter-spacing: -0.01em; margin: 0; }
.fr-sec-title.d0, .fr-sec-count.d0 { font-size: 21px; }
.fr-sec-title.d1, .fr-sec-count.d1 { font-size: 17px; }
.fr-sec-title.d2, .fr-sec-count.d2 { font-size: 15px; }
.fr-sec-count { color: hsl(var(--subtle)); font-variant-numeric: tabular-nums; font-weight: 500; margin-left: 2px; }
@keyframes frFadeIn { from { opacity: 0; } to { opacity: 1; } }
.fr-sec-collapse:not(.collapsed) { animation: frFadeIn 120ms ease-out; }
.fr-sec-collapse.collapsed { display: none; }
.fr-sec-body {
  display: flex; flex-direction: column; gap: 14px;
  margin-left: 16px; padding-left: 16px; border-left: 1px solid hsl(var(--border) / 0.7);
}

/* CodeContainer */
.fr-code-box { position: relative; padding-top: 32px; width: 100%; min-width: 0; max-width: 100%; overflow: hidden; border-radius: 9px; border: 1px solid rgba(0,0,0,0.4); background: var(--code-bg); }
.fr-code-box.fullscreen { position: fixed; inset: 0; z-index: 60; border-radius: 0; border: 0; display: flex; flex-direction: column; }
.fr-code-head {
  display: flex; align-items: center; gap: 6px; padding: 6px 10px;
  position: absolute; inset: 0 0 auto; color: var(--code-line); font-size: 11.5px;
}
.fr-code-title { font-family: var(--mono); color: rgba(217,221,228,0.88); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.fr-code-sub { font-size: 10.5px; color: var(--code-line); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.fr-code-actions { margin-left: auto; flex-shrink:0; display: flex; align-items: center; gap: 2px; }
.fr-code-btn {
  display: inline-flex; align-items: center; gap: 4px; height: 22px; padding: 0 6px;
  border-radius: 5px; border: 0; background: transparent; color: var(--code-line); font-size: 11px; cursor: pointer;
}
.fr-code-btn:hover { background: rgba(255,255,255,0.08); color: var(--code-fg); }
.fr-code-btn.active { background: rgba(255,255,255,0.14); color: var(--code-fg); }
.fr-code-findbar {
  position:absolute; top:32px; right:8px; width:min(256px,calc(100% - 16px)); height:24px; border-radius:6px; z-index:1;
  display: flex; align-items: center; gap: 4px; padding: 0 4px;
  background: var(--code-header); border-bottom: 1px solid rgba(255,255,255,0.08);
}
.fr-code-search {
  height: 24px; flex: 1; min-width: 0; border: 0;
  background: transparent; padding: 0 4px; font-size: 11px; color: var(--code-fg); outline: none;
}
.fr-code-body { overflow: hidden; max-height: 260px; padding: 12px 0; font-family: var(--mono); font-size: 12.5px; line-height: 1.6; color: var(--code-fg); }
.fr-code-box:not(.scroll-active):not(.fullscreen) .fr-code-body { cursor: default; }

.fr-code-box.scroll-active .fr-code-body,
.fr-code-box.fullscreen .fr-code-body { overflow: auto; overscroll-behavior: contain; }
.fr-code-box.fullscreen .fr-code-body { max-height: none; flex: 1; }
.fr-line { width: max-content; min-width: 100%; display: flex; align-items: flex-start; padding: 0 16px 0 8px; }
.fr-line:hover { background: rgba(255,255,255,0.035); }
.fr-ln { width: 32px; flex: none; text-align: right; color: var(--code-line); user-select: none; }
.fr-jarrow {
  width: 24px; flex: none; display: inline-flex; align-items: center; justify-content: center;
  height: 1.6em; border: 0; background: transparent; padding: 0; color: var(--code-line);
  font-size: 10px; line-height: 1; user-select: none;
}
button.fr-jarrow { cursor: pointer; }
button.fr-jarrow:hover { color: var(--code-fg); }
.fr-src { white-space: pre; min-width: 0; flex: 1; }
::highlight(xr-code-match) { background-color: color-mix(in srgb, var(--code-keyword) 30%, transparent); }
::highlight(xr-code-match-active) { background-color: color-mix(in srgb, var(--code-number) 65%, transparent); }
.fr-find-count { flex: 0 1 64px; max-width: 30%; overflow: hidden; text-overflow: ellipsis; text-align: right; font-size: 11px; color: var(--code-line); font-variant-numeric: tabular-nums; white-space: nowrap; }
.fr-shortcut-hint {
  font-size: 10.5px; color: var(--code-line); background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.08); border-radius: 5px; padding: 1px 6px;
  opacity: 0; transition: opacity .18s; pointer-events: none; white-space: nowrap;
}
.fr-shortcut-hint.on { opacity: 1; }

/* Syntax tokens */
.tk-key { color: var(--code-key); }
.tk-string { color: var(--code-string); }
.tk-number { color: var(--code-number); }
.tk-bool { color: var(--code-bool); }
.tk-keyword { color: var(--code-keyword); }
.tk-comment { color: var(--code-comment); }
.tk-bracket { color: var(--code-bracket); }
.tk-tag { color: var(--code-bool); }

/* JsonTree */
.fr-jtree { font-family: var(--mono); font-size: 12.5px; line-height: 1.6; color: var(--code-fg); }
.fr-jtoggle-inline { cursor: pointer; }
.fr-jtoggle-inline:hover { text-decoration: underline; }

/* API Block */
.fr-api-card {
  border-radius: 12px; background: hsl(var(--card)); overflow: hidden;
  box-shadow: 0 1px 2px hsl(var(--shadow-color) / 0.06);
}
.fr-api-head {
  display: flex; align-items: center; gap: 8px; padding: 9px 12px; flex-wrap: wrap;
  border-bottom: 1px solid hsl(var(--border) / 0.7); background: hsl(var(--muted) / 0.4);
}
.fr-api-url { font-family: var(--mono); font-size: 12px; color: hsl(var(--foreground)); word-break: break-all; }
.fr-split { display: grid; grid-template-columns: 1fr 1fr; }
.fr-pane { min-width: 0; padding: 10px; display: flex; flex-direction: column; }
.fr-pane .fr-code-box { flex: 1; display: flex; flex-direction: column; }
.fr-pane .fr-code-body { flex: 1; }
.fr-pane + .fr-pane { border-left: 1px solid hsl(var(--border) / 0.7); }
.fr-pane-label { display: flex; align-items: center; gap: 6px; font-size: 11px; font-weight: 500; color: hsl(var(--subtle)); margin-bottom: 6px; text-transform: uppercase; letter-spacing: 0.04em; }

/* Tables */
.fr-table-card { overflow: hidden; border-radius: 10px; border: 0; background: hsl(var(--card)); }
.fr-table-bar { display: flex; align-items: center; gap: 8px; padding: 7px 10px; border-bottom: 1px solid hsl(var(--border) / 0.7); }
.fr-table-scroll { max-height: 400px; overflow: auto; }
.fr-table { width: 100%; border-collapse: collapse; font-size: 12.5px; }
.fr-table th {
  position: sticky; top: 0; z-index: 5; background: hsl(var(--muted));
  padding: 7px 10px; text-align: left; font-weight: 500; color: hsl(var(--muted-foreground));
  border-bottom: 1px solid hsl(var(--border) / 0.8); white-space: nowrap; user-select: none;
}
.fr-table th.sortable { cursor: pointer; }
.fr-table th.sortable:hover { color: hsl(var(--foreground)); background: hsl(var(--hover)); }
.fr-sort-slot { display: inline-block; width: 14px; text-align: center; margin-left: 4px; opacity: 0.7; }
.fr-table td { padding: 6px 10px; border-bottom: 1px solid hsl(var(--border) / 0.45); vertical-align: top; white-space: pre-wrap; word-break: break-word; }
.fr-table tr:last-child td { border-bottom: none; }
.fr-table tbody tr:hover { background: hsl(var(--hover) / 0.4); }

/* Markdown */
.fr-md-tabs { display: flex; gap: 4px; margin-bottom: 6px; }
.fr-md-tab { border: 0; background: transparent; border-radius: 5px; padding: 2px 7px; font-size: 11.5px; color: hsl(var(--subtle)); cursor: pointer; }
.fr-md-tab.active { background: hsl(var(--active)); color: hsl(var(--foreground)); font-weight: 500; }
.fr-md { max-height: 360px; overflow: auto; font-size: 13.5px; line-height: 1.6; }
.fr-md > :is(p, h2, h3, h4, h5, h6, ul, ol, blockquote) { max-width: 70ch; }
.fr-md h2, .fr-md h3, .fr-md h4 { margin: 16px 0 8px; font-weight: 600; }
.fr-md p { margin: 0 0 10px; }
.fr-md ul, .fr-md ol { margin: 0 0 10px; padding-left: 20px; }
.fr-md blockquote { margin: 0 0 10px; padding-left: 12px; border-left: 2px solid hsl(var(--border)); color: hsl(var(--muted-foreground)); }
.fr-md code.md-inline-code { white-space: pre; font-family: var(--mono); font-size: 12px; background: hsl(var(--muted)); border-radius: 4px; padding: 1px 4px; }
.fr-md .md-codeblock { background: var(--code-bg); border-radius: 8px; padding: 10px 12px; max-height: 260px; overflow: auto; margin: 0 0 12px; }
.fr-md pre { margin: 0; white-space: pre; font-family: var(--mono); font-size: 12.5px; color: var(--code-fg); }
.fr-md table.md-table { width: 100%; border-collapse: collapse; font-size: 12.5px; margin: 0 0 12px; }
.fr-md table.md-table th, .fr-md table.md-table td { border: 0; padding: 6px 9px; text-align: left; }
.fr-md ul.md-task-list, .fr-md ol.md-task-list { list-style: none; padding-left: 4px; }
.fr-md li.md-task-item { display: flex; align-items: flex-start; gap: 8px; margin: 4px 0; }
.fr-md input.md-checkbox { margin-top: 4px; accent-color: hsl(var(--foreground)); flex: none; }

/* Diff Views (split panes, no wrap, synchronized scroll) */
.fr-diff-box { overflow: hidden; border-radius: 9px; background: var(--code-bg); border: 1px solid rgba(0,0,0,0.4); }
.fr-diff-head { display: grid; grid-template-columns: 1fr 1fr; border-bottom: 1px solid rgba(255,255,255,0.1); font-family: var(--mono); font-size: 11px; color: rgba(217,221,228,0.8); }
.fr-diff-head > div { padding: 6px 10px; display: flex; align-items: center; gap: 6px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.fr-diff-head > div + div { border-left: 1px solid rgba(255,255,255,0.1); }
.fr-diff-panes { display: grid; grid-template-columns: 1fr 1fr; font-family: var(--mono); font-size: 12px; line-height: 1.6; color: var(--code-fg); }
.fr-diff-pane { max-height: 460px; overflow: auto; min-width: 0; }
:is(.fr-diff-pane, .fr-table-scroll):not(:focus-within) { overflow-y: hidden; }
.fr-diff-pane + .fr-diff-pane { border-left: 1px solid rgba(255,255,255,0.1); }
.fr-diff-inner { min-width: max-content; }
.fr-dline { display: flex; gap: 8px; padding: 0 8px; min-width: 0; }
.fr-dline.add { background: rgba(58, 155, 105, 0.16); }
.fr-dline.remove { background: rgba(215, 85, 80, 0.16); }
.fr-dline.empty { background: rgba(255,255,255,0.02); }
.fr-dln { width: 28px; flex: none; text-align: right; color: var(--code-line); user-select: none; }
.fr-dsign { width: 12px; flex: none; color: var(--code-line); user-select: none; }
.fr-dtext { min-width: 0; white-space: pre; }
.fr-dskip { background: rgba(255,255,255,0.04); padding: 2px 12px; text-align: center; font-size: 11px; color: var(--code-line); }

/* Images & Media */
.fr-strip { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.fr-thumb {
  height: 64px; width: auto; max-width: 185px; object-fit: cover; border-radius: 7px;
  border: 0; background: hsl(var(--muted)); cursor: zoom-in;
  transition: transform .15s;
}
.fr-thumb:hover { transform: translateY(-2px); }
.fr-attach {
  display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 10px;
  border: 0; background: hsl(var(--card)); font-size: 12.5px;
}

/* Lightbox */
.fr-lightbox {
  position: fixed; inset: 0; z-index: 70; background: rgba(10,10,10,0.88);
  display: none; flex-direction: column; align-items: center; justify-content: center; padding: 24px; gap: 12px;
}
.fr-lightbox.on { display: flex; }
.fr-lightbox img { max-width: 90vw; max-height: 82vh; border-radius: 8px; object-fit: contain; }
.fr-lightbox video { max-width: 90vw; max-height: 82vh; border-radius: 8px; background: #000; display: none; }
.fr-lightbox-bar { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; color: #eae5dc; font-size: 12.5px; }
.fr-ev-row { display: flex; align-items: center; gap: 6px; padding: 3px 6px; border-bottom: 1px solid hsl(var(--border) / 0.45); }
.fr-ev-row:last-child { border-bottom: none; }
.fr-ev-row:hover { background: hsl(var(--hover) / 0.5); }
.fr-ev-row > .fr-tree-row:hover { background: transparent; }

/* View Grids */
.fr-page { max-width: 1240px; margin: 0 auto; padding: 20px 24px 80px; }
.fr-page-narrow:has(>.fr-analytics) { max-width: 1280px; }
.fr-kpis,.fr-bars{display:flex;gap:var(--radius-m);padding:var(--radius-m);overflow:auto}
.fr-kpis{flex-wrap:wrap}
.fr-kpis>*,.fr-bars>details{flex:1 0 auto}
.fr-bars summary{display:flex;align-items:center;flex-direction:column-reverse;gap:var(--radius-xs)}
.fr-analytics .fr-btn{background:hsl(var(--muted));margin:var(--radius-xs)}
.fr-analytics { display:grid; grid-template-columns:repeat(6,minmax(0,1fr)); gap:12px; }
.fr-analytics>.fr-panel { min-width:0; overflow-wrap:anywhere; }
.fr-analytics>.wide { grid-column:span 4; }
.fr-analytics>.side { grid-column:span 2; }
.fr-analytics>.half { grid-column:span 3; }
.fr-analytics>.full { grid-column:1/-1; }
.fr-analytics .fr-btn { max-width:100%; white-space:normal; height:auto; }
@media(max-width: 900px){.fr-analytics>.fr-panel { grid-column:1/-1; }}
.fr-page-narrow { max-width: 980px; margin: 0 auto; padding: 20px 24px 80px; display: flex; flex-direction: column; gap: 12px; }
.fr-files-grid { display: grid; gap: 20px; grid-template-columns: 320px minmax(0, 1fr); }
.fr-tree-box { max-height: calc(100vh - 230px); overflow-y: auto; border-radius: 10px; border: 0; background: hsl(var(--card)); padding: 4px; }
.fr-tree-row {
  display: flex; align-items: center; gap: 6px; width: 100%; border: 0; background: transparent;
  border-radius: 6px; padding: 5px 6px; text-align: left; font-size: 12px; cursor: pointer;
}
.fr-tree-row:hover { background: hsl(var(--hover) / 0.65); }
.fr-tree-row.active { background: hsl(var(--active)); font-weight: 500; }

.fr-ev-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); gap: 10px; margin-top: 12px; }
.fr-ev-card {
  position: relative; aspect-ratio: 4/3; overflow: hidden; border-radius: 8px;
  border: 0; background: hsl(var(--muted)); cursor: zoom-in; padding: 0;
}
.fr-ev-card img { width: 100%; height: 100%; object-fit: cover; display: block; }
.fr-ev-cap { position: absolute; inset-inline: 0; bottom: 0; padding: 14px 6px 4px; background: linear-gradient(transparent, rgba(0,0,0,0.65)); color: #fff; font-size: 10.5px; text-align: left; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

.fr-cmp-grid { max-width: 1400px; margin: 0 auto; padding: 16px 24px 80px; display: grid; gap: 18px; grid-template-columns: 320px minmax(0, 1fr); }
.fr-cmp-aside { position: sticky; top: 88px; height: calc(100vh - 96px); overflow-y: auto; padding-bottom: 24px; }
.fr-pick-row {
  display: flex; align-items: flex-start; gap: 8px; width: 100%; border: 0; background: transparent;
  border-radius: 8px; padding: 6px 8px; text-align: left; cursor: pointer; transition: background .12s;
}
.fr-pick-row:hover:not(:disabled) { background: hsl(var(--hover)); }
.fr-pick-row.active { background: hsl(var(--active)); }
.fr-pick-row:disabled { opacity: 0.4; cursor: not-allowed; }
.fr-slot {
  width: 18px; height: 18px; border-radius: 5px; display: grid; place-items: center; flex: none; margin-top: 2px;
  font-size: 10.5px; font-weight: 600; background: hsl(var(--muted)); color: hsl(var(--subtle));
}
.fr-pick-row.active .fr-slot { background: hsl(var(--primary)); color: hsl(var(--primary-foreground)); }

/* Quick Search Modal */
.fr-modal-backdrop { position: fixed; inset: 0; z-index: 65; background: rgba(0,0,0,0.45); display: none; align-items: flex-start; justify-content: center; padding-top: 12vh; }
.fr-modal-backdrop.on { display: flex; }
.fr-modal { width: min(560px, 92vw); border-radius: 14px; background: hsl(var(--card)); box-shadow: 0 18px 50px rgba(0,0,0,0.28); border: 0; overflow: hidden; }
.fr-modal-list { max-height: 55vh; overflow-y: auto; padding: 6px; }
.fr-modal-item { display: flex; align-items: center; gap: 8px; width: 100%; border: 0; background: transparent; border-radius: 7px; padding: 7px 10px; text-align: left; font-size: 12.5px; cursor: pointer; }
.fr-modal-item:hover { background: hsl(var(--hover)); }

/* Automation / Standalone Test Reporter */
.fr-tr-wrap { display: flex; flex-direction: column; gap: 12px; }
.fr-tr-bar { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
.fr-tr-suite { overflow: hidden; border-radius: 12px; border: 0; background: hsl(var(--card)); }
.fr-tr-suite-head {
  display: flex; align-items: center; gap: 8px; width: 100%; border: 0;
  background: transparent; padding: 8px 12px; text-align: left; font-size: 12px; font-weight: 500; line-height: 1.4; cursor: pointer;
}
.fr-tr-case-btn {
  display: flex; align-items: center; gap: 8px; width: 100%; border: 0; background: transparent;
  padding: 8px 12px; text-align: left; font-size: 12.5px; line-height: 1.4; cursor: pointer;
}
.fr-tr-detail {
  padding: 12px 16px; display: flex; flex-direction: column; gap: 10px; font-size: 12px;
}
.fr-tr-steps { padding: 0; }
.fr-tr-step { display: flex; align-items: center; gap: 8px; min-height: 28px; padding: 4px 0; font-size: 12px; line-height: 1.4; }
.fr-tr-pre {
  background: var(--code-bg); color: var(--code-fg); font-family: var(--mono); font-size: 11.5px; line-height: 1.55;
  padding: 10px 12px; border-radius: 8px; max-height: 240px; overflow: auto; white-space: pre; margin: 0;
}
.fr-tr-att-grid { display: flex; flex-wrap: wrap; gap: 8px; }
.fr-tr-thumb {
  display: flex; flex-direction: column; border: 0; border-radius: 8px;
  overflow: hidden; background: hsl(var(--card)); padding: 0; cursor: pointer; text-align: left;
}
.fr-tr-video { max-width:min(100%,340px);max-height:200px;border-radius:var(--radius-m);background:var(--code-bg); }
.fr-tr-thumb img { width: 160px; height: 96px; object-fit: cover; display: block; }
.fr-tr-thumb span { padding: 4px 8px; font-size: 11px; color: hsl(var(--muted-foreground)); max-width: 160px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.fr-tr-tag { border: 0; border-radius: 4px; background: hsl(var(--muted)); padding: 2px 6px; font-family: var(--mono); font-size: 10.5px; color: hsl(var(--muted-foreground)); cursor: pointer; }
.fr-tr-tag:hover { background: hsl(var(--hover)); color: hsl(var(--foreground)); }
.fr-tr-tabs { display: flex; flex-wrap: wrap; align-items: center; gap: 4px; border-bottom: 1px solid hsl(var(--border) / 0.5); padding-bottom: 8px; }
.fr-tr-durbar { width: 48px; height: 4px; border-radius: 99px; background: hsl(var(--muted)); overflow: hidden; flex: none; }
.fr-tr-duration { flex: 0 0 9ch; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; text-align: right; font-size: 11.5px; }
.fr-tr-chevron { display: inline-flex; width: 13px; flex: none; }
.fr-tr-durbar > span { display: block; height: 100%; background: hsl(var(--foreground) / 0.35); border-radius: 99px; }
.fr-tr-info { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 6px 12px; border: 0; border-radius: 8px; background: hsl(var(--card)); padding: 8px 12px; font-size: 11.5px; }

@media (max-width: 920px) {
  .fr-doc-wrap{flex-direction:column;gap:10px;padding:12px}
  .fr-doc-main{width:100%}
  .fr-doc-wrap .fr-outline{position:static;width:100%;max-height:32vh;height:auto}
  .fr-doc-wrap .fr-doc-toolbar{flex-wrap:wrap}
  .fr-split, .fr-files-grid, .fr-cmp-grid { grid-template-columns: 1fr; }
  .fr-pane + .fr-pane { border-left: none; border-top: 1px solid hsl(var(--border) / 0.7); }
  .fr-cmp-aside { position: static; max-height: none; }
}
@media print {
  .fr-header, .fr-outline, .fr-doc-toolbar, .fr-code-actions { display: none !important; }
  .fr-code-body, .fr-table-scroll, .fr-diff-scroll, .fr-md, .fr-md .md-codeblock { max-height: none !important; }
  .fr-table-scroll { overflow: visible !important; }
  .fr-sec-body.collapsed { display: flex !important; }
}


table:has(> thead) { border-collapse: separate; border-spacing: 0; }
table > thead,
table > thead > tr { background: transparent; border: 0; }
table > thead > tr > th { background: hsl(var(--muted)); border: 0; }
table > thead > tr:first-child > th:first-child { border-start-start-radius: 8px; }
table > thead > tr:first-child > th:last-child { border-start-end-radius: 8px; }
table > thead > tr:last-child > th:first-child { border-end-start-radius: 8px; }
table > thead > tr:last-child > th:last-child { border-end-end-radius: 8px; }

.fr-visual-compare { position: relative; overflow: hidden; border-radius: 8px; background: var(--code-bg); touch-action: pan-y; user-select: none; }
.fr-visual-compare img { display: block; width: 100%; max-height: 420px; object-fit: contain; }
.fr-visual-compare img + img { position: absolute; inset: 0; height: 100%; }
.fr-visual-divider { position: absolute; inset-block: 0; width: 1px; background: var(--code-fg); }
.fr-visual-range { width: 100%; margin-top: 8px; accent-color: hsl(var(--foreground)); }
.fr-visual-compare, .fr-visual-range { cursor: grab; }
.fr-visual-compare:active, .fr-visual-range:active { cursor: grabbing; }

.fr-md-title { flex: 1; font-size: 12px; }
.fr-md-source { margin-inline-start: auto; }
.fr-file-preview { min-width: 0; border-radius: 12px; padding: 12px; background: hsl(var(--card)); }
.fr-file-preview-head { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-block-end: 12px; }
.fr-file-preview-head strong { flex: 1; overflow: hidden; text-overflow: ellipsis; }
.fr-file-preview-split { display: grid; grid-template-columns: minmax(0, 1fr) minmax(22rem, 42%); gap: 16px; padding: 12px; }
.fr-file-preview-main { min-width: 0; }
@media (max-width: 1023px) {
  .fr-file-preview-split { display: block; padding: 0; }
  .fr-file-preview { position: fixed; z-index: 70; inset: 5vh 4vw; overflow: auto; box-shadow: 0 0 0 100vmax #0008; }
}

.xr-trace-dialog { width: min(900px, calc(100% - 24px)); max-height: 90vh; padding: 16px; overflow: auto; color: hsl(var(--foreground)); }
.xr-trace-dialog::backdrop { background: hsl(var(--foreground) / .40); }
.xr-trace-dialog details + details, .xr-finding + .xr-finding { margin-top: 12px; }
.xr-finding summary, .xr-trace-dialog summary { cursor: pointer; font-weight: 600; }
.xr-trace-dialog :focus-visible, .xr-finding :focus-visible { outline: 2px solid hsl(var(--info)); outline-offset: 2px; }
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { transition-duration: 0.01ms !important; animation-duration: 0.01ms !important; } }

.fr-case-evidence { display: grid; gap: 8px; margin-bottom: 12px; overflow-wrap: anywhere; }
.fr-case-evidence p { margin: 0; }
.fr-case-events, .fr-case-evidence-links { margin: 0; padding: 0; list-style: none; }
.fr-case-evidence-links { padding-left: 16px; }
.fr-case-event { display: grid; gap: 8px; padding: 8px 0; border-top: 1px solid hsl(var(--border)/0.6); }
.fr-case-link { white-space: normal; text-align: left; height: auto; }

.fr-header-top{max-width:none}.fr-run{max-width:1012px}.fr-run:has(.fr-rail:not(:empty)){max-width:1290px}
.fr-run{padding:8px 16px 36px;gap:5px;font-size:12px}
.fr-run>.fr-tr-bar:first-child{margin:0!important}
.fr-tr-wrap{gap:6px;min-width:0}
.fr-tr-wrap>.fr-panel{padding:8px 12px}
.fr-tr-suite-head{padding:5px 10px;font-size:11.5px}
.fr-case-heading{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.fr-tr-case-btn{flex:1;min-width:0;padding:4px 10px;line-height:1.3;font-size:12px;scroll-margin:150px 0 12px}
.fr-tr-detail{padding:5px 12px;gap:6px;font-size:11.5px}
.fr-fold summary{padding:3px 5px;cursor:pointer;font-weight:500}
.fr-fold p{margin:3px}
.fr-tr-step{font-size:11.5px;min-height:21px;gap:6px;padding:2px 0;overflow-wrap:anywhere}
.fr-tr-step svg{display:block}
.fr-run .fr-segbar{height:4px;margin-block:5px}
.fr-run .fr-panel-head{margin-bottom:5px}
.fr-badges{display:flex;max-width:40%;gap:4px;flex-wrap:wrap;margin-right:10px}
.fr-tr-tag{overflow-wrap:anywhere;background:hsl(var(--info)/.12);color:hsl(var(--foreground));border-radius:5px}
.fr-tr-tag[aria-pressed=true],.fr-tr-tag:hover{background:hsl(var(--foreground));color:hsl(var(--background))}
.fr-run-tools{position:sticky;top:48px;z-index:12;background:hsl(var(--background));padding:5px 0}
.fr-tr-wrap :is(button,summary,input):focus-visible{background:hsl(var(--active));box-shadow:inset 3px 0 hsl(var(--foreground));border-radius:6px}
.fr-tr-pre{max-width:100%;font-size:11px;padding:7px 10px}
@media(max-width:850px){
.fr-run{padding:6px 8px}
.fr-run-tools{position:static}
.fr-statuses{width:100%;flex-wrap:nowrap;overflow:auto}
.fr-statuses button{flex:none}
.fr-run-tools .fr-input-wrap{flex:1;min-width:100px}
.fr-badges{order:2;max-width:100%;width:100%;margin:0 0 5px 38px}
.fr-tr-durbar{display:none}
.fr-header-top{gap:3px;padding:0 6px}
.fr-header-top .fr-icon-btn{font-size:0;gap:0;padding:0 6px}
.fr-tr-case-btn{width:100%;flex:auto}
}

.fr-layout{width:100%;max-width:980px;margin:auto;min-width:0}
.fr-rail{display:none}
.fr-tr-wrap:has(>.fr-layout){container-type:inline-size}
@container(min-width:1120px){
.fr-layout:has(.fr-rail:not(:empty):not(.fr-folded)){display:grid;grid-template-columns:260px minmax(0,980px);gap:18px;max-width:1258px}
.fr-rail:not(:empty):not(.fr-folded){display:flex;flex-direction:column;gap:5px;position:sticky;top:150px;align-self:start;max-height:calc(100vh - 170px);overflow:auto}
.fr-rail button{height:auto;white-space:normal;overflow-wrap:anywhere;flex:none;text-align:left;justify-content:start}
.fr-rail button[aria-pressed=true]{background:hsl(var(--active))}
}
.fr-section{background:hsl(var(--card));padding:10px 12px;border-radius:10px;min-width:0}
.fr-section>summary{font-weight:600;cursor:pointer}
.fr-section[open]>summary{margin-bottom:8px}
summary.fr-tr-step{cursor:pointer}
details[open]>summary.fr-tr-step>span:first-child{transform:rotate(90deg)}

.fr-tr-step{min-height:var(--size-sm);align-items:center}
summary.fr-tr-step>span:first-child{width:18px;flex:none;text-align:center;font-size:20px;line-height:18px}
a:hover,button:hover{text-decoration:none!important}
a:hover{background:hsl(var(--hover));border-radius:7px}

.fr-run .fr-tr-wrap{scroll-margin-top:48px}
.fr-run-tools,.fr-test-nav{position:sticky;top:var(--fr-header-height,48px);z-index:14;background:hsl(var(--background));padding:6px 0;align-items:center;gap:6px}
.fr-run:has(.fr-single-test)>.fr-tr-bar:first-child{display:none}
.fr-test-nav{font-size:12px}
.fr-statuses button{min-width:78px;justify-content:center}
.fr-detail-title{opacity:1;cursor:default;font-size:17px;min-height:50px;flex:1;min-width:0}
.fr-pinned-test-heading{align-items:flex-start;flex-wrap:nowrap}
.fr-test-icon{min-width:var(--size-sm);min-height:var(--size-sm);padding:0}
.fr-test-detail-grid{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:var(--radius-xs) var(--radius-m);align-items:center}
.fr-test-detail-name{font:inherit;margin:0}
.fr-test-detail-meta{grid-column:2;grid-row:1;display:flex;justify-content:flex-end;align-items:center;flex-wrap:wrap;gap:var(--radius-xs);max-width:min(42vw,16rem);font-size:12px}
.fr-test-detail-caption{grid-column:1/-1;grid-row:2;display:flex;justify-content:space-between;gap:var(--radius-m)}
.fr-test-detail-grid .fr-case-reference{grid-column:1/-1}
.fr-test-history{list-style:none;padding:0}
.fr-test-history-row{display:flex;align-items:center;flex-wrap:wrap;gap:var(--radius-m);min-height:var(--size-l);padding:var(--radius-xs) var(--radius-m);border-radius:var(--radius-m)}
a.fr-test-history-row{color:inherit;text-decoration:none}
a.fr-test-history-row:is(:hover,:focus-visible){background:hsl(var(--hover))}
.fr-test-history-name{flex:1;min-width:0;font-weight:500;overflow-wrap:anywhere}
.fr-test-history-name small{display:block;font-weight:400}
.fr-test-history-info{display:flex;align-items:center;gap:var(--radius-m);flex:none}
.fr-detail-title .fr-tr-duration{display:block;text-align:end;flex:none}
.fr-error-contexts .fr-context :is(span,button){color:var(--code-fg)}
.fr-error-contexts{background:var(--code-bg);padding:.25rem .75rem;border-radius:var(--radius-ctrl,.5rem)}
.fr-tr-step .fr-step-indent{width:18px;flex:none}
.fr-table th,.fr-table td{border:0}
.fr-tr-step{border-bottom:0}
.fr-rail:not(:empty){top:100px;max-height:calc(100dvh - 115px)}
@media(max-width:650px){.fr-statuses button{min-width:66px}}

.fr-tr-detail>.fr-section{margin:0}
.fr-tr-detail{border-top:0;gap:10px}
.fr-tr-detail .fr-tr-pre{padding:12px}
.fr-run-tools>.fr-tr-bar{width:100%}
.fr-statuses button{width:82px}
.fr-tr-case-btn{min-height:44px}
.fr-tr-suite .fr-case-heading{padding-right:8px}
@media(max-width:600px){.fr-statuses button{width:69px}}

.fr-run-tools>.fr-filter-panel{position:absolute;top:100%;right:0;width:min(288px,100%);padding:14px;flex-direction:column;align-items:stretch;gap:10px;background:hsl(var(--card));border-radius:12px;box-shadow:0 10px 36px rgba(0,0,0,.18)}
.fr-code-body{border-top-left-radius:0!important;border-top-right-radius:0!important}

*{scrollbar-width:none!important}::-webkit-scrollbar{width:0!important;height:0!important}
.fr-table th:first-child{border-radius:8px 0 0 0}.fr-table th:last-child{border-radius:0 8px 0 0}
.fr-table tbody tr:last-child td:first-child{border-bottom-left-radius:8px}.fr-table tbody tr:last-child td:last-child{border-bottom-right-radius:8px}
.fr-gk-key{width:6ch;text-align:right;color:#7345ac}.fr-gk-param{color:#895905}
html[data-theme="dark"] .fr-gk-key{color:var(--code-keyword)}html[data-theme="dark"] .fr-gk-param{color:var(--code-string)}

.fr-floating-pager{position:fixed;bottom:24px;right:24px;display:flex;align-items:center;gap:6px;background:hsl(var(--card));border-radius:12px;padding:5px;box-shadow:0 4px 18px #0002;z-index:35}
.fr-test-nav>button:last-child{margin-left:auto}
.fr-floating-pager span{order:1;padding-inline:6px}
.fr-floating-pager button:last-child{order:2}
@media(max-width:640px){.fr-floating-pager{bottom:max(16px,env(safe-area-inset-bottom));left:50%;right:auto;width:max-content;transform:translateX(-50%)}}

:root{--md-strong:hsl(30 70% 30%);--md-em:hsl(265 45% 39%)}
html[data-theme=dark]{--md-strong:hsl(38 55% 78%);--md-em:hsl(265 55% 80%)}
.fr-md strong{color:var(--md-strong);font-weight:650}.fr-md em{color:var(--md-em);font-style:italic}
.fr-table :is(td,th){height:44px;padding:0 12px;vertical-align:middle}.fr-table :is(td,th):first-child{padding-left:16px}


.fr-tab-slider {
  top:50%;bottom:auto;height:var(--size-sm);border-radius:var(--radius-m);
  background:hsl(var(--active));translate:0 -50%;
}
.fr-tabs-bar[data-slider-ready] .fr-tab.active {background:transparent}
.fr-tab:after{display:none!important}
@media(prefers-reduced-motion:reduce){.fr-tab-slider,.fr-tab{transition:none}}
.fr-tabs-bar{padding-block:5px;border:0}
.fr-tab,.fr-seg button{border-radius:7px;height:30px;font-size:13px;padding:0 10px}
.fr-tabs-bar:not([data-slider-ready]) .fr-tab.active,.fr-seg button.active,.fr-seg button.active:hover{background:hsl(var(--active));color:hsl(var(--foreground));box-shadow:none}
input:focus,textarea:focus{box-shadow:none!important;outline:none}
.fr-table input:focus{box-shadow:inset 0 -1px hsl(var(--foreground))!important}
${M}
.fr-tr-detail>.fr-section {overflow:clip;padding-inline:0;border-radius:var(--radius-2xl)}
.fr-tr-detail>.fr-section>summary {
  display:list-item;min-height:var(--size-l);padding:var(--radius-m) var(--radius-xl);
}
.fr-tr-detail>.fr-section>:not(summary, .fr-tr-steps) {margin-inline:var(--radius-xl)}
.fr-tr-step {padding-inline-end:var(--radius-xl)}
:is(.fr-tr-suite-head,.fr-case-heading,.fr-tr-detail>.fr-section>summary,.fr-run-media summary,summary.fr-tr-step) {
  position:relative;isolation:isolate;background:transparent
}
:is(.fr-tr-suite-head,.fr-case-heading,.fr-tr-detail>.fr-section>summary,.fr-run-media summary,summary.fr-tr-step)::after {
  content:"";position:absolute;inset:0 var(--radius-xs);z-index:-1;pointer-events:none;
  border-radius:var(--radius-m);background:hsl(var(--hover));opacity:0;transition:opacity 150ms ease-out
}
:is(.fr-tr-suite-head,.fr-case-heading,.fr-tr-detail>.fr-section>summary,.fr-run-media summary,summary.fr-tr-step):hover::after {opacity:1}
@media(prefers-reduced-motion:reduce){
  :is(.fr-tr-suite-head,.fr-case-heading,.fr-tr-detail>.fr-section>summary,.fr-run-media summary,summary.fr-tr-step)::after,
  summary.fr-tr-step>svg{transition:none}
}
summary.fr-tr-step>svg {transition:transform 150ms ease-out}
details[open]>summary.fr-tr-step>svg:first-child {transform:rotate(90deg)}
@media(prefers-reduced-motion:no-preference){
  .fr-section[open]>:not(summary),.fr-case-evidence {animation:fr-detail-in 150ms ease-out}
}
@keyframes fr-detail-in {from{opacity:0;transform:translateY(0.25rem)}to{opacity:1;transform:translateY(0)}}
@media screen {
.fr-run:has(>.fr-single-test) {height:calc(100dvh - var(--fr-header-height, 48px));padding-block:0 var(--radius-xl);overflow:hidden}
.fr-run>.fr-single-test {flex:1;min-height:0}
.fr-run>.fr-single-test>.fr-test-nav {position:static;flex:none}
.fr-run>.fr-single-test>.fr-layout {flex:1;min-height:0;overflow:hidden}
.fr-run>.fr-single-test>.fr-layout>.fr-tr-wrap {height:100%;min-height:0;overflow:hidden}
.fr-run .fr-single-test :is(.fr-tr-suite,.fr-tr-case) {display:contents}
.fr-run .fr-single-test .fr-pinned-test-heading {
  flex:none;max-height:45%;overflow:auto;overscroll-behavior:contain;
  background:hsl(var(--card));border-radius:var(--radius-xl) var(--radius-xl) 0 0;
}
.fr-run .fr-single-test .fr-tr-detail {flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain}
.fr-run .fr-single-test .fr-tr-detail>* {flex:none}
.fr-case-reference {display:block;font-size:11px;font-weight:400;color:hsl(var(--subtle))}
}
.fr-rail:not(:empty) {overflow:hidden;background:hsl(var(--card));border-radius:var(--radius-2xl);padding:var(--radius-m)}
.fr-rail-heading {flex:none;padding:var(--radius-m)}
.fr-rail-items {display:flex;flex-direction:column;gap:var(--radius-xs);min-height:0;overflow-y:auto;overscroll-behavior:contain}
.fr-run .fr-single-test .fr-rail {position:static;max-height:100%}
.fr-run-media {display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,14rem),1fr));gap:var(--radius-xl)}
.fr-tr-detail .fr-run-media .fr-section {overflow:clip;padding-inline:0;border-radius:var(--radius-2xl)}
.fr-run-media .fr-section>summary {padding-inline:var(--radius-xl)}
.fr-run-media .fr-section>div {padding-inline:var(--radius-xl);overflow-wrap:anywhere}
.fr-run-media > details:not([open]) {align-self:start}
.fr-run-media .fr-tr-att-grid {display:grid;min-width:0}
.fr-run-media .fr-tr-att-grid > * {min-width:0;width:100%;max-width:none}
.fr-run-media :is(img,video) {display:block;width:100%;height:auto;max-height:none;aspect-ratio:16 / 9;object-fit:contain}
.fr-run-media .fr-tr-thumb span {max-width:100%}
.fr-tr-detail>.fr-section>summary::after,.fr-run-media summary::after {inset-inline:0;border-radius:inherit}
.fr-tr-detail .fr-section>summary {border-radius:var(--radius-2xl)}
.fr-tr-detail .fr-section[open]>summary {border-radius:var(--radius-2xl) var(--radius-2xl) 0 0}
.fr-step-error {border-radius:var(--radius-m);background:hsl(var(--destructive)/.12)}
.fr-step-error:has(>summary:hover) {background:hsl(var(--destructive)/.18)}
.fr-step-error>summary::after {display:none}
.fr-step-error-text {color:hsl(var(--destructive));white-space:pre-wrap;overflow-wrap:anywhere;margin:0;padding:var(--radius-m) var(--radius-xl)}
.fr-context {display:flex;align-items:center;flex-wrap:wrap;gap:var(--radius-m);min-width:0;margin-block-start:var(--radius-m)}
.fr-context>span:first-child {flex:1;overflow-wrap:anywhere}

body {accent-color:hsl(var(--primary))}
.fr-dd-menu {padding:var(--radius-m); scroll-padding:var(--radius-m)}
.fr-dd-menu .fr-dd-opt {padding:var(--radius-m) var(--radius-xl);margin-block:var(--radius-xs,.25rem)}
.fr-dd-menu .fr-input {margin-bottom:var(--radius-m)}
.fr-run.fr-page-narrow {max-width:1240px}
.fr-run .fr-tr-suite {padding:var(--radius-m)}
.fr-run .fr-run-tools>.fr-tr-bar {gap:var(--radius-xl)}
.fr-run .fr-history-dots {padding:var(--radius-xs,.25rem) var(--radius-m)}
.fr-run .fr-chip {margin-inline:var(--radius-xs,.25rem)}
.fr-run [data-outcome=all]{color:hsl(var(--foreground))}
.fr-run .fr-tr-case-btn{padding:var(--radius-m) var(--radius-xl)}
.fr-run .fr-statuses {display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;overflow:visible}
.fr-run .fr-statuses button {height:auto;width:100%;min-width:0;align-items:start;flex-direction:column;gap:8px;border-radius:var(--radius-xl);padding:14px;background:hsl(var(--card));border-top:3px solid transparent;cursor:pointer}
.fr-run .fr-statuses button:hover {box-shadow:inset 0 0 0 1px currentColor}
html[data-theme] .fr-run .fr-statuses button.active {background:color-mix(in srgb,currentColor 10%,hsl(var(--card)));border-top-color:currentColor}
html[data-theme] .fr-run .fr-statuses [data-outcome=all]{color:hsl(var(--foreground))}
html[data-theme] .fr-run .fr-statuses [data-outcome=passed]{color:hsl(var(--success))}
html[data-theme] .fr-run .fr-statuses [data-outcome=failed]{color:hsl(var(--destructive))}
html[data-theme] .fr-run .fr-statuses [data-outcome=skipped]{color:hsl(var(--muted-foreground))}
.fr-header:has(~ #fr-app-content .fr-run) .fr-header-top {max-width:1240px;padding-inline:16px}
.fr-header:has(~ #fr-app-content .fr-run) .fr-tabs-bar {max-width:1200px;padding-inline:var(--radius-xs,.25rem);border-radius:var(--radius-m);background:hsl(var(--muted));width:fit-content;margin-left:max(14px,calc((100% - 1200px)/2));margin-right:14px}
.fr-header:has(~ #fr-app-content .fr-run) .fr-tab {margin-block:0}
.fr-run .fr-run-tools .fr-input-wrap {flex:1;max-width:none}
@media(max-width:700px){
 .fr-header:has(~ #fr-app-content .fr-run) .fr-header-top {padding-inline:10px}
 .fr-header .fr-brand {font-size:0;gap:0}
 .fr-header .fr-ro-pill {white-space:nowrap;flex:none}
 .fr-header:has(~ #fr-app-content .fr-run) .fr-tabs-bar {max-width:calc(100% - 28px)}
}
.fr-run .fr-statuses strong {font-size:22px}
.fr-run [data-outcome=passed]{color:hsl(var(--success))}
.fr-run [data-outcome=failed]{color:hsl(var(--destructive))}
.fr-run [data-outcome=skipped]{color:hsl(var(--muted-foreground))}
.fr-run [data-outcome=flaky]{color:hsl(var(--warning))}
.fr-history-dots{display:inline-flex;gap:6px;float:right}
@media(max-width:700px){.fr-run .fr-statuses{grid-template-columns:1fr 1fr}.fr-history-dots{display:flex;float:none}.fr-run .fr-run-tools{position:static}}

.fr-run.fr-page-narrow:not(:has(.fr-single-test)) {gap:var(--radius-xl);padding:16px 20px 40px}
.fr-run:has(.fr-single-test) > :is(.fr-statuses,.fr-test-selection){display:none}
.fr-run .fr-test-selection {margin:0!important;gap:var(--radius-m);justify-content:space-between}
.fr-run .fr-test-selection .fr-dd-wrap {min-width:0;max-width:100%}
.fr-run .fr-test-selection .fr-dd-btn {max-width:100%}
.fr-run .fr-test-selection .fr-dd-btn span {overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.fr-run .fr-tr-wrap:not(.fr-single-test) {gap:var(--radius-xl)}
.fr-run .fr-run-tools {padding-block:var(--radius-xs,.25rem)}
.fr-run .fr-tr-wrap>.fr-panel {padding:var(--radius-xl)}
.fr-run .fr-case-heading:not(.fr-pinned-test-heading) {display:grid;grid-template-columns:minmax(0,1fr) auto;gap:var(--radius-m);padding:var(--radius-xs,.25rem) var(--radius-m)}
.fr-run .fr-case-heading:not(.fr-pinned-test-heading) .fr-badges {grid-area:2/1/3/-1;max-width:100%;margin:0;padding-inline:var(--radius-xl)}
.fr-run .fr-case-heading [data-test-row] {width:100%;padding:var(--radius-m) 0}
.fr-run .fr-case-verdict {display:inline-flex;justify-content:center;flex:none;width:16px}
.fr-run .fr-history-dots {align-items:center;gap:var(--radius-xs,.25rem);padding:0}
.fr-run .fr-history-dots [role=img] {display:inline-flex;align-items:center;justify-content:center;width:16px;height:16px;border-radius:50%;font-weight:700}
.fr-run .fr-history-dots [data-outcome=passed]{background:hsl(var(--success));color:hsl(var(--background))}
.fr-run .fr-history-dots [data-outcome=failed]{background:hsl(var(--destructive));color:hsl(var(--background))}
.fr-run .fr-history-dots [data-outcome=flaky]{background:hsl(var(--warning));color:hsl(var(--background))}
.fr-run .fr-history-dots [data-outcome=skipped]{background:hsl(var(--muted-foreground));color:hsl(var(--background))}
.fr-run .fr-layout {max-width:100%}
@media(max-width:700px){
 .fr-run.fr-page-narrow:not(:has(.fr-single-test)){padding-inline:14px}
 .fr-run .fr-history-dots {display:flex;float:none;flex-wrap:wrap;margin-top:var(--radius-m)}
 .fr-run .fr-test-selection .fr-dd-wrap:first-child{flex:1}
 .fr-run .fr-tr-suite .fr-case-heading:not(.fr-pinned-test-heading) {padding-inline:var(--radius-m)}
 .fr-header-top {padding-inline:var(--radius-xl)}
 .fr-tabs-bar {padding-inline:var(--radius-xl);gap:2px}
 .fr-tabs-bar .fr-tab {padding-inline:5px;gap:4px;font-size:11.5px}
 .fr-tabs-bar .fr-tab span[aria-hidden=true]{display:none}
 .fr-run .fr-case-heading [data-test-row] {display:grid;grid-template-columns:16px minmax(0,1fr) auto auto;align-items:center}
 .fr-run .fr-case-heading [data-test-row] .fr-history-dots {grid-column:2/-1;grid-row:2;margin:0}
 .fr-run .fr-case-heading [data-test-row] .fr-chip {grid-column:2;grid-row:3;justify-self:start}
 .fr-run .fr-case-heading [data-test-row] .fr-tr-duration {grid-column:3;grid-row:1}
 .fr-run .fr-case-heading [data-test-row] .fr-tr-chevron {grid-column:4;grid-row:1}
}

.fr-run-media {grid-template-columns:repeat(auto-fit,minmax(min(100%,max(18rem,40%)),1fr));gap:var(--radius-xl)}
.fr-run-media > [data-evidence="Traces"] {grid-column:1/-1}
.fr-tr-detail .fr-section > summary {position:sticky;top:0;z-index:5;background:hsl(var(--card))}
.fr-test-history-row {background:hsl(var(--muted)/.55);padding:var(--radius-m) var(--radius-xl)}
.fr-test-history-info {display:flex;align-items:center;flex-wrap:wrap;gap:var(--radius-m)}
.fr-test-history-info > span:not(:first-child) {min-width:6em;text-align:end}
.fr-history-verdict {display:inline-flex;align-items:center;gap:var(--radius-xs);min-width:7em;text-transform:capitalize;font-weight:600}
.fr-history-verdict[data-result=passed]{color:hsl(var(--success))}
.fr-history-verdict[data-result=failed]{color:hsl(var(--destructive))}
.fr-history-verdict[data-result=ambiguous]{color:hsl(var(--warning))}
@media(max-width:600px){.fr-test-history-row{flex-direction:column;align-items:stretch}.fr-test-history-info{justify-content:space-between}}

.fr-code-actions .fr-error-contexts {max-width:35vw;overflow:auto;padding:0;display:flex}
.fr-code-actions .fr-context {flex:none;flex-wrap:nowrap;margin:0;gap:var(--radius-xs)}
.fr-code-actions .fr-context>span:first-child {display:none}
.fr-step-error-text {color:hsl(var(--foreground))}
.fr-test-history li {margin-block:var(--radius-xs)}

:root {--review-time:295 40% 38%;--review-failure:0 68% 40%;--review-warning:32 90% 30%}
html[data-theme=dark] {--review-time:292 64% 79%;--review-failure:3 92% 74%;--review-warning:39 97% 67%}
.xr-failure,[data-verdict="failed"],[data-tone="failed"],.xr-error-section,.xr-step.failed {--signal:var(--review-failure)}
.xr-retry,[data-defect-state="open"],[data-tone="flaky"],[data-evidence="Traces"] {--signal:var(--review-warning)}
.xr-pass,[data-defect-state="closed"],[data-verdict="passed"],[data-tone="passed"],.xr-step.passed {--signal:var(--success)}
.xr-time,[data-tone="time"],[data-evidence="Videos"],.xr-total {--signal:var(--review-time)}
.xr-muted,[data-verdict="skipped"],[data-tone="skipped"] {--signal:var(--review-warning)}
.xr-time {color:hsl(var(--review-time))}

.fr-analytics [data-section="Failure evidence"] {--signal:var(--review-failure)}
.fr-analytics [data-section="Duration percentiles"] {--signal:var(--review-time)}
.fr-analytics [data-section="Latest run changes"] {--signal:var(--review-warning)}
.fr-analytics [data-section] .fr-panel-title,.fr-tr-detail [data-evidence] > summary {color:hsl(var(--signal,var(--foreground)))}
.fr-tr-step[data-verdict] > :last-child {color:hsl(var(--muted-foreground))}
`,re=`https://xreporter.github.io`.replace(/\/+$/,``);function ie(e,t,n,r){let i=String(t??``).split(`
`),a=String(n??``).split(`
`);if(i.length>r||a.length>r)return null;let{memory:o,diff_input:s,diff_output:c,diff_run:l}=e,u=new Uint32Array(o.buffer,s(),i.length+a.length),d=new Map,f=0;for(let e of[i,a])for(let t of e)d.has(t)||d.set(t,d.size),u[f++]=d.get(t);let p=l(i.length,a.length);if(p<0||p>i.length+a.length)throw Error(`Invalid diff operation count`);let m=new Uint32Array(o.buffer,c(),p),h=0,g=0,_=[];for(let e of m)if(e===0&&h<i.length&&g<a.length&&i[h]===a[g])_.push({type:`same`,left:i[h],right:a[g],leftLine:++h,rightLine:++g});else if(e===1&&h<i.length)_.push({type:`remove`,left:i[h],right:``,leftLine:++h,rightLine:null});else if(e===2&&g<a.length)_.push({type:`add`,left:``,right:a[g],leftLine:null,rightLine:++g});else throw Error(`Invalid diff operation`);if(h!==i.length||g!==a.length)throw Error(`Incomplete diff operations`);return{truncated:!1,rows:_}}var ae=`
(function(){
  function startApp(payload){
  (${A.toString()})(true);
  var findCodeMatches = (${I.toString()});
  var indentationFolds = (${P.toString()});
  var doc = payload.doc || { root: { children: [] }, files: [], stats: payload.report && payload.report.stats || {} };
  if(payload.schema==='xreporter.portable.v1'){
    document.title=payload.report?.name||doc.name||'xReporter';
    document.querySelector('.fr-title-name').textContent=document.title;
    var overview=payload.qa?.overview;
    if(overview){
      [['runs',overview.runs.length],['defects',overview.open],['automation',overview.suggestions?.filter(function(s){return !s.dismissed;}).length]].forEach(function(pair){
        var tab=document.querySelector('[data-tab="'+pair[0]+'"]');
        if(tab&&pair[1]){var badge=el('span','c-subtle',' '+pair[1]);badge.setAttribute('aria-hidden','true');tab.appendChild(badge);}
      });
    }
  }
  var assets = payload.assets || {};
  var editableShell = payload.editable ? document.documentElement.cloneNode(true) : null;
  var editHistory = Array.isArray(doc.portableEdits) ? doc.portableEdits : [];
  var portableChanges = 0;
  var saveCopy = document.getElementById('fr-save-copy');
  if (editableShell && saveCopy) {
    editableShell.querySelector('#xReporter-data').textContent = '';
    saveCopy.onclick = function(){
      var data = editableShell.querySelector('#xReporter-data');
      data.type = 'application/json';
      data.textContent = JSON.stringify(payload).replace(/</g, String.fromCharCode(92) + 'u003c');
      var blob = payload.schema==='xreporter.portable.v1'?new Blob([JSON.stringify(payload)],{type:'application/json'}):new Blob(['<!doctype html>\\n', editableShell.outerHTML], { type: 'text/html;charset=utf-8' });
      data.textContent = '';
      var url = URL.createObjectURL(blob);
      var link = el('a');
      link.href = url;
      link.download = (doc.name || 'report').replace(/[^a-z0-9_-]+/gi, '-') + (payload.schema==='xreporter.portable.v1'?'-edited.xreporter.json':'-edited.html');
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(function(){ URL.revokeObjectURL(url); }, 1000);
    };
  }
  var qa = payload.qa || null;
  var qaByResult = new Map((qa?.cases || []).filter(function(item){return item.resultKey;})
    .map(function(item){return [item.resultKey,item];}));
  var automationView = (${V.toString()})();
  var autoTestsById = new Map((payload.automation || []).map(function(a){ return [a.id, a.tests]; }));
  var fileById = new Map((doc.files || []).map(function(f){ return [f.id, f]; }));
  var HIDDEN_EXTS = new Set(['ttf','otf','woff','woff2','eot','map','wasm','ico','webmanifest','js','mjs','cjs','jsx','ts','tsx','css','scss','sass','less']);
  var HIDDEN_KINDS = new Set(['code','unknown']);
  var TRACE_VIEWER_ASSET_RE = /(^|\\/)trace\\/(assets\\/|index\\.html$|snapshot\\.html$|uiMode\\.html$|playwright-logo\\.svg$|sw\\.bundle\\.js$)/i;
  function extOfName(nm){ var m = String(nm || '').match(/\\.([a-z0-9]+)$/i); return m ? m[1].toLowerCase() : ''; }
  function isHiddenFile(f){
    if (!f) return false;
    if (f.tests || f.har) return false;
    var p = String(f.path || f.name || '').replace(/\\\\/g, '/');
    if (TRACE_VIEWER_ASSET_RE.test(p)) return true;
    if (HIDDEN_EXTS.has(extOfName(f.name || p))) return true;
    return HIDDEN_KINDS.has(f.kind);
  }
  var hiddenFiles = (doc.files || []).filter(isHiddenFile);
  var hiddenFileIds = new Set(hiddenFiles.map(function(f){ return f.id; }));
  function hasVisibleTreeContent(node){
    if (!node) return false;
    if (node.type === 'file') return !hiddenFileIds.has(node.fileId);
    if (node.type !== 'section') return true;
    var ch = node.children || [];
    if (!ch.length) return true;
    return ch.some(hasVisibleTreeContent);
  }
  function countVisibleFiles(node){
    if (!node) return 0;
    if (node.type === 'file') return hiddenFileIds.has(node.fileId) ? 0 : 1;
    var c = ['api','multi','compare','apicompare'].indexOf(node.type) >= 0 ? 1 : 0;
    (node.children || []).forEach(function(ch){ c += countVisibleFiles(ch); });
    return c;
  }
  var nodeIdByFileId = new Map();
  (function indexDocNodes(nodes){
    (nodes || []).forEach(function(n){
      if (!n) return;
      if (n.type === 'file' && n.fileId && !nodeIdByFileId.has(n.fileId)) nodeIdByFileId.set(n.fileId, n.id);
      if (n.children) indexDocNodes(n.children);
    });
  })(doc.root.children);
  var treeBlockById = new Map();
  (function indexTree(nodes){
    (nodes || []).forEach(function(n){
      if (!n) return;
      if (n.id) treeBlockById.set(n.id, n);
      if (n.children) indexTree(n.children);
    });
  })(payload.tree || []);

  var isMac = /mac|iphone|ipad|ipod/i.test((navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || navigator.userAgent || '');
  var isPageSearchShortcut = ${j.toString()};
  var focusPageSearch = ${k.toString()};
  var modLabel = function(k){ return isMac ? ('⌘' + k) : ('Ctrl+' + k); };
  var KIND_LABELS = { json:'JSON', xml:'XML', yaml:'YAML', gherkin:'Gherkin', md:'Markdown', text:'Text', log:'Log', csv:'CSV', tsv:'TSV', xlsx:'Spreadsheet', html:'HTML', pdf:'PDF', image:'Image', video:'Video', audio:'Audio', code:'Code', har:'HAR', doc:'Document', zip:'Archive', unknown:'File' };
  var METHOD_LIST = ['GET','POST','PUT','PATCH','DELETE','HEAD','OPTIONS'];

  /* ---------- Utilities ---------- */
  function el(tag, cls, text){
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (tag==='pre' && text!=null) {
      var raw=String(text);
      var lang=/^\\s*[{[]/.test(raw)?'json':/^\\s*<[\\w!?]/.test(raw)?'xml':'text';
      e.tabIndex=0;
      e.innerHTML=highlightLines(raw,lang).join('\\n');
    } else if (text != null) e.textContent = text;
    return e;
  }
  function escapeHtml(v){
    return String(v == null ? '' : v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  }
  function formatBytes(bytes){
    var n = Number(bytes) || 0;
    if (n < 1024) return n + ' B';
    if (n < 1024 * 1024) return (n / 1024).toFixed(1) + ' KB';
    return (n / (1024 * 1024)).toFixed(1) + ' MB';
  }
  function naturalCompare(a, b){
    return String(a || '').localeCompare(String(b || ''), undefined, { numeric: true, sensitivity: 'base' });
  }
  async function copyText(text, btn){
    var label = btn && btn.textContent;
    if (btn) btn.disabled = true;
    try {
      if (!navigator.clipboard) throw new Error('Clipboard API unavailable');
      await navigator.clipboard.writeText(text || '');
      if (btn) btn.textContent = 'Copied';
    } catch (_) {
      if (btn) btn.textContent = 'Copy unavailable';
    } finally {
      if (btn) setTimeout(function(){ btn.textContent = label; btn.disabled = false; }, 1200);
    }
  }
  function textOf(f){ return f ? (f.editedText != null ? f.editedText : (f.text != null ? f.text : '')) : ''; }
  var openDdMenu = null;
  var openDdBtn = null;
  function closeOpenDd(){
    if (openDdMenu) { openDdMenu.style.display = 'none'; openDdMenu = null; }
    if (openDdBtn) { openDdBtn.setAttribute('aria-expanded','false'); openDdBtn.classList.remove('open'); openDdBtn = null; }
  }
  document.addEventListener('click', function(e){
    if (openDdMenu && openDdMenu.parentNode && !openDdMenu.parentNode.contains(e.target)) closeOpenDd();
  });
  document.addEventListener('pointerdown', function(e){
    Array.prototype.forEach.call(document.querySelectorAll('.fr-code-box.scroll-active'), function(b){
      if (!b.contains(e.target)) {
        if (b.contains(document.activeElement)) document.activeElement.blur();
        b.classList.remove('scroll-active');
      }
    });
  });
  document.addEventListener('keydown', function(e){
    if (e.key === 'Escape') closeOpenDd();
  });
  function customSelect(options, value, onChange, height, align){
    var wrap = el('div', 'fr-dd-wrap');
    var curVal = value;
    var btn = el('button', 'fr-dd-btn'); btn.type = 'button';
    btn.setAttribute('aria-haspopup', 'listbox');
    btn.setAttribute('aria-expanded','false');
    if (height) btn.style.height = height;
    var lbl = el('span', '');
    btn.appendChild(lbl);
    btn.appendChild(icon('chevronDown', 12));
    var menu = el('div', 'fr-dd-menu fr-scroll-thin' + (align === 'right' ? ' right' : ''));
    menu.setAttribute('role', 'listbox');
    menu.style.display = 'none';

    function renderMenu(nextVal){
      curVal = nextVal;
      var cur = options.filter(function(o){ return o[0] === curVal; })[0] || options[0];
      lbl.textContent = cur ? cur[1] : '';
      btn.classList.toggle('filtered', Boolean(options[0] && curVal !== options[0][0]));
      menu.innerHTML = '';
      var search=el('input','fr-input');
      search.type='search';
      search.placeholder='Search options';
      search.setAttribute('aria-label','Search options');
      search.onclick=function(e){e.stopPropagation();};
      search.oninput=function(){
        menu.querySelectorAll('[role=option]').forEach(function(item){
          item.style.display=item.textContent.toLowerCase().includes(search.value.toLowerCase())?'':'none';
        });
      };
      search.onkeydown=function(e){
        if(e.key==='ArrowDown'||e.key==='Enter'){
          e.preventDefault();
          var first=Array.from(menu.querySelectorAll('[role=option]')).find(function(item){return item.style.display!=='none';});
          if(first)first.focus();
        }
      };
      menu.appendChild(search);
      options.forEach(function(o){
        var isSel = o[0] === curVal;
        var item = el('button', 'fr-dd-opt' + (isSel ? ' active' : ''));
        item.type = 'button';
        item.setAttribute('role', 'option');
        item.setAttribute('aria-selected', isSel ? 'true' : 'false');
        var t = el('span', '', o[1]); item.appendChild(t);
        if (isSel) item.appendChild(icon('check', 12));
        item.onclick = function(e){
          e.stopPropagation();
          closeOpenDd();
          if (o[0] !== curVal) {
            renderMenu(o[0]);
            onChange(o[0]);
          }
        };
        menu.appendChild(item);
      });
    }
    renderMenu(curVal);
    wrap.setVal = renderMenu;

    btn.onclick = function(e){
      e.stopPropagation();
      var isOpen = menu.style.display !== 'none';
      closeOpenDd();
      if (!isOpen) {
        menu.style.display = 'block';
        btn.classList.add('open');
        btn.setAttribute('aria-expanded','true');
        openDdMenu = menu;
        openDdBtn = btn;
        var filter=menu.querySelector('input'); if(filter){filter.value='';filter.oninput();filter.focus();}
      }
    };
    wrap.appendChild(btn);
    wrap.appendChild(menu);
    return wrap;
  }

  /* ---------- Icons (Lucide-compatible inline SVG) ---------- */
  var SVG_PATHS = {
    filter:'<path d="M3 4h18l-7 8v6l-4 2v-8z"/>',
    shareLink:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7L12 5M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7L12 19"/>',
    tick: '<path d="M4 12l5 5L20 6"/>',
    cross: '<path d="M5 5l14 14M19 5L5 19"/>',
    layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    printer: '<path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 9V3h12v6"/><rect width="12" height="8" x="6" y="14"/>',
    folder: '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
    folderOpen: '<path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"/>',
    file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',
    code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
    braces: '<path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1"/><path d="M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"/>',
    sheet: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18M3 15h18M9 9v12"/>',
    image: '<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
    diff: '<path d="M12 3v14M5 10h14M5 21h14"/>',
    chevronDown: '<path d="m6 9 6 6 6-6"/>',
    chevronRight: '<path d="m9 18 6-6-6-6"/>',
    arrowLeft: '<path d="m12 19-7-7 7-7M5 12h14"/>',
    bug: '<path d="m8 2 1.88 1.88M14.12 3.88 16 2M9 7.13v-1a3.003 3.003 0 1 1 6 0v1M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6m0 0v-9M6.53 9C4.6 8.8 3 7.1 3 5m3 8H2m1 8c0-2.1 1.6-3.8 3.53-4M20.97 5c0 2.1-1.6 3.8-3.5 4M22 13h-4m2.97 8c0-2.1-1.6-3.8-3.5-4"/>',
    chevronLeft: '<path d="m15 18-6-6 6-6"/>',
    copy: '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    maximize: '<path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/>',
    wrap: '<path d="M3 6h18M3 12h15a3 3 0 1 1 0 6h-4"/><polyline points="16 16 14 18 16 20"/><path d="M3 18h7"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
    dashboard: '<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    passed: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    failed: '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6M9 9l6 6"/>',
    skipped: '<circle cx="12" cy="12" r="10"/><path d="M8 12h8"/>',
    attachment: '<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',
    sidebar: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/>',
    video: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 3v18M17 3v18M3 12h18M3 7h4M3 17h4M17 7h4M17 17h4"/>',
    eye: '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
    eyeOff: '<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>'
  };
  function icon(name, size, cls){
    var s = size || 14;
    var span = el('span', cls ? 'inline-flex items-center ' + cls : '');
    span.style.cssText = 'display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;line-height:1';
    span.innerHTML = '<svg style="display:block" width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + (SVG_PATHS[name] || SVG_PATHS.file) + '</svg>';
    if(name==='tick'||name==='cross'){
      span.firstChild.setAttribute('stroke-linecap','square');
      span.firstChild.setAttribute('stroke-width','2.6');
      span.setAttribute('role','img');
      span.setAttribute('aria-label',name==='tick'?'Passed':'Failed');
    }
    return span;
  }
  function kindIconName(kind){
    if (kind === 'json') return 'braces';
    if (kind === 'image') return 'image';
    if (kind === 'video') return 'video';
    if (kind === 'csv' || kind === 'tsv' || kind === 'xlsx' || kind === 'har') return 'sheet';
    if (kind === 'code' || kind === 'xml' || kind === 'yaml' || kind === 'gherkin' || kind === 'html') return 'code';
    return 'file';
  }

  /* ---------- Syntax Highlighter (port of src/lib/highlight.js) ---------- */
  var KEYWORDS = new Set('const let var function return if else for while import from export default class extends new await async try catch throw typeof instanceof switch case break continue null true false undefined this super yield delete in of do void public private static interface type enum implements package'.split(' '));
  var GHERKIN_RE = /^(Feature|Rule|Background|Scenario Outline|Scenario|Examples|Given|When|Then|And|But|\\*)\\b/;
  var HASH_LANGS = new Set(['py','sh','bash','zsh','yaml','yml','rb','ps1','r','pl','toml','ini','conf','properties','env','dockerfile']);
  function tk(cls, text){ return '<span class="tk-' + cls + '">' + escapeHtml(text) + '</span>'; }
  function quoted(text){
    var out = '', i = 0;
    while (i < text.length) {
      var ch = text[i];
      if (ch === '"' || ch === "'") {
        var j = i + 1;
        while (j < text.length && text[j] !== ch) j += 1;
        out += tk('string', text.slice(i, Math.min(j + 1, text.length)));
        i = Math.min(j + 1, text.length);
        continue;
      }
      out += escapeHtml(ch);
      i += 1;
    }
    return out;
  }
  function gherkinTableRow(line, isHeader){
    var indent = (line.match(/^(\\s*)/) || ['',''])[1];
    var parts = line.trim().split('|');
    var colored = parts.map(function(cell, idx){
      if (idx === 0 || idx === parts.length - 1) return '';
      var trimmed = cell.trim();
      if (!trimmed) return cell;
      var pos = cell.indexOf(trimmed);
      var lead = cell.slice(0, pos), trail = cell.slice(pos + trimmed.length);
      if (isHeader) return lead + tk('key', trimmed) + trail;
      if (/^-?\\d+(\\.\\d+)?$/.test(trimmed)) return lead + tk('number', trimmed) + trail;
      if (/^(true|false|null)$/i.test(trimmed)) return lead + tk('bool', trimmed) + trail;
      return lead + quoted(trimmed) + trail;
    }).join(tk('bracket', '|'));
    return escapeHtml(indent) + colored;
  }
  function gherkinLine(line, isHeader){
    var trimmed = line.trimStart();
    var indent = line.slice(0, line.length - trimmed.length);
    if (trimmed.startsWith('#')) return escapeHtml(indent) + tk('comment', trimmed);
    if (trimmed.startsWith('@')) return escapeHtml(indent) + tk('tag', trimmed);
    if (trimmed.startsWith('|')) return gherkinTableRow(line, isHeader);
    if (trimmed.startsWith('"""')) return escapeHtml(indent) + tk('string', trimmed);
    var m = trimmed.match(GHERKIN_RE);
    if (m) {
      var rest = quoted(trimmed.slice(m[1].length)).replace(/&lt;([^&]+)&gt;/g, function(_m, p){ return tk('key', '<' + p + '>'); });
      return escapeHtml(indent) + tk('keyword', m[1]) + rest;
    }
    return escapeHtml(indent) + quoted(trimmed);
  }
  function jsonLine(line){
    var out = [], i = 0;
    while (i < line.length) {
      var ch = line[i];
      if (ch === '"') {
        var j = i + 1, val = '"';
        while (j < line.length) {
          if (line[j] === '\\\\') { val += line[j] + (line[j+1] || ''); j += 2; continue; }
          val += line[j];
          if (line[j] === '"') { j += 1; break; }
          j += 1;
        }
        var isKey = /^\\s*:/.test(line.slice(j));
        out.push(tk(isKey ? 'key' : 'string', val));
        i = j; continue;
      }
      if (/[0-9-]/.test(ch)) {
        var m = line.slice(i).match(/^-?\\d+(\\.\\d+)?([eE][+-]?\\d+)?/);
        if (m) { out.push(tk('number', m[0])); i += m[0].length; continue; }
      }
      if (line.startsWith('true', i) || line.startsWith('false', i) || line.startsWith('null', i)) {
        var w = line.startsWith('true', i) ? 'true' : line.startsWith('false', i) ? 'false' : 'null';
        out.push(tk('bool', w)); i += w.length; continue;
      }
      if ('{}[],:'.indexOf(ch) >= 0) { out.push(tk('bracket', ch)); i += 1; continue; }
      out.push(escapeHtml(ch)); i += 1;
    }
    return out.join('');
  }
  function xmlLine(line){
    var out = [], i = 0, n = line.length;
    while (i < n) {
      if (line.startsWith('<!--', i)) {
        var cEnd = line.indexOf('-->', i + 4);
        var cSeg = cEnd >= 0 ? line.slice(i, cEnd + 3) : line.slice(i);
        out.push(tk('comment', cSeg)); i += cSeg.length; continue;
      }
      if (line.startsWith('<?', i) || line.startsWith('<!', i)) {
        var pEnd = line.indexOf('>', i + 2);
        var pSeg = pEnd >= 0 ? line.slice(i, pEnd + 1) : line.slice(i);
        out.push(tk('keyword', pSeg)); i += pSeg.length; continue;
      }
      if (line[i] === '<') {
        var close = line[i + 1] === '/';
        out.push(tk('bracket', close ? '</' : '<'));
        i += close ? 2 : 1;
        var tm = line.slice(i).match(/^[^\\s/>]+/);
        if (tm) { out.push(tk('tag', tm[0])); i += tm[0].length; }
        while (i < n) {
          if (line.startsWith('/>', i)) { out.push(tk('bracket', '/>')); i += 2; break; }
          if (line[i] === '>') { out.push(tk('bracket', '>')); i += 1; break; }
          if (/\\s/.test(line[i])) { var ws = line.slice(i).match(/^\\s+/)[0]; out.push(ws); i += ws.length; continue; }
          var am = line.slice(i).match(/^[^\\s=/>]+/);
          if (am) {
            out.push(tk('key', am[0])); i += am[0].length;
            var em = line.slice(i).match(/^\\s*=\\s*/);
            if (em) {
              out.push(tk('bracket', em[0])); i += em[0].length;
              var q = line[i];
              if (q === '"' || q === "'") {
                var eq = line.indexOf(q, i + 1);
                var vs = eq >= 0 ? line.slice(i, eq + 1) : line.slice(i);
                out.push(tk('string', vs)); i += vs.length;
              }
            }
            continue;
          }
          out.push(escapeHtml(line[i])); i += 1;
        }
        continue;
      }
      var nt = line.indexOf('<', i);
      var ts = nt >= 0 ? line.slice(i, nt) : line.slice(i);
      out.push(escapeHtml(ts)); i += ts.length;
    }
    return out.join('');
  }
  function formatXmlOrHtml(source){
    var raw = String(source == null ? '' : source).trim();
    if (!raw || raw.charAt(0) !== '<') return String(source == null ? '' : source);
    var tokens = raw.match(/<!--[\\s\\S]*?-->|<\\?[\\s\\S]*?\\?>|<!\\[CDATA\\[[\\s\\S]*?\\]\\]>|<[^>]+>|[^<]+/g);
    if (!tokens) return String(source == null ? '' : source);
    var pad = function(d){ return new Array(Math.max(0, d) * 2 + 1).join(' '); };
    var out = [], depth = 0;
    var voidRe = /^(area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr)$/i;
    for (var i = 0; i < tokens.length; i++) {
      var t = tokens[i].trim();
      if (!t) continue;
      if (t.startsWith('</')) { depth = Math.max(0, depth - 1); out.push(pad(depth) + t); continue; }
      if (t.startsWith('<!--') || t.startsWith('<?') || t.startsWith('<!') || t.endsWith('/>')) { out.push(pad(depth) + t); continue; }
      if (t.charAt(0) === '<') {
        var nx = (tokens[i + 1] || '').trim(), af = (tokens[i + 2] || '').trim();
        var gm = t.match(/^<([^\\s>/]+)/), gn = gm ? gm[1] : '';
        if (nx && nx.charAt(0) !== '<' && nx.length < 80 && nx.indexOf('\\n') < 0 && gn && af === '</' + gn + '>') {
          out.push(pad(depth) + t + nx + af); i += 2; continue;
        }
        out.push(pad(depth) + t);
        if (!voidRe.test(gn)) depth++;
        continue;
      }
      out.push(pad(depth) + t);
    }
    return out.join('\\n');
  }
  function formatGherkin(source){
    var lines = String(source == null ? '' : source).split('\\n');
    var isT = function(l){ return /^\\s*\\|.*\\|\\s*$/.test(l); };
    var out = [], i = 0;
    while (i < lines.length) {
      if (!isT(lines[i])) { out.push(lines[i]); i++; continue; }
      var rows = [], ind = (lines[i].match(/^(\\s*)/) || ['',''])[1];
      while (i < lines.length && isT(lines[i])) {
        rows.push(lines[i].trim().slice(1, -1).split('|').map(function(c){ return c.trim(); }));
        i++;
      }
      var cols = rows.reduce(function(m, r){ return Math.max(m, r.length); }, 0);
      var widths = new Array(cols).fill(0);
      rows.forEach(function(r){ for (var c = 0; c < cols; c++) widths[c] = Math.max(widths[c], (r[c] || '').length); });
      rows.forEach(function(r){
        var pad = [];
        for (var c = 0; c < cols; c++) { var v = r[c] || ''; pad.push(v + new Array(Math.max(0, widths[c] - v.length) + 1).join(' ')); }
        out.push(ind + '| ' + pad.join(' | ') + ' |');
      });
    }
    return out.join('\\n');
  }
  function codeLine(line, lang){
    var hash = HASH_LANGS.has(lang);
    var out = [], i = 0;
    while (i < line.length) {
      var ch = line[i];
      if (!hash && ch === '/' && line[i+1] === '/') { out.push(tk('comment', line.slice(i))); break; }
      if (!hash && ch === '/' && line[i+1] === '*') {
        var end = line.indexOf('*/', i + 2);
        var txt = end >= 0 ? line.slice(i, end + 2) : line.slice(i);
        out.push(tk('comment', txt)); i += txt.length; continue;
      }
      if (hash && ch === '#') { out.push(tk('comment', line.slice(i))); break; }
      if (ch === '"' || ch === "'" || ch === '\`') {
        var q = ch, j = i + 1, s = q;
        while (j < line.length) {
          if (line[j] === '\\\\') { s += line[j] + (line[j+1] || ''); j += 2; continue; }
          s += line[j];
          if (line[j] === q) { j += 1; break; }
          j += 1;
        }
        out.push(tk('string', s)); i = j; continue;
      }
      if (/[0-9]/.test(ch) && (i === 0 || !/[\\w$]/.test(line[i-1]))) {
        var nm = line.slice(i).match(/^\\d+(\\.\\d+)?/);
        if (nm) { out.push(tk('number', nm[0])); i += nm[0].length; continue; }
      }
      if (/[A-Za-z_$]/.test(ch)) {
        var wm = line.slice(i).match(/^[A-Za-z_$][A-Za-z0-9_$]*/);
        var word = wm[0];
        if (/^(error|failed|failure|fatal|exception|timeout|warn|warning|info|debug|passed|expected|received|at)$/i.test(word)) out.push(tk('keyword',word));
        else if (KEYWORDS.has(word)) out.push(tk(word === 'true' || word === 'false' || word === 'null' ? 'bool' : 'keyword', word));
        else if (/^[(:]/.test(line[i+word.length] || '')) out.push(tk('key',word));
        else if (lang === 'yaml' && /^\\s*:/.test(line.slice(i + word.length))) out.push(tk('key', word));
        else out.push(escapeHtml(word));
        i += word.length; continue;
      }
      if ('{}[]()'.indexOf(ch) >= 0) { out.push(tk('bracket', ch)); i += 1; continue; }
      out.push(escapeHtml(ch)); i += 1;
    }
    return out.join('');
  }
  function highlightLines(text, language){
    var lang = String(language || 'text').toLowerCase();
    var lines = String(text == null ? '' : text).split('\\n');
    var expectHeader = false;
    return lines.map(function(line){
      if (lang === 'json') return jsonLine(line);
      if (lang === 'gherkin' || lang === 'feature') {
        var trimmed = line.trimStart();
        if (/^Examples\\b/i.test(trimmed)) { expectHeader = true; return gherkinLine(line, false); }
        if (trimmed.startsWith('|')) { var h = expectHeader; expectHeader = false; return gherkinLine(line, h); }
        if (trimmed && !trimmed.startsWith('#')) expectHeader = false;
        return gherkinLine(line, false);
      }
      if (lang === 'xml' || lang === 'html' || lang === 'svg') return xmlLine(line);

      return codeLine(line, lang);
    });
  }

  /* ---------- Diff & ApiCompare Engine (ports of diff.js & apicompare.js) ---------- */
  var runWasmLineDiff = ${ie.toString()};
  var diffEngine;
  function lineDiff(left, right){
    if (diffEngine === undefined) {
      diffEngine = null;
      var engineTag = document.getElementById('xReporter-engine');
      if (engineTag && typeof WebAssembly !== 'undefined') {
        try {
          var engineBytes = Uint8Array.from(atob(engineTag.textContent.trim()), function(ch){ return ch.charCodeAt(0); });
          diffEngine = new WebAssembly.Instance(new WebAssembly.Module(engineBytes)).exports;
        } catch (error) { diffEngine = null; }
      }
    }
    if (diffEngine) {
      try {
        var result = runWasmLineDiff(diffEngine, left, right, 1400);
        if (result) return result;
      } catch (error) { diffEngine = null; }
    }
    var a = String(left == null ? '' : left).split('\\n');
    var b = String(right == null ? '' : right).split('\\n');
    var LIMIT = 1400;
    if (a.length > LIMIT || b.length > LIMIT) {
      return {
        truncated: true,
        rows: a.map(function(l, i){ return { type:'remove', left:l, right:'', leftLine:i+1, rightLine:null }; })
          .concat(b.map(function(l, i){ return { type:'add', left:'', right:l, leftLine:null, rightLine:i+1 }; }))
      };
    }
    var rowsCount = a.length + 1, cols = b.length + 1;
    var tbl = new Uint32Array(rowsCount * cols);
    for (var i = a.length - 1; i >= 0; i--) {
      for (var j = b.length - 1; j >= 0; j--) {
        tbl[i * cols + j] = a[i] === b[j] ? tbl[(i+1)*cols + j+1] + 1 : Math.max(tbl[(i+1)*cols + j], tbl[i*cols + j+1]);
      }
    }
    var rows = [], ii = 0, jj = 0;
    while (ii < a.length && jj < b.length) {
      if (a[ii] === b[jj]) { rows.push({ type:'same', left:a[ii], right:b[jj], leftLine:ii+1, rightLine:jj+1 }); ii++; jj++; }
      else if (tbl[(ii+1)*cols + jj] >= tbl[ii*cols + jj+1]) { rows.push({ type:'remove', left:a[ii], right:'', leftLine:ii+1, rightLine:null }); ii++; }
      else { rows.push({ type:'add', left:'', right:b[jj], leftLine:null, rightLine:jj+1 }); jj++; }
    }
    while (ii < a.length) { rows.push({ type:'remove', left:a[ii], right:'', leftLine:ii+1, rightLine:null }); ii++; }
    while (jj < b.length) { rows.push({ type:'add', left:'', right:b[jj], leftLine:null, rightLine:jj+1 }); jj++; }
    return { truncated: false, rows: rows };
  }
  function withContext(rows, ctx){
    var c = ctx == null ? 2 : ctx;
    var keep = new Array(rows.length).fill(false);
    rows.forEach(function(r, i){
      if (r.type === 'same') return;
      for (var j = Math.max(0, i - c); j <= Math.min(rows.length - 1, i + c); j++) keep[j] = true;
    });
    var out = [], skipped = 0;
    rows.forEach(function(r, i){
      if (keep[i]) { if (skipped) out.push({ type:'skip', count:skipped }); skipped = 0; out.push(r); }
      else skipped++;
    });
    if (skipped) out.push({ type:'skip', count:skipped });
    return out;
  }
  function safeJson(text){ try { return { data: JSON.parse(text), error: null }; } catch (e) { return { data: null, error: e.message }; } }
  function typeOf(v){ return v === null ? 'null' : Array.isArray(v) ? 'array' : typeof v; }
  function stable(v){
    if (Array.isArray(v)) return '[' + v.map(stable).join(',') + ']';
    if (v && typeof v === 'object') return '{' + Object.keys(v).sort().map(function(k){ return JSON.stringify(k)+':'+stable(v[k]); }).join(',') + '}';
    return JSON.stringify(v);
  }
  function buildIgnore(input){
    var patterns = (Array.isArray(input) ? input : String(input || '').split(/[,\\n]/)).map(function(p){ return p.trim(); }).filter(Boolean);
    var esc = function(s){ return s.replace(/[.+?^\${}()|[\\]\\\\]/g, '\\\\$&').replace(/\\*/g, '.*'); };
    var rules = patterns.map(function(p){
      if (p.startsWith('$')) return { exact: new RegExp('^' + esc(p).replace(/\\\\\\[\\d+\\\\\\]/g, '\\\\[\\\\d+\\\\]') + '$') };
      if (p.includes('.')) return { tail: new RegExp('(^|\\\\.)' + esc(p) + '$') };
      return { key: new RegExp('^' + esc(p) + '$', 'i') };
    });
    return function(path, key){
      if (!rules.length) return false;
      var bare = path.replace(/\\[\\d+\\]/g, '').replace(/^\\$\\.?/, '');
      return rules.some(function(r){ return r.exact ? r.exact.test(path) : r.tail ? r.tail.test(bare) : (key != null && r.key.test(String(key))); });
    };
  }
  function normalize(value, opts){
    var o = opts || {};
    var isIgn = buildIgnore(o.ignoreFields || '');
    function walk(v, path, key){
      if (Array.isArray(v)) {
        var items = v.map(function(x, i){ return walk(x, path+'['+i+']', null); }).filter(function(x){ return x !== undefined; });
        return o.ignoreOrder ? items.sort(function(a, b){ var sa=stable(a), sb=stable(b); return sa<sb?-1:sa>sb?1:0; }) : items;
      }
      if (v && typeof v === 'object') {
        var out = {};
        Object.keys(v).forEach(function(k){
          var p = path + '.' + k;
          if (!isIgn(p, k)) out[k] = walk(v[k], p, k);
        });
        return out;
      }
      return v;
    }
    return walk(value, '$', null);
  }
  function compareValues(left, right, opts){
    var a = normalize(left, opts), b = normalize(right, opts);
    var changes = [], LIMIT = 1000;
    function walk(x, y, at){
      if (changes.length >= LIMIT) return;
      var tx = typeOf(x), ty = typeOf(y);
      if (tx !== ty) { changes.push({ path:at, type:'type', before:x, after:y, beforeType:tx, afterType:ty }); return; }
      if (tx === 'array') {
        var max = Math.max(x.length, y.length);
        for (var i = 0; i < max; i++) {
          if (i >= x.length) changes.push({ path:at+'['+i+']', type:'added', after:y[i] });
          else if (i >= y.length) changes.push({ path:at+'['+i+']', type:'removed', before:x[i] });
          else walk(x[i], y[i], at+'['+i+']');
        }
        return;
      }
      if (tx === 'object') {
        var keys = new Set(Object.keys(x).concat(Object.keys(y)));
        keys.forEach(function(k){
          if (!(k in x)) changes.push({ path:at+'.'+k, type:'added', after:y[k] });
          else if (!(k in y)) changes.push({ path:at+'.'+k, type:'removed', before:x[k] });
          else walk(x[k], y[k], at+'.'+k);
        });
        return;
      }
      if (x !== y) changes.push({ path:at, type:'changed', before:x, after:y });
    }
    walk(a, b, '$');
    return { changes: changes, left: a, right: b, equal: changes.length === 0, truncated: changes.length >= LIMIT };
  }
  function summarizeChanges(changes){
    var s = { added:0, removed:0, changed:0, type:0, total:changes.length };
    changes.forEach(function(c){ s[c.type]++; });
    return s;
  }
  function flattenVal(v, path, out){
    var p = path || '$', m = out || new Map();
    if (Array.isArray(v) && v.length) v.forEach(function(x, i){ flattenVal(x, p+'['+i+']', m); });
    else if (v && typeof v === 'object' && Object.keys(v).length) Object.keys(v).forEach(function(k){ flattenVal(v[k], p+'.'+k, m); });
    else m.set(p, v);
    return m;
  }
  function fieldMatrix(values, opts){
    var maps = values.map(function(v){ return flattenVal(normalize(v, opts)); });
    var paths = Array.from(new Set(maps.reduce(function(acc, m){ return acc.concat(Array.from(m.keys())); }, [])));
    var rows = paths.map(function(path){
      var cells = maps.map(function(m){ return m.has(path) ? { present:true, value:m.get(path) } : { present:false }; });
      var present = cells.filter(function(c){ return c.present; });
      var first = present[0] ? stable(present[0].value) : null;
      var differs = present.length !== cells.length || present.some(function(c){ return stable(c.value) !== first; });
      return { path:path, cells:cells, differs:differs };
    });
    return { rows:rows, total:rows.length, differing:rows.filter(function(r){ return r.differs; }).length };
  }
  function formatCell(v){
    if (v === undefined) return '—';
    if (v === null) return 'null';
    if (typeof v === 'object') { var s = JSON.stringify(v); return s.length > 140 ? s.slice(0, 140) + '…' : s; }
    return String(v);
  }
  function itemIndex(d){
    var interactions = [], others = [];
    function walk(node, sec){
      if (!node) return;
      if (node.type === 'section') {
        var nextSec = sec ? sec + ' / ' + node.title : node.title;
        (node.children || []).forEach(function(c){ walk(c, nextSec); });
        return;
      }
      if (node.type === 'api') {
        var m = node.meta || {};
        var req = fileById.get(m.requestFileId) || null;
        var res = fileById.get(m.responseFileId) || null;
        interactions.push({
          id: node.id, kind: 'api', title: node.title, section: sec || '',
          method: m.method || '', url: m.url || '', status: m.status, duration: m.duration,
          label: ((m.method ? m.method + ' ' : '') + (m.url || node.title || 'API')).trim(),
          request: req, response: res
        });
      }
    }
    walk(d.root, '');
    var used = new Set();
    interactions.forEach(function(i){ if (i.request) used.add(i.request.id); if (i.response) used.add(i.response.id); });
    (d.files || []).filter(function(f){ return f.kind === 'json' && !used.has(f.id); }).forEach(function(f){
      others.push({ id: f.id, kind: 'file', title: f.name, section: f.path, label: f.name, file: f });
    });
    var all = interactions.concat(others);
    return { interactions: interactions, others: others, all: all, byId: new Map(all.map(function(i){ return [i.id, i]; })) };
  }
  function sideFile(item, side){ return !item ? null : item.kind === 'file' ? item.file : (item[side] || null); }
  function compareFiles(leftFile, rightFile, opts){
    var lt = textOf(leftFile), rt = textOf(rightFile);
    if (!leftFile || !rightFile) return { mode:'missing', missing:true, changes:[], summary:{added:0,removed:0,changed:0,type:0,total:0}, equal:false, leftText:lt, rightText:rt };
    var lp = safeJson(lt), rp = safeJson(rt);
    if (!lp.error && !rp.error) {
      var r = compareValues(lp.data, rp.data, opts);
      return { mode:'json', missing:false, equal:r.equal, changes:r.changes, summary:summarizeChanges(r.changes), truncated:r.truncated, leftText:JSON.stringify(r.left, null, 2), rightText:JSON.stringify(r.right, null, 2) };
    }
    var d = lineDiff(lt, rt);
    var ch = d.rows.filter(function(x){ return x.type !== 'same'; });
    var sum = { added: ch.filter(function(x){ return x.type==='add'; }).length, removed: ch.filter(function(x){ return x.type==='remove'; }).length, changed:0, type:0, total:ch.length };
    return { mode:'text', missing:false, equal:ch.length===0, changes:[], summary:sum, leftText:lt, rightText:rt, invalid: lp.error ? 'left' : 'right' };
  }
  function compareSets(a, b, opts){
    var request = compareFiles(sideFile(a, 'request'), sideFile(b, 'request'), opts);
    var response = compareFiles(sideFile(a, 'response'), sideFile(b, 'response'), opts);
    var meta = [
      ['Method', a.method || '—', b.method || '—'],
      ['URL', a.url || '—', b.url || '—'],
      ['Status', a.status != null ? String(a.status) : '—', b.status != null ? String(b.status) : '—'],
      ['Duration', a.duration != null ? a.duration + ' ms' : '—', b.duration != null ? b.duration + ' ms' : '—']
    ].filter(function(r){ return r[1] !== '—' || r[2] !== '—'; })
     .map(function(r){ return { label:r[0], a:r[1], b:r[2], same:r[1]===r[2] }; });
    return { request:request, response:response, meta:meta, metaDiffs:meta.filter(function(r){ return !r.same; }).length };
  }

  /* ---------- Reusable UI Components ---------- */
  function collectJsonPaths(val, path, out, depth){
    if (depth > 6 || val === null || typeof val !== 'object') return out;
    var entries = Array.isArray(val) ? val.map(function(v, i){ return [i, v]; }) : Object.entries(val);
    if (entries.length) out.push(path);
    entries.forEach(function(p){ collectJsonPaths(p[1], Array.isArray(val) ? path + '[' + p[0] + ']' : path + '.' + p[0], out, depth + 1); });
    return out;
  }

  function flattenJsonRows(value, collapsedSet){
    var rows = [];
    function walk(key, val, path, depth, isLast){
      var comma = isLast ? '' : ',';
      if (val === null || typeof val !== 'object') {
        rows.push({ type: 'prim', key: key, val: val, depth: depth, comma: comma });
        return;
      }
      var isArr = Array.isArray(val);
      var entries = isArr ? val.map(function(v, i){ return [i, v]; }) : Object.entries(val);
      var open = !collapsedSet.has(path);
      rows.push({ type: 'open', key: key, isArr: isArr, count: entries.length, path: path, depth: depth, open: open, comma: open ? '' : comma });
      if (open) {
        entries.forEach(function(pair, idx){
          walk(isArr ? null : pair[0], pair[1], isArr ? path + '[' + pair[0] + ']' : path + '.' + pair[0], depth + 1, idx === entries.length - 1);
        });
        rows.push({ type: 'close', isArr: isArr, depth: depth, comma: comma });
      }
    }
    walk(null, value, '$', 0, true);
    return rows;
  }

  function codeContainer(opts){
    var box = el('div', 'fr-code-box');
    var head = el('div', 'fr-code-head');
    var isJson = opts.data !== undefined;
    head.appendChild(icon(isJson ? 'braces' : 'code', 12));
    if (!opts.hideTitle) head.appendChild(el('span', 'fr-code-title', opts.title || 'content'));
    if (opts.subtitle && opts.subtitle !== opts.title) head.appendChild(el('span', 'fr-code-sub', opts.subtitle));
    if (opts.edited) {
      var ed = el('span', '', 'edited');
      ed.style.cssText = 'font-size:9.5px;text-transform:uppercase;letter-spacing:.04em;padding:0 5px;border-radius:3px;background:rgba(191,154,244,0.18);color:var(--code-keyword)';
      head.appendChild(ed);
    }
    var hintEl = el('span', 'fr-shortcut-hint', 'Alt+F find · Esc close');
    head.appendChild(hintEl);
    var hintTimer = null;
    box.onmouseenter = function(){ clearTimeout(hintTimer); hintTimer = setTimeout(function(){ hintEl.classList.add('on'); }, 3000); };
    box.onmouseleave = function(){ clearTimeout(hintTimer); hintEl.classList.remove('on'); };

    var actions = el('div', 'fr-code-actions');
    var searching = false, query = '', matchIdx = 0;
    var collapsedSet = new Set();
    if (isJson) {
      (function initCol(val, path, depth){
        if (val === null || typeof val !== 'object') return;
        if (depth >= 3) collapsedSet.add(path);
        var entries = Array.isArray(val) ? val.map(function(v, i){ return [i, v]; }) : Object.entries(val);
        entries.forEach(function(p){ initCol(p[1], Array.isArray(val) ? path + '[' + p[0] + ']' : path + '.' + p[0], depth + 1); });
      })(opts.data, '$', 0);
    }

    var findBar = el('div', 'fr-code-findbar hidden');
    findBar.appendChild(icon('search', 12));
    var searchInput = el('input', 'fr-code-search');
    searchInput.placeholder = 'Find…';
    searchInput.setAttribute('aria-label', 'Search inside code');
    var findCount = el('span', 'fr-find-count', '');
    var prevMatchBtn = el('button', 'fr-code-btn', '↑'); prevMatchBtn.title = 'Previous match (Shift+Enter)';
    var nextMatchBtn = el('button', 'fr-code-btn', '↓'); nextMatchBtn.title = 'Next match (Enter)';
    var closeSearchBtn = el('button', 'fr-code-btn'); closeSearchBtn.title = 'Exit search (Esc)'; closeSearchBtn.appendChild(icon('x', 12));
    findBar.appendChild(searchInput); findBar.appendChild(findCount); findBar.appendChild(prevMatchBtn); findBar.appendChild(nextMatchBtn); findBar.appendChild(closeSearchBtn);

    var body = el('div', 'fr-code-body fr-scroll-dark');
    body.tabIndex = 0;
    body.setAttribute('aria-label', 'Code content');
    if (opts.maxHeight) body.style.maxHeight = opts.maxHeight;

    var rawCode = String(opts.code != null ? opts.code : (isJson ? JSON.stringify(opts.data, null, 2) : ''));
    var lines = rawCode.split('\\n');
    var highlighted = null;
    var displayedLines = lines.slice(0, 2500);
    var folds = isJson ? new Map() : indentationFolds(displayedLines);
    var matches = [], activeMatch;
    function clearHighlights(){
      var all = CSS.highlights && CSS.highlights.get('xr-code-match');
      var current = CSS.highlights && CSS.highlights.get('xr-code-match-active');
      if (all) matches.forEach(function(match){ all.delete(match); });
      if (current && activeMatch) current.delete(activeMatch);
    }
    function updateSearch(){
      clearHighlights();
      matches = searching ? findCodeMatches(body, query.trim()) : [];
      activeMatch = matches[matchIdx % matches.length];
      findCount.textContent = query.trim() ? (matches.length ? ((matchIdx % matches.length) + 1) + '/' + matches.length : '0') : '';
      if (!activeMatch) return;
      if (CSS.highlights) {
        var all = CSS.highlights.get('xr-code-match') || new Highlight();
        var current = CSS.highlights.get('xr-code-match-active') || new Highlight();
        current.priority = 1;
        matches.forEach(function(match){ all.add(match); });
        current.add(activeMatch);
        CSS.highlights.set('xr-code-match', all);
        CSS.highlights.set('xr-code-match-active', current);
      }
      var match = activeMatch.getBoundingClientRect(), viewport = body.getBoundingClientRect();
      if (match.top < viewport.top + 30 || match.bottom > viewport.bottom) body.scrollTop += match.top - viewport.top - body.clientHeight / 2;
      if (match.left < viewport.left || match.right > viewport.right) body.scrollLeft += match.left - viewport.left - body.clientWidth / 2;
    }
    function closeSearch(){
      searching = false;
      query = searchInput.value = '';
      matchIdx = 0;
      searchBtn.classList.remove('active');
      findBar.classList.add('hidden');
      updateSearch();
      body.focus({ preventScroll: true });
    }
    function stepMatch(direction){
      if (!matches.length) return;
      matchIdx = (matchIdx + direction + matches.length) % matches.length;
      updateSearch();
    }

    function renderBody(){
      body.innerHTML = '';
      if (opts.error) {
        var err = el('div', '', opts.error);
        err.style.cssText = 'padding:6px 12px;border-bottom:1px solid rgba(241,120,112,0.3);background:rgba(241,120,112,0.1);color:var(--code-error);font-size:11.5px';
        body.appendChild(err);
      }
      if (isJson) {
        var tree = el('div', 'fr-jtree');
        var jRows = flattenJsonRows(opts.data, collapsedSet);
        jRows.forEach(function(r, idx){
          var row = el('div', 'fr-line');
          if (r.type === 'open') row.style.cursor = 'pointer';
          row.appendChild(el('span', 'fr-ln', String(idx + 1)));
          if (r.type === 'open') {
            var arrBtn = el('button', 'fr-jarrow', r.open ? '▾' : '▸');
            arrBtn.setAttribute('aria-label', r.open ? 'Collapse' : 'Expand');
            arrBtn.setAttribute('aria-expanded', String(r.open));
            var toggleRow = function(e){
              if (e) e.stopPropagation();
              if (collapsedSet.has(r.path)) collapsedSet.delete(r.path); else collapsedSet.add(r.path);
              renderBody();
            };
            arrBtn.onclick = toggleRow;
            row.onclick = toggleRow;
            row.appendChild(arrBtn);
          } else {
            row.appendChild(el('span', 'fr-jarrow'));
          }
          var src = el('span', 'fr-src');
          src.setAttribute('data-code-text', '');
          src.style.paddingLeft = (r.depth * 14) + 'px';
          if (r.type === 'open') {
            if (r.key !== null && r.key !== undefined) {
              src.appendChild(el('span', 'tk-key', JSON.stringify(String(r.key))));
              src.appendChild(el('span', 'tk-bracket', ': '));
            }
            if (r.open) {
              src.appendChild(el('span', 'tk-bracket', r.isArr ? '[' : '{'));
            } else {
              var sum = el('span', 'tk-comment fr-jtoggle-inline', r.isArr ? ('[ … ' + r.count + ' items ]') : ('{ … ' + r.count + ' properties }'));
              sum.onclick = function(){ collapsedSet.delete(r.path); renderBody(); };
              src.appendChild(sum);
              if (r.comma) src.appendChild(el('span', 'tk-bracket', r.comma));
            }
          } else if (r.type === 'close') {
            src.appendChild(el('span', 'tk-bracket', (r.isArr ? ']' : '}') + r.comma));
          } else {
            if (r.key !== null && r.key !== undefined) {
              src.appendChild(el('span', 'tk-key', JSON.stringify(String(r.key))));
              src.appendChild(el('span', 'tk-bracket', ': '));
            }
            var cls = r.val === null ? 'tk-bool' : typeof r.val === 'number' ? 'tk-number' : typeof r.val === 'boolean' ? 'tk-bool' : 'tk-string';
            src.appendChild(el('span', cls, JSON.stringify(r.val)));
            if (r.comma) src.appendChild(el('span', 'tk-bracket', r.comma));
          }
          row.appendChild(src);
          tree.appendChild(row);
        });
        body.appendChild(tree);
        if (searching) updateSearch();
        return;
      }
      if (!highlighted) highlighted = highlightLines(rawCode, opts.language || 'text');
      var hiddenUntil = 0;
      displayedLines.forEach(function(_line, i){
        if (i < hiddenUntil) return;
        var row = el('div', 'fr-line');
        row.appendChild(el('span', 'fr-ln', String(i + 1)));
        var end = folds.get(i), folded = end !== undefined && collapsedSet.has(i);
        if (end !== undefined) {
          var toggle = el('button', 'fr-jarrow', folded ? '▸' : '▾');
          toggle.setAttribute('aria-label', (folded ? 'Expand' : 'Collapse') + ' block at line ' + (i + 1));
          toggle.setAttribute('aria-expanded', String(!folded));
          toggle.setAttribute('data-code-fold', String(i));
          toggle.onclick = function(){
            if (collapsedSet.has(i)) collapsedSet.delete(i); else collapsedSet.add(i);
            renderBody();
            var replacement = body.querySelector('[data-code-fold="' + i + '"]');
            if (replacement) replacement.focus({ preventScroll: true });
          };
          row.appendChild(toggle);
        } else row.appendChild(el('span', 'fr-jarrow'));
        var src = el('span', 'fr-src');
        src.setAttribute('data-code-text', '');
        src.innerHTML = highlighted[i] || ' ';
        row.appendChild(src);
        if (folded) {
          row.appendChild(el('span', 'tk-comment', '… ' + (end - i - 1) + ' lines'));
          hiddenUntil = end;
        }
        body.appendChild(row);
      });
      if (searching) updateSearch();
    }

    var searchBtn = el('button', 'fr-code-btn'); searchBtn.title = 'Find inside (Alt+F)'; searchBtn.appendChild(icon('search', 12));
    var openSearch = function(){
      searching = true;
      searchBtn.classList.add('active');
      findBar.classList.remove('hidden');
      searchInput.focus({ preventScroll: true });
      updateSearch();
    };
    searchBtn.onclick = function(){ if (searching) closeSearch(); else openSearch(); };
    closeSearchBtn.onclick = closeSearch;
    prevMatchBtn.onclick = function(){ stepMatch(-1); };
    nextMatchBtn.onclick = function(){ stepMatch(1); };
    searchInput.oninput = function(){ query = searchInput.value; matchIdx = 0; updateSearch(); };
    searchInput.onkeydown = function(e){
      if (e.key === 'Enter') { e.preventDefault(); stepMatch(e.shiftKey ? -1 : 1); }
      else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); closeSearch(); }
    };
    box.tabIndex = -1;
    box.onmousedown = function(){ box.classList.add('scroll-active'); };
    box.onclick = function(){ box.classList.add('scroll-active'); };
    box.onfocusout = function(e){ if (!box.contains(e.relatedTarget)) box.classList.remove('scroll-active'); };
    box.onkeydown = function(e){
      if (isPageSearchShortcut(e)) { e.preventDefault(); e.stopPropagation(); openSearch(); }
      else if (e.target === body && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault(); box.classList.add('scroll-active');
      } else if (e.key === 'Escape') {
        box.classList.remove('scroll-active');
        if (searching) { e.stopPropagation(); closeSearch(); }
        else if (box.classList.contains('fullscreen')) { e.stopPropagation(); box.classList.remove('fullscreen'); }
      }
    };
    actions.appendChild(searchBtn);

    if (isJson || folds.size) {
      var expBtn = el('button', 'fr-code-btn', 'Expand');
      expBtn.onclick = function(){ collapsedSet.clear(); renderBody(); };
      var colBtn = el('button', 'fr-code-btn', 'Collapse');
      colBtn.onclick = function(){ collapsedSet = new Set(isJson ? collectJsonPaths(opts.data, '$', [], 0) : folds.keys()); renderBody(); };
      actions.appendChild(expBtn);
      actions.appendChild(colBtn);
    }
    var copyBtn = el('button', 'fr-code-btn', 'Copy');
    copyBtn.onclick = function(){ copyText(rawCode, copyBtn); };
    actions.appendChild(copyBtn);

    var fullBtn = el('button', 'fr-code-btn'); fullBtn.title = 'Fullscreen'; fullBtn.appendChild(icon('maximize', 12));
    fullBtn.onclick = function(){ box.classList.toggle('fullscreen'); };
    actions.appendChild(fullBtn);

    if (opts.action) actions.prepend(opts.action);
    head.appendChild(actions);
    box.appendChild(head);
    box.appendChild(findBar);
    box.appendChild(body);
    if (opts.footer) actions.prepend(opts.footer);
    renderBody();
    return box;
  }

  function tableBlock(headers, rows, title, renderCell){
    var card = el('div', 'fr-table-card');
    var bar = el('div', 'fr-table-bar');
    bar.appendChild(icon('sheet', 13, 'c-subtle'));
    var label = el('span', 'c-subtle', title || (rows.length + ' rows'));
    label.style.fontSize = '11.5px';
    bar.appendChild(label);

    var searchWrap = el('div', 'fr-input-wrap'); searchWrap.style.marginLeft = 'auto'; searchWrap.style.width = '180px';
    var si = el('span', 'fr-input-icon'); si.appendChild(icon('search', 12));
    var inp = el('input', 'fr-input'); inp.style.height = '24px'; inp.style.fontSize = '11.5px'; inp.placeholder = 'Filter rows…';
    inp.setAttribute("data-page-search", ""); inp.setAttribute("aria-keyshortcuts", "Alt+F");
    searchWrap.appendChild(si); searchWrap.appendChild(inp);
    bar.appendChild(searchWrap);
    card.appendChild(bar);

    var scroll = el('div', 'fr-table-scroll fr-scroll-thin');
    scroll.tabIndex = 0;
    scroll.setAttribute('role', 'region');
    scroll.setAttribute('aria-label', title || 'Table rows');
    var table = el('table', 'fr-table');
    var thead = el('thead'), tbody = el('tbody');
    table.appendChild(thead); table.appendChild(tbody);
    scroll.appendChild(table); card.appendChild(scroll);

    var sortCol = -1, sortDir = 1, q = '', page = 0;
    var paging = el('div', 'fr-table-bar');
    card.appendChild(paging);

    function renderRows(){
      thead.innerHTML = ''; tbody.innerHTML = '';
      var hr = el('tr');
      (headers || []).forEach(function(h, idx){
        var th = el('th', 'sortable');
        th.appendChild(el('span', '', h));
        th.appendChild(el('span', 'fr-sort-slot', sortCol === idx ? (sortDir === 1 ? '↑' : '↓') : ''));
        th.onclick = function(){
          if (sortCol === idx) sortDir = -sortDir; else { sortCol = idx; sortDir = 1; }
          renderRows();
        };
        hr.appendChild(th);
      });
      thead.appendChild(hr);

      var list = rows || [];
      if (q) {
        list = list.filter(function(r){
          return r.some(function(cell){ return String(cell == null ? '' : cell).toLowerCase().indexOf(q) >= 0; });
        });
      }
      if (sortCol >= 0) {
        list = list.slice().sort(function(a, b){
          var av = a[sortCol], bv = b[sortCol];
          var an = Number(av), bn = Number(bv);
          if (av !== '' && bv !== '' && !isNaN(an) && !isNaN(bn)) return (an - bn) * sortDir;
          return naturalCompare(av, bv) * sortDir;
        });
      }
      if (!list.length) {
        var emptyTr = el('tr'), td = el('td', 'c-subtle', 'No matching rows.');
        td.colSpan = Math.max(1, (headers || []).length); td.style.textAlign = 'center'; td.style.padding = '20px';
        emptyTr.appendChild(td); tbody.appendChild(emptyTr);
        paging.replaceChildren(); paging.hidden = true;
        return;
      }
      var size = 100;
      var last = Math.max(0, Math.ceil(list.length / size) - 1);
      page = Math.min(page, last);
      list.slice(page * size, (page + 1) * size).forEach(function(r){
        var tr = el('tr');
        (headers || []).forEach(function(_h, i){
          var custom = renderCell && renderCell(r, i);
          var cell = el('td', '', custom || r[i] == null ? '' : String(r[i]));
          if (custom) cell.appendChild(custom);
          tr.appendChild(cell);
        });
        tbody.appendChild(tr);
      });
      paging.replaceChildren();
      paging.hidden = last === 0;
      if (last > 0) {
        var previous = el('button', 'fr-btn ghost sm', 'Previous');
        previous.disabled = page === 0;
        previous.onclick = function(){ page -= 1; renderRows(); };
        var next = el('button', 'fr-btn ghost sm', 'Next');
        next.disabled = page === last;
        next.onclick = function(){ page += 1; renderRows(); };
        var range = el('span', 'c-subtle', (page * size + 1) + '–' + Math.min(list.length, (page + 1) * size) + ' of ' + list.length + ' rows');
        range.setAttribute('aria-live', 'polite');
        paging.append(previous, range, next);
      }
    }
    inp.oninput = function(){ q = inp.value.trim().toLowerCase(); page = 0; renderRows(); };
    renderRows();
    return card;
  }

  function diffTwoEl(left, right, leftLabel, rightLabel, language, onlyChanges){
    var d = lineDiff(left, right);
    var lh = highlightLines(left, language || 'json');
    var rh = highlightLines(right, language || 'json');
    var visible = onlyChanges ? withContext(d.rows, 2) : d.rows;
    var changed = d.rows.some(function(r){ return r.type !== 'same'; });

    var box = el('div', 'fr-diff-box');
    var head = el('div', 'fr-diff-head');
    var lHead = el('div'); lHead.appendChild(icon('file', 11)); lHead.appendChild(el('span', '', leftLabel || 'Left'));
    var rHead = el('div'); rHead.appendChild(icon('file', 11)); rHead.appendChild(el('span', '', rightLabel || 'Right'));
    head.appendChild(lHead); head.appendChild(rHead);
    box.appendChild(head);

    if (!changed) {
      var sameMsg = el('div', '', 'No differences after the selected options.');
      sameMsg.style.cssText = 'padding:10px 12px;font-size:11.5px;color:var(--code-comment)';
      box.appendChild(sameMsg);
    }

    var panes = el('div', 'fr-diff-panes');
    var leftPane = el('div', 'fr-diff-pane fr-scroll-dark');
    var rightPane = el('div', 'fr-diff-pane fr-scroll-dark');
    leftPane.tabIndex = rightPane.tabIndex = 0;
    leftPane.setAttribute('role', 'region');
    rightPane.setAttribute('role', 'region');
    leftPane.setAttribute('aria-label', leftLabel || 'Left code');
    rightPane.setAttribute('aria-label', rightLabel || 'Right code');
    var leftInner = el('div', 'fr-diff-inner');
    var rightInner = el('div', 'fr-diff-inner');

    function makeCell(side, row, lineNo, html, tone){
      if ((side === 'left' && row.type === 'add') || (side === 'right' && row.type === 'remove')) {
        var emp = el('div', 'fr-dline empty'); emp.innerHTML = '&nbsp;'; return emp;
      }
      var cell = el('div', 'fr-dline' + (tone ? ' ' + tone : ''));
      cell.appendChild(el('span', 'fr-dln', lineNo ? String(lineNo) : ''));
      cell.appendChild(el('span', 'fr-dsign', tone === 'add' ? '+' : tone === 'remove' ? '−' : ''));
      var txt = el('span', 'fr-dtext');
      txt.innerHTML = html || ' ';
      cell.appendChild(txt);
      return cell;
    }

    visible.forEach(function(row){
      if (row.type === 'skip') {
        var sk = '⋯ ' + row.count + ' unchanged line' + (row.count === 1 ? '' : 's');
        leftInner.appendChild(el('div', 'fr-dskip', sk));
        rightInner.appendChild(el('div', 'fr-dskip', sk));
        return;
      }
      leftInner.appendChild(makeCell('left', row, row.leftLine, row.leftLine ? lh[row.leftLine - 1] : '', row.type === 'remove' ? 'remove' : ''));
      rightInner.appendChild(makeCell('right', row, row.rightLine, row.rightLine ? rh[row.rightLine - 1] : '', row.type === 'add' ? 'add' : ''));
    });

    var syncing = false;
    function sync(src, dst){
      if (syncing) return;
      syncing = true;
      dst.scrollLeft = src.scrollLeft;
      dst.scrollTop = src.scrollTop;
      requestAnimationFrame(function(){ syncing = false; });
    }
    leftPane.onscroll = function(){ sync(leftPane, rightPane); };
    rightPane.onscroll = function(){ sync(rightPane, leftPane); };

    leftPane.appendChild(leftInner);
    rightPane.appendChild(rightInner);
    panes.appendChild(leftPane);
    panes.appendChild(rightPane);
    box.appendChild(panes);
    return box;
  }

  function methodBadge(m){ return m ? el('span', 'fr-method m-' + m, m) : null; }
  function statusBadge(s){ return s != null && s !== '' ? el('span', 'fr-status-code ' + (Number(s) < 400 ? 'ok' : 'warn'), String(s)) : null; }
  function changeSummaryEl(summary, equal){
    if (equal) return el('span', 'fr-chip success', 'identical');
    var wrap = el('span', 'tabular'); wrap.style.cssText = 'display:inline-flex;gap:8px;font-size:11.5px';
    if (summary.changed) wrap.appendChild(el('span', 'c-warning', summary.changed + ' changed'));
    if (summary.added) wrap.appendChild(el('span', 'c-success', '+' + summary.added + ' added'));
    if (summary.removed) wrap.appendChild(el('span', 'c-destructive', '−' + summary.removed + ' removed'));
    if (summary.type) wrap.appendChild(el('span', 'c-info', summary.type + ' type'));
    return wrap;
  }

  function renderMarkdownBlock(text, title){
    var wrap = el('div');
    var bar = el('div', 'fr-md-tabs');
    if (title) bar.appendChild(el('span', 'fr-md-title', title));
    var source = false;
    var bSrc = el('button', 'fr-btn ghost sm fr-md-source');
    bSrc.appendChild(icon('code', 13));
    var copy = el('button', 'fr-btn ghost sm');
    copy.appendChild(icon('copy', 13));
    copy.title = 'Copy Markdown';
    copy.setAttribute('aria-label', copy.title);
    copy.onclick = function(){ copyText(text.raw || ''); };
    bar.append(bSrc, copy);
    wrap.appendChild(bar);
    var holder = el('div');
    wrap.appendChild(holder);
    function show(){
      bSrc.title = source ? 'Hide source' : 'Show source';
      bSrc.setAttribute('aria-label', bSrc.title);
      bSrc.setAttribute('aria-pressed', String(source));
      bSrc.classList.toggle('active', source);
      holder.innerHTML = '';
      if (source) {
        holder.appendChild(codeContainer({ hideTitle: true, language: 'markdown', code: text.raw || '' }));
      } else {
        var md = el('div', 'fr-md');
        md.innerHTML = text.html || ('<pre>' + escapeHtml(text.raw || '') + '</pre>');
        holder.appendChild(md);
      }
    }
    bSrc.onclick = function(){ source = !source; show(); };
    show();
    return wrap;
  }

  function mdToHtml(source){
    function inline(txt){
      var o = escapeHtml(txt);
      o = o.replace(/\`([^\`]+)\`/g, '<code class="md-inline-code">$1</code>');
      o = o.replace(/\\*\\*([^*]+)\\*\\*/g, '<strong>$1</strong>');
      o = o.replace(/(^|[^*])\\*([^*\\n]+)\\*/g, '$1<em>$2</em>');
      return o;
    }
    var isTR = function(l){ return /^\\s*\\|.*\\|\\s*$/.test(l); };
    var isTS = function(l){ return /^\\s*\\|(\\s*:?-+:?\\s*\\|)+\\s*$/.test(l); };
    var lines = String(source || '').replace(/\\r\\n/g, '\\n').split('\\n');
    var out = [], i = 0, para = [];
    function flush(){ if (para.length) { out.push('<p>' + inline(para.join(' ')) + '</p>'); para = []; } }
    while (i < lines.length) {
      var l = lines[i];
      if (!l.trim()) { flush(); i++; continue; }
      var f = l.match(/^\\s*\`\`\`(\\w+)?\\s*$/);
      if (f) {
        flush(); var lang = f[1] || 'text', body = []; i++;
        while (i < lines.length && !/^\\s*\`\`\`\\s*$/.test(lines[i])) { body.push(lines[i]); i++; }
        i++;
        out.push('<div class="md-codeblock"><pre><code>' + highlightLines(body.join('\\n'), lang).join('\\n') + '</code></pre></div>');
        continue;
      }
      var h = l.match(/^(#{1,6})\\s+(.*)$/);
      if (h) { flush(); var lvl = Math.min(h[1].length + 1, 6); out.push('<h'+lvl+'>'+inline(h[2])+'</h'+lvl+'>'); i++; continue; }
      if (/^\\s*(---|\\*\\*\\*|___)\\s*$/.test(l)) { flush(); out.push('<hr />'); i++; continue; }
      if (isTR(l) && isTS(lines[i+1] || '')) {
        flush();
        var hdrs = l.trim().slice(1, -1).split('|').map(function(c){ return c.trim(); });
        i += 2;
        var rows = [];
        while (i < lines.length && isTR(lines[i])) { rows.push(lines[i].trim().slice(1, -1).split('|').map(function(c){ return c.trim(); })); i++; }
        out.push('<table class="md-table"><thead><tr>' + hdrs.map(function(c){ return '<th>'+inline(c)+'</th>'; }).join('') + '</tr></thead><tbody>' + rows.map(function(r){ return '<tr>'+r.map(function(c){ return '<td>'+inline(c)+'</td>'; }).join('')+'</tr>'; }).join('') + '</tbody></table>');
        continue;
      }
      if (/^\\s*>\\s?/.test(l)) {
        flush(); var q = [];
        while (i < lines.length && /^\\s*>\\s?/.test(lines[i])) { q.push(lines[i].replace(/^\\s*>\\s?/, '')); i++; }
        out.push('<blockquote>' + inline(q.join(' ')) + '</blockquote>');
        continue;
      }
      var b = l.match(/^(\\s*)([-*+]|\\d+\\.)\\s+(.*)$/);
      if (b) {
        flush(); var ord = /\\d/.test(b[2]), items = [], base = b[1].length;
        while (i < lines.length) {
          var bm = lines[i].match(/^(\\s*)([-*+]|\\d+\\.)\\s+(.*)$/);
          if (!bm || bm[1].length < base) break;
          var task = bm[3].match(/^\\[([ xX])\\]\\s+(.*)$/);
          items.push({ text: task ? task[2] : bm[3], nested: bm[1].length > base, task: task ? task[1].toLowerCase() === 'x' : null }); i++;
        }
        var tag = ord ? 'ol' : 'ul';
        var hasTasks = items.some(function(it){ return it.task !== null; });
        out.push('<'+tag+(hasTasks?' class="md-task-list"':'')+'>' + items.map(function(it){
          var cls = [it.nested?'md-nested':'', it.task!==null?'md-task-item':''].filter(Boolean).join(' ');
          var cb = it.task !== null ? '<input type="checkbox" disabled'+(it.task?' checked':'')+' class="md-checkbox" />' : '';
          return '<li'+(cls?' class="'+cls+'"':'')+'>'+cb+inline(it.text)+'</li>';
        }).join('') + '</'+tag+'>');
        continue;
      }
      para.push(l.trim()); i++;
    }
    flush();
    return out.join('\\n');
  }
  function formatGherkin(source){
    var lines = String(source == null ? '' : source).split('\\n');
    var isT = function(l){ return /^\\s*\\|.*\\|\\s*$/.test(l); };
    var out = [], i = 0;
    while (i < lines.length) {
      if (!isT(lines[i])) { out.push(lines[i]); i++; continue; }
      var rows = [], ind = (lines[i].match(/^(\\s*)/) || ['',''])[1];
      while (i < lines.length && isT(lines[i])) {
        rows.push(lines[i].trim().slice(1, -1).split('|').map(function(c){ return c.trim(); }));
        i++;
      }
      var cols = rows.reduce(function(m, r){ return Math.max(m, r.length); }, 0);
      var widths = new Array(cols).fill(0);
      rows.forEach(function(r){ for (var c = 0; c < cols; c++) widths[c] = Math.max(widths[c], (r[c] || '').length); });
      rows.forEach(function(r){
        var pad = [];
        for (var c = 0; c < cols; c++) { var v = r[c] || ''; pad.push(v + new Array(Math.max(0, widths[c] - v.length) + 1).join(' ')); }
        out.push(ind + '| ' + pad.join(' | ') + ' |');
      });
    }
    return out.join('\\n');
  }

  function fmtDurSec(s){
    if (s == null) return '—';
    var n = Number(s) || 0;
    if (n <= 0) return '0 ms';
    if (n < 1) return Math.round(n * 1000) + ' ms';
    if (n < 60) return n.toFixed(n < 10 ? 2 : 1) + ' s';
    var m = Math.floor(n / 60);
    return m + 'm ' + Math.round(n % 60) + 's';
  }

  function isHttpsUrl(s){ return typeof s === 'string' && s.slice(0, 8).toLowerCase() === 'https://'; }
  function endsWithZip(s){ return typeof s === 'string' && s.slice(-4).toLowerCase() === '.zip'; }
  var isFileProto = typeof window !== 'undefined' && window.location && window.location.protocol === 'file:';

  var resolveTraceAction = ${t.toString()};
  function openOfflineTrace(trace, selected){
    var title = selected ? 'Playwright trace action' : 'Playwright trace';
    var dialog = el('dialog', 'fr-modal xr-trace-dialog');
    dialog.setAttribute('aria-label', title);
    var head = el('div', 'fr-panel-head');
    head.appendChild(el('h2', 'fr-panel-title', title));
    var close = el('button', 'fr-btn subtle sm', 'Close');
    close.onclick = function(){ dialog.close(); };
    head.appendChild(close); dialog.appendChild(head);
    function section(title, rows){
      if (!rows.length) return;
      var details = el('details', 'fr-panel');
      details.open = title === 'Actions';
      details.appendChild(el('summary', '', title + ' (' + rows.length + ')'));
      rows.forEach(function(line){ details.appendChild(el('pre', 'fr-tr-pre', line)); });
      dialog.appendChild(details);
    }
    if (selected) {
      dialog.appendChild(el('h3', 'fr-panel-title', selected.title));
      dialog.appendChild(el('p', 'c-subtle', selected.stream + ' · ' + selected.callId));
      if (Number.isFinite(selected.end) && Number.isFinite(selected.start)) dialog.appendChild(el('p', '', Math.round(selected.end - selected.start) + ' ms'));
      if (selected.error) dialog.appendChild(el('pre', 'fr-tr-pre', selected.error));
    } else {
      section('Actions', (trace.actions || []).map(function(a){
        return a.title + (typeof a.end === 'number' && typeof a.start === 'number' ? ' · ' + Math.round(a.end - a.start) + ' ms' : '') + (a.error ? '\\n' + a.error : '');
      }));
      section('Network', (trace.requests || []).map(function(r){
        return [r.method, r.status, r.url].filter(Boolean).join(' ');
      }));
      section('Console and events', (trace.messages || []).map(function(m){ return m.type + ' · ' + m.message; }));
      if (trace.screenshots && trace.screenshots.length) {
        var shots = el('div', 'fr-tr-att-grid');
        trace.screenshots.forEach(function(frame, index){
          var image = document.createElement('img'); image.className = 'fr-thumb';
          image.alt = 'Recorded frame ' + (index + 1); image.src = frame.src; shots.appendChild(image);
        });
        dialog.appendChild(shots);
      }
      if (dialog.children.length === 1) dialog.appendChild(el('p', 'c-subtle', 'No supported events were recorded in this trace.'));
    }
    dialog.addEventListener('click', function(event){
      if (event.target !== dialog) return;
      var rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });
    dialog.addEventListener('close', function(){ dialog.remove(); });
    document.body.appendChild(dialog); dialog.showModal();
  }

  function openPwTraceOnline(urlOrData, fileName, opts){
    opts = opts || {};
    var noteEl = opts.noteEl || null;
    var trace = payload.offlineTraces && payload.offlineTraces[opts.assetId];
    if (trace) { openOfflineTrace(trace); return; }
    if (!payload.localOnly && isHttpsUrl(urlOrData)) {
      window.open('https://trace.playwright.dev/?trace=' + encodeURIComponent(urlOrData), '_blank', 'noopener,noreferrer');
      return;
    }
    if (!payload.localOnly && isFileProto && payload.appUrl && opts.relPath) {
      if (typeof window.showDirectoryPicker === 'function') {
        var target = String(payload.appUrl).replace(/\\/+$/, '') + '/#open-trace=' + encodeURIComponent(opts.relPath);
        window.open(target, '_blank', 'noopener,noreferrer');
        return;
      }
      if (noteEl) noteEl.textContent = 'This browser lacks folder access (Chrome/Edge required) — downloaded trace for trace.playwright.dev.';
    } else if (!payload.localOnly && isFileProto && noteEl) {
      if (!payload.appUrl) noteEl.textContent = 'xReporter app URL is not configured — downloaded trace for trace.playwright.dev.';
      else if (!opts.relPath) noteEl.textContent = 'Export was not saved to a connected folder — downloaded trace for trace.playwright.dev.';
    }
    if (urlOrData && (!payload.localOnly || urlOrData.startsWith('data:application/zip'))) {
      var dl = document.createElement('a');
      dl.href = urlOrData;
      dl.download = fileName || 'trace.zip';
      document.body.appendChild(dl);
      dl.click();
      dl.remove();
    }
    if (!payload.localOnly) window.open('https://trace.playwright.dev/', '_blank', 'noopener,noreferrer');
  }

  function appendTraceNote(container, hasRelLayout){
    if (!isFileProto || payload.localOnly) return null;
    var note = el('span', 'c-subtle', 'Opens in xReporter if your folder is connected; otherwise downloads the trace.');
    note.style.fontSize = '11px';
    if (!hasRelLayout && !payload.appUrl) note.title = 'APP_URL not configured';
    container.appendChild(note);
    return note;
  }

  function resultLabel(status){
    var key=String(status || 'Unknown').toLowerCase();
    var meta=statusMeta(key);
    return key==='passed'||key==='failed' ? icon(meta[0],15,meta[1]) : document.createTextNode(status || 'Unknown');
  }
  function statusMeta(status){
    if (status === 'passed') return ['tick', 'c-success'];
    if (status === 'failed') return ['cross', 'c-destructive'];
    if (status === 'skipped') return ['skipped', 'c-subtle'];
    return ['file', 'c-subtle'];
  }

  function renderAttemptSteps(steps){
    var sb = el('div', 'fr-tr-steps');
    var parents=[];
    steps.forEach(function(s,i){
      var depth=s.depth||0;
      while(parents.length && parents.at(-1).depth>=depth)parents.pop();
      var parent=parents.length?parents.at(-1).node:sb;
      if(s.group&&steps[i-1]?.group!==s.group)parent.appendChild(el('h4','c-subtle',s.group));
      var more=s.error||s.docString||s.rows?.length||steps[i+1]?.depth>depth;
      if(more){
        var part=el('details');parent.appendChild(part);parent=part;
        parents.push({depth:depth,node:part});
      }
      if(s.status==='failed')parents.forEach(function(p){p.node.open=true;});
      if (more && s.status==='failed' && s.error) parent.classList.add('fr-step-error');
      var sr = el(more?'summary':'div', 'fr-tr-step');sr.dataset.verdict=s.status;
      if(more)sr.appendChild(icon('chevronRight',18,'c-subtle'));else sr.appendChild(el('span','fr-step-indent'));
      sr.style.paddingInlineStart = 'calc(var(--radius-xl) + ' + depth + ' * var(--radius-2xl))';
      var stm = statusMeta(s.status);
      sr.appendChild(s.pending||s.status==="skipped"?el('span','c-subtle',s.pending?'!':'–'):icon(stm[0],14,stm[1]));
      var kw=s.keyword||(s.title||"").match(/^(Given|When|Then|And|But|\\*)\\s+/i)?.[1];
      var stt=el("span");stt.style.flex="1";
      if(kw){
        sr.appendChild(el("strong","fr-gk-key",kw));
        var phrase=s.title.startsWith(kw+" ")?s.title.slice(kw.length+1):s.title;
        phrase.split(/("[^"]*"|'[^']*'|<[^>]+>|-?\\d+(?:\\.\\d+)?)/g).forEach(function(v,i){stt.appendChild(el("span",i%2?"fr-gk-param":"",v))});
      }else stt.textContent=s.title;
      if(s.status==="skipped")sr.style.opacity=".65";
      sr.appendChild(stt);
      sr.appendChild(el('span', 'c-subtle tabular', s.status==='skipped'?'–':fmtDurSec(s.duration)));
      parent.appendChild(sr);
      if(s.rows?.length)parent.appendChild(el("pre","fr-tr-pre",s.rows.map(function(r){return r.join("  ");}).join("\\n")));
      if (s.docString) parent.appendChild(el('pre','fr-tr-pre',s.docString));
      if (s.error) {
        var message=el('p','fr-step-error-text',s.error);
        message.style.paddingInlineStart='calc(var(--radius-xl) + 2.75rem + '+depth+' * var(--radius-2xl))';
        parent.appendChild(message);
      }
    });
    return sb;
  }

  function renderErrorContext(att, showName){
    var row=el('div','fr-context');
    row.appendChild(el('span','c-subtle',showName ? att.name || att.path : 'Error context'));
    var copy=el('button','fr-btn ghost sm','Copy');
    copy.setAttribute('aria-label','Copy error context');
    copy.title='Copy error context';
    var view=el('button','fr-btn subtle sm','View');
    view.setAttribute('aria-label','View error context');
    view.setAttribute('aria-haspopup','dialog');
    view.prepend(icon('eye',14));
    copy.disabled=view.disabled=true;
    row.append(copy,view);
    function ready(text){
      if(!text){row.appendChild(el('span','c-subtle','Context unavailable'));return;}
      copy.disabled=view.disabled=false;
      copy.onclick=function(){copyText(text,copy);};
      view.onclick=function(){
        var dialog=el('dialog','fr-modal xr-trace-dialog');
        dialog.setAttribute('aria-label','Error context');
        var header=el('div','fr-panel-head');
        var close=el('button','fr-btn subtle sm','Close');
        close.onclick=function(){dialog.close();};
        header.append(el('h2','fr-panel-title','Error context'),close);
        dialog.append(header,el('pre','fr-tr-pre',text));
        dialog.addEventListener('close',function(){dialog.remove();},{once:true});
        document.body.appendChild(dialog);
        dialog.showModal();
      };
    }
    var src=(att.assetId && assets[att.assetId]) || att.src || att.dataUrl;
    if(att.text)ready(att.text);
    else if(/^data:/i.test(src||''))fetch(src).then(function(res){return res.text()}).then(ready).catch(function(){ready('')});
    else ready('');
    return row;
  }

  function renderTestAttachments(attachments){
    var ag = el('div', 'fr-tr-att-grid');
    attachments.forEach(function(att){
      var asrc = (att.assetId && assets[att.assetId]) || att.src || att.dataUrl;
      if (asrc && (att.contentType || '').indexOf('image/') === 0) {
        var tb = el('button', 'fr-tr-thumb'); tb.type = 'button';
        var im = document.createElement('img'); im.src = asrc; im.alt = att.name || 'Screenshot';
        tb.appendChild(im);
        tb.appendChild(el('span', '', att.name || 'screenshot'));
        tb.onclick = function(){ openLightbox([{ src: asrc, name: att.name }], 0); };
        ag.appendChild(tb);
      } else if (asrc && (att.contentType || '').indexOf('video/') === 0) {
        var vd = document.createElement('video'); vd.src = asrc; vd.controls = true;
        vd.className = 'fr-tr-video';
        ag.appendChild(vd);
      } else if (att.name === 'trace' || endsWithZip(att.path)) {
        var trRow = el('div', 'fr-tr-bar');
        var remoteTrace = !payload.localOnly && isHttpsUrl(att.path) ? att.path : '';
        var traceFile = att.name && endsWithZip(att.name) ? att.name : 'trace.zip';
        if (asrc || remoteTrace || att.relPath) {
          var trNote = null;
          var trBtn = el('button', 'fr-btn subtle sm', 'Open trace');
          trBtn.title = 'Open Playwright trace';
          trBtn.onclick = function(){ openPwTraceOnline(remoteTrace || asrc, traceFile, { relPath: att.relPath, noteEl: trNote, assetId: att.assetId }); };
          trRow.appendChild(trBtn);
          if (!(payload.offlineTraces && payload.offlineTraces[att.assetId])) trNote = appendTraceNote(trRow, Boolean(att.relPath));
        }
        if (asrc) {
          var trDl = el('a', 'fr-btn ghost sm', 'Download');
          trDl.href = asrc; trDl.download = traceFile;
          trRow.appendChild(trDl);
        }
        if (!trRow.childNodes.length) trRow.appendChild(el('span', 'fr-chip', att.name || att.path || 'trace.zip'));
        ag.appendChild(trRow);
      } else if (att.text) {
        ag.appendChild(el('pre', 'fr-tr-pre', att.text));
      } else {
        ag.appendChild(el('span', 'fr-chip', att.name || att.path || 'attachment'));
      }
    });
    return ag;
  }

  function carriesAttemptEvidence(test){
    return [test].concat(test.attempts || []).some(function(run){
      return (run.attachments && run.attachments.length) || run.stdout || run.stderr;
    });
  }
  function renderTestReportView(tests, title, selected, profile){
    var cases = (tests && tests.cases) || [];
    var wrap = el('div', 'fr-tr-wrap');
    wrap.addEventListener('keydown', ${O.toString()});

    if (tests.meta && tests.meta.configurationFailures && tests.meta.configurationFailures.length) {
      var config = el('details', 'fr-panel');
      config.appendChild(el('summary', '', 'Configuration failures (' + tests.meta.configurationFailures.length + ')'));
      tests.meta.configurationFailures.forEach(function(item, index){
        var label = el('p', '', [item.suite, item.name].filter(Boolean).join(' · '));
        if (selected && selected.configurationIndex === index) {
          config.open = true;
          label.id = 'fr-selected-result';
          label.tabIndex = -1;
        }
        config.appendChild(label);
        if (item.stack || item.message) config.appendChild(el('pre', 'fr-tr-pre', item.stack || item.message));
      });
      wrap.appendChild(config);
    }
    var st = {
      status: 'all', project: 'all', tag: 'all', groupBy: profile?.group || 'suite', sortBy: 'default',
      onlySlow: false, onlyMedia: false, query: '', open: new Set(), collapsedSuites: new Set(),
      tabs: {}, attemptIdx: {}
    };


    if (selected && Number.isInteger(selected.caseIndex)) {
      st.open.add(selected.caseIndex);
      if (Number.isInteger(selected.attempt) && cases[selected.caseIndex]?.attempts?.length > 1) {
        st.tabs[selected.caseIndex] = 'retries';
        st.attemptIdx[selected.caseIndex] = selected.attempt;
      }
    }

    function hasMedia(item){
      return item.attachments?.length || item.attempts?.some(function(attempt){ return attempt.attachments?.length; }) || item.stdout || item.stderr;
    }
    var projects = [], tags = [], slowCount = 0, mediaCount = 0, maxDur = 0;
    cases.forEach(function(c){
      if (c.project && projects.indexOf(c.project) < 0) projects.push(c.project);
      (c.tags || []).forEach(function(t){ if (t && tags.indexOf(t) < 0) tags.push(t); });
      var d = Number(c.duration) || 0;
      if (d >= 1) slowCount++;
      if ((c.status==='passed'||c.status==='failed') && d > maxDur && Number.isFinite(d)) maxDur = d;
      if (carriesAttemptEvidence(c)) mediaCount++;
    });
    tags.sort();
    if(projects.length<2 && st.groupBy==='project')st.groupBy='suite';

    var total = (tests && tests.total) || cases.length;
    var passed = (tests && tests.passed) || 0;
    var failed = (tests && tests.failed) || 0;
    var flaky = (tests && tests.flaky) || 0;
    var skipped = (tests && tests.skipped) || 0;
    var unknown = (tests && tests.unknown) || 0;
    var executed = passed + failed;
    var passRate = executed ? Math.round((passed / executed) * 100) : null;

    var card = el('div', 'fr-panel');
    var head = el('div', 'fr-panel-head');
    var hLeft = el('div'); hLeft.style.cssText = 'display:flex;align-items:center;gap:8px;flex-wrap:wrap;min-width:0';
    hLeft.appendChild(el('span', 'fr-chip', (tests && tests.framework) || 'Test report'));
    if (title) {
      var ttl = el('span', 'c-subtle', title); ttl.style.fontFamily = 'var(--mono)';
      hLeft.appendChild(ttl);
    }
    if (tests && tests.meta && tests.meta.version) hLeft.appendChild(el('span', 'fr-chip', 'v' + tests.meta.version));
    if (tests && tests.meta && tests.meta.browser) hLeft.appendChild(el('span', 'fr-chip', tests.meta.browser));
    head.appendChild(hLeft);
    if (failed) {
      var cpFail = el('button', 'fr-btn subtle sm', 'Copy failures');
      cpFail.onclick = function(){
        var failedTxt = cases.filter(function(c){ return c.status === 'failed'; }).map(function(c){
          return 'FAILED: ' + (c.suite ? c.suite + ' › ' : '') + c.name + '\\n' + (c.stack || c.message || '');
        }).join('\\n\\n---\\n\\n');
        copyText(failedTxt, cpFail);
      };
      head.appendChild(cpFail);
    }
    card.appendChild(head);

    var metaRow = el('div', 'fr-context tabular');
    if(projects.length===1 && projects[0]!==tests.meta?.browser)metaRow.appendChild(el('span','',projects[0]));
    if (passRate != null) metaRow.appendChild(el('span', '', 'Pass rate ' + passRate + '%')).title='Excludes skipped tests';
    if (maxDur > 0) metaRow.appendChild(el('span', '', 'Slowest ' + fmtDurSec(maxDur)));
    if (Number.isFinite(tests?.duration) && tests.duration > 0) {
      var durEl = el('span', 'c-subtle', fmtDurSec(tests.duration)); durEl.style.marginLeft = 'auto';
      metaRow.appendChild(durEl);
    }
    card.appendChild(metaRow);
    wrap.appendChild(card);

    var controls = el('div', 'fr-tr-wrap fr-run-tools'); controls.style.gap = '8px';
    var topRow = el('div', 'fr-tr-bar');
    var byResult=new Map();
    (payload.qa?.overview?.tests||[]).forEach(function(test){
      var entries=test.history.flat();
      entries.forEach(function(e){byResult.set(e.source+':'+e.index,entries);});
    });
    var filtersBox = el('div', 'fr-tr-bar fr-statuses');
    wrap.prepend(filtersBox);

    var sw = el('div', 'fr-input-wrap'); sw.style.marginLeft = 'auto'; sw.style.width = '220px';
    var si = el('span', 'fr-input-icon'); si.appendChild(icon('search', 12));
    var qInp = el('input', 'fr-input'); qInp.style.height = '26px'; qInp.placeholder = 'Filter tests, steps, tags, errors…';
    qInp.setAttribute("data-page-search", ""); qInp.setAttribute("aria-keyshortcuts", "Alt+F");
    sw.appendChild(si); sw.appendChild(qInp);
    qInp.setAttribute('aria-label','Filter tests');topRow.appendChild(sw);
    var expBtn = el('button', 'fr-btn subtle sm', 'Expand all');
    var colBtn = el('button', 'fr-btn subtle sm', 'Collapse all');
    expBtn.prepend(icon('chevronDown',13)); colBtn.prepend(icon('chevronRight',13));
    var filterBtn=el("button","fr-btn subtle sm");
    filterBtn.title="Test filters and sorting";filterBtn.setAttribute("aria-label",filterBtn.title);filterBtn.setAttribute("aria-expanded","false");
    filterBtn.appendChild(icon("filter",16));
    topRow.appendChild(filterBtn);
    controls.appendChild(topRow);var extras=el('div','fr-tr-bar');

    var subRow = el('div', 'fr-tr-bar');
    var projSel = null, tagSel = null;
    if (projects.length > 1) {
      projSel = customSelect([['all', 'All projects']].concat(projects.map(function(p){ return [p, p]; })), st.project, function(v){ st.project = v; draw(); }, '26px');
      subRow.appendChild(projSel);
    }
    if (tags.length) {
      tagSel = customSelect([['all', 'All tags']].concat(tags.map(function(t){ return [t, t]; })), st.tag, function(v){ st.tag = v; draw(); }, '26px');
      subRow.appendChild(tagSel);
    }
    var grpOpts = [['suite','Group: ' + (profile?.suite || 'Suite')],['file','Group: ' + (profile?.file || 'File')]];
    if (projects.length>1) grpOpts.push(['project','Group: Project']);
    grpOpts.push(['status','Group: Status'], ['flat','Group: Flat list']);
    var grpSel = customSelect(grpOpts, st.groupBy, function(v){ st.groupBy = v; draw(); }, '26px');
    subRow.appendChild(grpSel);
    var sortSel = customSelect([['default','Order: Default'],['slowest','Sort: Slowest first'],['fastest','Sort: Fastest first'],['failed','Sort: Failed first'],['name','Sort: Name A–Z']], st.sortBy, function(v){ st.sortBy = v; draw(); }, '26px');
    subRow.appendChild(sortSel);
    var clearInfo = el('div', 'fr-tr-bar'); clearInfo.style.marginLeft = 'auto';
    subRow.appendChild(clearInfo);
    subRow.classList.add("fr-filter-panel");
    subRow.prepend(el("strong","","Filters and sorting"), extras);
    subRow.style.display="none";
    function dismissFilters(event){
      if(event.type==="keydown" && event.key!=="Escape") return;
      if(event.type==="pointerdown" && (subRow.contains(event.target)||filterBtn.contains(event.target)))return;
      subRow.style.display="none";
      filterBtn.setAttribute("aria-expanded","false");
      document.removeEventListener("pointerdown",dismissFilters);
      document.removeEventListener("keydown",dismissFilters);
      if(event.key==="Escape")filterBtn.focus();
    }
    filterBtn.onclick=function(event){
      if(subRow.style.display!=="none")return dismissFilters(event);
      subRow.style.display="flex"; filterBtn.setAttribute("aria-expanded","true");
      document.addEventListener("pointerdown",dismissFilters);
      document.addEventListener("keydown",dismissFilters);
    };
    controls.appendChild(subRow);
    wrap.insertBefore(controls,card);

    var listEl = el('div', 'fr-tr-wrap');
    var layout=el('div','fr-layout'),rail=el('aside','fr-rail'),railItems=el('div','fr-rail-items');
    var navBar=el("div","fr-test-nav");
    layout.append(rail,listEl);wrap.append(navBar,layout);
    var listScroll=0;
    function caseHash(idx){
      var c=cases[idx];return c&&c.sourceId?"#xr-case="+c.sourceId+":"+c.sourceCaseIndex:"";
    }
    function selectCase(idx,replace){
      if(!st.open.size)listScroll=window.scrollY;
      st.open.clear();
      if(idx!==null)st.open.add(idx);
      var hash=caseHash(idx);
      if(hash||idx===null)history[replace?"replaceState":"pushState"](null,"",location.href.split("#")[0]+hash);
      draw();
      if(idx===null)window.scrollTo(0,listScroll);
      else {
        navBar.querySelector("button")?.focus({preventScroll:true});
        var detailScroll=listEl.querySelector('.fr-tr-detail');
        if(detailScroll)detailScroll.scrollTop=0;
        if(!wrap.closest('.fr-run'))wrap.scrollIntoView({block:"start"});
        var currentRow=railItems.querySelector('[aria-pressed=true]');
        if(currentRow && railItems.clientHeight){
          var row=currentRow.getBoundingClientRect(), bounds=railItems.getBoundingClientRect();
          if(row.top<bounds.top)railItems.scrollTop+=row.top-bounds.top;
          else if(row.bottom>bounds.bottom)railItems.scrollTop+=row.bottom-bounds.bottom;
        }
      }
    }
    function copyCase(idx){
      var btn=el("button","fr-btn subtle sm");btn.title="Copy test link";btn.setAttribute("aria-label",btn.title);btn.appendChild(icon("shareLink",14));
      btn.onclick=function(){var url=location.href.split("#")[0]+caseHash(idx);navigator.clipboard.writeText(url).then(function(){btn.title="Copied";setTimeout(function(){btn.title="Copy test link"},1000)}).catch(function(){window.prompt("Copy test link",url)})};
      return btn;
    }
    function routeChange(){
      if(!wrap.isConnected){window.removeEventListener("popstate",routeChange);return;}
      if(!location.hash){st.open.clear();draw();window.scrollTo(0,listScroll);}
    }
    window.addEventListener("popstate",routeChange);
    wrap.addEventListener("keydown",function(e){
      if(!st.open.size||e.defaultPrevented||e.ctrlKey||e.altKey||e.metaKey||e.target.closest('input,textarea,select,[contenteditable=true]'))return;
      if(e.key==="Escape")navBar.querySelector("button")?.click();
      else if(["ArrowLeft","k","["].includes(e.key))navBar.querySelector('[title="Previous test"]')?.click();
      else if(["ArrowRight","j","]"].includes(e.key))navBar.querySelector('[title="Next test"]')?.click();
      else if(e.key.toLowerCase()==="s")listEl.querySelector(".fr-test-steps > summary")?.click();
      else return;
      e.preventDefault();
    });
    function draw(){
      var previous = document.activeElement;
      var prevRow=previous.closest('[data-record]');
      var prevSuite=previous.closest('[data-suite-row]');
      var prevStatus=Array.from(filtersBox.children).indexOf(previous);
      var prevAction=prevRow && Array.from(prevRow.querySelectorAll('button')).indexOf(previous);
      filtersBox.innerHTML = '';extras.replaceChildren();
      var tabList = [['all', 'All ' + total], ['passed', 'Passed ' + passed], ['failed', 'Failed ' + failed]];
      if (flaky) tabList.push(['flaky', 'Flaky ' + flaky]);
      if (unknown) tabList.push(['unknown','Unknown '+unknown]);
      tabList.push(['skipped', 'Skipped ' + skipped]);
      tabList.forEach(function(pair){
        var b = el('button', 'fr-btn subtle sm' + (st.status === pair[0] ? ' active' : ''), pair[1]);
        b.setAttribute('aria-pressed',String(st.status===pair[0]));
        b.onclick = function(){ st.status = pair[0]; draw(); };
        b.dataset.outcome=pair[0];
        if(pair[0]==='flaky'||pair[0]==='unknown') extras.appendChild(b);
        else {
          b.textContent=pair[0]==='all'?'All tests':pair[1].split(' ')[0];
          b.appendChild(el('strong','tabular',pair[1].split(' ')[1]));
          filtersBox.appendChild(b);
        }
      });
      if (slowCount) {
        var sbBtn = el('button', 'fr-btn subtle sm' + (st.onlySlow ? ' active' : ''), 'Slow (>=1s) ' + slowCount);
        sbBtn.onclick = function(){ st.onlySlow = !st.onlySlow; draw(); };
        extras.appendChild(sbBtn);
      }
      if (mediaCount) {
        var mbBtn = el('button', 'fr-btn subtle sm' + (st.onlyMedia ? ' active' : ''), 'Has media ' + mediaCount);
        mbBtn.onclick = function(){ st.onlyMedia = !st.onlyMedia; draw(); };
        extras.appendChild(mbBtn);
      }

      listEl.innerHTML = '';
      var ql = st.query.trim().toLowerCase();
      var vis = [];
      cases.forEach(function(c, idx){
        if (st.status === 'flaky' && !c.flaky) return;
        if (st.status !== 'all' && st.status !== 'flaky' && c.status !== st.status) return;
        if (st.project !== 'all' && c.project !== st.project) return;
        if (st.tag !== 'all' && (c.tags || []).indexOf(st.tag) < 0) return;
        if (st.onlySlow && (Number(c.duration) || 0) < 1) return;
        if (st.onlyMedia && !carriesAttemptEvidence(c)) return;
        if (ql) {
          var stepsTxt = [c].concat(c.attempts || []).map(function(run){
            return [run.message, (run.steps || []).map(function(step){ return step.title; }).join(' '),
              (run.attachments || []).map(function(att){ return att.name; }).join(' ')].join(' ');
          }).join(' ');
          var hay = ((c.name || '') + ' ' + (c.suite || '') + ' ' + (c.file || '') + ' ' + (c.message || '') + ' ' + (c.tags || []).join(' ') + ' ' + stepsTxt).toLowerCase();
          if (hay.indexOf(ql) < 0) return;
        }
        vis.push({ item: c, idx: idx });
      });

      if (st.sortBy === 'slowest') vis.sort(function(a, b){ return (Number(b.item.duration) || 0) - (Number(a.item.duration) || 0); });
      else if (st.sortBy === 'fastest') vis.sort(function(a, b){ return (Number(a.item.duration) || 0) - (Number(b.item.duration) || 0); });
      else if (st.sortBy === 'failed') {
        var rk = { failed: 0, skipped: 1, passed: 2, unknown: 3 };
        vis.sort(function(a, b){ return (rk[a.item.status] != null ? rk[a.item.status] : 9) - (rk[b.item.status] != null ? rk[b.item.status] : 9) || a.idx - b.idx; });
      } else if (st.sortBy === 'name') {
        vis.sort(function(a, b){ return String(a.item.name || '').localeCompare(String(b.item.name || '')); });
      }

      var scroll=railItems.scrollTop;rail.replaceChildren();railItems.replaceChildren();
      var detail=st.open.size>0;
      var current=st.open.values().next().value;
      wrap.classList.toggle("fr-single-test",detail);
      filtersBox.style.display=controls.style.display=card.style.display=detail?"none":"";
      navBar.style.display=detail?"flex":"none";
      navBar.replaceChildren()
      if(detail){
        var pos=vis.findIndex(function(entry){return entry.idx===current});
        var count=el("span","c-subtle",(pos+1)+" / "+vis.length);count.style.marginLeft="auto";
        var pager=el("div","fr-floating-pager");pager.append(count);navBar.append(pager);
        [-1,1].forEach(function(delta){
          var btn=el("button","fr-btn subtle sm",delta<0?"←":"→");btn.title=delta<0?"Previous test":"Next test";
          btn.disabled=!vis[pos+delta];btn.onclick=function(){selectCase(vis[pos+delta].idx,true)};pager.appendChild(btn);
        });
        if(caseHash(current))navBar.appendChild(copyCase(current))
      }
      if(detail&&vis.length>1){
        rail.appendChild(el('strong','fr-rail-heading','Tests · '+vis.length));
        vis.forEach(function(entry){
          var link=el('button','fr-btn subtle sm',entry.item.name); link.appendChild(resultLabel(entry.item.status));
          link.setAttribute('aria-pressed',String(st.open.has(entry.idx)));
          link.onclick=function(){selectCase(entry.idx,true)};
          railItems.appendChild(link);
        });
        rail.appendChild(railItems);
        railItems.scrollTop=scroll;
      }
      clearInfo.innerHTML = '';
      var hasActive = st.status !== 'all' || st.project !== 'all' || st.tag !== 'all' || st.onlySlow || st.onlyMedia || Boolean(ql);
      if (hasActive) {
        clearInfo.appendChild(el('span', 'c-subtle tabular', 'Showing ' + vis.length + ' of ' + cases.length));
        var clr = el('button', 'fr-btn subtle sm', 'Clear filters');
        clr.onclick = function(){
          st.status = 'all'; st.project = 'all'; st.tag = 'all'; st.onlySlow = false; st.onlyMedia = false; st.query = ''; qInp.value = '';
          if (projSel && projSel.setVal) projSel.setVal('all');
          if (tagSel && tagSel.setVal) tagSel.setVal('all');
          draw();
        };
        clearInfo.appendChild(clr);
      }

      if(prevStatus>=0) filtersBox.children[prevStatus]?.focus({preventScroll:true});
      if (!vis.length) {
        listEl.appendChild(el('div', 'fr-panel c-subtle', 'No tests match the current filter.'));
        return;
      }

      var groups = new Map();
      if (st.groupBy === 'flat') {
        groups.set('All matching tests', vis);
      } else {
        vis.forEach(function(entry){
          var c = entry.item;
          var key = 'Ungrouped';
          if (st.groupBy === 'suite') key = c.suite || c.file || 'Ungrouped';
          else if (st.groupBy === 'file') key = c.file || c.suite || 'Ungrouped';
          else if (st.groupBy === 'project') key = c.project || 'Default project';
          else if (st.groupBy === 'status') key = c.flaky ? 'Flaky' : (c.status || 'unknown');
          var arr = groups.get(key) || [];
          arr.push(entry);
          groups.set(key, arr);
        });
      }

      groups.forEach(function(items, suiteName){
        if(detail){items=items.filter(function(entry){return entry.idx===current});if(!items.length)return;}
        var box = el('div', 'fr-tr-suite');
        var suiteOpen = !st.collapsedSuites.has(suiteName);
        var sFailed = items.filter(function(x){ return x.item.status === 'failed'; }).length;
        var sDur = items.reduce(function(acc, x){ var c=x.item; return acc + ((c.status==='passed'||c.status==='failed') && Number.isFinite(c.duration) && c.duration>0 ? c.duration : 0); }, 0);

        var sHead = el('button', 'fr-tr-suite-head'); sHead.type = 'button';
        sHead.dataset.suiteRow=suiteName;
        sHead.setAttribute('aria-expanded',String(suiteOpen));
        sHead.appendChild(icon(suiteOpen ? 'chevronDown' : 'chevronRight', 13, 'c-subtle'));
        var sn = el('span', '', suiteName); sn.style.cssText = 'flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap';
        sHead.appendChild(sn);
        if (groups.size>1 && sFailed) {
          var fc = el('span', 'fr-chip', sFailed + ' Failed'); fc.style.color = 'hsl(var(--destructive))';
          sHead.appendChild(fc);
        }
        if(groups.size>1 || sDur) sHead.appendChild(el('span', 'c-subtle tabular', [groups.size>1 ? items.length : null, sDur ? fmtDurSec(sDur) : null].filter(Boolean).join(' · ')));
        sHead.onclick = function(){
          if (st.collapsedSuites.has(suiteName)) st.collapsedSuites.delete(suiteName);
          else st.collapsedSuites.add(suiteName);
          draw();
        };
        if(!detail)box.appendChild(sHead);

        if (detail||suiteOpen) {
          items.forEach(function(entry){
            var c = entry.item;
            var isOpen = st.open.has(entry.idx);
            var hasDetail = true;
            var row = el('div', 'fr-tr-case');
            row.dataset.record=String(entry.idx);
            var heading=el('div','fr-case-heading');
            var btn = el(detail ? 'div' : 'button', 'fr-tr-case-btn'); if(!detail)btn.dataset.testRow='';
            if(!detail){btn.setAttribute('aria-expanded',String(isOpen));btn.type='button';}
            if (selected && selected.caseIndex === entry.idx) btn.id = 'fr-selected-result';

            if(!detail){
              var verdict=el('span','fr-case-verdict');
              verdict.setAttribute('role','img');
              verdict.setAttribute('aria-label',c.status||'Unknown');
              verdict.title=c.status||'Unknown';
              verdict.appendChild(c.status==='skipped'?icon('skipped',15,'c-subtle'):resultLabel(c.status));
              btn.appendChild(verdict);
            }
            var cn = el(detail ? 'div' : 'span', '', detail ? '' : c.name);
            if(detail){
              cn.className='fr-test-detail-grid';
              cn.appendChild(el('h2','fr-test-detail-name',c.name));
            }
            cn.style.cssText = 'flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:500';
            cn.style.whiteSpace = 'normal';
            cn.style.overflowWrap = 'anywhere';
            var sub = el('span','c-subtle', Array.from(new Set([c.file ? c.file + (c.line ? ':' + c.line : '') : c.sourcePath, c.suite===c.file ? null : c.suite, projects.length>1 && st.groupBy!=='project'?c.project:null].concat((c.parameters || []).map(function(p){return p.name+'='+p.value;})).filter(Boolean))).join(' · '));
            sub.style.cssText = 'display:block;font-size:11px;font-weight:400;margin-top:1px';
            btn.appendChild(cn);
            var historyEntries=byResult.get(c.sourceId+':'+c.sourceCaseIndex);
            if(!detail && historyEntries){
              var dots=el('span','fr-history-dots');
              if(historyEntries.length>8)dots.appendChild(el('span','c-subtle','+'+(historyEntries.length-8)));
              historyEntries.slice(-8).forEach(function(e){
                var name=e.retry&&e.status==='passed'?'flaky':e.status;
                var mark=el('span','',name==='passed'?'✓':name==='failed'?'×':name==='flaky'?'↻':'–');
                mark.dataset.outcome=name;
                mark.title='#'+(e.run+1)+' · '+name;
                mark.setAttribute('aria-label',mark.title);
                mark.setAttribute('role','img');
                dots.appendChild(mark);
              });
              btn.appendChild(dots);
            }
            if (c.flaky) {
              var fl = el('span', 'fr-chip', 'flaky'); fl.style.color = 'hsl(var(--warning))';
              btn.appendChild(fl);
            }
            var evidenceCount = (c.attempts || []).reduce(function(count, run){ return count + (run.attachments || []).length; }, 0) || (c.attachments || []).length;
            if (evidenceCount) {
              var ac = el('span', 'c-subtle', String(evidenceCount)); ac.style.cssText = 'display:inline-flex;align-items:center;gap:2px;font-size:11px';
              ac.insertBefore(icon('attachment', 11), ac.firstChild);
              btn.appendChild(ac);
            }

            var badges=el('div','fr-badges');
            (c.tags || []).forEach(function(tg){
              var tb = el('button', 'fr-tr-tag', tg); tb.type = 'button';
              tb.setAttribute('aria-pressed',String(st.tag===tg));
              tb.title='Filter by '+tg; tb.setAttribute('aria-label',tb.title);
              tb.onclick = function(ev){
                ev.stopPropagation();
                st.tag = st.tag === tg ? 'all' : tg;
                if (tagSel && tagSel.setVal) tagSel.setVal(st.tag);
                draw();
              };
              badges.appendChild(tb);
            });
            var durRatio = maxDur > 0 ? Math.min(100, Math.round(((Number(c.duration) || 0) / maxDur) * 100)) : 0;
            var dur = el('span', 'fr-tr-duration c-subtle tabular', c.status==='skipped'?'–':fmtDurSec(c.duration));
            dur.title = dur.textContent;
            if(!detail)btn.appendChild(dur);
            var indicator = el('span', 'fr-tr-chevron');
            if (hasDetail) indicator.appendChild(icon(isOpen ? 'chevronDown' : 'chevronRight', 13, 'c-subtle'));
            if(!detail)btn.appendChild(indicator);
            btn.onclick = function(){if(!detail)selectCase(entry.idx,false);};
            if(detail){
              btn.tabIndex=-1;
              btn.classList.add("fr-detail-title");
              heading.classList.add("fr-pinned-test-heading");
              var mapped=qaByResult.get(c.sourceId+'::auto::'+c.sourceCaseIndex);
              if(mapped){
                if(mapped.mapping)cn.appendChild(el('span','fr-case-reference','Case: '+[mapped.id,mapped.title].filter(Boolean).join(' / ')));
                if(mapped.reqs)cn.appendChild(el('span','fr-case-reference','Requirements: '+mapped.reqs));
                if(mapped.defects && !mapped.defectIds?.length)cn.appendChild(el('span','fr-case-reference','Defects: '+mapped.defects));
              }
            }
            if(detail){
              var back=el('button','fr-btn subtle sm fr-test-icon');
              back.setAttribute('aria-label','Back to all tests (Esc)');
              back.prepend(icon('arrowLeft',14));
              back.title='Back to all tests (Esc)';
              back.onclick=function(){selectCase(null,true);};
              heading.appendChild(back);
              var meta=el('div','fr-test-detail-meta');
              var status=String(c.status || 'unknown');
              meta.appendChild(el('strong',statusMeta(status)[1],status.charAt(0).toUpperCase()+status.slice(1)));
              (mapped?.defectIds||[]).forEach(function(id){
                var defect=(qa.defects||[]).find(function(item){return item.id===id});
                if(!defect){meta.appendChild(el('span','c-subtle',id));return;}
                var link=el('button','fr-btn subtle sm',id);
                link.prepend(icon('bug',14));
                link.title='Open defect '+id;
                link.onclick=function(){openTestDefect(defect,link);};
                meta.appendChild(link);
              });
              var caption=el('div','fr-test-detail-caption');
              caption.append(sub,dur);
              cn.append(meta,caption);
            }
            heading.appendChild(btn);

            if(badges.childElementCount) heading.appendChild(badges);
            if(!detail&&caseHash(entry.idx))heading.appendChild(copyCase(entry.idx));
            row.appendChild(heading);

            if (isOpen && hasDetail) {
              var det = el('div', 'fr-tr-detail');
              var run=c;
              if(c.attempts && c.attempts.length){
                var rBar = el('div', 'fr-tr-bar');
                var ai = st.attemptIdx[entry.idx] != null ? st.attemptIdx[entry.idx] : (c.attempts.length - 1);
                c.attempts.forEach(function(a, idx){
                  var rb = el('button', 'fr-btn subtle sm' + (ai === idx ? ' active' : ''), (idx === 0 ? 'Run #1' : 'Retry #' + idx) + ' · '); rb.appendChild(resultLabel(a.status)); if(Number.isFinite(a.duration)) rb.append(' ' + fmtDurSec(a.duration));
                  rb.setAttribute('aria-label', (idx === 0 ? 'Run #1' : 'Retry #' + idx) + ' - Status: ' + (a.status || 'unknown'));
                  rb.setAttribute('aria-pressed', String(ai === idx));
                  rb.onclick = function(){ st.attemptIdx[entry.idx] = idx; draw(); };
                  rBar.appendChild(rb);
                });
                det.appendChild(rBar);

                run=c.attempts.length>1?c.attempts[ai]:Object.assign({},c.attempts[0],c);
              }
              var panel=function(title,expanded){
                var part=el('details','fr-section');part.open=expanded;
                part.appendChild(el('summary','',title));det.appendChild(part);return part;
              };
              var steps=run.steps||[];
              if(c.examples?.length){
                var exampleTable=el("table","fr-table");
                c.examples.forEach(function(row,i){
                  var line=el("tr");
                  row.cells.concat(i===0?"Status":row.status||"Not recorded").forEach(function(v){line.appendChild(el(i===0?"th":"td","",v))});
                  exampleTable.appendChild(line);
                });
                panel("Examples",true).appendChild(exampleTable);
              }
              var historySource=(payload.automation||[]).find(function(source){return source.id===c.sourceId});
              if(historySource){
                var matches=automationView.testHistory(payload.automation,automationView.testIdentity(historySource.tests.framework,c),doc.name);
                var historyList=el('ul','fr-test-history');
                matches.forEach(function(row){
                  var item=el('li');
                  var canOpen=row.sourceId && row.sourceCaseIndex != null;
                  var entry=el(canOpen?'a':'div','fr-test-history-row');
                  var name=el('span','fr-test-history-name',row.name);
                  if(row.time)name.appendChild(el('small','c-subtle',new Date(row.time).toLocaleString()));
                  if(canOpen){
                    entry.href='#xr-case='+row.sourceId+':'+row.sourceCaseIndex;
                    entry.title='Open this test run';
                  }else name.appendChild(el('small','c-subtle','Multiple matching results'));
                  var info=el('span','fr-test-history-info c-subtle tabular');
                  var verdict=el('span','fr-history-verdict');
                  verdict.dataset.result=row.status;
                  verdict.appendChild(resultLabel(row.status));
                  if(row.status==='passed'||row.status==='failed')verdict.appendChild(document.createTextNode(row.status));
                  info.appendChild(verdict);
                  if(Number.isFinite(row.duration))info.appendChild(el('span','',row.duration < 1 ? Math.round(row.duration*1000)+' ms' : fmtDurSec(row.duration)));
                  if(row.attempts)info.appendChild(el('span','',row.attempts+(row.attempts===1?' attempt':' attempts')));
                  if(canOpen)info.appendChild(icon('chevronRight',14));
                  entry.append(name,info);
                  item.appendChild(entry);
                  historyList.appendChild(item);
                });
                panel('Test history ('+matches.length+')',false).appendChild(historyList);
              }
              if(steps.length){
                var stepsPanel=panel("Test steps ("+steps.length+")",steps.some(function(step){return step.status==="failed"}));
                stepsPanel.classList.add("fr-test-steps");
                stepsPanel.firstElementChild.title="Toggle test steps (S)";
                stepsPanel.appendChild(renderAttemptSteps(steps));
              }
              if(c.status==="skipped")det.appendChild(el("p","c-subtle",run.message||"No reason recorded"));
              var errorText=run.stack && run.message && !run.stack.includes(run.message)?run.message+'\\n\\n'+run.stack:run.stack||run.message;
              var media={'Error context':[],Traces:[],Screenshots:[],Videos:[],Attachments:[]};
              (run.attachments||[]).forEach(function(file){
                var path=file.path||file.name||'',type=file.contentType||'';
                media[/error[-_ ]?context/i.test([file.name,file.path].join(' '))?'Error context':type.startsWith('image/')||/[.](png|jpe?g|webp)$/i.test(path)?'Screenshots':type.startsWith('video/')||/[.](mp4|webm)$/i.test(path)?'Videos':/trace/i.test(path)||file.name==='trace'?'Traces':'Attachments'].push(file);
              });
              if((errorText && c.status!=='skipped') || media['Error context'].length){
                var errors=panel('Errors',true);errors.dataset.evidence='Errors';
                var footer=el('div','fr-error-contexts');
                media['Error context'].forEach(function(att){
                  footer.appendChild(renderErrorContext(att,media['Error context'].length>1));
                });
                if(errorText && c.status!=='skipped'){
                  var bug=el('button','fr-code-btn','Copy as bug report');
                  bug.onclick=function(){copyText([c.name,c.file||c.sourcePath,errorText].join('\\n'),bug)};
                  errors.appendChild(codeContainer({title:run.stack?'Error stack':'Failure details',code:errorText,action:bug,footer:footer.childElementCount?footer:null}));
                }else errors.appendChild(footer);
              }
              var mediaGrid=el('div','fr-run-media');
              ['Traces','Screenshots','Videos','Attachments'].forEach(function(label){
                if(!media[label].length)return;
                var section=panel(label+' ('+media[label].length+')',true);
                section.dataset.evidence=label;section.appendChild(renderTestAttachments(media[label]));
                if(label!=='Attachments')mediaGrid.appendChild(section);
              });
              if(mediaGrid.childElementCount)det.insertBefore(mediaGrid,media.Attachments.length ? det.lastElementChild : null);
              if(run.stdout||run.stderr)panel('Logs',true).appendChild(el('pre','fr-tr-pre',[run.stdout,run.stderr].filter(Boolean).join('\\n')));
              if(c.note)panel("Notes",true).appendChild(el("p","",c.note));
              row.appendChild(det);
            }
            box.appendChild(row);
          });
        }
        listEl.appendChild(box);
      });
      if(!detail&&prevRow){
        var same=listEl.querySelector('[data-record="'+prevRow.dataset.record+'"]');
        (same?.querySelectorAll('button')[prevAction] || same?.querySelector('button') || qInp).focus({preventScroll:true});
      }else if(prevSuite){
        Array.from(listEl.querySelectorAll('[data-suite-row]')).find(function(el){return el.dataset.suiteRow===prevSuite.dataset.suiteRow;})?.focus({preventScroll:true});
      }
    }

    qInp.oninput = function(){ st.query = qInp.value; draw(); };
    expBtn.onclick = function(){
      st.collapsedSuites.clear();
      cases.forEach(function(_c, i){ st.open.add(i); });
      draw();
    };
    colBtn.onclick = function(){ st.open.clear(); draw(); };
    draw();
    return wrap;
  }

  function renderFileObj(file, title, blockMeta, hideTitle){
    if (!file) return el('div', 'c-subtle', 'File is no longer in this report.');
    var text = textOf(file);
    var edited = file.editedText != null;
    var src = assets[file.id] || (blockMeta && blockMeta.src) || null;
    var testsObj = (blockMeta && blockMeta.kind === 'testreport' && blockMeta.tests) || autoTestsById.get(file.id) || file.tests || null;

    if (testsObj) {
      var trWrap = el('div');
      var swBar = el('div', 'fr-md-switch');
      var bRep = el('button', 'fr-btn subtle sm active', 'Report');
      var bRaw = el('button', 'fr-btn subtle sm', 'Source');
      swBar.appendChild(bRep); swBar.appendChild(bRaw);
      trWrap.appendChild(swBar);
      var trHolder = el('div'); trWrap.appendChild(trHolder);
      function showReportMode(m){
        bRep.classList.toggle('active', m === 'report');
        bRaw.classList.toggle('active', m === 'source');
        trHolder.innerHTML = '';
        if (m === 'report') {
          trHolder.appendChild(renderTestReportView(testsObj, title || file.name));
        } else {
          var srcLang = file.kind === 'xml' ? 'xml' : file.kind === 'html' ? 'html' : 'json';
          var parsedSrc = srcLang === 'json' ? safeJson(text) : null;
          trHolder.appendChild(codeContainer({
            title: title || file.name, hideTitle: hideTitle, subtitle: hideTitle ? null : file.name, language: srcLang,
            code: (blockMeta && blockMeta.text) || text,
            data: parsedSrc && !parsedSrc.error ? parsedSrc.data : undefined,
            edited: edited
          }));
        }
      }
      bRep.onclick = function(){ showReportMode('report'); };
      bRaw.onclick = function(){ showReportMode('source'); };
      showReportMode('report');
      return trWrap;
    }

    if (file.kind === 'json') {
      var parsed = safeJson(text);
      return codeContainer({
        title: title || file.name, hideTitle: hideTitle, subtitle: hideTitle ? null : file.name, language: 'json',
        code: text, data: parsed.error ? undefined : parsed.data,
        error: parsed.error ? 'Invalid JSON — ' + parsed.error : null, edited: edited
      });
    }
    if (file.kind === 'md') {
      var html = !edited && blockMeta && blockMeta.html ? blockMeta.html : (text ? mdToHtml(text) : '');
      return renderMarkdownBlock({ html: html, raw: text }, hideTitle ? '' : file.name);
    }
    if (file.kind === 'csv' || file.kind === 'tsv' || file.kind === 'xlsx') {
      var sheets = payload.spreadsheets && payload.spreadsheets[file.id];
      if (sheets && sheets.length) {
        var workbook = el('div');
        var holder = el('div');
        var activeSheet = 0;
        function showSheet() {
          var sheet = sheets[activeSheet];
          holder.replaceChildren(tableBlock(sheet.headers, sheet.rows, (hideTitle ? '' : file.name + ' · ') + sheet.rows.length + (sheet.limited ? ' rows in preview' : ' rows')));
        }
        if (sheets.length > 1) workbook.appendChild(customSelect(
          sheets.map(function(sheet, idx){ return [String(idx), sheet.name]; }), '0',
          function(value){ activeSheet = Number(value); showSheet(); }, null, 'left'
        ));
        workbook.appendChild(holder);
        showSheet();
        return workbook;
      }
      var tbl = file.table || (file.tables && file.tables[0]);
      if (file.kind === 'xlsx' && file.editedText) {
        var edXlsx = safeJson(file.editedText);
        if (!edXlsx.error && Array.isArray(edXlsx.data) && edXlsx.data.length) tbl = edXlsx.data[0];
      }
      if (tbl) {
        var rows = tbl.headers ? tbl.rows : tbl.rows.slice(1);
        var hdrs = tbl.headers || (tbl.rows[0] || []).map(function(cell, i){ return String(cell || 'Column ' + (i + 1)); });
        return tableBlock(hdrs, rows, file.name + ' · ' + rows.length + ' rows');
      }
    }
    if (file.kind === 'har' && file.har) {
      return tableBlock(['Method','URL','Status','Duration'], file.har.map(function(e){ return [e.method, e.url, e.status, e.duration]; }), file.name + ' · ' + file.har.length + ' requests');
    }
    if (file.kind === 'image') {
      if (!src) return el('div', 'fr-attach', file.name + ' (not embedded in this export)');
      var wrap = el('div', 'fr-strip');
      var im = el('img', 'fr-thumb'); im.src = src; im.alt = file.name;
      im.onclick = function(){ openLightbox([{ src: src, name: file.name, size: file.size }], 0); };
      wrap.appendChild(im);
      var meta = el('div'); meta.appendChild(el('div', '', file.name)); meta.appendChild(el('div', 'c-subtle', formatBytes(file.size)));
      meta.style.fontSize = '12px';
      wrap.appendChild(meta);
      return wrap;
    }
    if (file.kind === 'video' || file.kind === 'audio') {
      if (!src) return el('div', 'fr-attach', file.name + ' (not embedded in this export)');
      var m = document.createElement(file.kind); m.controls = true; m.src = src;
      m.style.cssText = 'max-width:100%;max-height:380px;border-radius:8px';
      return m;
    }
    if (file.kind === 'pdf' && src) {
      var pdfWrap = el('div');
      pdfWrap.style.cssText = 'overflow:hidden;border-radius:8px;border:1px solid hsl(var(--border));background:hsl(var(--card))';
      var pdfHead = el('div');
      pdfHead.style.cssText = 'display:flex;align-items:center;gap:8px;padding:6px 12px;border-bottom:1px solid hsl(var(--border));font-size:12px';
      pdfHead.appendChild(icon('file', 14, 'c-subtle'));
      var pdfName = el('span', '', file.name + ' · ' + formatBytes(file.size));
      pdfName.style.cssText = 'flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:500';
      pdfHead.appendChild(pdfName);
      var pdfDl = el('a', 'fr-btn sm', 'Download'); pdfDl.href = src; pdfDl.download = file.name;
      pdfHead.appendChild(pdfDl);
      pdfWrap.appendChild(pdfHead);
      var ifr = document.createElement('iframe');
      ifr.src = src.indexOf('#') >= 0 ? src : src + '#toolbar=0&navpanes=0&scrollbar=1&view=FitH';
      ifr.title = file.name;
      ifr.style.cssText = 'display:block;width:100%;height:540px;border:0;background:#fff';
      pdfWrap.appendChild(ifr);
      return pdfWrap;
    }
    if (file.kind === 'doc' || file.kind === 'unknown' || file.kind === 'zip' || (file.kind === 'html' && !text)) {
      var att = el('div', 'fr-attach');
      att.appendChild(icon('file', 15, 'c-subtle'));
      var info = el('div'); info.style.flex = '1';
      info.appendChild(el('div', '', file.name));
      info.appendChild(el('div', 'c-subtle', formatBytes(file.size)));
      att.appendChild(info);
      var traceRelPath = file.relPath || (blockMeta && blockMeta.relPath) || '';
      if (file.kind === 'zip' && (file.isTrace || (blockMeta && blockMeta.isTrace) || /trace/i.test(file.name || '')) && (src || traceRelPath)) {
        var pwNote = null;
        var pwBtn = el('button', 'fr-btn subtle sm', 'Open trace');
        pwBtn.title = 'Open Playwright trace';
        pwBtn.onclick = function(){ openPwTraceOnline(src, file.name || 'trace.zip', { relPath: traceRelPath, noteEl: pwNote, assetId: file.id }); };
        att.appendChild(pwBtn);
        if (!(payload.offlineTraces && payload.offlineTraces[file.id])) pwNote = appendTraceNote(att, Boolean(traceRelPath));
      }
      if (src) {
        var dl = el('a', 'fr-btn sm', 'Download'); dl.href = src; dl.download = file.name;
        att.appendChild(dl);
      }
      return att;
    }
    var lang = file.kind === 'gherkin' ? 'gherkin' : file.kind === 'xml' ? 'xml' : file.kind === 'yaml' ? 'yaml' : file.kind === 'html' ? 'html' : (file.ext || 'text');
    var displayCode = (file.kind === 'xml' || file.kind === 'html') && !edited ? formatXmlOrHtml(text) : (file.kind === 'gherkin' && !edited ? formatGherkin(text) : text);
    return codeContainer({ title: title || file.name, hideTitle: hideTitle, subtitle: hideTitle ? null : file.name, language: lang, code: displayCode, edited: edited });
  }

  /* ---------- Lightbox ---------- */
  var lbImages = [], lbIdx = 0;
  var lb = document.getElementById('fr-lightbox');
  var lbImg = lb.querySelector('img');
  var lbVid = lb.querySelector('video');
  var lbDocBtn = document.getElementById('fr-lb-doc');
  function closeLightbox(){
    if (lbVid) { try { lbVid.pause(); } catch(e){} lbVid.removeAttribute('src'); lbVid.load(); }
    lb.classList.remove('on');
  }
  function renderLightbox(){
    if (!lbImages.length) return;
    var item = lbImages[lbIdx];
    var isVideo = item.type === 'video';
    if (isVideo) {
      lbImg.style.display = 'none';
      lbVid.style.display = 'block';
      lbVid.src = item.src;
      try { lbVid.play().catch(function(){}); } catch(e){}
    } else {
      try { lbVid.pause(); } catch(e){}
      lbVid.style.display = 'none';
      lbImg.style.display = '';
      lbImg.src = item.src;
    }
    document.getElementById('fr-lb-cap').textContent = (item.name || '') + (item.size ? ' · ' + formatBytes(item.size) : '') + ' (' + (lbIdx + 1) + '/' + lbImages.length + ')';
    document.getElementById('fr-lb-prev').style.display = lbImages.length > 1 ? '' : 'none';
    document.getElementById('fr-lb-next').style.display = lbImages.length > 1 ? '' : 'none';
    if (lbDocBtn) {
      if (item.nodeId) {
        lbDocBtn.style.display = '';
        lbDocBtn.onclick = function(e){ e.stopPropagation(); closeLightbox(); switchTab('document', 'node-' + item.nodeId); };
      } else {
        lbDocBtn.style.display = 'none';
      }
    }
  }
  function openLightbox(imgs, idx){
    lbImages = imgs || []; lbIdx = idx || 0;
    if (!lbImages.length) return;
    renderLightbox();
    lb.classList.add('on');
  }
  document.getElementById('fr-lb-prev').onclick = function(e){ e.stopPropagation(); lbIdx = (lbIdx - 1 + lbImages.length) % lbImages.length; renderLightbox(); };
  document.getElementById('fr-lb-next').onclick = function(e){ e.stopPropagation(); lbIdx = (lbIdx + 1) % lbImages.length; renderLightbox(); };
  var lbCloseBtn = document.getElementById('fr-lb-close');
  if (lbCloseBtn) lbCloseBtn.onclick = function(e){ e.stopPropagation(); closeLightbox(); };
  lbImg.onclick = function(e){ e.stopPropagation(); };
  if (lbVid) lbVid.onclick = function(e){ e.stopPropagation(); };
  lb.querySelector('.fr-lightbox-bar').onclick = function(e){ e.stopPropagation(); };
  lb.onclick = function(e){ if (e.target === lb) closeLightbox(); };

  /* ---------- Hidden Files Modal & Download ---------- */
  function downloadExportFile(f){
    if (!f) return;
    var workbook = payload.editedWorkbooks && payload.editedWorkbooks[f.id];
    var url = workbook || (f.editedText == null ? assets[f.id] : null);
    var created = null;
    if (!url) {
      var txt = textOf(f);
      if (txt == null) return;
      created = URL.createObjectURL(new Blob([txt], { type: 'text/plain;charset=utf-8' }));
      url = created;
    }
    var a = document.createElement('a');
    a.href = url;
    a.download = f.name || 'file';
    document.body.appendChild(a);
    a.click();
    a.remove();
    if (created) setTimeout(function(){ URL.revokeObjectURL(created); }, 4000);
  }
  var hiddenModalBg = document.getElementById('fr-hidden-modal');
  function openHiddenFilesModal(){
    if (!hiddenModalBg) return;
    var card = hiddenModalBg.querySelector('.fr-modal');
    var qVal = '', prevId = null;
    function drawHiddenModal(){
      card.innerHTML = '';
      var hd = el('div'); hd.style.cssText = 'display:flex;align-items:center;gap:8px;padding:12px 14px;border-bottom:1px solid hsl(var(--border))';
      hd.appendChild(icon('eyeOff', 15, 'c-subtle'));
      var ttl = el('strong', '', 'Hidden files (' + hiddenFiles.length + ')'); ttl.style.fontSize = '13.5px';
      hd.appendChild(ttl);
      var sp = el('span', 'fr-spacer'); hd.appendChild(sp);
      var cls = el('button', 'fr-btn sm ghost', 'Close');
      cls.onclick = function(){ hiddenModalBg.classList.remove('on'); };
      hd.appendChild(cls);
      card.appendChild(hd);

      var bar = el('div'); bar.style.cssText = 'padding:10px 14px 4px';
      var sw = el('div', 'fr-input-wrap');
      var si = el('span', 'fr-input-icon'); si.appendChild(icon('search', 12));
      var qi = el('input', 'fr-input'); qi.placeholder = 'Filter hidden files by path, name, or type…';
    qi.setAttribute("data-page-search", ""); qi.setAttribute("aria-keyshortcuts", "Alt+F"); qi.value = qVal;
      sw.appendChild(si); sw.appendChild(qi); bar.appendChild(sw); card.appendChild(bar);

      var list = el('div', 'fr-modal-list fr-scroll-thin'); list.style.maxHeight = '40vh'; list.style.padding = '8px 14px';
      var previewBox = el('div'); previewBox.style.cssText = 'padding:0 14px 14px';

      function drawList(){
        list.innerHTML = '';
        previewBox.innerHTML = '';
        var ql = qVal.trim().toLowerCase();
        var filtered = hiddenFiles.filter(function(f){
          return !ql || (f.name + ' ' + (f.path || '') + ' ' + (KIND_LABELS[f.kind] || f.kind)).toLowerCase().indexOf(ql) >= 0;
        });
        if (!filtered.length) {
          list.appendChild(el('div', 'c-subtle', 'No matching hidden files.'));
          return;
        }
        filtered.forEach(function(f){
          var active = prevId === f.id;
          var row = el('div', 'fr-ev-row');
          row.style.cssText = 'padding:6px 4px;' + (active ? 'background:hsl(var(--active)/0.5);border-radius:6px;' : '');
          row.appendChild(icon(kindIconName(f.kind), 13, 'kind-' + f.kind));
          var meta = el('div'); meta.style.cssText = 'min-width:0;flex:1';
          var nm = el('div', '', f.name); nm.style.cssText = 'font-size:12px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap';
          meta.appendChild(nm);
          if (f.path && f.path !== f.name) {
            var p = el('div', 'c-subtle mono', f.path); p.style.cssText = 'font-size:10.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap';
            meta.appendChild(p);
          }
          row.appendChild(meta);
          row.appendChild(el('span', 'fr-chip', KIND_LABELS[f.kind] || f.kind));
          row.appendChild(el('span', 'c-subtle tabular', formatBytes(f.size)));
          var pBtn = el('button', 'fr-btn sm ' + (active ? 'subtle' : 'ghost'), active ? 'Hide' : 'Preview');
          pBtn.onclick = function(){ prevId = active ? null : f.id; drawList(); };
          row.appendChild(pBtn);
          if (assets[f.id] || textOf(f)) {
            var dlBtn = el('button', 'fr-btn sm', 'Download');
            dlBtn.onclick = function(){ downloadExportFile(f); };
            row.appendChild(dlBtn);
          }
          list.appendChild(row);
        });
        var pf = prevId ? fileById.get(prevId) : null;
        if (pf) {
          var box = el('div', 'fr-panel'); box.style.marginTop = '8px';
          var bh = el('div'); bh.style.cssText = 'display:flex;align-items:center;gap:8px;margin-bottom:8px';
          var bp = el('span', 'c-subtle mono', pf.path || pf.name); bp.style.cssText = 'flex:1;font-size:11px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap';
          bh.appendChild(bp);
          var bc = el('button', 'fr-btn sm ghost', 'Close preview'); bc.onclick = function(){ prevId = null; drawList(); };
          bh.appendChild(bc);
          box.appendChild(bh);
          box.appendChild(renderFileObj(pf, pf.name));
          previewBox.appendChild(box);
        }
      }
      qi.oninput = function(){ qVal = qi.value; drawList(); };
      card.appendChild(list);
      card.appendChild(previewBox);
      drawList();
    }
    drawHiddenModal();
    hiddenModalBg.classList.add('on');
    var firstInp = card.querySelector('input'); if (firstInp) firstInp.focus();
  }
  if (hiddenModalBg) hiddenModalBg.onclick = function(e){ if (e.target === hiddenModalBg) hiddenModalBg.classList.remove('on'); };

  /* ---------- Compare Results Component (shared by Workbench & Pinned ApiCompare) ---------- */
  function renderCompareResults(items, mode, opts, layout){
    var container = el('div'); container.style.cssText = 'display:flex;flex-direction:column;gap:12px';
    var state = { view: 'side', onlyChanges: Boolean(opts.onlyChanges), layout: layout || 'rows' };

    function renderPair(result, leftLabel, rightLabel){
      if (result.missing) return el('div', 'fr-panel c-subtle', 'One side was not provided in the report.');
      if (state.view === 'changes') {
        if (result.mode !== 'json') return el('div', 'fr-panel c-subtle', 'Structural changes need valid JSON on both sides. Use Side by side for text.');
        return tableBlock(['Path','Difference','Left','Right'], result.changes.map(function(c){
          return [c.path, c.type, c.type === 'added' ? '' : formatCell(c.before), c.type === 'removed' ? '' : formatCell(c.after)];
        }), result.changes.length + ' structural changes');
      }
      var lang = result.mode === 'json' ? 'json' : 'text';
      return diffTwoEl(result.leftText, result.rightText, leftLabel, rightLabel, lang, state.onlyChanges);
    }

    function draw(){
      container.innerHTML = '';
      var controls = el('div'); controls.style.cssText = 'display:flex;flex-wrap:wrap;align-items:center;gap:8px';
      var seg = el('div', 'fr-seg');
      var viewOpts = [{ id:'side', label:'Side by side' }, { id:'changes', label:'Changes' }];
      if (mode !== 'sets' && items.length > 2) viewOpts.push({ id:'matrix', label:'Field matrix' });
      viewOpts.forEach(function(o){
        var b = el('button', state.view === o.id ? 'active' : '', o.label);
        b.onclick = function(){ state.view = o.id; draw(); };
        seg.appendChild(b);
      });
      controls.appendChild(seg);

      var ocLabel = el('label'); ocLabel.style.cssText = 'display:inline-flex;align-items:center;gap:5px;font-size:12px;cursor:pointer;margin-left:auto';
      var ocChk = el('input'); ocChk.type = 'checkbox'; ocChk.checked = state.onlyChanges;
      ocChk.onchange = function(){ state.onlyChanges = ocChk.checked; draw(); };
      ocLabel.appendChild(ocChk); ocLabel.appendChild(el('span', '', 'Only changes'));
      controls.appendChild(ocLabel);

      var isMax = container.classList.contains('fr-cmp-maximized');
      var maxBtn = el('button', 'fr-btn sm', isMax ? 'Exit fullscreen' : 'Maximize');
      maxBtn.onclick = function(){
        var next = !container.classList.contains('fr-cmp-maximized');
        container.classList.toggle('fr-cmp-maximized', next);
        if (next) {
          container.style.cssText = 'position:fixed;inset:0;z-index:60;background:hsl(var(--background));padding:20px;overflow:auto;display:flex;flex-direction:column;gap:12px';
        } else {
          container.style.cssText = 'display:flex;flex-direction:column;gap:12px';
        }
        draw();
      };
      controls.appendChild(maxBtn);
      container.appendChild(controls);

      if (mode === 'sets') {
        var a = items[0], b = items[1];
        var res = compareSets(a, b, opts);
        if (res.meta.length) {
          container.appendChild(tableBlock(['Metadata','A','B','Match'], res.meta.map(function(m){ return [m.label, m.a, m.b, m.same ? 'same' : 'differs']; }), 'Metadata'));
        }
        [['Request', res.request], ['Response', res.response]].forEach(function(pair){
          var hdr = el('div'); hdr.style.cssText = 'display:flex;align-items:center;justify-content:space-between;margin-top:4px';
          hdr.appendChild(el('strong', '', pair[0]));
          hdr.appendChild(changeSummaryEl(pair[1].summary, pair[1].equal));
          container.appendChild(hdr);
          container.appendChild(renderPair(pair[1], 'A · ' + a.label, 'B · ' + b.label));
        });
      } else {
        var side = mode === 'requests' ? 'request' : 'response';
        var files = items.map(function(i){ return sideFile(i, side); });
        if (state.view === 'matrix') {
          var parsed = files.map(function(f){ return safeJson(textOf(f)); });
          if (files.every(Boolean) && parsed.every(function(p){ return !p.error; })) {
            var mx = fieldMatrix(parsed.map(function(p){ return p.data; }), opts);
            var rows = (state.onlyChanges ? mx.rows.filter(function(r){ return r.differs; }) : mx.rows).map(function(r){
              return [r.path].concat(r.cells.map(function(c){ return c.present ? formatCell(c.value) : '—'; }));
            });
            container.appendChild(tableBlock(['Field'].concat(items.map(function(it, i){ return (i+1) + ' ' + it.label; })), rows, mx.differing + ' of ' + mx.total + ' fields differ'));
          } else {
            container.appendChild(el('div', 'fr-panel c-subtle', 'Field matrix requires valid JSON on all selected items.'));
          }
        } else {
          files.slice(1).forEach(function(f, idx){
            var pairRes = compareFiles(files[0], f, opts);
            var hdr = el('div'); hdr.style.cssText = 'display:flex;align-items:center;justify-content:space-between;margin-top:4px';
            hdr.appendChild(el('strong', '', (idx + 2) + ' vs 1 · ' + items[idx + 1].label));
            hdr.appendChild(changeSummaryEl(pairRes.summary, pairRes.equal));
            container.appendChild(hdr);
            container.appendChild(renderPair(pairRes, '1 · ' + items[0].label, (idx + 2) + ' · ' + items[idx + 1].label));
          });
        }
      }
    }
    draw();
    return container;
  }

  /* ---------- View Navigation ---------- */
  var contentEl = document.getElementById('fr-app-content');
  var singleRunView = !payload.documentMode && Boolean(payload.automation?.length);
  var activeTab = singleRunView ? 'automation' : payload.defaultTab || 'document';
  var docSearchQuery = '';
  var docFocusMode = false;
  var docShowOutline = true;
  var railKey='xr:export-outline:'+location.pathname;
  try {docShowOutline=(localStorage.getItem(railKey) || (innerWidth<=860?'closed':'open'))==='open'}catch{}
  var docCollapsed = {};

  function updateTabSlider(){
    var slider = document.getElementById('fr-tab-slider');
    var activeBtn = document.querySelector('.fr-tab.active');
    document.querySelectorAll('[data-tab]').forEach(function(button){
      if(button.classList.contains('active'))button.setAttribute('aria-current','page');
      else button.removeAttribute('aria-current');
    });
    if(slider)slider.style.display=activeBtn?'block':'none';
    if (slider && activeBtn) {
      slider.style.width = activeBtn.offsetWidth + 'px';
      slider.style.transform = 'translateX(' + activeBtn.offsetLeft + 'px)';
      slider.parentElement.setAttribute('data-slider-ready', '');
    }
  }

  var pendingTabScroll = 0;
  function switchTab(tabId, scrollTargetId){
    if (singleRunView && tabId !== 'automation') return;
    clearTimeout(pendingTabScroll);
    activeTab = tabId;
    Array.prototype.forEach.call(document.querySelectorAll('[data-tab]'), function(b){
      b.classList.toggle('active', b.getAttribute('data-tab') === (tabId==='evidence'?'files':tabId==='identities'?'automation':tabId));
    });
    updateTabSlider();
    renderActiveTab();
    if (scrollTargetId) {
      pendingTabScroll = setTimeout(function(){
        var target = document.getElementById(scrollTargetId);
        if (target) target.scrollIntoView({ block: 'start' });
      }, 40);
    }
  }

  /* ---------- 1. DASHBOARD VIEW ---------- */
  function findingText(finding, reportName){
    var items = (finding.affected || []).map(function(item){
      return '- ' + [item.suite, item.test, item.project, item.attempt == null ? '' : 'Attempt ' + (item.attempt + 1), item.source].filter(Boolean).join(' · ');
    });
    return [
      finding.title,
      reportName ? 'Report: ' + reportName : '',
      finding.fingerprint ? 'Failure fingerprint: ' + finding.fingerprint : '',
      finding.pattern ? 'Recorded evidence: ' + finding.pattern : '',
      'Suggested next check: ' + finding.nextCheck,
      items.length ? 'Recorded occurrences (' + items.length + '):\\n' + items.join('\\n') : ''
    ].filter(Boolean).join('\\n\\n');
  }

  function renderSuiteOverview(page){
    var data = payload.qa && payload.qa.overview;
    if (!data) return;
    var grid = el('section','fr-analytics');
    grid.setAttribute('aria-label','Automation analytics');
    function section(size){
      var part=el('div','fr-panel '+size);
      grid.appendChild(part);
      return part;
    }
    var panel=section('wide');
    function heading(text){ panel.dataset.section=text;panel.appendChild(el('h3','fr-panel-title',text)); }
    function pct(rate){ return rate == null ? '—' : rate.toFixed(1)+'%'; }
    function time(n){ return n == null ? '—' : +(n*1000).toFixed(2)+' ms'; }
    function target(entry,label){
      var run = payload.automation.find(function(r){ return r.id === entry.source; });
      if (!run || !run.tests.cases[entry.index]) return el('span','',label);
      var link = el('button','fr-btn ghost sm',label);
      link.onclick = function(){ revealRecordedResult(run,{caseIndex:entry.index}); };
      return link;
    }
    function timeline(title){
      panel=section('full');
      var rows = data.tests.map(function(t){
        var names = (t.members || []).map(function(m){return m.name;}).filter(function(name){return name!==t.name;});
        return [t.name+(names.length?' · '+names.join(' / '):''),pct(t.rate),pct(t.score),time(t.avg),[t.flaky?'Flaky':'',t.renamed?'Renamed':t.members?.length>1?'Merged':'',t.tag].filter(Boolean).join(' · '),t.row,(t.requirements||[]).join(', '),t.note||''];
      });
      panel.appendChild(tableBlock(['Suite timeline','Pass rate','Flip rate','Mean','Flag','Recorded results','Requirements','Test note'],rows,title,function(row,i){
        if (i!==5) return;
        var list=el('div');
        data.tests[row[5]].history.forEach(function(cell){
          cell.forEach(function(e){var button=target(e,'#'+(e.run+1)+' '+e.status+(e.retry?' · flaky':'')+(data.runs[e.run].excluded?' · excluded':''));button.classList.add(data.runs[e.run].excluded?'c-subtle':e.status==='failed'?'c-destructive':e.status==='passed'?'c-success':'c-subtle');list.appendChild(button);});
        });
        return list;
      }));
    }
    if(activeTab==='runs'){
      var entries=data.runs.map(function(){return [];});
      data.tests.forEach(function(test){
        test.history.forEach(function(cell){
          cell.forEach(function(entry){entries[entry.run].push(entry);});
        });
      });
      var runs=data.runs.map(function(run,index){
        return [index+1,run.name,run.time==null?'—':new Date(run.time).toLocaleString(),run.excluded?'Excluded':pct(run.rate),
          run.totals.passed,run.totals.failed,run.totals.skipped,time(run.timed?run.seconds:null),entries[index].length];
      });
      panel.className='fr-panel full';
      panel.appendChild(tableBlock(['#','Run','Recorded','Pass rate','Passed','Failed','Skipped','Duration','Results'],runs,'Runs',function(row,column){
        if(column!==8 || !row[8])return;
        var details=el('details');
        details.appendChild(el('summary','',row[8]+' results'));
        details.ontoggle=function(){
          if(!details.open || details.childElementCount>1)return;
          entries[row[0]-1].forEach(function(entry){
            details.appendChild(target(entry,data.tests[entry.row].name+' · '+entry.status));
          });
        };
        return details;
      }));
      page.appendChild(grid);
      return;
    }
    if(activeTab==='identities'){
      panel.className='fr-panel full';
      var names=new Map();
      data.tests.forEach(function(test){
        test.members.forEach(function(member){names.set(member.key,member.name);});
      });
      var suggestions=(data.suggestions||[]).filter(function(item){return !item.dismissed;});
      if(suggestions.length){
        panel.appendChild(tableBlock(['Previous name','Current name','Change','Title similarity','Previous file','Current file'],suggestions.map(function(item){
          return [names.get(item.from),names.get(item.to),item.kind,item.similarity+'%',item.oldFile,item.newFile];
        }),'Suggested matches'));
      }else panel.remove();
      timeline('Test identities');
      page.appendChild(grid);
      return;
    }
    if(activeTab!=='analytics'){
    heading(data.runs.length===1?'Run summary':'Summary · Included runs');
    panel.appendChild(el('p','',data.active.length+' of '+data.runs.length+' runs · '+data.tests.filter(function(t){return t.present;}).length+' test identities · '+pct(data.rate)+' passed · '+data.totals.failed+' failed · '+data.tests.filter(function(t){return t.flaky;}).length+' flaky · '+data.open+' open defects'));
    if (data.reported > data.retained) panel.appendChild(el('p','c-subtle','Partial results · '+data.retained+' of '+data.reported+' rows'));
    panel=section('side');
    heading('Latest run readiness');
    if(data.last==null || data.runs[data.last].rate==null) panel.appendChild(el('p','c-subtle','Insufficient data'));
    data.checks.forEach(function(c){ panel.appendChild(el('p',c.met==null?'c-subtle':c.met?'c-success':'c-destructive',c.label+' · '+c.actual+' · '+(c.met == null ? 'N/A' : c.met ? 'Met' : 'Not met'))); });
    data.unlinked.forEach(function(e){panel.appendChild(target(e,'Unlinked · '+data.tests[e.row].name));});
    }else{
      panel.className='fr-panel full';
      var m=(${N.toString()})(data,payload.automation);
      heading('Analytics · '+data.active.length+(data.active.length===1?' included run':' included runs'));
      var cards=el('div','fr-kpis');
      panel.appendChild(cards);
      var included=data.tests.flatMap(function(t){return t.history.flat();}).filter(function(e){return !data.runs[e.run].excluded;});
      function drill(parent,label,entries,tone){
        var details=el('details','fr-section'),title=el('summary','',label);
        if(tone)title.style.color='hsl(var(--'+tone+'))';
        details.appendChild(title);
        details.ontoggle=function(){
          if(details.open&&details.childElementCount===1)entries.forEach(function(e){details.appendChild(target(e,'#'+(e.run+1)+' · '+data.tests[e.row].name+' · '+e.status+' · '+time(e.duration)));});
        };
        parent.appendChild(details);
        return title;
      }
      drill(cards,'Average pass rate · '+pct(data.rate),included.filter(function(e){return e.status==='passed'||e.status==='failed';}),data.rate==null?'muted-foreground':data.rate>=95?'success':'review-failure');
      [50,95].forEach(function(p){drill(cards,'P'+p+' · '+(m.percentiles[p]==null?'Insufficient timings':time(m.percentiles[p])),m.timed,'review-time');});
      drill(cards,'Time lost to retries · '+time(m.retrySeconds)+(m.incompleteRetries?' · incomplete':''),m.retryRows,'review-warning');
      function draw(parent,tag,attrs){
        var node=document.createElementNS('http://www.w3.org/2000/svg',tag);
        Object.keys(attrs).forEach(function(k){node.setAttribute(k,attrs[k]);});
        parent.appendChild(node);return node;
      }
      panel=section('half');heading('Pass and fail trend');
      var bars=el('div','fr-bars');panel.appendChild(bars);
      if(data.active.length<2)panel.appendChild(el('p','c-subtle','Include two runs to compare results.'));
      var byRun=new Map(data.active.map(function(i){return [i,[]];}));
      included.forEach(function(e){byRun.get(e.run).push(e);});
      byRun.forEach(function(entries,i){
        var t=data.runs[i].totals,n=t.passed+t.failed+t.skipped+t.unknown;
        var label=drill(bars,'#'+(i+1)+' · '+t.passed+'/'+n,entries);
        label.setAttribute('aria-label','Run '+(i+1)+', '+t.passed+' passed, '+t.failed+' failed, '+t.skipped+' skipped, '+t.unknown+' unknown');
        var bar=draw(label,'svg',{viewBox:'0 0 40 100',width:40,height:100,'aria-hidden':true});
        var y=100;
        [[t.passed,'success'],[t.failed,'review-failure'],[t.skipped+t.unknown,'muted-foreground']].forEach(function(pair){
          var h=n?pair[0]*100/n:0;y-=h;
          draw(bar,'rect',{y:y,height:h,width:40,fill:'hsl(var(--'+pair[1]+'))'});
        });
      });
      panel=section('half');heading('Performance trend');
      var points=m.trend.map(function(i){return {i:i,total:data.runs[i].timed?data.runs[i].seconds:null,max:byRun.get(i).reduce(function(a,e){return Math.max(a,e.duration||0);},0)};});
      if(points.length&&points.every(function(p){return p.total!=null;})){
        var plot=draw(panel,'svg',{viewBox:'0 0 400 100',width:'100%',height:110,role:'img','aria-label':'Total test time and slowest test per run'});
        var peak=Math.max.apply(null,points.map(function(p){return p.total;}));
        ['total','max'].forEach(function(k,j){draw(plot,'polyline',{points:points.map(function(p,i){return 400*(i+.5)/points.length+','+(98-96*p[k]/peak);}).join(' '),fill:'none',stroke:j?'hsl(var(--review-warning))':'hsl(var(--review-time))','stroke-width':2});});
        points.forEach(function(p){drill(panel,'#'+(p.i+1)+' · total '+time(p.total)+' · slowest '+time(p.max),byRun.get(p.i));});
      }else panel.appendChild(el('p','c-subtle','Needs four uniquely dated runs from the same source with recorded timings.'));
      panel=section('half');heading('Least stable tests');
      if(!m.unstable.length)panel.appendChild(el('p','c-subtle','No status changes or retries.'));
      m.unstable.forEach(function(t){drill(panel,t.name+' · '+[t.flips?t.flips+(t.flips===1?' flip':' flips'):'',t.retries?t.retries+(t.retries===1?' retry':' retries'):''].filter(Boolean).join(' · '),t.history.flat().filter(function(e){return !data.runs[e.run].excluded;}),'review-warning');});
      panel=section('half');heading('Slower than last run');
      if(!m.slower.length)panel.appendChild(el('p','c-subtle',data.diff?'No increase among comparable timings.':'Needs two comparable runs.'));
      m.slower.forEach(function(r){drill(panel,data.tests[r.after.row].name+' · '+time(r.before.duration)+' → '+time(r.after.duration)+' (+'+pct(r.change)+')',[r.before,r.after],'review-failure');});
    }
    if(activeTab!=='analytics'&&data.runs.length>1){
    panel=section('wide');
    heading('Run trends');
    data.runs.forEach(function(r,i){
      var row = el('div');
      var meter = el('meter');
      meter.max = 100;
      meter.value = r.rate || 0;
      meter.setAttribute('aria-label','Pass rate for run '+(i+1));
      if (!r.excluded && r.rate != null) row.appendChild(meter);
      row.appendChild(el('span','', ' #'+(i+1)+' · '+r.name+(r.time == null ? '' : ' · '+new Date(r.time).toLocaleString())+' · '+(r.excluded?'Excluded':pct(r.rate))+' · '+r.totals.passed+' passed · '+r.totals.failed+' failed · '+r.totals.skipped+' skipped · '+time(r.timed?r.seconds:null)));
      panel.appendChild(row);
    });
    }
    function ranking(label,ids,metric){
      var block=el('details','fr-section');
      block.open=true;
      block.appendChild(el('summary','',label+' ('+ids.length+')'));
      ids.forEach(function(id){
        var test=data.tests[id];
        var entries=test.history.flat().filter(function(e){return !data.runs[e.run].excluded;});
        var selected=metric==='duration'?entries.filter(function(e){return e.duration!=null;}).sort(function(a,b){return b.duration-a.duration;})[0]:metric==='failure'?entries.find(function(e){return e.status==='failed';}):entries.find(function(e){return e.run===data.last;});
        if(selected)block.appendChild(target(selected,test.name+' · '+(metric==='duration'?time(test.avg):metric==='failure'?pct(100-test.rate):selected.status)));
      });
      panel.appendChild(block);
    }
    if(activeTab!=='analytics' && data.runs.length>1){
    panel=section('side');
    heading('Latest run changes');
    if(data.last!=null)panel.appendChild(el('p','', '#'+(data.last+1)+' · '+data.runs[data.last].name+' · '+pct(data.runs[data.last].rate)));
    if(!data.diff && data.last!=null){
      var current=data.runs[data.last].totals;
      panel.appendChild(el('p','',current.passed+' passed · '+current.failed+' failed · '+current.skipped+' skipped'));
      var shown=0;
      data.tests.some(function(test){
        var cell=test.history.find(function(items){return items[0].run===data.last;});
        if(cell)cell.forEach(function(e){if(e.status==='failed' && shown<5){panel.appendChild(target(e,test.name));shown++;}});
        return shown===5;
      });
    }
    if(!data.diff)panel.appendChild(el('p','c-subtle','Comparison requires two dated runs from the same source.'));
    if(data.diff){
      ranking('New failures',data.diff.newFailures);
      ranking('Recovered',data.diff.recovered);
      ranking('Still failing',data.diff.stillFailing);
    }
    }
    if(activeTab!=='analytics')timeline('Suite timeline');
    if(data.totals.failed){
    panel=section('half');
    ranking('Top offenders',data.offenders,'failure');
    panel=section('half');
    heading(activeTab==='analytics'?'Failure causes':'Failure evidence');
    data.clusters.forEach(function(group){
      var block=el('details','fr-section');
      block.appendChild(el('summary','',group.entries.length+' failures · '+group.runCount+' runs · '+group.signature));
      block.ontoggle=function(){
        if(!block.open || block.childElementCount>1)return;
        group.entries.forEach(function(e){block.appendChild(target(e,'#'+(e.run+1)+' · '+data.tests[e.row].name));});
      };
      panel.appendChild(block);
    });
    }
    panel=section('half');
    ranking('Slowest tests',data.slowest,'duration');
    panel=section('half');
    heading('Duration percentiles');
    panel.appendChild(el('p','',activeTab==='analytics'?Object.entries(m.percentiles).map(function(pair){return 'P'+pair[0]+' '+time(pair[1]);}).join(' · '):data.timing?Object.entries(data.timing).map(function(pair){return pair[0]+' '+time(pair[1]);}).join(' · '):'No measured durations.'));
    page.appendChild(grid);

  }

  function renderDashboard(){
    var page = el('div', 'fr-page-narrow');
    var stats = doc.stats || {};

    var strip = el('div'); strip.style.cssText = 'display:flex;flex-wrap:wrap;align-items:center;gap:4px';
    function stat(lbl, val, hint, onClick){
      var b = el(onClick ? 'button' : 'div', 'fr-stat' + (onClick ? ' clickable' : ''));
      b.appendChild(el('span', 'fr-stat-label', lbl));
      b.appendChild(el('span', 'fr-stat-val', String(val)));
      if (hint) b.appendChild(el('span', 'fr-stat-hint', hint));
      if (onClick) b.onclick = onClick;
      return b;
    }
    strip.appendChild(stat('Files', stats.files || 0, null, function(){ switchTab('files'); }));
    strip.appendChild(stat('Folders (including nested)', stats.folders || 0));
    strip.appendChild(stat('Size', formatBytes(stats.size || 0)));
    if (stats.images) strip.appendChild(stat('Images', stats.images, null, function(){ switchTab('evidence'); }));
    if (stats.apis) strip.appendChild(stat('API interactions', stats.apis, null, function(){ switchTab('compare'); }));
    var upd = el('span', 'c-subtle', 'Exported ' + String(payload.exported || '').slice(0, 10));
    upd.style.cssText = 'margin-left:auto;font-size:11.5px';
    strip.appendChild(upd);
    renderSuiteOverview(page);
    if(!qa?.overview) page.appendChild(strip);
    var kinds = Object.entries(stats.kinds || {}).sort(function(a, b){ return b[1] - a[1]; });
    if (!qa?.overview && kinds.length) {
      var kp = el('div', 'fr-panel');
      var kh = el('div', 'fr-panel-head'); kh.appendChild(el('h2', 'fr-panel-title', 'Contents')); kp.appendChild(kh);
      var bar = el('div', 'fr-segbar');
      var totalFiles = kinds.reduce(function(n, kv){ return n + kv[1]; }, 0) || 1;
      kinds.forEach(function(kv, idx){
        var seg = el('span', 'bg-kind-' + (idx % 6));
        seg.style.width = ((kv[1] / totalFiles) * 100) + '%';
        seg.title = (KIND_LABELS[kv[0]] || kv[0]) + ': ' + kv[1];
        bar.appendChild(seg);
      });
      kp.appendChild(bar);
      var leg = el('div', 'tabular'); leg.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px 16px;margin-top:8px;font-size:12px';
      kinds.forEach(function(kv, idx){
        var item = el('span'); item.style.cssText = 'display:inline-flex;align-items:center;gap:5px';
        item.appendChild(el('span', 'kind-dot bg-kind-' + (idx % 6)));
        item.appendChild(el('span', 'c-subtle', KIND_LABELS[kv[0]] || kv[0]));
        item.appendChild(el('strong', '', String(kv[1])));
        leg.appendChild(item);
      });
      kp.appendChild(leg);
      page.appendChild(kp);
    }

    if (qa && !qa.overview && qa.summary && ((qa.cases || []).some(function(c){ return c.source !== 'automation'; }) || (qa.defects || []).length || (qa.trace || []).length)) {
      var qp = el('div', 'fr-panel');
      var qh = el('div', 'fr-panel-head');
      qh.appendChild(el('h2', 'fr-panel-title', 'Quality'));
      var qOpen = el('button', 'fr-btn ghost sm', 'Open →'); qOpen.onclick = function(){ switchTab('quality'); };
      qh.appendChild(qOpen); qp.appendChild(qh);
      var qStats = el('div'); qStats.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px';
      qStats.appendChild(stat('Cases', qa.summary.total));
      qStats.appendChild(stat('Pass rate', qa.summary.passRate == null ? '—' : (Math.round(qa.summary.passRate * 1000) / 10) + '%', qa.summary.executed + ' executed'));
      qp.appendChild(qStats);
      var qBar = el('div', 'fr-segbar');
      var toneMap = { passed:'bg-success', failed:'bg-destructive', skipped:'bg-subtle', blocked:'bg-warning', not_run:'bg-subtle', unknown:'bg-subtle' };
      Object.entries(qa.summary.counts || {}).forEach(function(kv){
        if (!kv[1]) return;
        var s = el('span', toneMap[kv[0]] || 'bg-subtle');
        s.style.width = ((kv[1] / (qa.summary.total || 1)) * 100) + '%';
        qBar.appendChild(s);
      });
      qp.appendChild(qBar);
      page.appendChild(qp);
    }

    if (!qa?.overview && stats.tests && stats.tests.total) {
      var tp = el('div', 'fr-panel');
      var th = el('div', 'fr-panel-head');
      th.appendChild(el('h2', 'fr-panel-title', 'Automation results'));
      th.appendChild(el('span', 'c-subtle', (stats.tests.frameworks || []).join(', ')));
      if (payload.automation && payload.automation.length) {
        var openAutoBtn = el('button', 'fr-btn subtle sm', 'Open reporter');
        openAutoBtn.style.marginLeft = '8px';
        openAutoBtn.onclick = function(){ switchTab('automation'); };
        th.appendChild(openAutoBtn);
      }
      tp.appendChild(th);
      var tBar = el('div', 'fr-segbar');
      [['passed','bg-success'], ['failed','bg-destructive'], ['skipped','bg-subtle'], ['unknown','bg-subtle']].forEach(function(pair){
        var v = stats.tests[pair[0]] || 0;
        if (!v) return;
        var s = el('span', pair[1]); s.style.width = ((v / stats.tests.total) * 100) + '%';
        tBar.appendChild(s);
      });
      tp.appendChild(tBar);
      var tl = el('div', 'tabular'); tl.style.cssText = 'display:flex;gap:14px;margin-top:8px;font-size:12px';
      tl.append(stats.tests.passed + ' Passed of ' + stats.tests.total);
      if (stats.tests.failed) tl.append(' · ' + stats.tests.failed + ' Failed');
      if (stats.tests.skipped) tl.appendChild(el('span', 'c-subtle', stats.tests.skipped + ' skipped'));
      tp.appendChild(tl);
      page.appendChild(tp);
    }

    var performanceFiles = (doc.files || []).filter(function(file){ return file.performance; });
    if (performanceFiles.length) {
      var perf = el('section', 'fr-panel');
      perf.appendChild(el('h2', 'fr-panel-title', 'Performance'));
      performanceFiles.forEach(function(file){
        var block = el('details', 'xr-finding');
        block.open = performanceFiles.length === 1;
        block.appendChild(el('summary', '', file.performance.framework + ' · ' + file.path));
        file.performance.metrics.forEach(function(item){ block.appendChild(stat(item.name, String(Math.round(item.value * 100) / 100) + item.unit)); });
        perf.appendChild(block);
      });
      page.appendChild(perf);
    }

    if (payload.findings && payload.findings.length) {
      var fp = el('section', 'fr-panel');
      var heading = el('h2', 'fr-panel-title', 'Failure analysis');
      heading.id = 'fr-failure-analysis-title';
      fp.setAttribute('aria-labelledby', heading.id);
      fp.appendChild(heading);
      payload.findings.forEach(function(finding){
        var detail = el('details', 'xr-finding');
        detail.appendChild(el('summary', '', finding.title + ' · ' + finding.affected.length + ' recorded occurrence(s)'));
        if (finding.fingerprint) {
          detail.id = 'fr-finding-' + finding.fingerprint;
          detail.appendChild(el('p', 'c-subtle', 'Failure fingerprint: ' + finding.fingerprint));
        }
        if (finding.pattern) detail.appendChild(el('pre', 'fr-tr-pre', finding.pattern));
        detail.appendChild(el('p', '', finding.nextCheck));
        var copy = el('button', 'fr-btn subtle sm', 'Copy finding');
        copy.type = 'button';
        copy.onclick = function(){ copyText(findingText(finding, doc.name), copy); };
        detail.appendChild(copy);
        finding.affected.forEach(function(affected){
          var label = [affected.source, affected.test, affected.attempt == null ? '' : 'Attempt ' + (affected.attempt + 1)].filter(Boolean).join(' · ');
          var source = (payload.automation || []).find(function(run){ return run.id === affected.sourceId; });
          var index = affected.caseIndex;
          var configurationIndex = affected.configurationIndex;
          var configuration = Number.isInteger(configurationIndex) && configurationIndex >= 0;
          var test = source && (configuration
            ? source.tests.meta?.configurationFailures?.[configurationIndex]
            : Number.isInteger(index) && index >= 0 && source.tests.cases[index]);
          if (!test || test.name !== affected.test || (affected.attempt != null && !test.attempts?.[affected.attempt])) {
            detail.appendChild(el('p', 'c-subtle', label));
            return;
          }
          var link = el('button', 'fr-btn ghost sm', label);
          link.type = 'button';
          link.onclick = function(){
            revealRecordedResult(source, { caseIndex: index, attempt: affected.attempt, configurationIndex: configurationIndex });
          };
          var line = el('div');
          line.appendChild(link);
          detail.appendChild(line);
        });
        fp.appendChild(detail);
      });
      page.appendChild(fp);
    }
    if (payload.importDiagnostics && payload.importDiagnostics.length) {
      var warnings = el('details', 'fr-panel');
      warnings.appendChild(el('summary', '', 'Import notes (' + payload.importDiagnostics.length + ')'));
      payload.importDiagnostics.forEach(function(issue){
        var line = el('div');
        line.appendChild(el('p', 'c-subtle', issue.path + ' · ' + issue.reason));
        var source = (payload.automation || []).find(function(run){ return run.id === issue.sourceId; });
        var test = Number.isSafeInteger(issue.caseIndex) && issue.caseIndex >= 0 && source?.tests.cases[issue.caseIndex];
        if (test && (issue.attemptIndex == null || test.attempts?.[issue.attemptIndex])) {
          var link = el('button', 'fr-btn ghost sm', issue.attemptIndex == null ? 'Open case' : 'Open attempt ' + (issue.attemptIndex + 1));
          link.type = 'button';
          link.onclick = function(){ revealRecordedResult(source, { caseIndex: issue.caseIndex, attempt: issue.attemptIndex }); };
          line.appendChild(link);
        }
        warnings.appendChild(line);
      });
      page.appendChild(warnings);
    }

    if (Array.isArray(payload.apiReferences) && payload.apiReferences.length) {
      var rp = el('div', 'fr-panel');
      var rh = el('div', 'fr-panel-head'); rh.appendChild(el('h2', 'fr-panel-title', 'API references')); rp.appendChild(rh);
      payload.apiReferences.forEach(function(ref){
        var row = el('button', 'fr-tree-row', ref.path);
        row.onclick = function(){ openFileBeside((doc.files || []).find(function(file){ return file.path === ref.path; })); };
        rp.appendChild(row);
      });
      page.appendChild(rp);
    }

    var secs = (doc.root.children || []).filter(function(n){ return n.type === 'section'; });
    if (!qa?.overview && secs.length) {
      var sp = el('div', 'fr-panel');
      var sh = el('div', 'fr-panel-head'); sh.appendChild(el('h2', 'fr-panel-title', 'Sections')); sp.appendChild(sh);
      secs.forEach(function(s){
        var row = el('button', 'fr-tree-row'); row.style.padding = '7px 8px';
        row.appendChild(icon('folder', 15, 'c-subtle'));
        var nm = el('span', '', s.title); nm.style.flex = '1';
        row.appendChild(nm);
        row.appendChild(icon('chevronRight', 13, 'c-subtle'));
        row.onclick = function(){ switchTab('document', 'node-' + s.id); };
        sp.appendChild(row);
      });
      page.appendChild(sp);
    }
    contentEl.appendChild(page);
  }

  /* ---------- 2. DOCUMENT VIEW ---------- */
  function renderDocNode(node, depth){
    if (!node) return null;
    if (node.type === 'section') {
      if (!hasVisibleTreeContent(node)) return null;
      var sec = el('section', 'fr-section');
      sec.id = 'node-' + node.id;
      sec.setAttribute('data-section-id', node.id);
      var isCol = Boolean(docCollapsed[node.id]);

      var head = el('div', 'fr-sec-head');
      var tog = el('button', 'fr-sec-toggle');
      tog.setAttribute('aria-label', isCol ? 'Expand section' : 'Collapse section');
      tog.appendChild(icon(isCol ? 'chevronRight' : 'chevronDown', 13));
      head.appendChild(tog);
      head.appendChild(icon(isCol ? 'folder' : 'folderOpen', 15, 'c-subtle'));
      head.appendChild(el('h2', 'fr-sec-title d' + Math.min(depth, 2), node.title || 'Section'));
      head.appendChild(el('span', 'fr-sec-count d' + Math.min(depth, 2), '(' + countVisibleFiles(node) + ')'));
      sec.appendChild(head);

      var collapseWrap = el('div', 'fr-sec-collapse' + (isCol ? ' collapsed' : ''));
      var body = el('div', 'fr-sec-body');
      collapseWrap.appendChild(body);
      head.onclick = function(){
        docCollapsed[node.id] = !docCollapsed[node.id];
        collapseWrap.classList.toggle('collapsed', docCollapsed[node.id]);
        tog.innerHTML = ''; tog.appendChild(icon(docCollapsed[node.id] ? 'chevronRight' : 'chevronDown', 13));
      };

      var children = node.children || [];
      for (var i = 0; i < children.length; i++) {
        var child = children[i];
        // Group consecutive image files into ScreenshotStrip just like SectionNode.jsx
        if (child.type === 'file') {
          var f0 = fileById.get(child.fileId);
          if (f0 && f0.kind === 'image' && !isHiddenFile(f0)) {
            var imgs = [];
            while (i < children.length && children[i].type === 'file') {
              var fi = fileById.get(children[i].fileId);
              if (!fi || fi.kind !== 'image' || isHiddenFile(fi)) break;
              imgs.push({ src: assets[fi.id], name: fi.name, size: fi.size });
              i++;
            }
            i--;
            var strip = el('div', 'fr-strip');
            imgs.slice(0, 8).forEach(function(im, idx){
              if (!im.src) return;
              var thumb = el('img', 'fr-thumb'); thumb.src = im.src; thumb.alt = im.name; thumb.title = im.name;
              thumb.onclick = function(){ openLightbox(imgs.filter(function(x){ return x.src; }), idx); };
              strip.appendChild(thumb);
            });
            if (imgs.length > 8) {
              var more = el('button', 'fr-btn', '+' + (imgs.length - 8));
              more.style.height = '64px';
              more.onclick = function(){ openLightbox(imgs.filter(function(x){ return x.src; }), 8); };
              strip.appendChild(more);
            }
            strip.appendChild(el('span', 'c-subtle', imgs.length + ' images'));
            body.appendChild(strip);
            continue;
          }
        }
        var rendered = renderDocNode(child, depth + 1);
        if (rendered) body.appendChild(rendered);
      }
      sec.appendChild(collapseWrap);
      return sec;
    }

    var block = el('div', 'fr-doc-block');
    block.id = 'node-' + node.id;

    if (node.type === 'api') {
      var m = node.meta || {};
      var card = el('div', 'fr-api-card');
      var ah = el('div', 'fr-api-head');
      if (m.method) ah.appendChild(methodBadge(m.method));
      ah.appendChild(el('span', 'fr-api-url', m.url || node.title || 'API interaction'));
      if (m.status != null) ah.appendChild(statusBadge(m.status));
      if (m.duration != null) ah.appendChild(el('span', 'c-subtle tabular', '· ' + m.duration + ' ms'));
      card.appendChild(ah);

      var split = el('div', 'fr-split');
      [['Request', fileById.get(m.requestFileId)], ['Response', fileById.get(m.responseFileId)]].forEach(function(pair){
        var pane = el('div', 'fr-pane');
        var lbl = el('div', 'fr-pane-label'); lbl.appendChild(el('span', '', pair[0]));
        if (pair[1]) lbl.appendChild(el('span', 'fr-chip', pair[1].name));
        pane.appendChild(lbl);
        pane.appendChild(pair[1] ? renderFileObj(pair[1], pair[1].name) : el('div', 'c-subtle', 'Not provided'));
        split.appendChild(pane);
      });
      card.appendChild(split);
      block.appendChild(card);
      return block;
    }

    if (node.type === 'apicompare') {
      var acMeta = node.meta || {};
      var idx = itemIndex(doc);
      var items = (acMeta.itemIds || []).map(function(id){ return idx.byId.get(id); }).filter(Boolean);
      var acCard = el('div', 'fr-panel');
      var acHead = el('div', 'fr-panel-head');
      acHead.appendChild(el('span', 'fr-panel-title', node.title || 'API comparison'));
      acCard.appendChild(acHead);
      if (items.length >= 2) {
        acCard.appendChild(renderCompareResults(items, acMeta.mode || 'sets', { ignoreOrder: Boolean(acMeta.ignoreOrder), ignoreFields: acMeta.ignoreFields || '', onlyChanges: Boolean(acMeta.onlyChanges) }, acMeta.layout || 'rows'));
      } else {
        acCard.appendChild(el('div', 'c-subtle', 'Compared interactions are no longer in the report.'));
      }
      block.appendChild(acCard);
      return block;
    }

    if (node.type === 'compare') {
      var cm = node.meta || {};
      var lf = fileById.get(cm.leftFileId), rf = fileById.get(cm.rightFileId);
      var cCard = el('div', 'fr-panel');
      var ch = el('div', 'fr-panel-head'); ch.appendChild(el('span', 'fr-panel-title', node.title || 'Comparison')); cCard.appendChild(ch);
      if (cm.visual) {
        var leftSrc = lf && assets[lf.id], rightSrc = rf && assets[rf.id];
        if (leftSrc && rightSrc) {
          var comparison = el('div', 'fr-visual-compare');
          var after = el('img'); after.src = rightSrc; after.alt = cm.rightLabel || 'After'; after.draggable = false;
          var before = el('img'); before.src = leftSrc; before.alt = cm.leftLabel || 'Before'; before.draggable = false;
          var divider = el('span', 'fr-visual-divider');
          divider.setAttribute('aria-hidden', 'true');
          comparison.append(after, before, divider);
          var range = el('input', 'fr-visual-range');
          range.type = 'range'; range.min = '0'; range.max = '100';
          range.setAttribute('aria-label', 'Compare position');
          function setPosition(value) {
            range.value = value;
            before.style.clipPath = 'inset(0 ' + (100 - value) + '% 0 0)';
            divider.style.left = value + '%';
          }
          function moveDivider(event) {
            var bounds = comparison.getBoundingClientRect();
            if (bounds.width > 0) setPosition(Math.round(Math.max(0, Math.min(100, (event.clientX - bounds.left) / bounds.width * 100))));
          }
          range.oninput = function(){ setPosition(Number(range.value)); };
          comparison.onpointerdown = function(event){
            if (event.button !== 0 || !event.isPrimary) return;
            comparison.setPointerCapture(event.pointerId);
            moveDivider(event);
          };
          comparison.onpointermove = function(event){
            if (comparison.hasPointerCapture(event.pointerId)) moveDivider(event);
          };
          setPosition(50);
          cCard.append(comparison, range);
        } else {
          var cStrip = el('div', 'fr-strip');
          [lf, rf].forEach(function(f){
            if (f && assets[f.id]) {
              var im = el('img', 'fr-thumb'); im.src = assets[f.id]; im.alt = f.name;
              im.onclick = function(){ openLightbox([{ src: assets[f.id], name: f.name, size: f.size }], 0); };
              cStrip.appendChild(im);
            }
          });
          cCard.appendChild(cStrip);
        }
      } else {
        var lang = (lf && lf.kind === 'json') || (rf && rf.kind === 'json') ? 'json' : 'text';
        cCard.appendChild(diffTwoEl(textOf(lf), textOf(rf), cm.leftLabel || (lf && lf.name) || 'Left', cm.rightLabel || (rf && rf.name) || 'Right', lang, false));
      }
      block.appendChild(cCard);
      return block;
    }

    if (node.type === 'multi') {
      var mm = node.meta || {};
      var mCard = el('div', 'fr-panel');
      mCard.appendChild(el('div', 'fr-panel-title', node.title || 'Responses compared'));
      var mIds = (mm.requestFileIds || []).concat(mm.responseFileIds || []);
      mIds.forEach(function(fid){
        var f = fileById.get(fid);
        if (f) { var d = el('div'); d.style.marginTop = '10px'; d.appendChild(renderFileObj(f, f.name)); mCard.appendChild(d); }
      });
      block.appendChild(mCard);
      return block;
    }

    if (node.type === 'note') {
      var tb = treeBlockById.get(node.id);
      block.appendChild(renderMarkdownBlock({ html: tb && tb.html, raw: (node.meta && node.meta.text) || '' }, node.title || 'Note'));
      return block;
    }

    if (node.type === 'codeBlock') {
      block.appendChild(codeContainer({ title: node.title || 'Code', language: (node.meta && node.meta.language) || 'text', code: (node.meta && node.meta.text) || '' }));
      return block;
    }

    if (node.type === 'image') {
      var imf = node.meta && node.meta.fileId ? fileById.get(node.meta.fileId) : null;
      var src = imf ? assets[imf.id] : null;
      if (src) {
        var imgEl = el('img', 'fr-thumb'); imgEl.src = src; imgEl.alt = node.title || '';
        imgEl.onclick = function(){ openLightbox([{ src: src, name: node.title }], 0); };
        block.appendChild(imgEl);
      }
      return block;
    }

    if (node.type === 'file') {
      var f = fileById.get(node.fileId);
      if (isHiddenFile(f)) return null;
      var tbFile = treeBlockById.get(node.id);
      block.appendChild(renderFileObj(f, node.title || (f && f.name), tbFile));
      return block;
    }
    return null;
  }

  function renderDocument(){
    var wrap = el('div', 'fr-doc-wrap');
    var outline = el('nav', 'fr-outline fr-scroll-thin' + (!docShowOutline || docFocusMode ? ' hidden' : ''));
    outline.appendChild(el('div', 'fr-outline-title', 'Outline'));
    var outlineList = el('div', 'fr-outline-list');
    var outlinePill = el('span', 'fr-outline-pill');
    outlinePill.style.opacity = '0';
    outlineList.appendChild(outlinePill);
    (function buildOutline(nodes, depth){
      (nodes || []).forEach(function(n){
        if (n.type !== 'section' || !hasVisibleTreeContent(n)) return;
        var a = el('button', 'fr-outline-item');
        a.style.paddingLeft = (10 + depth * 12) + 'px';
        a.setAttribute('data-outline-id', n.id);
        a.appendChild(el('span', '', n.title || 'Section'));
        a.appendChild(el('span', 'fr-outline-count', String(countVisibleFiles(n))));
        a.onclick = function(){
          var t = document.getElementById('node-' + n.id);
          if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
        };
        outlineList.appendChild(a);
        buildOutline(n.children, depth + 1);
      });
    })(doc.root.children, 0);
    outline.appendChild(outlineList);
    wrap.appendChild(outline);

    var main = el('main', 'fr-doc-main' + (docFocusMode ? ' focus' : ''));
    var head = el('div', 'fr-doc-head');
    head.appendChild(el('h1', 'fr-doc-title', doc.name || 'Report'));

    var stats = doc.stats || {};
    var metrics = el('div', 'fr-metrics');
    metrics.appendChild(el('span', '', (stats.files || 0) + ' files · ' + (stats.folders || 0) + ' folders · ' + formatBytes(stats.size || 0)));
    if (stats.images) metrics.appendChild(el('span', '', '· ' + stats.images + ' images'));
    if (stats.apis) metrics.appendChild(el('span', '', '· ' + stats.apis + ' API interactions'));
    if (stats.tests && stats.tests.total) {
      metrics.append(stats.tests.passed + ' Passed');
      if (stats.tests.failed) metrics.append(' · ' + stats.tests.failed + ' Failed');
    }
    head.appendChild(metrics);

    var toolbar = el('div', 'fr-doc-toolbar');
    var railTools=outline.querySelector('.fr-outline-title');
    var outBtn=el('button','fr-icon-btn');
    outBtn.appendChild(icon('sidebar',16));
    outBtn.setAttribute('aria-label',docShowOutline&&!docFocusMode?'Hide outline':'Show outline');
    outBtn.dataset.outlineToggle='';
    outBtn.onclick=function(){
      if(docFocusMode){docFocusMode=false;docShowOutline=true}
      else docShowOutline=!docShowOutline;
      try{localStorage.setItem(railKey,docShowOutline?'open':'closed')}catch{}
      renderActiveTab()
    };
    var expAllBtn = el('button', 'fr-btn subtle sm', 'Expand all');
    expAllBtn.onclick = function(){ docCollapsed = {}; renderActiveTab(); };
    expAllBtn.textContent='↕';expAllBtn.setAttribute('aria-label','Expand all sections');

    var colAllBtn = el('button', 'fr-btn subtle sm', 'Collapse all');
    colAllBtn.onclick = function(){
      (function walk(nodes){ (nodes||[]).forEach(function(n){ if (n.type==='section') { docCollapsed[n.id]=true; walk(n.children); } }); })(doc.root.children);
      renderActiveTab();
    };
    colAllBtn.textContent='↥';colAllBtn.setAttribute('aria-label','Collapse all sections');
    if(docShowOutline&&!docFocusMode)railTools.append(expAllBtn,colAllBtn,outBtn);
    else if(!docFocusMode)wrap.prepend(outBtn);
    else toolbar.appendChild(outBtn);

    var focBtn = el('button', 'fr-btn subtle sm' + (docFocusMode ? ' active' : ''), 'Focus');
    focBtn.onclick = function(){ docFocusMode = !docFocusMode; renderActiveTab(); };
    toolbar.appendChild(focBtn);

    if (hiddenFiles.length) {
      var hidBtn = el('button', 'fr-btn subtle sm', 'Show hidden files (' + hiddenFiles.length + ')');
      hidBtn.onclick = openHiddenFilesModal;
      toolbar.appendChild(hidBtn);
    }

    var sWrap = el('div', 'fr-input-wrap'); sWrap.style.marginLeft = 'auto'; sWrap.style.width = '220px';
    var si = el('span', 'fr-input-icon'); si.appendChild(icon('search', 12));
    var sInp = el('input', 'fr-input'); sInp.style.height = '26px'; sInp.placeholder = 'Filter document…';
    sInp.setAttribute("data-page-search", ""); sInp.setAttribute("aria-keyshortcuts", "Alt+F"); sInp.value = docSearchQuery;
    sWrap.appendChild(si); sWrap.appendChild(sInp);
    toolbar.appendChild(sWrap);

    head.appendChild(toolbar);
    main.appendChild(head);

    var docBody = el('div');
    (doc.root.children || []).forEach(function(n){
      var elNode = renderDocNode(n, 0);
      if (elNode) docBody.appendChild(elNode);
    });
    main.appendChild(docBody);

    function applyDocFilter(){
      var q = docSearchQuery.trim().toLowerCase();
      Array.prototype.forEach.call(docBody.querySelectorAll('.fr-doc-block'), function(b){
        b.style.display = !q || b.textContent.toLowerCase().indexOf(q) >= 0 ? '' : 'none';
      });
      Array.prototype.forEach.call(docBody.querySelectorAll('.fr-section'), function(s){
        s.style.display = !q || s.textContent.toLowerCase().indexOf(q) >= 0 ? '' : 'none';
      });
    }
    sInp.oninput = function(){ docSearchQuery = sInp.value; applyDocFilter(); };
    if (docSearchQuery) applyDocFilter();

    wrap.appendChild(main);
    contentEl.appendChild(wrap);

    // Deterministic scroll-spy for Outline
    if (docShowOutline && !docFocusMode) {
      var raf = 0;
      var updateOutlineActive = function(){
        raf = 0;
        if (activeTab !== 'document') return;
        var secs = Array.prototype.slice.call(docBody.querySelectorAll('[data-section-id]'));
        if (!secs.length) return;
        var cur = secs[0].getAttribute('data-section-id');
        for (var k = 0; k < secs.length; k++) {
          if (secs[k].getBoundingClientRect().top <= 165) cur = secs[k].getAttribute('data-section-id');
          else break;
        }
        Array.prototype.forEach.call(outline.querySelectorAll('.fr-outline-item'), function(btn){
          var isAct = btn.getAttribute('data-outline-id') === cur;
          btn.classList.toggle('active', isAct);
          if (isAct) {
            outlinePill.style.opacity = '1';
            outlinePill.style.height = btn.offsetHeight + 'px';
            outlinePill.style.transform = 'translateY(' + btn.offsetTop + 'px)';
            var cRect = outline.getBoundingClientRect();
            var eRect = btn.getBoundingClientRect();
            if (eRect.top < cRect.top || eRect.bottom > cRect.bottom) {
              btn.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
            }
          }
        });
      };
      updateOutlineActive();
      window.addEventListener('scroll', function(){ if (!raf) raf = requestAnimationFrame(updateOutlineActive); }, { passive: true });
    }
  }

  /* ---------- 3. FILES VIEW ---------- */
  var portableCsvRows = ${z.toString()};
  var portableCsvTable = ${B.toString()};
  var portableTableIds = new Set(payload.portableTableIds || []);

  function checkJsonDepth(value){
    var pending = [[value, 0]];
    while (pending.length) {
      var item = pending.pop();
      if (item[1] > 128) return false;
      if (item[0] && typeof item[0] === 'object') {
        Object.values(item[0]).forEach(function(child){ pending.push([child, item[1] + 1]); });
      }
    }
    return true;
  }

  function portableEditor(file, aside, header){
    var delimited = portableTableIds.has(file.id) && (file.kind === 'csv' || file.kind === 'tsv');
    var structured = file.kind === 'json' || file.kind === 'xml';
    if (!editableShell || !saveCopy || (!['text', 'md', 'log'].includes(file.kind) && !structured && !delimited)
      || file.tests || autoTestsById.has(file.id) || file.har || file.textTruncated || typeof file.text !== 'string' || textOf(file).length > 131072) return;
    var edit = el('button', 'fr-btn ghost sm', 'Edit text');
    edit.type = 'button';
    header.appendChild(edit);
    edit.onclick = function(){
      var previous = textOf(file);
      var form = el('form', 'fr-panel');
      var field = el('textarea', 'fr-input');
      field.value = previous;
      field.maxLength = 131072;
      field.setAttribute('aria-label', 'Edit text for ' + file.name);
      field.style.cssText = 'width:100%;min-height:14em;resize:vertical;font-family:var(--mono)';
      var bar = el('div', 'fr-tr-bar');
      var apply = el('button', 'fr-btn subtle sm', 'Apply edit');
      apply.type = 'submit';
      var cancel = el('button', 'fr-btn ghost sm', 'Cancel');
      cancel.type = 'button';
      bar.append(apply, cancel);
      var feedback = el('p', 'c-destructive');
      feedback.setAttribute('role', 'alert');
      form.append(field, feedback, bar);
      var oldPreview = aside.children[1];
      oldPreview.replaceWith(form);
      edit.disabled = true;
      cancel.onclick = function(){ form.replaceWith(oldPreview); edit.disabled = false; edit.focus(); };
      form.onsubmit = function(event){
        event.preventDefault();
        if (field.value === previous) { cancel.onclick(); return; }
        var nextTable = null;
        if (file.kind === 'json') {
          var checked = safeJson(field.value);
          if (checked.error || !checkJsonDepth(checked.data)) {
            feedback.textContent = checked.error ? 'Enter valid JSON.' : 'JSON nesting exceeds 128 levels.';
            field.focus();
            return;
          }
        }
        if (file.kind === 'xml') {
          var parsed = new DOMParser().parseFromString(field.value, 'application/xml');
          if (parsed.querySelector('parsererror')) {
            feedback.textContent = 'Enter well-formed XML.';
            field.focus();
            return;
          }
        }
        if (delimited) {
          var delimiter = file.kind === 'tsv' ? String.fromCharCode(9) : ',';
          var oldTable = portableCsvTable(portableCsvRows(previous, delimiter), true);
          nextTable = portableCsvTable(portableCsvRows(field.value, delimiter), true);
          if (JSON.stringify(oldTable.headers) !== JSON.stringify(nextTable.headers)) {
            feedback.textContent = 'Keep the existing column headers when editing this table.';
            field.focus();
            return;
          }
        }
        var changed = new Date().toISOString();
        editHistory = editHistory.concat([{ fileId: file.id, date: changed, before: file.editedText ?? null }]).slice(-30);
        doc.portableEdits = editHistory;
        file.editedText = field.value;
        if (nextTable) {
          payload.spreadsheets ||= {};
          payload.spreadsheets[file.id] = [{ name: file.name, headers: nextTable.headers, rows: nextTable.rows }];
        }
        standaloneSearchIndex = null;
        doc.updated_date = Date.now();
        if (payload.report) payload.report.updated_date = doc.updated_date;
        portableChanges += 1;
        saveCopy.disabled = false;
        saveCopy.textContent = 'Save edited copy (' + portableChanges + ')';
        form.replaceWith(renderFileObj(file, '', null, true));
        edit.disabled = false;
        edit.focus();
      };
      field.focus();
    };
    var revisions = editHistory.filter(function(change){ return change.fileId === file.id; });
    if (revisions.length) {
      var details = el('details', 'fr-panel');
      details.appendChild(el('summary', '', 'Portable edit history (' + revisions.length + ')'));
      revisions.slice().reverse().forEach(function(change){
        var version = el('details');
        version.appendChild(el('summary', 'c-subtle', change.date));
        version.appendChild(el('pre', 'fr-tr-pre', change.before == null ? file.text : change.before));
        details.appendChild(version);
      });
      aside.appendChild(details);
    }
  }

  function exportFilePreview(file, close) {
    var aside = el('aside', 'fr-file-preview');
    aside.setAttribute('aria-label', 'File preview');
    var hdr = el('div', 'fr-file-preview-head');
    hdr.appendChild(icon(kindIconName(file.kind), 15, 'kind-' + file.kind));
    hdr.appendChild(el('strong', '', file.name));
    var docNid = nodeIdByFileId.get(file.id);
    if (docNid && !isHiddenFile(file)) {
      var inDoc = el('button', 'fr-btn ghost sm', 'In document');
      inDoc.onclick = function(){ close(); switchTab('document', 'node-' + docNid); };
      hdr.appendChild(inDoc);
    }
    if (assets[file.id] || textOf(file) || (payload.editedWorkbooks || {})[file.id]) {
      var download = el('button', 'fr-btn ghost sm', 'Download');
      download.onclick = function(){ downloadExportFile(file); };
      hdr.appendChild(download);
    }
    var dismiss = el('button', 'fr-btn ghost sm', 'Close');
    dismiss.setAttribute('aria-label', 'Close file preview');
    dismiss.onclick = close;
    hdr.appendChild(dismiss);
    aside.append(hdr, renderFileObj(file, '', null, true));
    portableEditor(file, aside, hdr);
    return aside;
  }

  function openFileBeside(file, returnFocus) {
    if (!file) return;
    var former = contentEl.querySelector('.fr-file-preview-split');
    if (former) {
      former.lastChild.remove();
      contentEl.replaceChildren(...former.firstChild.childNodes);
    }
    var split = el('div', 'fr-file-preview-split');
    var current = el('div', 'fr-file-preview-main');
    current.append(...contentEl.childNodes);
    function close(){
      contentEl.replaceChildren(...current.childNodes);
      if (returnFocus) returnFocus.focus();
    }
    var preview = exportFilePreview(file, close);
    split.append(current, preview);
    contentEl.appendChild(split);
    if (returnFocus) preview.querySelector('[aria-label="Close file preview"]')?.focus();
  }

  var filesState = { query: '', sort: 'tree', selectedId: null, expanded: {} };
  function renderFiles(){
    var page = el('div', 'fr-page');
    var gallery=el('button','fr-btn sm','Gallery');
    gallery.onclick=function(){switchTab('evidence');};
    page.appendChild(gallery);
    var grid = el('div', 'fr-files-grid');
    var left = el('div'), right = el('div');

    var ctrl = el('div'); ctrl.style.cssText = 'display:flex;gap:6px;margin-bottom:8px';
    var sw = el('div', 'fr-input-wrap'); sw.style.flex = '1';
    var si = el('span', 'fr-input-icon'); si.appendChild(icon('search', 12));
    var qInp = el('input', 'fr-input'); qInp.placeholder = 'Search files…';
    qInp.setAttribute("data-page-search", ""); qInp.setAttribute("aria-keyshortcuts", "Alt+F"); qInp.value = filesState.query;
    sw.appendChild(si); sw.appendChild(qInp);
    ctrl.appendChild(sw);

    var sortSel = customSelect(
      [['tree','Tree order'],['name-asc','Name A–Z'],['name-desc','Name Z–A'],['size-desc','Largest'],['kind','Kind']],
      filesState.sort,
      function(v){ filesState.sort = v; renderActiveTab(); },
      null,
      'right'
    );
    ctrl.appendChild(sortSel);
    left.appendChild(ctrl);

    var treeBox = el('div', 'fr-tree-box fr-scroll-thin');
    left.appendChild(treeBox);
    var visFilesCount = Math.max(0, (doc.files || []).length - hiddenFiles.length);
    var filesFoot = el('div'); filesFoot.style.cssText = 'display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px;margin-top:8px';
    filesFoot.appendChild(el('span', 'c-subtle', visFilesCount + (editableShell ? ' files · editable export' : ' files · read-only export')));
    if (hiddenFiles.length) {
      var fHidBtn = el('button', 'fr-btn subtle sm', 'Show hidden files (' + hiddenFiles.length + ')');
      fHidBtn.onclick = openHiddenFilesModal;
      filesFoot.appendChild(fHidBtn);
    }
    left.appendChild(filesFoot);

    function drawRight(){
      right.replaceChildren();
      var file = filesState.selectedId && fileById.get(filesState.selectedId);
      if (file) right.appendChild(exportFilePreview(file, function(){ filesState.selectedId = null; drawTree(); drawRight(); }));
    }

    function drawTree(){
      treeBox.innerHTML = '';
      var q = filesState.query.trim().toLowerCase();
      if (filesState.sort !== 'tree') {
        var list = (doc.files || []).filter(function(f){
          return !isHiddenFile(f) && (!q || (f.name + ' ' + f.path + ' ' + f.kind).toLowerCase().indexOf(q) >= 0);
        }).slice();
        list.sort(function(a, b){
          if (filesState.sort === 'name-asc') return naturalCompare(a.name, b.name);
          if (filesState.sort === 'name-desc') return naturalCompare(b.name, a.name);
          if (filesState.sort === 'size-desc') return (Number(b.size) || 0) - (Number(a.size) || 0);
          if (filesState.sort === 'kind') return naturalCompare(a.kind, b.kind) || naturalCompare(a.name, b.name);
          return 0;
        });
        list.forEach(function(f){
          var row = el('button', 'fr-tree-row' + (filesState.selectedId === f.id ? ' active' : ''));
          row.appendChild(icon(kindIconName(f.kind), 13, 'kind-' + f.kind));
          var nm = el('span', '', f.name); nm.style.cssText = 'flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap';
          row.appendChild(nm);
          row.appendChild(el('span', 'c-subtle tabular', formatBytes(f.size)));
          row.onclick = function(){ filesState.selectedId = f.id; drawTree(); drawRight(); };
          treeBox.appendChild(row);
        });
        return;
      }

      function nodeMatches(n){
        if (!hasVisibleTreeContent(n)) return false;
        if (!q) return true;
        if ((n.title || n.name || '').toLowerCase().indexOf(q) >= 0) return true;
        if (n.type === 'section') return (n.children || []).some(nodeMatches);
        if (n.type === 'file') { var f = fileById.get(n.fileId); return f && !isHiddenFile(f) && (f.name + ' ' + f.path).toLowerCase().indexOf(q) >= 0; }
        return false;
      }
      function walkTree(nodes, depth){
        (nodes || []).forEach(function(n){
          if (!nodeMatches(n)) return;
          if (n.type === 'section') {
            var open = filesState.expanded[n.id] !== false;
            var row = el('button', 'fr-tree-row');
            row.style.paddingLeft = (6 + depth * 14) + 'px';
            row.appendChild(icon(open ? 'chevronDown' : 'chevronRight', 11, 'c-subtle'));
            row.appendChild(icon(open ? 'folderOpen' : 'folder', 13, 'c-subtle'));
            var lbl = el('span', '', n.title || 'Section'); lbl.style.cssText = 'flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap';
            row.appendChild(lbl);
            row.onclick = function(){ filesState.expanded[n.id] = !open; drawTree(); };
            treeBox.appendChild(row);
            if (open) walkTree(n.children, depth + 1);
          } else if (n.type === 'file') {
            var f = fileById.get(n.fileId);
            if (!f) return;
            var fRow = el('button', 'fr-tree-row' + (filesState.selectedId === f.id ? ' active' : ''));
            fRow.style.paddingLeft = (20 + depth * 14) + 'px';
            fRow.appendChild(icon(kindIconName(f.kind), 13, 'kind-' + f.kind));
            var fnm = el('span', '', f.name); fnm.style.cssText = 'flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap';
            fRow.appendChild(fnm);
            fRow.appendChild(el('span', 'c-subtle tabular', formatBytes(f.size)));
            fRow.onclick = function(){ filesState.selectedId = f.id; drawTree(); drawRight(); };
            treeBox.appendChild(fRow);
          }
        });
      }
      walkTree(doc.root.children, 0);
    }

    qInp.oninput = function(){ filesState.query = qInp.value; drawTree(); };
    drawTree(); drawRight();
    grid.appendChild(left); grid.appendChild(right);
    page.appendChild(grid);
    contentEl.appendChild(page);
  }

  /* ---------- 4. EVIDENCE VIEW ---------- */
  var evState = { filter: 'all', query: '', sort: 'default' };
  function renderEvidence(){
    var page = el('div', 'fr-page');
    var allFiles=el('button','fr-btn sm','All files');
    allFiles.onclick=function(){switchTab('files');};
    page.appendChild(allFiles);
    var imgs = [], others = [];
    var counts = { all:0, image:0, video:0, audio:0, api:0, doc:0, log:0 };
    (function walk(n){
      if (!n) return;
      if (n.type === 'api') { counts.api++; counts.all++; others.push({ id:n.id, type:'api', title:(n.meta && n.meta.url) || n.title, meta:(n.meta && n.meta.method) || 'API', size:0 }); }
      else if (n.type === 'file') {
        var f = fileById.get(n.fileId);
        if (f && !isHiddenFile(f)) {
          counts.all++;
          if (f.kind === 'image') { counts.image++; imgs.push({ id:n.id, file:f, src:assets[f.id] }); }
          else {
            var b = f.kind==='video'?'video':f.kind==='audio'?'audio':f.kind==='log'?'log':['pdf','doc','html','md'].indexOf(f.kind)>=0?'doc':null;
            if (b) counts[b]++;
            others.push({ id:n.id, fileId:f.id, type:f.kind, title:f.name, meta:KIND_LABELS[f.kind] || f.kind, size:f.size || 0 });
          }
        }
      }
      (n.children || []).forEach(walk);
    })(doc.root);

    var bar = el('div'); bar.style.cssText = 'display:flex;flex-wrap:wrap;align-items:center;gap:6px';
    [['all','All'],['image','Images'],['video','Video'],['audio','Audio'],['api','API'],['doc','Documents'],['log','Logs']].forEach(function(f){
      var b = el('button', 'fr-btn subtle sm' + (evState.filter === f[0] ? ' active' : ''), f[1] + ' ' + (counts[f[0]] || 0));
      b.onclick = function(){ evState.filter = f[0]; renderActiveTab(); };
      bar.appendChild(b);
    });
    var sw = el('div', 'fr-input-wrap'); sw.style.marginLeft = 'auto'; sw.style.width = '190px';
    var si = el('span', 'fr-input-icon'); si.appendChild(icon('search', 12));
    var qInp = el('input', 'fr-input'); qInp.style.height = '26px'; qInp.placeholder = 'Search evidence…';
    qInp.setAttribute("data-page-search", ""); qInp.setAttribute("aria-keyshortcuts", "Alt+F"); qInp.value = evState.query;
    sw.appendChild(si); sw.appendChild(qInp);
    bar.appendChild(sw);

    var sortSel = customSelect(
      [['default','Default order'],['name','Name A–Z'],['size','Size']],
      evState.sort,
      function(v){ evState.sort = v; renderActiveTab(); },
      '26px',
      'right'
    );
    bar.appendChild(sortSel);
    page.appendChild(bar);

    var body = el('div'); page.appendChild(body);
    function draw(){
      body.innerHTML = '';
      var q = evState.query.trim().toLowerCase();
      var showImgs = evState.filter === 'all' || evState.filter === 'image';
      var visImgs = imgs.filter(function(x){ return !q || x.file.name.toLowerCase().indexOf(q) >= 0; });
      if (evState.sort === 'name') visImgs.sort(function(a, b){ return naturalCompare(a.file.name, b.file.name); });
      if (evState.sort === 'size') visImgs.sort(function(a, b){ return (b.file.size||0) - (a.file.size||0); });

      if (showImgs && visImgs.length) {
        var grid = el('div', 'fr-ev-grid');
        var lbList = visImgs.filter(function(x){ return x.src; }).map(function(x){ return { src:x.src, name:x.file.name, size:x.file.size }; });
        visImgs.forEach(function(x, idx){
          if (!x.src) return;
          var card = el('button', 'fr-ev-card');
          var im = el('img'); im.src = x.src; im.alt = x.file.name;
          card.appendChild(im);
          card.appendChild(el('span', 'fr-ev-cap', x.file.name));
          card.onclick = function(){ openLightbox(lbList, idx); };
          grid.appendChild(card);
        });
        body.appendChild(grid);
      }

      var visOthers = others.filter(function(x){
        var matchF = evState.filter === 'all' || (evState.filter === 'api' && x.type === 'api') || (evState.filter === 'doc' && ['pdf','doc','html','md'].indexOf(x.type) >= 0) || x.type === evState.filter;
        return matchF && (!q || (x.title + ' ' + x.meta).toLowerCase().indexOf(q) >= 0);
      });
      if (evState.sort === 'name') visOthers.sort(function(a, b){ return naturalCompare(a.title, b.title); });
      if (evState.sort === 'size') visOthers.sort(function(a, b){ return (b.size||0) - (a.size||0); });
      if (visOthers.length) {
        var lbVideos = visOthers.filter(function(x){ return x.type === 'video' && assets[x.fileId]; }).map(function(x){
          return { type: 'video', src: assets[x.fileId], name: x.title, size: x.size, nodeId: x.id };
        });
        var list = el('div', 'fr-panel'); list.style.marginTop = '16px';
        visOthers.forEach(function(x){
          if (x.type === 'video' && assets[x.fileId]) {
            var vRow = el('div', 'fr-ev-row');
            var playBtn = el('button', 'fr-tree-row'); playBtn.style.cssText = 'flex:1;padding:5px 2px';
            playBtn.appendChild(icon(kindIconName(x.type), 13, 'kind-' + x.type));
            var vt = el('span', '', x.title); vt.style.flex = '1'; playBtn.appendChild(vt);
            playBtn.appendChild(el('span', 'fr-chip', x.meta));
            if (x.size) playBtn.appendChild(el('span', 'c-subtle tabular', formatBytes(x.size)));
            var vIdx = lbVideos.findIndex(function(v){ return v.nodeId === x.id; });
            playBtn.onclick = function(){ openLightbox(lbVideos, Math.max(0, vIdx)); };
            var docBtn = el('button', 'fr-btn ghost sm', 'In document');
            docBtn.onclick = function(e){ e.stopPropagation(); switchTab('document', 'node-' + x.id); };
            vRow.appendChild(playBtn);
            vRow.appendChild(docBtn);
            list.appendChild(vRow);
            return;
          }
          var row = el('button', 'fr-tree-row'); row.style.padding = '7px 8px';
          row.appendChild(icon(x.type === 'api' ? 'braces' : kindIconName(x.type), 13, 'kind-' + x.type));
          var t = el('span', '', x.title); t.style.flex = '1'; row.appendChild(t);
          row.appendChild(el('span', 'fr-chip', x.meta));
          if (x.size) row.appendChild(el('span', 'c-subtle tabular', formatBytes(x.size)));
          row.onclick = function(){ switchTab('document', 'node-' + x.id); };
          list.appendChild(row);
        });
        body.appendChild(list);
      }
    }
    qInp.oninput = function(){ evState.query = qInp.value; draw(); };
    draw();
    contentEl.appendChild(page);
  }

  /* ---------- 5. COMPARE VIEW (Diff Workbench) ---------- */
  var cmpState = { mode: 'sets', picked: [], query: '', ignoreOrder: false, onlyChanges: false, ignoreFields: '' };
  function renderCompare(){
    var idx = itemIndex(doc);
    if (!idx.all.length) {
      var emp = el('div', 'fr-page-narrow');
      emp.appendChild(el('div', 'fr-panel c-subtle', 'Nothing to compare in this report (no API interactions or JSON files).'));
      contentEl.appendChild(emp);
      return;
    }
    var LIMIT = { sets: 2, requests: 6, responses: 6 };
    var grid = el('div', 'fr-cmp-grid');
    var aside = el('aside', 'fr-cmp-aside');
    var main = el('div');

    var sw = el('div', 'fr-input-wrap'); sw.style.marginBottom = '8px';
    var si = el('span', 'fr-input-icon'); si.appendChild(icon('search', 12));
    var qInp = el('input', 'fr-input'); qInp.placeholder = 'Filter by URL, method, status…';
    qInp.setAttribute("data-page-search", ""); qInp.setAttribute("aria-keyshortcuts", "Alt+F"); qInp.value = cmpState.query;
    sw.appendChild(si); sw.appendChild(qInp);
    aside.appendChild(sw);

    var modeSeg = el('div', 'fr-seg'); modeSeg.style.marginBottom = '10px';
    [['sets','Sets'],['requests','Requests'],['responses','Responses']].forEach(function(m){
      var b = el('button', cmpState.mode === m[0] ? 'active' : '', m[1]);
      b.onclick = function(){
        cmpState.mode = m[0];
        if (m[0] === 'sets') cmpState.picked = cmpState.picked.filter(function(id){ var it=idx.byId.get(id); return it && it.kind==='api'; }).slice(0, 2);
        renderActiveTab();
      };
      modeSeg.appendChild(b);
    });
    aside.appendChild(modeSeg);

    var listHolder = el('div');
    aside.appendChild(listHolder);

    function drawList(){
      listHolder.innerHTML = '';
      var q = cmpState.query.trim().toLowerCase();
      var pool = cmpState.mode === 'sets' ? idx.interactions : idx.all;
      var groups = new Map();
      pool.forEach(function(item){
        if (q && (item.label + ' ' + item.section + ' ' + (item.status||'') + ' ' + (item.method||'')).toLowerCase().indexOf(q) < 0) return;
        var k = item.kind === 'file' ? 'Other JSON files' : (item.section || 'Report root');
        if (!groups.has(k)) groups.set(k, []);
        groups.get(k).push(item);
      });
      groups.forEach(function(items, gName){
        var gh = el('div', 'c-subtle', gName); gh.style.cssText = 'font-size:11px;font-weight:600;padding:8px 6px 4px';
        listHolder.appendChild(gh);
        items.forEach(function(item){
          var pos = cmpState.picked.indexOf(item.id);
          var slot = pos < 0 ? null : (cmpState.mode === 'sets' ? 'AB'[pos] : String(pos + 1));
          var row = el('button', 'fr-pick-row' + (slot ? ' active' : ''));
          row.appendChild(el('span', 'fr-slot', slot || '+'));
          var info = el('span'); info.style.cssText = 'min-width:0;flex:1';
          var top = el('span'); top.style.cssText = 'display:flex;align-items:center;gap:5px';
          if (item.kind === 'api' && item.method) top.appendChild(methodBadge(item.method));
          var url = el('span', 'mono', item.kind === 'api' ? (item.url || item.title) : item.title);
          url.style.cssText = 'font-size:11.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap';
          top.appendChild(url);
          info.appendChild(top);
          if (item.status != null || item.duration != null) {
            var sub = el('span', 'c-subtle'); sub.style.cssText = 'display:flex;gap:6px;font-size:10.5px;margin-top:2px';
            if (item.status != null) sub.appendChild(statusBadge(item.status));
            if (item.duration != null) sub.appendChild(el('span', 'tabular', item.duration + ' ms'));
            info.appendChild(sub);
          }
          row.appendChild(info);
          row.onclick = function(){
            if (pos >= 0) cmpState.picked.splice(pos, 1);
            else if (cmpState.picked.length >= LIMIT[cmpState.mode]) {
              if (cmpState.mode === 'sets') cmpState.picked = [cmpState.picked[0], item.id];
            } else cmpState.picked.push(item.id);
            drawList(); drawMain();
          };
          listHolder.appendChild(row);
        });
      });
    }

    function drawMain(){
      main.innerHTML = '';
      var optBar = el('div', 'fr-panel');
      optBar.style.cssText = 'display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin-bottom:12px;padding:10px 14px';
      var ioLbl = el('label'); ioLbl.style.cssText = 'display:inline-flex;align-items:center;gap:5px;font-size:12px;cursor:pointer';
      var ioChk = el('input'); ioChk.type = 'checkbox'; ioChk.checked = cmpState.ignoreOrder;
      ioChk.onchange = function(){ cmpState.ignoreOrder = ioChk.checked; drawMain(); };
      ioLbl.appendChild(ioChk); ioLbl.appendChild(el('span', '', 'Ignore array order'));
      optBar.appendChild(ioLbl);

      var igInp = el('input', 'fr-input'); igInp.style.cssText = 'height:26px;flex:1;min-width:180px';
      igInp.placeholder = 'Ignore fields (e.g. timestamp, *.id, $.headers.date)'; igInp.value = cmpState.ignoreFields;
      igInp.oninput = function(){ cmpState.ignoreFields = igInp.value; drawResultsOnly(); };
      optBar.appendChild(igInp);
      main.appendChild(optBar);

      var resHolder = el('div'); main.appendChild(resHolder);
      function drawResultsOnly(){
        resHolder.innerHTML = '';
        var items = cmpState.picked.map(function(id){ return idx.byId.get(id); }).filter(Boolean);
        if (items.length < 2) {
          resHolder.appendChild(el('div', 'fr-panel c-subtle', 'Select at least 2 items on the left to compare them side by side.'));
          return;
        }
        resHolder.appendChild(renderCompareResults(items, cmpState.mode, { ignoreOrder: cmpState.ignoreOrder, ignoreFields: cmpState.ignoreFields, onlyChanges: cmpState.onlyChanges }, 'rows'));
      }
      drawResultsOnly();
    }

    qInp.oninput = function(){ cmpState.query = qInp.value; drawList(); };
    drawList(); drawMain();
    grid.appendChild(aside); grid.appendChild(main);
    contentEl.appendChild(grid);
  }

  /* ---------- 6. QUALITY VIEW ---------- */
  function colorizeExecEl(line){
    var p = el('p'); p.style.margin = '0 0 6px';
    var re = /(\\b\\d+(?:\\.\\d+)?%|\\b\\d+\\s+(?:passed|failed|skipped|blocked|not run|unknown|critical|open|covered|without|requirements?|defects?|test cases?|API interactions?)\\b|\\b(?:passed|failed|skipped|blocked|not met|met)\\b)/gi;
    var last = 0, m;
    while ((m = re.exec(line)) !== null) {
      if (m.index > last) p.appendChild(document.createTextNode(line.slice(last, m.index)));
      var raw = m[0], low = raw.toLowerCase(), tone = 'c-info';
      if (low.indexOf('passed') >= 0 || low === 'met' || low.indexOf('covered') >= 0) tone = 'c-success';
      else if (low.indexOf('failed') >= 0 || low.indexOf('critical') >= 0 || low.indexOf('not met') >= 0 || low.indexOf('without') >= 0) tone = 'c-destructive';
      else if (low.indexOf('skipped') >= 0 || low.indexOf('blocked') >= 0 || low.indexOf('open') >= 0) tone = 'c-warning';
      else if (low.indexOf('not run') >= 0 || low.indexOf('unknown') >= 0) tone = 'c-subtle';
      else if (raw.slice(-1) === '%') { var pct = parseFloat(raw); tone = pct >= 95 ? 'c-success' : pct >= 70 ? 'c-warning' : 'c-destructive'; }
      var sp = el('span', tone, raw); sp.style.fontWeight = '600';
      p.appendChild(sp);
      last = m.index + raw.length;
    }
    if (last < line.length) p.appendChild(document.createTextNode(line.slice(last)));
    return p;
  }

  var qaSubTab = qa ? 'overview' : payload.investigation ? 'investigation' : 'api';
  var selectedQaCase = null;
  function renderCaseEvidence(qaCase, close){
    var timeline = qaCase.timeline;
    var panel = el('section', 'fr-panel fr-case-evidence');
    panel.setAttribute('aria-label', 'Case evidence');
    var head = el('div', 'fr-tr-bar');
    var title = el('h3', 'fr-panel-title', qaCase.title);
    title.id = 'fr-current-qa-case';
    title.tabIndex = -1;
    var dismiss = el('button', 'fr-btn ghost sm', 'Back to list');
    dismiss.type = 'button';
    dismiss.onclick = close;
    head.append(title, dismiss);
    panel.appendChild(head);

    function entry(item, manual){
      var row = el('li', 'fr-case-event');
      var info = el('div', 'fr-tr-bar');
      var status = item.status || 'Unknown';
      info.append(el('strong', '', item.title), el('span', '', status.charAt(0).toUpperCase() + status.slice(1)), el('span', 'c-subtle', item.time || 'Time unknown'));
      if (manual) info.appendChild(el('span', 'c-subtle', 'Manual step'));
      row.appendChild(info);
      if (item.source) row.appendChild(el('p', 'c-subtle', item.source));
      if (item.recordedSteps?.length) {
        var recorded = renderAttemptSteps(item.recordedSteps.map(function(step){
          return Object.assign({}, step, { status: String(step.status).toLowerCase() });
        }));
        recorded.setAttribute('aria-label', 'Recorded test steps');
        row.appendChild(recorded);
      }
      if (item.missingAttempt) row.appendChild(el('p', 'c-warning', 'Linked attempt unavailable'));
      if (item.message) {
        var failure = el('details');
        failure.append(el('summary', '', 'Recorded failure'), el('p', '', item.message.split('\\n')[0]));
        row.appendChild(failure);
      }
      if (item.evidence && item.evidence.length) {
        var evidence = el('ul', 'fr-case-evidence-links');
        item.evidence.forEach(function(link){
          var li = el('li');
          var file = fileById.get(link.fileId);
          if (link.traceAction) {
            var trace = payload.offlineTraces && Object.hasOwn(payload.offlineTraces, link.traceAction.fileId)
              ? payload.offlineTraces[link.traceAction.fileId] : null;
            var resolved = resolveTraceAction(trace, link.traceAction);
            if (resolved.action) {
              var action = el('button', 'fr-btn subtle sm', 'Open trace action');
              action.type = 'button';
              action.onclick = function(){ openOfflineTrace(trace, resolved.action); };
              li.appendChild(action);
            } else {
              li.appendChild(el('span', 'c-subtle', resolved.status === 'ambiguous' ? 'Trace action is ambiguous.' : 'Trace action unavailable.'));
            }
          } else if (file) {
            var button = el('button', 'fr-btn subtle sm', link.label);
            button.type = 'button';
            button.onclick = function(){ openFileBeside(file, button); };
            li.appendChild(button);
          } else if (link.image) {
            li.appendChild(renderTestAttachments([{ name: link.label, contentType: 'image/png', dataUrl: link.image }]));
          } else if (link.text) {
            var detail = el('details');
            detail.append(el('summary', '', link.label), el('pre', 'fr-tr-pre', link.text));
            li.appendChild(detail);
          } else {
            li.appendChild(el('span', 'c-subtle', link.label + ' · Evidence unavailable'));
          }
          evidence.appendChild(li);
        });
        row.appendChild(evidence);
      }
      if (item.steps && item.steps.length) {
        var linked = el('ol', 'fr-case-evidence-links');
        linked.setAttribute('aria-label', 'Linked manual steps');
        item.steps.forEach(function(step){ linked.appendChild(entry(step, true)); });
        row.appendChild(linked);
      }
      return row;
    }

    if (timeline.manual) panel.appendChild(el('p', '', 'Manual case verdict · ' + timeline.manual.status + ' · ' + (timeline.manual.time || 'Time unknown')));
    if (timeline.conflict) panel.appendChild(el('p', 'c-warning', 'The manual verdict differs from the automation result.'));
    if (timeline.missingResult) panel.appendChild(el('p', 'c-warning', 'Linked automation result unavailable.'));
    if (timeline.result) {
      panel.appendChild(el('h4', 'fr-panel-title', 'Recorded automation'));
      var attempts = el('ol', 'fr-case-events');
      attempts.appendChild(entry(timeline.result, false));
      timeline.attempts.forEach(function(attempt){ attempts.appendChild(entry(attempt, false)); });
      panel.appendChild(attempts);
      if (!timeline.attempts.length) panel.appendChild(el('p', 'c-subtle', 'No attempts recorded.'));
    }
    if (timeline.steps.length) {
      panel.appendChild(el('h4', 'fr-panel-title', 'Manual steps'));
      var steps = el('ol', 'fr-case-events');
      timeline.steps.forEach(function(step){ steps.appendChild(entry(step, false)); });
      panel.appendChild(steps);
    }
    if (!timeline.result && !timeline.manual && !timeline.steps.length) panel.appendChild(el('p', 'c-subtle', 'No case evidence recorded.'));
    return panel;
  }

  function openTestDefect(defect, opener){
    var dialog=el('dialog','fr-modal xr-trace-dialog');
    dialog.setAttribute('aria-label','Defect '+defect.id);
    var header=el('div','fr-panel-head');
    var close=el('button','fr-btn subtle sm','Close');
    close.onclick=function(){dialog.close();};
    header.append(el('h2','fr-panel-title',defect.id+' / '+defect.title),close);
    dialog.append(header);
    (defect.caseIndexes||[]).forEach(function(index){
      var test=qa.cases[index];
      if(!test?.timeline)return;
      var group=el('details','fr-section');
      group.append(el('summary','',test.title),renderCaseEvidence(test,function(){group.open=false;}));
      dialog.append(group);
    });
    dialog.onclose=function(){dialog.remove();opener.focus();};
    document.body.append(dialog);
    dialog.showModal();
  }

  function renderDefects(page){
      if(!qa.defects.length){
        page.appendChild(el('p','c-subtle','No defects recorded.'));
        return;
      }
      var dRows = (qa.defects || []).map(function(d){ return [d.id, d.title, d.severity, d.status, d.link, d.cases]; });
      page.appendChild(tableBlock(['ID','Title','Severity','Status','Link','Cases'],dRows,'Defects',function(row,column){
        var defect = (qa.defects || []).find(function(item){return item.id===row[0]});
        if (column !== 5 || !defect?.caseIndexes?.length) return null;
        var details = el('details');
        details.appendChild(el('summary','',String(defect.cases)+' linked cases'));
        defect.caseIndexes.forEach(function(index){
          var test=qa.cases[index];
          if(test?.timeline){
            var group=el('details');
            group.append(el('summary','',test.title),renderCaseEvidence(test,function(){group.open=false}));
            details.appendChild(group);
          }
        });
        return details;
      }));
  }

  function renderQuality(){
    if (!qa && !payload.investigation && !(payload.apiEndpoints || []).length) return;
    var page = el('div', 'fr-page');
    var sticky = el('div', 'fr-sticky-tabs');
    var tabs = el('div', 'fr-seg');
    var qualityTabs = qa ? [['overview','Release review'],['cases','Cases'],['trace','Traceability'],['defects','Defects'],['api','API']] : [];
    if (payload.automation?.length) qualityTabs=qualityTabs.filter(function(t){return t[0]!=='defects';});
    if (qa && qa.plans && qa.plans.length) qualityTabs.splice(2, 0, ['plans', 'Test plans']);
    if (!qa && (payload.apiEndpoints || []).length) qualityTabs.push(['api', 'API']);
    if (payload.investigation) qualityTabs.push(['investigation', 'Investigation']);
    qualityTabs.forEach(function(t){
      var b = el('button', qaSubTab === t[0] ? 'active' : '', t[1]);
      b.onclick = function(){ qaSubTab = t[0]; renderActiveTab(); };
      tabs.appendChild(b);
    });
    sticky.appendChild(tabs);
    page.appendChild(sticky);

    if (qaSubTab === 'overview') {
      var p = el('div', 'fr-panel');
      p.appendChild(el('h3','fr-panel-title','Sign-off'));
      var signoff=qa.signoff || {};
      p.appendChild(el('p','',[signoff.decision || 'Pending',signoff.approver,signoff.role,signoff.date].filter(Boolean).join(' · ')));
      if(signoff.comment)p.appendChild(el('p','c-subtle',signoff.comment));
      page.appendChild(p);
      var metaKeys = Object.keys(qa.meta || {});
      if (metaKeys.length) {
        var d = el('div'); d.style.marginTop = '12px';
        d.appendChild(tableBlock(['Detail','Value'], metaKeys.map(function(k){ return [k, qa.meta[k]]; }), 'Release details'));
        page.appendChild(d);
      }
      if (qa.readiness && qa.readiness.length) {
        var names = { met:'Met', unmet:'Not met', na:'Insufficient data' };
        var rd = el('div', 'fr-panel'); rd.style.marginTop = '12px';
        rd.appendChild(el('h3', 'fr-panel-title', 'Release readiness'));
        qa.readiness.forEach(function(c){
          var row = el('div'); row.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:12px;padding:7px 0;border-bottom:1px solid hsl(var(--border)/0.45);font-size:12.5px';
          row.appendChild(el('span', '', c.label));
          var right = el('span', 'tabular'); right.style.cssText = 'display:inline-flex;align-items:center;gap:8px';
          right.appendChild(el('span', 'c-subtle', c.actual));
          var tone = c.state === 'met' ? 'success' : c.state === 'unmet' ? 'destructive' : '';
          right.appendChild(el('span', 'fr-chip ' + tone, names[c.state] || c.state));
          row.appendChild(right);
          rd.appendChild(row);
        });
        page.appendChild(rd);
      }
    } else if (qaSubTab === 'plans') {
      var statusNames = { passed: 'Passed', failed: 'Failed', blocked: 'Blocked', skipped: 'Skipped', notrun: 'Not run' };
      (qa.plans || []).forEach(function(plan){
        var card = el('section', 'fr-panel');
        card.appendChild(el('h3', 'fr-panel-title', plan.name));
        if (plan.milestone || plan.owner) card.appendChild(el('p', 'c-subtle', [plan.milestone, plan.owner].filter(Boolean).join(' · ')));
        (plan.runs || []).forEach(function(run){
          var disclosure = el('details');
          disclosure.appendChild(el('summary', '', [run.startedAt, run.assignee, run.finishedAt ? 'Closed' : 'Open'].filter(Boolean).join(' · ')));
          if (run.notes) disclosure.appendChild(el('p', '', run.notes));
          (run.cases || []).forEach(function(test){
            var heading = el('h4', '', test.title + ' '); heading.appendChild(resultLabel(statusNames[test.status] || 'Unknown')); disclosure.appendChild(heading);
            if (test.notes) disclosure.appendChild(el('p', '', test.notes));
            var steps = el('ol');
            (test.steps || []).forEach(function(step){
              var item = el('li', '', step.title + ' '); item.appendChild(resultLabel(statusNames[step.status] || 'Unknown'));
              if (step.fileId && fileById.has(step.fileId)) {
                var button = el('button', 'fr-btn ghost sm', 'Open evidence');
                button.type = 'button';
                button.onclick = function(){ openFileBeside(fileById.get(step.fileId)); };
                item.appendChild(button);
              }
              steps.appendChild(item);
            });
            disclosure.appendChild(steps);
          });
          card.appendChild(disclosure);
        });
        page.appendChild(card);
      });
    } else if (qaSubTab === 'cases') {
      var casesByRow = new Map();
      var rows = (qa.cases || []).map(function(c, index){
        var row = [c.id, c.title, c.status, c.source, c.tester, c.environment, c.reqs, c.defects, c.notes];
        casesByRow.set(row, index);
        return row;
      });
      var selected = (qa.cases || [])[selectedQaCase];
      if (selected && selected.timeline) {
        page.appendChild(renderCaseEvidence(selected, function(){
          var previous = selectedQaCase;
          selectedQaCase = null;
          renderActiveTab();
          document.getElementById('fr-qa-case-' + previous)?.focus();
        }));
        contentEl.appendChild(page);
        return;
      }
      page.appendChild(tableBlock(['ID','Title','Status','Source','Tester','Environment','Requirements','Defects','Notes'], rows, 'Test cases (' + rows.length + ')', function(row, column){
        var index = casesByRow.get(row);
        var item = qa.cases[index];
        if (column !== 1 || !item.timeline) return null;
        var button = el('button', 'fr-btn ghost sm fr-case-link', item.title);
        button.type = 'button';
        button.id = 'fr-qa-case-' + index;
        button.onclick = function(){
          selectedQaCase = index;
          renderActiveTab();
          document.getElementById('fr-current-qa-case')?.focus();
        };
        return button;
      }));
    } else if (qaSubTab === 'trace') {
      var traceByRow = new Map();
      var tRows = (qa.trace || []).map(function(t){
        var row = [t.id, t.title, t.state, t.cases];
        traceByRow.set(row, t);
        return row;
      });
      page.appendChild(tableBlock(['Requirement','Title','Coverage','Cases'], tRows, 'Requirement traceability', function(row, column){
        var requirement = traceByRow.get(row);
        if (column !== 3 || !requirement.rule && !requirement.caseIndexes?.length) return null;
        var item = el('details');
        item.appendChild(el('summary', '', String(requirement.cases)));
        if (requirement.rule) item.appendChild(el('p', '', requirement.rule));
        (requirement.caseIndexes || []).forEach(function(index){
          var test = qa.cases[index];
          if (!test) return;
          var button = el('button', 'fr-btn ghost sm', test.title);
          button.type = 'button';
          button.onclick = function(){
            selectedQaCase = index;
            qaSubTab = 'cases';
            renderActiveTab();
            document.getElementById('fr-current-qa-case')?.focus();
          };
          item.appendChild(button);
        });
        return item;
      }));
    } else if (qaSubTab === 'defects') {
      renderDefects(page);
    } else if (qaSubTab === 'investigation' && payload.investigation) {
      var findings = payload.investigation;
      var summary = el('div', 'fr-panel');
      summary.appendChild(el('h3', 'fr-panel-title', 'Investigation · Rules v' + findings.version));
      summary.appendChild(el('p', 'c-subtle', findings.retained + ' of ' + findings.reported + ' reported test rows analyzed · ' + findings.failed + ' failed · ' + findings.flaky + ' with retry or flaky evidence'));
      (findings.groups || []).forEach(function(group){
        var row = el('details', 'fr-panel');
        row.appendChild(el('summary', '', group.category + ' · ' + group.count + ' · ' + group.fingerprint));
        row.appendChild(el('p', 'c-subtle', group.action));
        group.sources.forEach(function(id){
          var file = fileById.get(id);
          if (!file) return;
          var link = el('button', 'fr-btn', file.path || file.name);
          link.onclick = function(){ openFileBeside(file); };
          row.appendChild(link);
        });
        summary.appendChild(row);
      });
      page.appendChild(summary);
    } else if (qaSubTab === 'api') {
      if ((payload.apiEndpoints || []).length) {
        page.appendChild(tableBlock(['Endpoint','Captured','5xx','Median ms','p95 ms'], payload.apiEndpoints.map(function(row){
          return [row.key, row.count, row.statusCount ? row.serverErrors + '/' + row.statusCount : '—', row.p50, row.p95];
        }), 'Observed endpoints'));
      }
      if (qa && qa.api) {
        var a = qa.api;
        page.appendChild(tableBlock(['Interactions','Timed','Median ms','p95 ms','Max ms','Average ms','Over target'], [[a.count, a.timed, a.p50, a.p95, a.max, a.avg, a.sla ? a.overSla + ' over ' + a.sla + ' ms' : '—']], 'API performance'));
      }
    }
    contentEl.appendChild(page);
  }

  /* ---------- 7. AUTOMATION REPORTER VIEW ---------- */
  var autoState = { capture: automationView.latestScope(payload.automation || [], payload.qa?.overview?.runs.filter(function(r){return r.excluded;}).map(function(r){return r.id;}) || []), family: 'all', runId: 'all', selectedCase: null };
  function renderAutomation(){
    var runs = payload.automation || [];
    var page = el('div', 'fr-page-narrow fr-run');
    if (!runs.length) {
      page.appendChild(el('div', 'fr-panel c-subtle', 'No automation test reports in this export.'));
      contentEl.appendChild(page);
      return;
    }
    var head = el('div', 'fr-tr-bar');
    head.style.marginBottom = '12px';
    head.classList.add('fr-test-selection');
    if(!singleRunView && payload.qa?.overview){
      var historiesButton=el('button','fr-btn subtle sm','Run history');
      historiesButton.onclick=function(){switchTab('identities');};

    }
    if(singleRunView && payload.qa?.overview){
      var overview = el('details','fr-section');
      overview.appendChild(el('summary','','Automation analytics'));
      overview.ontoggle=function(){ if(overview.open && overview.childElementCount===1) renderSuiteOverview(overview); };
      page.appendChild(overview);
    }
    var captures = automationView.groupCaptures(doc.files || runs);
    var scoped = automationView.runsFor(runs, autoState.capture, 'all', 'all');
    var families = [...new Set(scoped.map(function(run){ return automationView.familyOf(run.tests.framework); }))];
    var choices = automationView.runsFor(runs, autoState.capture, autoState.family, 'all');
    function select(options, value, label, onChange) {
      var control = customSelect(options, value, function(next){
        autoState.selectedCase = null;
        onChange(next);
        renderActiveTab();
      });
      var trigger = control.querySelector('button');
      if (trigger) trigger.setAttribute('aria-label', label + ': ' + options.find(function(item){ return item[0] === value; })?.[1]);
      head.appendChild(control);
    }
    if (captures.length) {
      select([['all', 'All captures and imports']].concat(captures.map(function(capture){
        return [capture.id, capture.name + ' · ' + new Date(capture.time).toLocaleString()];
      })), autoState.capture, 'Automation capture', function(next){
        autoState.capture = next; autoState.family = 'all'; autoState.runId = 'all';
      });
    }
    if (families.length > 1) {
      select([['all', 'All frameworks']].concat(families.map(function(name){ return [name, name]; })),
        autoState.family, 'Automation framework', function(next){ autoState.family = next; autoState.runId = 'all'; });
    }
    if (choices.length > 1) {
      select([['all', 'All result sources (' + choices.length + ')']].concat(choices.map(function(run){
        return [run.id, run.name + ' (' + run.tests.framework + ')'];
      })), autoState.runId, 'Automation result source', function(next){ autoState.runId = next; });
    }
    if(typeof historiesButton!=='undefined' && historiesButton)head.appendChild(historiesButton);
    page.appendChild(head);
    var selectedRuns = automationView.runsFor(runs, autoState.capture, autoState.family, autoState.runId);
    var combined = automationView.combine(selectedRuns);
    if (combined) {
      page.appendChild(renderTestReportView(combined, selectedRuns.length > 1 ? doc.name : null, autoState.selectedCase,
        automationView.profileFor(selectedRuns)));
      var counters=page.querySelector(".fr-statuses"); if(counters)page.prepend(counters);
    } else {
      page.appendChild(el('div', 'fr-panel c-subtle', 'No automation results in this selection.'));
    }
    contentEl.appendChild(page);
  }

  function revealRecordedResult(source, selection){
    autoState.capture = source.automationCapture?.id || 'all';
    autoState.family = 'all';
    autoState.runId = source.id;
    autoState.selectedCase = selection;
    switchTab('automation');
    var target = document.getElementById('fr-selected-result');
    if (target) {
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    }
  }

  function openLinkedCase(){
    var match = /^#xr-case=([A-Za-z0-9_-]+):([0-9]+)$/.exec(window.location.hash);
    if (!match) return false;
    var run = (payload.automation || []).find(function(item){ return item.id === match[1]; });
    var index = Number(match[2]);
    var testCase = Number.isSafeInteger(index) ? run?.tests.cases[index] : null;
    if (!testCase) return false;
    autoState.capture = run.automationCapture?.id || 'all';
    autoState.family = 'all';
    autoState.runId = run.id;
    autoState.selectedCase = { caseIndex: index };
    switchTab('automation', 'fr-selected-result');
    var target = document.getElementById('fr-selected-result');
    if (target) target.focus({ preventScroll: true });
    return true;
  }

  function openLinkedFinding(){
    if (singleRunView) return false;
    var match = /^#xr-finding=(v1:[a-f0-9]{64})$/.exec(window.location.hash);
    if (!match || !(payload.findings || []).some(function(finding){ return finding.fingerprint === match[1]; })) return false;
    var id = 'fr-finding-' + match[1];
    switchTab('dashboard');
    var detail = document.getElementById(id);
    detail.open = true;
    var summary = detail.querySelector('summary');
    summary.focus({ preventScroll: true });
    summary.scrollIntoView({ block: 'start' });
    return true;
  }

  function renderActiveTab(){
    if (CSS.highlights) {
      CSS.highlights.delete('xr-code-match');
      CSS.highlights.delete('xr-code-match-active');
    }
    contentEl.innerHTML = '';
    if (activeTab === 'dashboard') renderDashboard();
    else if (activeTab === 'automation') renderAutomation();
    else if (activeTab==='analytics' || activeTab==='runs' || activeTab==='identities' || activeTab==='defects'){
      var page=el('div','fr-page');
      if(activeTab==='defects')renderDefects(page);
      else renderSuiteOverview(page);
      contentEl.appendChild(page);
    }
    else if (activeTab === 'document') renderDocument();
    else if (activeTab === 'files') renderFiles();
    else if (activeTab === 'evidence') renderEvidence();
    else if (activeTab === 'compare') renderCompare();
    else if (activeTab === 'quality') renderQuality();
  }

  /* ---------- Global search (Ctrl+K) ---------- */
  var modalBg = document.getElementById('fr-search-modal');
  var modalInp = document.getElementById('fr-modal-input');
  var modalList = document.getElementById('fr-modal-list');
  var contentSearch = (${H.toString()})();
  var standaloneSearchIndex = null;
  function openQuickSearch(){
    modalBg.classList.add('on');
    modalInp.value = '';
    drawQuickSearch('');
    modalInp.focus();
  }
  function drawQuickSearch(q){
    modalList.innerHTML = '';
    var ql = q.trim().toLowerCase();
    var hits = [];
    if (ql.startsWith('in:files')) {
      var term = q.trim().slice(8).trim();
      if (!term) {
        modalList.appendChild(el('p', 'c-subtle', 'Enter terms after in:files. Use type:log to filter by file type.'));
        return;
      }
      if (!standaloneSearchIndex) {
        standaloneSearchIndex = contentSearch.buildReportSearch((doc.files || []).map(function(file){
          return Object.assign({}, file, { tests: autoTestsById.get(file.id) || file.tests });
        }));
      }
      hits = contentSearch.searchReport(standaloneSearchIndex, term).map(function(hit){
        return { label: hit.name, kind: hit.kind, snippet: hit.snippet,
          act: function(){ openFileBeside(fileById.get(hit.id)); } };
      });
    } else {
      (function walk(nodes){
        (nodes || []).forEach(function(n){
          if (n.type === 'section') {
            if (!ql || (n.title || '').toLowerCase().indexOf(ql) >= 0) hits.push({ label: n.title || 'Section', kind: 'Section', act: function(){ switchTab('document', 'node-' + n.id); } });
            walk(n.children);
          }
        });
      })(singleRunView ? [] : doc.root.children);
      (doc.files || []).forEach(function(f){
        if (!ql || (f.name + ' ' + f.path).toLowerCase().indexOf(ql) >= 0) {
          hits.push({ label: f.name, kind: KIND_LABELS[f.kind] || f.kind, act: function(){ openFileBeside(f); } });
        }
      });
    }
    if (!hits.length) modalList.appendChild(el("p", "c-subtle", "No results."));
    hits.slice(0, 40).forEach(function(h){
      var b = el('button', 'fr-modal-item');
      b.appendChild(el('span', 'fr-chip', h.kind));
      var text = el('span', '', h.label);
      if (h.snippet) text.appendChild(el('span', 'c-subtle', ' · ' + h.snippet));
      b.appendChild(text);
      b.onclick = function(){ modalBg.classList.remove('on'); h.act(); };
      modalList.appendChild(b);
    });
  }
  modalInp.oninput = function(){ drawQuickSearch(modalInp.value); };
  modalBg.onclick = function(e){ if (e.target === modalBg) modalBg.classList.remove('on'); };

  /* ---------- Header Controls & Shortcuts ---------- */
  var actions=document.getElementById('fr-actions');
  var tools=document.getElementById('fr-tools');
  function toggleTools(open){
    tools.hidden=!open;
    actions.setAttribute('aria-expanded',String(open));
    if(open)tools.querySelector('button').focus();
  }
  if(actions){
    actions.prepend(icon('chevronDown',14));
    actions.onclick=function(){toggleTools(tools.hidden);};
    function dismissTools(event){
      if(!tools.hidden && !actions.parentElement.contains(event.target))toggleTools(false);
    }
    document.addEventListener('pointerdown',dismissTools);
    document.addEventListener('focusin',dismissTools);
    tools.onkeydown=function(event){
      if(event.key==='Escape'){toggleTools(false);actions.focus();event.preventDefault();}
      if(event.key==='ArrowDown'||event.key==='ArrowUp'){
        event.preventDefault();
        var next=event.key==='ArrowDown'?event.target.nextElementSibling||tools.firstElementChild:event.target.previousElementSibling||tools.lastElementChild;
        next.focus();
      }
    };
  }
  Array.prototype.forEach.call(document.querySelectorAll('[data-tab]'), function(b){
    b.onclick = function(){
      if(tools?.contains(b)){toggleTools(false);actions.focus();}
      var target = b.getAttribute('data-tab');
      if (activeTab !== target) switchTab(target);
    };
  });
  window.addEventListener('resize', updateTabSlider);
  var reportHeader=document.querySelector('.fr-header');
  if(reportHeader){
    var measureHeader=function(){document.documentElement.style.setProperty('--fr-header-height',reportHeader.offsetHeight+'px');};
    measureHeader();
    if(typeof ResizeObserver!=='undefined')new ResizeObserver(measureHeader).observe(reportHeader);
  }
  Object.entries({'quick-search':'search',print:'printer',theme:'moon','save-copy':'download','lb-prev':'chevronLeft','lb-next':'chevronRight'}).forEach(function(pair){
    var b = document.getElementById('fr-'+pair[0]); if (b) b.prepend(icon(pair[1],14));
  });
  document.querySelectorAll('[data-tab]').forEach(function(b){
    var key = ({analytics:'layers',dashboard:'dashboard',defects:'bug',automation:'check',runs:'sheet',identities:'eye',document:'file',files:'folder',evidence:'image',compare:'diff',quality:'passed'})[b.dataset.tab];
    if(key) b.prepend(icon(key,14));
  });
  var qSearchBtn = document.getElementById('fr-quick-search');
  qSearchBtn.title = 'Global search (' + modLabel('K') + ')';
  qSearchBtn.onclick = openQuickSearch;
  var hosted = document.getElementById('fr-hosted');
  if(hosted) hosted.onclick=function(){
    var origin='https://xreporter.github.io';
    var child=window.open(origin+'/#open-report','_blank');
    if(!child){ hosted.textContent='Allow pop-ups and retry';return; }
    hosted.disabled=true;
    var timeout=setTimeout(function(){finish();hosted.textContent='Import this HTML in xReporter.github.io';},30000);
    function finish(){clearTimeout(timeout);window.removeEventListener('message',transfer);hosted.disabled=false;}
    function transfer(event){
      if(event.origin!==origin || event.source!==child || event.data!=='xr:report-ready')return;
      finish();
      var file=payload.schema==='xreporter.portable.v1'?new File([JSON.stringify(payload)],'report.xreporter.json',{type:'application/json'}):new File([document.getElementById('xReporter-data').outerHTML],'report.html',{type:'text/html'});
      child.postMessage({type:'xr:report',file:file},origin);
    }
    window.addEventListener('message',transfer);
  };
  document.getElementById('fr-print').onclick = function(){ window.print(); };
  document.getElementById('fr-theme').onclick = function(){
    var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('xReporter-export-theme', next); } catch(e) {}
  };
  try { var saved = localStorage.getItem('xReporter-export-theme'); if (saved) document.documentElement.setAttribute('data-theme', saved); } catch(e) {}

  document.addEventListener('keydown', function(e){
    if (e.key === 'Escape') {
      closeLightbox();
      modalBg.classList.remove('on');
      if (hiddenModalBg) hiddenModalBg.classList.remove('on');
      var fs = document.querySelector('.fr-code-box.fullscreen');
      if (fs) fs.classList.remove('fullscreen');
    }
    if (lb.classList.contains('on')) {
      if (e.key === 'ArrowLeft') document.getElementById('fr-lb-prev').click();
      if (e.key === 'ArrowRight') document.getElementById('fr-lb-next').click();
    }
    if ((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='b'&&!e.target.closest('input,textarea,[contenteditable=true]')){
      var toggle=document.querySelector('[data-outline-toggle]');
      if(toggle){e.preventDefault();toggle.click();return}
    }
    if (e.defaultPrevented) return;
    if (!openDdMenu && !e.isComposing && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey && !e.shiftKey && /^[1-6]$/.test(e.key)
        && !e.target.isContentEditable && !e.target.closest('input,textarea,select,[role=textbox],[role=combobox]')
        && !document.querySelector('dialog[open],.fr-modal-backdrop.on,.fr-lightbox.on,.fr-code-box.fullscreen,.fr-header [aria-expanded=true],.fr-run-tools [aria-expanded=true], [aria-haspopup=listbox][aria-expanded=true]')){
      var button=document.querySelector('.fr-tab[aria-keyshortcuts="'+e.key+'"]');
      if(button){e.preventDefault();button.focus();button.click();}
    }
    if ((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openQuickSearch();
    } else if (isPageSearchShortcut(e) && focusPageSearch(e.target)) {
      e.preventDefault();
    }
  });

  function openReportLink(){ return openLinkedCase() || openLinkedFinding(); }
  if (!openReportLink()) { updateTabSlider(); renderActiveTab(); }
  window.addEventListener('hashchange', openReportLink);
  }
  var dataEl = document.getElementById('xReporter-data');
  if(dataEl && dataEl.hasAttribute('data-external')){
    (${G.toString()})(false,startApp);
    return;
  }
  var rawData = (dataEl && dataEl.textContent || '').trim();
  if (dataEl && dataEl.getAttribute('type') === 'application/x-xReporter-z') {
    var bin = atob(rawData);
    var bytes = new Uint8Array(bin.length);
    for (var bi = 0; bi < bin.length; bi++) bytes[bi] = bin.charCodeAt(bi);
    new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text()
      .then(function(txt){ startApp(JSON.parse(txt)); });
  } else {
    startApp(JSON.parse(rawData));
  }
})();
`,oe=[[/(authorization["']?\s*[:=]\s*["']?)([^"',\n}]{3,})/gi,`$1[redacted]`],[/(bearer\s+)[A-Za-z0-9\-._~+/]{8,}=*/gi,`$1[redacted]`],[/("?(?:password|passwd|secret|api[_-]?key|apikey|token|access[_-]?token|refresh[_-]?token|cookie|set-cookie|session[_-]?id)"?\s*[:=]\s*"?)([^"',\n}]{2,})/gi,`$1[redacted]`],[/([?&](?:token|key|api_key|apikey|password|access_token|auth)=)[^&\s"']+/gi,`$1[redacted]`],[/-----BEGIN [A-Z ]+-----[\s\S]*?-----END [A-Z ]+-----/g,`[redacted key]`]],q=[/[\w.+-]+@[\w-]+\.[\w.]{2,}/g,`[email]`],J=/^(?:authorization|proxy-authorization|password|passwd|secret|api[_-]?key|token|access[_-]?token|refresh[_-]?token|cookie|set-cookie|session[_-]?id)$/i;function Y(e,t){let n=String(e??``);if(t.secrets)for(let[e,t]of oe)n=n.replace(e,t);return t.emails&&(n=n.replace(q[0],q[1])),n}function X(e,t={}){let n=String(e??``);if((t.secrets||t.emails)&&/^\s*(?:\[|\{)/.test(n)){let e;try{e=JSON.parse(n)}catch{return Y(n,t)}let r=JSON.stringify(Z(e,t));return r===JSON.stringify(e)?n:r}return Y(n,t)}function Z(e,t){return typeof e==`string`?Y(e,t):Array.isArray(e)?e.map(e=>Z(e,t)):e&&typeof e==`object`?t.secrets&&typeof e.name==`string`&&J.test(e.name)&&Object.hasOwn(e,`value`)?{...Z(Object.fromEntries(Object.entries(e).filter(([e])=>e!==`value`)),t),value:`[redacted]`}:Object.fromEntries(Object.entries(e).map(([e,n])=>[e,t.secrets&&J.test(e)?`[redacted]`:Z(n,t)])):e}function se(e){let t=R(e);return t.length?{headers:t[0].headers,rows:t[0].rows}:null}function Q(t){return{equal:t.equal,mode:t.mode,summary:t.summary,changes:(t.changes||[]).slice(0,200).map(e=>({path:e.path,type:e.type,before:e.type===`added`?``:c(e.before),after:e.type===`removed`?``:c(e.after)})),rows:t.equal||t.missing?[]:e(W(t.leftText,t.rightText).rows).slice(0,700),missing:!!t.missing}}function ce(e,t,n,a){let s=y(e),c=E(e),l=r(e),u=t.secrets||t.emails,d=w(e,c),f=v(e,c),p=o(e,c),h=C(e),S=Array.isArray(s.plans)?s.plans:[];if(!c.length&&!d.rows.length&&!p.total&&!h&&!S.length)return null;let D=new Map(c.slice(0,2e3).map((e,t)=>[e.key,t])),O=new Map(s.requirements.map(e=>[e.id.toUpperCase(),e.rule])),k=m(c),A=_(e,k,p,d),j=e=>X(e,t);return{meta:Object.fromEntries(Object.entries(s.meta).filter(([,e])=>String(e||``).trim()).map(([e,t])=>[e,j(String(t))])),overview:Z(T(e,c,d),t),executive:b(e).map(j),summary:{total:k.total,counts:k.counts,executed:k.executed,passRate:k.passRate,basis:k.passRateBasis},plans:Z(S.map(e=>({name:e.name,milestone:e.milestone,owner:e.owner,runs:e.runs.map(e=>({...e,cases:e.cases.map(e=>({...e,steps:e.steps.map(e=>({...e,fileId:!u&&e.fileId&&(n[e.fileId]||l.files.get(e.fileId)?.text!=null)?e.fileId:void 0}))}))}))})),t),readiness:A.criteria,signoff:{decision:s.signoff.decision,approver:j(s.signoff.approver),role:j(s.signoff.role),date:s.signoff.date,comment:j(s.signoff.comment)},cases:c.slice(0,2e3).map(r=>{let o=i(e,l,r),s=[o.result,...o.attempts,...o.steps,...o.attempts.flatMap(e=>e.steps)];for(let e of s)e&&(e.evidence=e.evidence.map(({label:e,fileId:t,text:r,image:i,traceAction:o})=>{if(o)return u?{label:e}:{label:e,traceAction:o};let s=l.files.get(t),c=s&&(n[t]||a[t]||s.editedText!=null||s.text!=null);return{label:e,...!u&&c?{fileId:t}:{},...u?{}:{image:i,text:r}}}));return Z({id:r.caseId||``,title:r.title,status:g[r.status]||r.status,from:r.statusFrom,source:r.source,section:r.section||``,tester:r.tester||``,environment:r.environment||``,...r.autoKey||r.source===`automation`?{resultKey:r.autoKey||r.key}:{},...r.mapping?{mapping:r.mapping}:{},reqs:r.reqs.join(` `),defects:f.get(r.key)?.join(` `)||``,defectIds:f.get(r.key)||[],notes:r.notes||``,timeline:o},t)}),trace:p.rows.map(e=>({id:e.id,title:j(e.title),rule:j(O.get(e.id)||``),state:e.state,cases:e.cases.length,caseIndexes:e.cases.map(e=>D.get(e.key)).filter(Number.isInteger)})),defects:d.rows.map(e=>({id:j(e.id),title:j(e.title),severity:e.severity,status:e.status,link:j(e.link||``),cases:e.cases.length,caseIndexes:e.cases.map(e=>D.get(e.key)).filter(Number.isInteger)})),api:h&&{count:h.count,timed:h.timed,p50:h.p50,p95:h.p95,max:h.max,avg:h.avg,groups:h.groups,sla:h.sla,overSla:h.overSla.length},order:x}}var le={},ue={};function de(e,{assets:t=le,traceIds:r=new Set,traceRelPaths:i={},offlineTraces:o={},appUrl:m=re,redact:g=ue,indent:_=2,includeQa:v=!0,editable:y=!1,defaultTab:b=`document`}={}){let x=g.secrets||g.emails;x&&(t={},i={},o={});let C=new Map(e.files.map(e=>[e.id,e])),w=l(e).byId,T=new Set(r instanceof Set?r:r||[]);for(let t of e.files){t.kind===`zip`&&(/trace/i.test(t.name||``)||/(^|\/)data\/[0-9a-f]{16,}\.zip$/i.test(String(t.path||``).replace(/\\/g,`/`)))&&T.add(t.id);for(let n of t?.tests?.cases||[]){let r=[n,...n.attempts||[]].flatMap(e=>e.attachments||[]);for(let n of r)if((n.name===`trace`||String(n.path||``).toLowerCase().endsWith(`.zip`))&&n.path){let r=L(e.files,n.path,t.path);r&&T.add(r.id)}}}let E=n=>{let r=n.tests;if(!r)return null;let a=g.secrets||g.emails?Z(r,g):r;function o(r){return r?.map(r=>{if(g.secrets||g.emails)return{name:r.name,contentType:r.contentType};if(!r.path||r.dataUrl)return r;let a=e.files.find(e=>e.id===r.assetId)||L(e.files,r.path,n.path);return a?{...r,.../error[-_ ]?context/i.test([r.name,r.path].join(` `))&&(a.editedText||a.text)?{text:a.editedText||a.text}:{},...t[a.id]?{assetId:a.id}:{},...i[a.id]?{relPath:i[a.id]}:{}}:r})}return{...a,cases:(a.cases||[]).map(e=>({...e,attachments:o(e.attachments),...e.attempts?{attempts:e.attempts.map(e=>({...e,attachments:o(e.attachments)}))}:{}}))}},O=e=>{let t=e=>e&&{...e,text:X(a(e),g),editedText:void 0};return e.kind===`file`?{...e,file:t(e.file)}:{...e,request:t(e.request),response:t(e.response)}},k=e=>{let t=e.meta||{},n=(t.itemIds||[]).map(e=>w.get(e)).filter(Boolean).map(O),r={ignoreOrder:!!t.ignoreOrder,ignoreFields:t.ignoreFields||``},i={id:e.id,type:`apicompare`,title:e.title,mode:t.mode,labels:n.map(e=>e.label),options:r};if(n.length<2)return{...i,empty:!0};if(t.mode===`sets`){let e=f(n[0],n[1],r);return{...i,meta:e.meta,parts:[{title:`Request`,...Q(e.request)},{title:`Response`,...Q(e.response)}]}}let o=t.mode===`requests`?`request`:`response`,l=n.map(e=>D(e,o)),d=l.slice(1).map((e,t)=>({title:t+2+` vs 1 · `+n[t+1].label,...Q(u(l[0],e,r))})),m=l.every(Boolean)&&l.every(e=>!p(a(e)).error),h=null;if(m&&n.length>2){let e=s(l.map(e=>p(a(e)).data),r);h={total:e.total,differing:e.differing,rows:e.rows.filter(e=>e.differs).slice(0,200).map(e=>[e.path,...e.cells.map(e=>e.present?c(e.value):`not present`)])}}return{...i,parts:d,matrix:h}},A=(e,t=void 0)=>{let n=C.get(e);if(!n)return null;let r=X(n.editedText??n.text??``,g),a={id:t?.id||e,type:`block`,title:t?.title||n.name,file:{name:n.name,size:n.size,path:n.path,kind:n.kind},edited:!!n.editedText};if(n.tests)return{...a,kind:`testreport`,sourceKind:n.kind};switch(n.kind){case`json`:{let{error:e}=ee(r);return e?{...a,kind:`code`,language:`json`,error:e}:{...a,kind:`json`}}case`md`:return{...a,kind:`md`,html:U(r)};case`gherkin`:return{...a,kind:`code`,language:`gherkin`};case`xml`:return{...a,kind:`code`,language:`xml`};case`yaml`:return{...a,kind:`code`,language:`yaml`};case`code`:case`log`:case`text`:return{...a,kind:`code`,language:n.ext||`text`};case`csv`:case`tsv`:case`xlsx`:{let e=se(n);return e?{...a,kind:`table`,headers:e.headers,rows:e.rows.slice(0,500),truncated:e.rows.length>500}:{...a,kind:`attachment`}}case`har`:return n.har?{...a,kind:`table`,headers:[`Method`,`URL`,`Status`,`Duration`],rows:n.har.map(e=>[e.method,e.url,String(e.status),String(e.duration)])}:{...a,kind:`attachment`};case`image`:return{...a,kind:`image`};case`video`:case`audio`:return{...a,kind:`media`,mediaType:n.kind};case`html`:return{...a,kind:`attachment`,note:`HTML source — preview disabled in the exported file`};case`zip`:return{...a,kind:`attachment`,...T.has(e)||/trace/i.test(n.name||``)?{isTrace:!0}:{},...i[e]?{relPath:i[e]}:{}};default:return{...a,kind:`attachment`}}},j=e=>{if(e.type===`section`)return{id:e.id,type:`section`,title:e.title,path:e.path||``,children:(e.children||[]).map(j).filter(Boolean)};if(e.type===`api`)return{id:e.id,type:`api`,title:e.title,meta:e.meta||{},request:A(e.meta?.requestFileId),response:A(e.meta?.responseFileId)};if(e.type===`apicompare`)return k(e);if(e.type===`compare`){let n=C.get(e.meta?.leftFileId),r=C.get(e.meta?.rightFileId),i=X(n?.editedText??n?.text??``,g),a=X(r?.editedText??r?.text??``,g);return{id:e.id,type:`compare`,title:e.title,visual:!!e.meta?.visual,leftLabel:e.meta?.leftLabel||n?.name||`Left`,rightLabel:e.meta?.rightLabel||r?.name||`Right`,leftSrc:t[e.meta?.leftFileId]||null,rightSrc:t[e.meta?.rightFileId]||null,diff:W(i,a).rows}}if(e.type===`multi`){let t=[...e.meta?.requestFileIds||[],...e.meta?.responseFileIds||[]];return{id:e.id,type:`section`,title:e.title||`Responses compared`,path:``,children:t.map(e=>A(e)).filter(Boolean)}}if(e.type===`note`){let t=X(e.meta?.text||``,g);return{id:e.id,type:`block`,title:e.title,kind:`md`,html:U(t),text:t}}return e.type===`codeBlock`?{id:e.id,type:`block`,title:e.title,kind:`code`,language:e.meta?.language||`text`,text:X(e.meta?.text||``,g)}:e.type===`image`?{id:e.id,type:`block`,title:e.title,kind:`image`,src:t[e.meta?.fileId]||null}:e.type===`file`?A(e.fileId,e):null},M=(e.files||[]).filter(e=>e.tests).map(e=>{let t=E(e);return t?{id:e.id,name:e.name,path:e.path,tests:t,...e.automationCapture?{automationCapture:{...Z(e.automationCapture,g),fingerprint:void 0}}:{}}:null}).filter(Boolean),N=new Set(M.map(e=>e.id)),P=(e.files||[]).map(e=>{let t=x?{...Z(e,g),text:e.text?X(e.text,g):e.text,editedText:e.editedText?X(e.editedText,g):e.editedText}:{...e};return t.automationCapture&&(t.automationCapture={...t.automationCapture},delete t.automationCapture.fingerprint),N.has(e.id)&&delete t.tests,e.kind===`zip`&&T.has(e.id)&&(t.isTrace=!0),e.kind===`zip`&&i[e.id]&&(t.relPath=i[e.id]),t}),F=Object.fromEntries(e.files.filter(e=>[`csv`,`tsv`,`xlsx`].includes(e.kind)).map(e=>[e.id,Z(R(e),g)]).filter(([,e])=>e.length)),I=Object.fromEntries(e.files.filter(e=>e.kind===`xlsx`&&e.editedText&&F[e.id]?.length).map(e=>[e.id,`data:application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;base64,${$(te(F[e.id]))}`])),z=x&&e.qa?{...e.qa,cases:Object.fromEntries(Object.entries(e.qa.cases||{}).map(([e,t])=>[e,t&&typeof t==`object`&&`evidenceSteps`in t&&Array.isArray(t.evidenceSteps)?{...t,evidenceSteps:t.evidenceSteps.map(({traceAction:e,...t})=>t)}:t]))}:e.qa,B={...x?Z({...e,qa:void 0,files:void 0},g):e,qa:v?x?Z(z,g):e.qa:void 0,files:P},V=v&&M.length?S(d({files:M})):null,H=V&&{version:V.version,retained:V.retained,reported:V.reported,failed:V.failed,missingSignature:V.missingSignature,flaky:V.flaky.length,timing:V.timing,groupCount:V.groups.length,groups:V.groups.slice(0,30).map(({fingerprint:e,category:t,action:n,tests:r})=>({fingerprint:e,category:t,action:n,count:r.length,sources:[...new Set(r.map(e=>e.source))].slice(0,12)}))},G=globalThis.location?.hostname===`127.0.0.1`?globalThis.location.origin:``,K=String(G||m||``).replace(/\/+$/,``);return{schemaVersion:1,exported:new Date().toISOString(),documentMode:b!==`automation`,defaultTab:b===`document`&&M.length&&e.reportType!==`Docs`?`dashboard`:b,...K?{appUrl:K}:{},...y&&!x?{editable:!0,portableTableIds:e.files.filter(e=>[`csv`,`tsv`].includes(e.kind)&&!e.textTruncated&&!e.table?.limited&&!h(F[e.id]?.[0]?.headers||[])).map(e=>e.id)}:{},report:{name:X(e.name,g),created_date:e.created_date,updated_date:e.updated_date,stats:e.stats},doc:B,assets:t,spreadsheets:F,editedWorkbooks:I,automation:M,...Object.keys(o).length?{offlineTraces:o}:{},apiReferences:ne(e).map(({id:e,path:t})=>({id:e,path:X(t,g)})),qa:v?ce(e,g,t,i):null,...v?{apiEndpoints:n(e).rows.slice(0,60).map(({key:e,count:t,serverErrors:n,statusCount:r,p50:i,p95:a})=>({key:X(e,g),count:t,serverErrors:n,statusCount:r,p50:i,p95:a}))}:{},...H?{investigation:H}:{},tree:(e.root.children||[]).map(j).filter(Boolean).map(e=>x?Z(e,g):e)}}function $(e){let t=``,n=32768;for(let r=0;r<e.length;r+=n)t+=String.fromCharCode(...e.subarray(r,r+n));return btoa(t)}function fe(e,t,n){let r=F(e.report?.name||`xReporter`),i=!!(e.qa||e.investigation||e.apiEndpoints?.length),a=!e.documentMode&&!!(e.automation&&e.automation.length),o=e.defaultTab===`evidence`?`files`:e.defaultTab||`document`,s=!a&&!!e.automation?.length,c=e.qa?.overview,l=[[`document`,`Document`],[`files`,`Files`],[`compare`,`Compare`]];i&&l.push([`quality`,`Quality`]);let u=[[`dashboard`,s?`Overview`:`Dashboard`]];s?(u.push([`automation`,`Tests`,c?.suggestions?.filter(e=>!e.dismissed).length]),c&&u.push([`analytics`,`Analytics`]),c?.runs.length&&u.push([`runs`,`Runs`,c.runs.length]),e.qa&&u.push([`defects`,`Defects`,c?.open])):u.push(...l);function d([t,n,r],i,a=!1){let s=a?`fr-dd-opt`:`fr-tab`,c=a?``:` aria-keyshortcuts="${i+1}" title="${n} (${i+1})"`,l=r&&!e.externalViewer?` <span aria-hidden="true" class="c-subtle">${F(String(r))}</span>`:``;return`<button type="button" class="${s}${o===t?` active`:``}" data-tab="${t}"${c}>${n}${l}</button>`}return`<!doctype html>
<html lang="en" data-theme="light">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
${e.localOnly?`<meta name="referrer" content="no-referrer"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; script-src-attr 'none'; style-src 'unsafe-inline'; img-src data: blob:; media-src data: blob:; frame-src data: blob:; base-uri 'none'; form-action 'none'">`:``}
<title>${r}</title>
<style>${K}</style>
</head>
<body>
<header class="fr-header">
  <div class="fr-header-top">
    <span class="fr-brand"><svg width="18" height="18" viewBox="0 0 64 64" fill="none" aria-hidden="true"><rect x="1" y="1" width="62" height="62" rx="14" fill="#18181b" stroke="rgba(255,255,255,0.14)" stroke-width="2"/><path d="M14 19 29 45M29 19 14 45" stroke="#f7f3ed" stroke-width="5.2" stroke-linecap="round"/><path d="M38 21h12" stroke="#4ead7a" stroke-width="4.6" stroke-linecap="round"/><path d="M38 32h9" stroke="#f7f3ed" stroke-width="4.6" stroke-linecap="round"/><path d="M38 43h12" stroke="#f7f3ed" stroke-width="4.6" stroke-linecap="round"/></svg>xReporter</span>
    <span class="fr-sep-slash">/</span>
    <span class="fr-title-name">${r}</span>
    <span class="fr-ro-pill">${e.editable?`Editable export`:`Read-only export`}</span>
    <span class="fr-spacer"></span>
    <button id="fr-quick-search" class="fr-icon-btn" type="button" title="Global search (Ctrl+K)">Search</button>
    ${e.editable?`<button id="fr-save-copy" class="fr-icon-btn" type="button" disabled>Save edited copy</button>`:``}
    ${e.hostedViewer===!0?`<button id="fr-hosted" class="fr-icon-btn" type="button">Open in xReporter.github.io</button>`:``}
    ${s?`<div class="fr-actions">
      <button id="fr-actions" class="fr-icon-btn" type="button" aria-expanded="false" aria-controls="fr-tools" title="Report actions">Report actions</button>
      <div class="fr-dd-menu right" id="fr-tools" hidden>${l.map((e,t)=>d(e,t,!0)).join(``)}</div>
    </div>`:``}
    <button id="fr-print" class="fr-icon-btn" type="button" title="Print / Save PDF">Print</button>
    <button id="fr-theme" class="fr-icon-btn" type="button" title="Toggle light/dark theme">Theme</button>
  </div>
  ${a?``:`<nav class="fr-tabs-bar" aria-label="Report views">
    <span aria-hidden="true" class="fr-tab-slider" id="fr-tab-slider"></span>
    ${u.map((e,t)=>d(e,t)).join(``)}
  </nav>`}
</header>
<div id="fr-app-content"></div>
<div class="fr-lightbox" id="fr-lightbox" role="dialog" aria-modal="true" aria-label="Media preview">
  <img alt="Preview" />
  <video controls playsinline></video>
  <div class="fr-lightbox-bar">
    <button type="button" id="fr-lb-prev" class="fr-btn sm">Prev</button>
    <span id="fr-lb-cap"></span>
    <button type="button" id="fr-lb-next" class="fr-btn sm">Next</button>
    <button type="button" id="fr-lb-doc" class="fr-btn sm" style="display:none">In document</button>
    <button type="button" id="fr-lb-close" class="fr-btn sm">Close</button>
  </div>
</div>
<div class="fr-modal-backdrop" id="fr-hidden-modal" role="dialog" aria-modal="true" aria-label="Hidden files">
  <div class="fr-modal" style="width:min(760px,94vw)"></div>
</div>
<div class="fr-modal-backdrop" id="fr-search-modal" role="dialog" aria-modal="true" aria-label="Quick search">
  <div class="fr-modal">
    <div style="padding:10px;border-bottom:1px solid hsl(var(--border))">
      <input id="fr-modal-input" class="fr-input" style="width:100%" placeholder="Search files, or use in:files for contents…" />
    </div>
    <div id="fr-modal-list" class="fr-modal-list fr-scroll-thin"></div>
  </div>
</div>
${t}
${n?.length?`<script type="application/wasm" id="xReporter-engine">${$(n)}<\/script>`:``}
<script>${ae}<\/script>
</body>
</html>`}function pe(e,t=void 0){let n={...e,schema:`xreporter.portable.v1`};return{viewer:fe({...e,report:void 0,localOnly:!0,externalViewer:!0},`<script type="application/json" id="xReporter-data" data-external><\/script>`,t),json:JSON.stringify(n)}}function me(e,t=void 0){return fe(e,`<script type="application/json" id="xReporter-data">${JSON.stringify(e).replace(/</g,`\\u003c`)}<\/script>`,t)}function he(e,t){let n=new Blob([e],{type:`text/html;charset=utf-8`}),r=URL.createObjectURL(n),i=document.createElement(`a`);i.href=r,i.download=`${String(t||`report`).replace(/[^\w-]+/g,`-`).toLowerCase()}.html`,document.body.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(r),4e3)}export{K as a,me as i,he as n,G as o,pe as r,de as t};