const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/index-BbNtgM4q.js","assets/index-OfPNYZc1.css","assets/ImportDialog-CPXkngP7.js","assets/detect-BcacWYmT.js","assets/organize-CbPx8wdj.js","assets/import-DNl8tfcD.js","assets/report-profile-BHv6mmai.js","assets/qa-CN6K05j9.js","assets/workspace-B7grNL4g.js","assets/ExportDialog-I4jQ4v2E.js","assets/export-COnlH1U4.js","assets/context-rows-DYwwJ81I.js","assets/case-evidence-5YSBmeI2.js","assets/review-metrics-CPJpjsQK.js","assets/highlight-D6fTLxyd.js","assets/automation-view-DJoWwaW8.js","assets/report-search-DqKILa1c.js","assets/FileRenderer-BVtVTqQU.js","assets/CodeContainer-CxVKze74.js","assets/line-diff-CMop4_cR.js","assets/xlsx-export-NdtMQjaW.js","assets/CommandPalette-C6JiYuJk.js","assets/report-href-ttirbvD7.js","assets/RunsDialog-DGwXIgW3.js","assets/Rail-CpQXgaHe.js","assets/run-scope-C-mqe-2e.js","assets/SettingsDialog-BJSoVKhK.js","assets/automation-folder-eLv11PWV.js"])))=>i.map(i=>d[i]);
import{t as e}from"./report-href-ttirbvD7.js";import{Bt as t,D as n,E as r,F as i,Ft as a,G as o,I as s,Jt as c,K as l,Kt as u,Lt as d,M as f,O as ee,Q as te,Ut as p,X as m,Y as h,_ as g,f as _,ft as v,ht as y,it as ne,j as b,k as x,mt as S,nt as re,o as ie,ot as ae,pt as C,q as w,ut as T,w as E,y as oe,zt as se}from"./index-BbNtgM4q.js";import{i as ce,n as le,r as ue,t as de}from"./Rail-CpQXgaHe.js";import{t as D}from"./useQuery-rW36oqJu.js";import{C as O,E as k,O as fe,T as A,f as pe,g as me,m as he,p as ge,t as j,v as _e,y as ve}from"./organize-CbPx8wdj.js";import{c as ye,d as be,h as xe,n as Se,o as Ce,p as we,r as Te,v as Ee,y as De}from"./workspace-B7grNL4g.js";import{i as Oe,n as M}from"./TestReportBlock-DXD-AzFd.js";import{t as ke}from"./FileRenderer-BVtVTqQU.js";import{t as N}from"./detect-BcacWYmT.js";import{a as Ae,i as P,n as je,r as Me,t as F}from"./example-options-D1DfRxb2.js";var I=c(p(),1),L=t(),Ne=`none`;async function Pe(){try{let{storedHandle:e,verifyPermission:t,writeFoldersToDisk:n}=await b(async()=>{let{storedHandle:e,verifyPermission:t,writeFoldersToDisk:n}=await import(`./index-BbNtgM4q.js`).then(e=>e.T);return{storedHandle:e,verifyPermission:t,writeFoldersToDisk:n}},__vite__mapDeps([0,1])),r=await e();if(!r||!await t(r,!1))return;await n(r,await f.getAll(`folders`))}catch{}}async function Fe(){return(await f.getAll(`folders`)).sort((e,t)=>String(e.name||``).localeCompare(String(t.name||``)))}async function Ie(e){let t=String(e||``).trim();if(!t)return null;let n={id:me(`fld`),name:t,created_date:Date.now()};return await f.put(`folders`,n),Pe(),n}async function Le(e,t){let n=await f.get(`folders`,e);if(!n)return null;let r=String(t||``).trim();if(!r)return null;let i={...n,name:r};return await f.put(`folders`,i),Pe(),i}async function Re(e,t){let n=t||null,r=await f.get(`library`,e);r&&await f.put(`library`,{...r,folderId:n});let i=await f.get(`reports`,e);if(i){let t={...i,folderId:n};await f.put(`reports`,t);try{let{storedHandle:n,verifyPermission:r,writeReportToDisk:i}=await b(async()=>{let{storedHandle:e,verifyPermission:t,writeReportToDisk:n}=await import(`./index-BbNtgM4q.js`).then(e=>e.T);return{storedHandle:e,verifyPermission:t,writeReportToDisk:n}},__vite__mapDeps([0,1])),a=await n();a&&await r(a,!1)&&await i(a,t,t=>f.get(`files`,`${e}:${t}`))}catch{}}}async function ze(e){let t=new Set(e);if(!t.size)return;let n=(await f.getAll(`library`)).filter(e=>t.has(e.folderId));await Promise.all(n.map(e=>Re(e.id,null))),await Promise.all([...t].map(e=>f.del(`folders`,e))),await Pe()}var Be={"playwright-results.json":`{
  "config": {
    "argv": [
      "playwright",
      "test"
    ],
    "configFile": "playwright.config.cjs",
    "rootDir": "tests",
    "failOnFlakyTests": false,
    "forbidOnly": false,
    "fullyParallel": false,
    "globalSetup": null,
    "globalTeardown": null,
    "globalTimeout": 0,
    "grep": {},
    "grepInvert": null,
    "maxFailures": 0,
    "metadata": {},
    "preserveOutput": "always",
    "projects": [
      {
        "outputDir": "test-results",
        "repeatEach": 1,
        "retries": 0,
        "metadata": {
          "actualWorkers": 1
        },
        "id": "",
        "name": "",
        "testDir": "tests",
        "testIgnore": [],
        "testMatch": [
          "workspace.spec.cjs"
        ],
        "timeout": 12000
      }
    ],
    "filteredProjects": [
      {
        "grep": {},
        "grepInvert": null,
        "outputDir": "test-results",
        "repeatEach": 1,
        "retries": 0,
        "metadata": {
          "actualWorkers": 1
        },
        "name": "",
        "testDir": "tests",
        "snapshotDir": "tests",
        "testIgnore": [],
        "testMatch": "workspace.spec.cjs",
        "timeout": 12000,
        "use": {
          "browserName": "chromium",
          "viewport": {
            "width": 1280,
            "height": 800
          },
          "offline": true,
          "launchOptions": {
            "executablePath": "/tmp/chromium",
            "args": [
              "--no-sandbox",
              "--disable-dev-shm-usage",
              "--disable-gpu"
            ]
          }
        },
        "dependencies": [],
        "ignoreSnapshots": false,
        "__projectId": ""
      }
    ],
    "quiet": false,
    "reporter": [
      [
        "line",
        null
      ],
      [
        "json",
        {
          "outputFile": "run-output/playwright-results.json"
        }
      ],
      [
        "junit",
        {
          "outputFile": "run-output/junit-results.xml"
        }
      ]
    ],
    "reportSlowTests": {
      "max": 5,
      "threshold": 300000
    },
    "shard": null,
    "tags": [],
    "updateSnapshots": "default",
    "updateSourceMethod": "patch",
    "version": "1.65.2",
    "workers": 1,
    "webServer": null
  },
  "suites": [
    {
      "title": "workspace.spec.cjs",
      "file": "workspace.spec.cjs",
      "column": 0,
      "line": 0,
      "specs": [
        {
          "title": "opens the report examples offline",
          "ok": true,
          "tags": [],
          "tests": [
            {
              "timeout": 12000,
              "annotations": [],
              "expectedStatus": "passed",
              "projectId": "",
              "projectName": "",
              "results": [
                {
                  "workerIndex": 0,
                  "parallelIndex": 0,
                  "status": "passed",
                  "duration": 564,
                  "errors": [],
                  "stdout": [],
                  "stderr": [],
                  "retry": 0,
                  "startTime": "2026-12-09T09:32:51.941Z",
                  "annotations": [],
                  "attachments": []
                }
              ],
              "status": "expected"
            }
          ],
          "id": "8ab210284919d040c4f8-4b03f6e1a86648447ac3",
          "file": "workspace.spec.cjs",
          "line": 11,
          "column": 1
        },
        {
          "title": "opens a blank note directly in the editor",
          "ok": true,
          "tags": [],
          "tests": [
            {
              "timeout": 12000,
              "annotations": [],
              "expectedStatus": "passed",
              "projectId": "",
              "projectName": "",
              "results": [
                {
                  "workerIndex": 0,
                  "parallelIndex": 0,
                  "status": "passed",
                  "duration": 576,
                  "errors": [],
                  "stdout": [],
                  "stderr": [],
                  "retry": 0,
                  "startTime": "2026-12-09T09:32:52.811Z",
                  "annotations": [],
                  "attachments": []
                }
              ],
              "status": "expected"
            }
          ],
          "id": "8ab210284919d040c4f8-a22520a11a035ad446c7",
          "file": "workspace.spec.cjs",
          "line": 16,
          "column": 1
        },
        {
          "title": "records an expected assertion failure for the report example",
          "ok": false,
          "tags": [],
          "tests": [
            {
              "timeout": 12000,
              "annotations": [],
              "expectedStatus": "passed",
              "projectId": "",
              "projectName": "",
              "results": [
                {
                  "workerIndex": 0,
                  "parallelIndex": 0,
                  "status": "failed",
                  "duration": 660,
                  "error": {
                    "message": "Error: \\u001b[2mexpect(\\u001b[22m\\u001b[31mlocator\\u001b[39m\\u001b[2m).\\u001b[22mtoBeVisible\\u001b[2m(\\u001b[22m\\u001b[2m)\\u001b[22m failed\\n\\nLocator: getByRole('heading', { name: 'This heading is intentionally absent', exact: true })\\nExpected: visible\\nTimeout: 500ms\\nError: element(s) not found\\n\\nCall log:\\n\\u001b[2m  - Expect \\"toBeVisible\\" getByRole('heading', { name: 'This heading is intentionally absent', exact: true }) with timeout 500ms\\u001b[22m\\n\\u001b[2m  - waiting for getByRole('heading', { name: 'This heading is intentionally absent', exact: true })\\u001b[22m\\n",
                    "stack": "Error: \\u001b[2mexpect(\\u001b[22m\\u001b[31mlocator\\u001b[39m\\u001b[2m).\\u001b[22mtoBeVisible\\u001b[2m(\\u001b[22m\\u001b[2m)\\u001b[22m failed\\n\\nLocator: getByRole('heading', { name: 'This heading is intentionally absent', exact: true })\\nExpected: visible\\nTimeout: 500ms\\nError: element(s) not found\\n\\nCall log:\\n\\u001b[2m  - Expect \\"toBeVisible\\" getByRole('heading', { name: 'This heading is intentionally absent', exact: true }) with timeout 500ms\\u001b[22m\\n\\u001b[2m  - waiting for getByRole('heading', { name: 'This heading is intentionally absent', exact: true })\\u001b[22m\\n\\n    at tests/workspace.spec.cjs:22:106",
                    "location": {
                      "file": "tests/workspace.spec.cjs",
                      "column": 106,
                      "line": 22
                    },
                    "snippet": " \\u001b[90m 20 |\\u001b[39m\\n \\u001b[90m 21 |\\u001b[39m test(\\u001b[32m\\"records an expected assertion failure for the report example\\"\\u001b[39m\\u001b[33m,\\u001b[39m \\u001b[36masync\\u001b[39m ({ page }) \\u001b[33m=>\\u001b[39m {\\n\\u001b[31m\\u001b[1m>\\u001b[22m\\u001b[39m\\u001b[90m 22 |\\u001b[39m   \\u001b[36mawait\\u001b[39m expect(page\\u001b[33m.\\u001b[39mgetByRole(\\u001b[32m\\"heading\\"\\u001b[39m\\u001b[33m,\\u001b[39m { name\\u001b[33m:\\u001b[39m \\u001b[32m\\"This heading is intentionally absent\\"\\u001b[39m\\u001b[33m,\\u001b[39m exact\\u001b[33m:\\u001b[39m \\u001b[36mtrue\\u001b[39m }))\\u001b[33m.\\u001b[39mtoBeVisible({ timeout\\u001b[33m:\\u001b[39m \\u001b[35m500\\u001b[39m })\\u001b[33m;\\u001b[39m\\n \\u001b[90m    |\\u001b[39m                                                                                                          \\u001b[31m\\u001b[1m^\\u001b[22m\\u001b[39m\\n \\u001b[90m 23 |\\u001b[39m })\\u001b[33m;\\u001b[39m\\n \\u001b[90m 24 |\\u001b[39m"
                  },
                  "errors": [
                    {
                      "location": {
                        "file": "tests/workspace.spec.cjs",
                        "column": 106,
                        "line": 22
                      },
                      "message": "Error: \\u001b[2mexpect(\\u001b[22m\\u001b[31mlocator\\u001b[39m\\u001b[2m).\\u001b[22mtoBeVisible\\u001b[2m(\\u001b[22m\\u001b[2m)\\u001b[22m failed\\n\\nLocator: getByRole('heading', { name: 'This heading is intentionally absent', exact: true })\\nExpected: visible\\nTimeout: 500ms\\nError: element(s) not found\\n\\nCall log:\\n\\u001b[2m  - Expect \\"toBeVisible\\" getByRole('heading', { name: 'This heading is intentionally absent', exact: true }) with timeout 500ms\\u001b[22m\\n\\u001b[2m  - waiting for getByRole('heading', { name: 'This heading is intentionally absent', exact: true })\\u001b[22m\\n\\n\\n  20 |\\n  21 | test(\\"records an expected assertion failure for the report example\\", async ({ page }) => {\\n> 22 |   await expect(page.getByRole(\\"heading\\", { name: \\"This heading is intentionally absent\\", exact: true })).toBeVisible({ timeout: 500 });\\n     |                                                                                                          ^\\n  23 | });\\n  24 |\\n    at tests/workspace.spec.cjs:22:106"
                    }
                  ],
                  "stdout": [],
                  "stderr": [],
                  "retry": 0,
                  "startTime": "2026-12-09T09:32:53.418Z",
                  "annotations": [],
                  "attachments": [
                    {
                      "name": "error-context",
                      "contentType": "text/markdown",
                      "path": "test-results/workspace-records-an-expec-4c366-lure-for-the-report-example/error-context.md"
                    }
                  ],
                  "errorLocation": {
                    "file": "tests/workspace.spec.cjs",
                    "column": 106,
                    "line": 22
                  }
                }
              ],
              "status": "unexpected"
            }
          ],
          "id": "8ab210284919d040c4f8-dfbc7614fa72a5b3b88c",
          "file": "workspace.spec.cjs",
          "line": 21,
          "column": 1
        }
      ]
    }
  ],
  "errors": [],
  "stats": {
    "startTime": "2026-12-09T09:32:51.287Z",
    "duration": 2855.2709999999997,
    "expected": 2,
    "skipped": 0,
    "unexpected": 1,
    "flaky": 0
  }
}`,"junit-results.xml":`<testsuites id="" name="" tests="3" failures="1" skipped="0" errors="0" time="2.8552709999999997">
<testsuite name="workspace.spec.cjs" timestamp="2026-12-09T09:32:51.318Z" hostname="" tests="3" failures="1" skipped="0" time="1.8" errors="0">
<testcase name="opens the report examples offline" classname="workspace.spec.cjs" time="0.564">
</testcase>
<testcase name="opens a blank note directly in the editor" classname="workspace.spec.cjs" time="0.576">
</testcase>
<testcase name="records an expected assertion failure for the report example" classname="workspace.spec.cjs" time="0.66">
<system-out>
<![CDATA[
[[ATTACHMENT|../test-results/workspace-records-an-expec-4c366-lure-for-the-report-example/error-context.md]]
]]>
</system-out>
<failure message="expect(locator).toBeVisible() failed" type="expect.toBeVisible">
<![CDATA[  workspace.spec.cjs:21:1 › records an expected assertion failure for the report example ───────────

    Error: expect(locator).toBeVisible() failed

    Locator: getByRole('heading', { name: 'This heading is intentionally absent', exact: true })
    Expected: visible
    Timeout: 500ms
    Error: element(s) not found

    Call log:
      - Expect "toBeVisible" getByRole('heading', { name: 'This heading is intentionally absent', exact: true }) with timeout 500ms
      - waiting for getByRole('heading', { name: 'This heading is intentionally absent', exact: true })


      20 |
      21 | test("records an expected assertion failure for the report example", async ({ page }) => {
    > 22 |   await expect(page.getByRole("heading", { name: "This heading is intentionally absent", exact: true })).toBeVisible({ timeout: 500 });
         |                                                                                                          ^
      23 | });
      24 |
        at tests/workspace.spec.cjs:22:106

    Error Context: ../test-results/workspace-records-an-expec-4c366-lure-for-the-report-example/error-context.md
]]>
</failure>
</testcase>
</testsuite>
</testsuites>`,"test-results/workspace-records-an-expec-4c366-lure-for-the-report-example/error-context.md":`# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: workspace.spec.cjs >> records an expected assertion failure for the report example
- Location: tests/workspace.spec.cjs:21:1

# Error details

\`\`\`
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: 'This heading is intentionally absent', exact: true })
Expected: visible
Timeout: 500ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('heading', { name: 'This heading is intentionally absent', exact: true }) with timeout 500ms
  - waiting for getByRole('heading', { name: 'This heading is intentionally absent', exact: true })

\`\`\`

\`\`\`yaml
- banner:
  - link "xReporter":
    - /url: /
  - tablist "Workspace mode":
    - tab "Create" [selected]
    - tab "My reports"
  - button "Search"
  - 'button "Theme: system. Switch to dark"'
  - button "Settings"
- main:
  - heading "Turn test results and files into reports" [level=1]
  - paragraph: Build and edit reports from automation results, API traffic, screenshots, spreadsheets, and notes. xReporter organizes your folders on this device and exports reports as offline HTML. Install it once to work offline.
  - button "New note"
  - region "Create a report":
    - paragraph: Drop files or folders anywhere
    - paragraph: Files, ZIP archives and previous exports
    - button "Choose folder"
    - button "Choose files"
    - button "Paste content"
  - region "Report examples":
    - heading "Report examples" [level=2]
    - tablist "Report example categories":
      - tab "API" [selected]
      - tab "Manual QA"
      - tab "Automation"
      - tab "Incident"
      - tab "All files"
      - tab "More"
    - text: Source folder 8 files
    - button "Collapse source folder"
    - list "Source files":
      - listitem:
        - button "Collapse payments-api" [expanded]
        - button "payments-api 8"
        - list:
          - listitem:
            - button "Collapse 01_Authentication" [expanded]
            - button "01_Authentication 2"
            - list:
              - listitem:
                - button "Collapse Login" [expanded]
                - button "Login 2"
                - list:
                  - listitem:
                    - button "request.json"
                  - listitem:
                    - button "response.json"
          - listitem:
            - button "Collapse 02_Payments" [expanded]
            - button "02_Payments 4"
            - list:
              - listitem:
                - button "Collapse Create payment" [expanded]
                - button "Create payment 4"
                - list:
                  - listitem:
                    - button "evidence.svg"
                  - listitem:
                    - button "network.har"
                  - listitem:
                    - button "request.json"
                  - listitem:
                    - button "response.json"
          - listitem:
            - button "Collapse 03_API Reference" [expanded]
            - button "03_API Reference 1"
            - list:
              - listitem:
                - button "openapi.json"
          - listitem:
            - button "Overview.md"
    - separator "Resize source folder panel"
    - tablist "Preview mode":
      - tab "Document" [selected]
      - tab "Dashboard"
    - button "Open example"
    - navigation "Breadcrumb":
      - list:
        - listitem:
          - button "Payments API Run"
        - listitem:
          - button "Payments"
    - heading "Create payment" [level=3]
    - text: POST https://sandbox.example.dev/api/payments 200 OK 142 ms
    - button "cURL"
    - text: Request
    - button "Copy content"
    - button "Expand"
    - button "More actions"
    - text: "1"
    - button "Collapse" [expanded]
    - text: "{"
    - button "Copy path $"
    - text: "2 \\"method\\": \\"POST\\","
    - button "Copy path $.method"
    - text: "3 \\"url\\": \\"https://sandbox.example.dev/api/payments\\","
    - button "Copy path $.url"
    - text: "4"
    - button "Collapse" [expanded]
    - text: "\\"headers\\": {"
    - button "Copy path $.headers"
    - text: "5 \\"Authorization\\": \\"Bearer ***\\","
    - button "Copy path $.headers.Authorization"
    - text: "6 \\"Idempotency-Key\\": \\"idem_500_usd\\""
    - button "Copy path $.headers.Idempotency-Key"
    - text: "7 }, 8"
    - button "Collapse" [expanded]
    - text: "\\"body\\": {"
    - button "Copy path $.body"
    - text: "9 \\"orderId\\": \\"ord_10482\\","
    - button "Copy path $.body.orderId"
    - text: "10 \\"amount\\": 500,"
    - button "Copy path $.body.amount"
    - text: "11 \\"currency\\": \\"USD\\","
    - button "Copy path $.body.currency"
    - text: "12 \\"capture\\": true"
    - button "Copy path $.body.capture"
    - text: "13 } 14 } Response"
    - button "Copy content"
    - button "Expand"
    - button "More actions"
    - text: "1"
    - button "Collapse" [expanded]
    - text: "{"
    - button "Copy path $"
    - text: "2 \\"status\\": 200,"
    - button "Copy path $.status"
    - text: "3 \\"statusText\\": \\"OK\\","
    - button "Copy path $.statusText"
    - text: "4 \\"durationMs\\": 142,"
    - button "Copy path $.durationMs"
    - text: "5"
    - button "Collapse" [expanded]
    - text: "\\"headers\\": {"
    - button "Copy path $.headers"
    - text: "6 \\"content-type\\": \\"application/json\\","
    - button "Copy path $.headers.content-type"
    - text: "7 \\"x-trace-id\\": \\"tr_72c91\\""
    - button "Copy path $.headers.x-trace-id"
    - text: "8 }, 9"
    - button "Collapse" [expanded]
    - text: "\\"body\\": {"
    - button "Copy path $.body"
    - text: "10 \\"paymentId\\": \\"pay_7190a\\","
    - button "Copy path $.body.paymentId"
    - text: "11 \\"status\\": \\"paid\\","
    - button "Copy path $.body.status"
    - text: "12 \\"amount\\": 500,"
    - button "Copy path $.body.amount"
    - text: "13 \\"receiptNumber\\": \\"RCPT-2026-104\\""
    - button "Copy path $.body.receiptNumber"
    - text: "14 } 15 } evidence.svg 1.8 KB"
    - button "Download image"
    - button "evidence.svg":
      - img "evidence.svg"
    - text: network.har · 1 requests
    - textbox "Filter rows"
    - button "Download file"
    - table:
      - rowgroup:
        - row "Method URL Status Duration":
          - columnheader "Method"
          - columnheader "URL"
          - columnheader "Status"
          - columnheader "Duration"
      - rowgroup:
        - row "POST https://sandbox.example.dev/api/payments 200 142":
          - cell "POST"
          - cell "https://sandbox.example.dev/api/payments"
          - cell "200"
          - cell "142"
  - text: Local workspace 0 B used
- region "Notifications alt+T"
\`\`\`

# Test source

\`\`\`ts
  1  | const { test, expect } = require("@playwright/test");
  2  | const { pathToFileURL } = require("node:url");
  3  | const { resolve } = require("node:path");
  4  | 
  5  | const demo = pathToFileURL(resolve(process.cwd(), "../edit-revision/xReporter-demo.html")).href;
  6  | 
  7  | test.beforeEach(async ({ page }) => {
  8  |   await page.goto(demo);
  9  | });
  10 | 
  11 | test("opens the report examples offline", async ({ page }) => {
  12 |   await expect(page.getByRole("heading", { name: "Report examples" })).toBeVisible();
  13 |   await expect(page.getByRole("tab", { name: "API", exact: true })).toBeVisible();
  14 | });
  15 | 
  16 | test("opens a blank note directly in the editor", async ({ page }) => {
  17 |   await page.getByRole("button", { name: "New note", exact: true }).click();
  18 |   await expect(page.getByRole("textbox", { name: "Note text" })).toBeFocused();
  19 | });
  20 | 
  21 | test("records an expected assertion failure for the report example", async ({ page }) => {
> 22 |   await expect(page.getByRole("heading", { name: "This heading is intentionally absent", exact: true })).toBeVisible({ timeout: 500 });
     |                                                                                                          ^ Error: expect(locator).toBeVisible() failed
  23 | });
  24 | 
\`\`\``,"tests/workspace.spec.cjs":`const { test, expect } = require("@playwright/test");
const { pathToFileURL } = require("node:url");
const { resolve } = require("node:path");

const demo = pathToFileURL(resolve(process.cwd(), "../xReporter-demo.html")).href;

test.beforeEach(async ({ page }) => {
  await page.goto(demo);
});

test("opens the report examples offline", async ({ page }) => {
  await expect(page.getByRole("heading", { name: "Report examples" })).toBeVisible();
  await expect(page.getByRole("tab", { name: "API", exact: true })).toBeVisible();
});

test("opens a blank note directly in the editor", async ({ page }) => {
  await page.getByRole("button", { name: "New note", exact: true }).click();
  await expect(page.getByRole("textbox", { name: "Note text" })).toBeFocused();
});

test("records an expected assertion failure for the report example", async ({ page }) => {
  await expect(page.getByRole("heading", { name: "This heading is intentionally absent", exact: true })).toBeVisible({ timeout: 500 });
});
`,"Run notes.md":`# Recorded browser run

Playwright Test ran these three tests against the xReporter offline demo in Chromium with network access disabled. The final test deliberately asks for a missing heading to demonstrate assertion errors and stack traces. Reporter output and the failure context come from that run. Local runner paths were made relative.`};function R(e,t,n=`#426e99`,r=`card`){let i=`<svg xmlns="http://www.w3.org/2000/svg" width="560" height="260" viewBox="0 0 560 260">
  <rect width="560" height="260" fill="#18181b"/>
  <rect x="24" y="20" width="512" height="220" rx="10" fill="#232329" stroke="#34343c"/>
  <rect x="24" y="20" width="512" height="36" rx="10" fill="#2b2b33"/>
  <circle cx="44" cy="38" r="4.5" fill="#52525b"/><circle cx="60" cy="38" r="4.5" fill="#52525b"/><circle cx="76" cy="38" r="4.5" fill="#52525b"/>
  <rect x="52" y="76" width="8" height="40" rx="4" fill="${n}"/>
  <text x="72" y="96" font-family="Inter,system-ui,sans-serif" font-size="18" font-weight="600" fill="#f4f4f5">${e}</text>
  <text x="72" y="116" font-family="Inter,system-ui,sans-serif" font-size="12" fill="#a1a1aa">${t}</text>
  ${r===`after`?`<rect x="52" y="132" width="124" height="28" rx="6" fill="#426e99"/><text x="72" y="150" font-family="Inter,system-ui,sans-serif" font-size="12" font-weight="600" fill="#ffffff">Paid · 200 OK</text>`:`<rect x="52" y="132" width="124" height="28" rx="6" fill="#c28128"/><text x="72" y="150" font-family="Inter,system-ui,sans-serif" font-size="12" font-weight="600" fill="#ffffff">Pending · Draft</text>`}
  <rect x="52" y="180" width="440" height="10" rx="5" fill="#32323b"/>
  <rect x="52" y="200" width="320" height="10" rx="5" fill="#2d2d35"/>
</svg>`;return`data:image/svg+xml;charset=utf-8,${encodeURIComponent(i)}`}function z(e,t,n=``,r={}){let i=t.split(`/`).pop(),a=r.kind||N(i,r.mime||``),o={id:e,path:t,name:i,size:r.size??Math.max(24,n.length),mime:r.mime||``,kind:a,text:r.isBinary?null:n,editedText:null,textTruncated:!1,importStatus:r.importStatus||`full`,previewUrl:r.previewUrl||null,tests:null,table:null,tables:null,har:null};return o.text&&(a===`json`||a===`xml`||a===`html`)&&(o.tests=k(a,o.text)),o.text&&(a===`json`||a===`har`)&&(o.har=A(a,o.text)),o.text&&a===`csv`&&(o.table=fe(o.text,`,`)),o.text&&a===`tsv`&&(o.table=fe(o.text,`	`)),o}var Ve={api:{id:`sample-api`,reportName:`Payments API Run`,summary:`Nested request/response pairs, HAR trace summary, and UI confirmation screenshots.`,entries:()=>[z(`api-md`,`payments-api/Overview.md`,"# Payments API Verification\n\nVerified **Authentication** and **Checkout Payment** endpoints locally without backend dependencies.\n\n| Endpoint | Purpose | Captured Artifact |\n|---|---|---|\n| `POST /api/login` | Issue bearer session | `request.json` + `response.json` |\n| `POST /api/payments` | Capture card charge | Paired JSON + `evidence.svg` |"),z(`api-spec`,`payments-api/03_API Reference/openapi.json`,JSON.stringify({openapi:`3.1.0`,info:{title:`Payments API`,version:`1.0.0`},servers:[{url:`https://sandbox.example.dev`}],paths:{"/api/payments":{post:{summary:`Create a payment`,requestBody:{required:!0,content:{"application/json":{schema:{type:`object`,required:[`orderId`,`amount`,`currency`],properties:{orderId:{type:`string`},amount:{type:`integer`,description:`Amount in minor currency units`},currency:{type:`string`}}}}}},responses:{200:{description:`Payment created`},409:{description:`Duplicate payment`}}}}}},null,2)),z(`api-login-req`,`payments-api/01_Authentication/Login/request.json`,JSON.stringify({method:`POST`,url:`https://sandbox.example.dev/api/login`,headers:{"Content-Type":`application/json`,"X-Client":`web-checkout`},body:{email:`qa.user@example.dev`,workspace:`retail-eu`}},null,2)),z(`api-login-res`,`payments-api/01_Authentication/Login/response.json`,JSON.stringify({status:200,statusText:`OK`,durationMs:94,headers:{"content-type":`application/json`,"x-request-id":`req_81f2a`},body:{sessionId:`sess_9402`,expiresIn:3600,scopes:[`payments:write`,`orders:read`]}},null,2)),z(`api-pay-req`,`payments-api/02_Payments/Create payment/request.json`,JSON.stringify({method:`POST`,url:`https://sandbox.example.dev/api/payments`,headers:{Authorization:`Bearer ***`,"Idempotency-Key":`idem_500_usd`},body:{orderId:`ord_10482`,amount:500,currency:`USD`,capture:!0}},null,2)),z(`api-pay-res`,`payments-api/02_Payments/Create payment/response.json`,JSON.stringify({status:200,statusText:`OK`,durationMs:142,headers:{"content-type":`application/json`,"x-trace-id":`tr_72c91`},body:{paymentId:`pay_7190a`,status:`paid`,amount:500,receiptNumber:`RCPT-2026-104`}},null,2)),z(`api-network`,`payments-api/02_Payments/Create payment/network.har`,JSON.stringify({log:{version:`1.2`,creator:{name:`xReporter sample`,version:`1.0`},entries:[{startedDateTime:`2026-12-01T10:00:00.000Z`,time:142,request:{method:`POST`,url:`https://sandbox.example.dev/api/payments`},response:{status:200,content:{mimeType:`application/json`}}}]}},null,2)),z(`api-pay-img`,`payments-api/02_Payments/Create payment/evidence.svg`,``,{kind:`image`,mime:`image/svg+xml`,isBinary:!0,size:1840,previewUrl:R(`Order #10482 Confirmed`,`Receipt RCPT-2026-104 captured after 200 OK response`,`#426e99`,`after`)})]},manual:{id:`sample-manual`,reportName:`Release 2.4 Manual QA`,summary:`Gherkin test scenarios, execution matrix CSV, and visual verification captures.`,entries:()=>[z(`man-notes`,`release-qa/01_Summary/Release Sign-off.md`,`# Release 2.4 Manual QA

Exploratory pass across checkout and refund workflows.

- **Scope**: Checkout validation, promo redemption, receipt download
- **Environment**: Staging build \`2.4.18\`
- **Attachments**: Scenarios in Gherkin, execution matrix in CSV, before/after state captures`),z(`man-feature`,`release-qa/02_Checkout/TC-104_Promo Code.feature`,`@checkout @smoke @REQ-204
Feature: Apply promo code at checkout

  Background:
    Given the user has an active cart totaling "$100.00"

  Scenario: Valid seasonal code discounts subtotal
    When the user submits code "SPRING20"
    Then the discount row shows "-$20.00"
    And the payable total updates to "$80.00"`),z(`man-checkout-proof`,`release-qa/02_Checkout/checkout-verified.svg`,``,{kind:`image`,mime:`image/svg+xml`,isBinary:!0,size:1640,previewUrl:R(`TC-104 Verified`,`Discount row -$20.00 and total $80.00 rendered`,`#426e99`,`after`)}),z(`man-csv`,`release-qa/02_Checkout/Execution Matrix.csv`,`Case ID,Title,Browser,Result,Owner,Requirement
TC-101,Guest checkout submit,Chromium 134,Passed,A. Patel,REQ-101
TC-102,Invalid card error focus,Firefox 136,Passed,A. Patel,REQ-102
TC-104,Promo code SPRING20 discount,WebKit 18,Passed,M. Chen,REQ-103
TC-108,Expired coupon inline banner,Chromium 134,Failed,M. Chen,REQ-103`),z(`man-before`,`release-qa/03_Evidence/before-discount.svg`,``,{kind:`image`,mime:`image/svg+xml`,isBinary:!0,size:1720,previewUrl:R(`Checkout — Before Promo`,`Subtotal $100.00 awaiting promo verification`,`#c28128`,`before`)}),z(`man-after`,`release-qa/03_Evidence/after-discount.svg`,``,{kind:`image`,mime:`image/svg+xml`,isBinary:!0,size:1790,previewUrl:R(`Checkout — After Promo`,`Promo SPRING20 applied · Total $80.00`,`#426e99`,`after`)})]},automation:{id:`sample-automation`,reportName:`CI Playwright Suite`,summary:`Sample Playwright JSON test run parsed into suite metrics, timings, and failure tracebacks.`,entries:()=>[z(`auto-summary`,`ci-playwright/Run Notes.md`,`# Nightly E2E Run (#842)

Generated directly from Playwright JSON reporter output paired with environment metadata.`),z(`auto-pw`,`ci-playwright/01_Test Results/playwright-report.json`,JSON.stringify({config:{rootDir:`/workspace/e2e`,workers:4},suites:[{title:`checkout.spec.ts`,specs:[{title:`completes checkout with saved card`,ok:!0,tests:[{results:[{status:`passed`,duration:1420}]}]},{title:`enforces idempotency on double submit`,ok:!0,tests:[{results:[{status:`passed`,duration:980}]}]},{title:`handles 504 gateway timeout banner`,ok:!1,tests:[{results:[{status:`failed`,duration:2150,error:{message:`Expected alert text 'Payment gateway timed out' to be visible within 5000ms`,stack:`Error: Expected alert text 'Payment gateway timed out' to be visible within 5000ms
    at checkout.spec.ts:74:19
    at checkout.spec.ts:68:5`}}]}]}]},{title:`auth.spec.ts`,specs:[{title:`rotates refresh token cleanly`,ok:!0,tests:[{results:[{status:`passed`,duration:640}]}]}]}],stats:{duration:5190,expected:3,unexpected:1,skipped:0,flaky:0}},null,2)),z(`auto-env`,`ci-playwright/02_Config/environment.yaml`,`runner: ubuntu-24.04
browser: chromium-134
baseUrl: https://staging.example.dev
retries: 1
workers: 4`)]},incident:{id:`sample-incident`,reportName:`INC-419 Checkout 502`,summary:`Timeline notes, upstream gateway log, failing request/response pair, and config diff.`,entries:()=>[z(`inc-postmortem`,`INC-419/Postmortem.md`,`# INC-419 — Checkout Gateway 502

- **Detected**: 14:12 UTC via synthetic probe
- **Root Cause**: Connection pool timeout exceeded upstream idle keepalive (4s vs 5s)
- **Mitigation**: Reverted \`pool_timeout_ms\` to \`3500\`; 0 errors after deploy`),z(`inc-log`,`INC-419/01_Logs/gateway-edge.log`,`2026-12-07T14:12:03.112Z WARN  upstream_pool idle socket closed unexpectedly peer=10.4.18.92:8443
2026-12-07T14:12:03.114Z ERROR POST /api/payments -> 502 Bad Gateway trace=tr_9918c duration=12ms
2026-12-07T14:14:21.402Z INFO  config reloaded keepalive_ms=3500 health=ok`),z(`inc-req`,`INC-419/02_Failing Call/request.json`,JSON.stringify({method:`POST`,url:`https://edge.example.dev/api/payments`,body:{orderId:`ord_9910`}},null,2)),z(`inc-res`,`INC-419/02_Failing Call/response.json`,JSON.stringify({status:502,statusText:`Bad Gateway`,durationMs:12,body:{error:`upstream_reset`,traceId:`tr_9918c`}},null,2))]},universal:{id:`sample-universal`,reportName:`Weekly Delivery Bundle`,summary:`Release notes, API evidence and tabular metrics in one report.`,entries:()=>[z(`uni-md`,`delivery-bundle/Summary.md`,`# Weekly Delivery Bundle

Any arbitrary folder hierarchy maps directly to navigable sections while keeping original files intact.`),z(`uni-csv`,`delivery-bundle/01_Metrics/Latency Benchmarks.csv`,`Service,p50 (ms),p95 (ms),p99 (ms),Error Rate
auth-service,18,41,72,0.02%
payments-api,64,142,218,0.04%
search-index,12,29,48,0.00%`),z(`uni-req`,`delivery-bundle/02_Smoke Check/request.json`,JSON.stringify({method:`GET`,url:`https://api.example.dev/health`},null,2)),z(`uni-log`,`delivery-bundle/03_Operations/worker.log`,`09:10:17 INFO Deployment completed
09:10:24 INFO Health check returned 200`),z(`uni-yaml`,`delivery-bundle/04_Configuration/worker.yaml`,`environment: staging
worker:
  concurrency: 4
  tracing: true`),z(`uni-screenshot`,`delivery-bundle/05_Evidence/checkout.svg`,``,{kind:`image`,mime:`image/svg+xml`,isBinary:!0,previewUrl:R(`Checkout receipt`,`Sample confirmation`,`#426e99`,`after`)}),z(`uni-res`,`delivery-bundle/02_Smoke Check/response.json`,JSON.stringify({status:200,durationMs:21,body:{ok:!0,region:`eu-west-1`}},null,2))]},data:{id:`sample-data`,reportName:`CSV & Benchmark Data`,summary:`Multi-file CSV & TSV datasets rendered as filterable, editable structured tables.`,entries:()=>[z(`data-md`,`benchmarks/Methodology.md`,`# Q4 Export & Parser Benchmarks

Measured local browser parsing throughput on mixed QA artifacts.`),z(`data-csv`,`benchmarks/01_Throughput/Parser Results.csv`,`Format,Fixture Size,Parse Time (ms),Memory Delta,Status
Playwright JSON,480 KB,14,1.2 MB,Verified
JUnit XML,310 KB,11,0.9 MB,Verified
HAR Archive,1.8 MB,42,3.4 MB,Verified
Multi-sheet XLSX,620 KB,38,2.1 MB,Verified`),z(`data-tsv`,`benchmarks/02_Regions/Regional Latency.tsv`,`Region	Median (ms)	p95 (ms)	Availability
eu-west-1	42	108	99.98%
us-east-1	37	94	99.99%
ap-south-1	56	134	99.95%`)]},docs:{id:`sample-docs`,reportName:`Platform RFC-014`,summary:`Nested architecture notes, YAML config, and schema contracts arranged into readable chapters.`,entries:()=>[z(`doc-rfc`,`rfc-014/01_Architecture/Overview.md`,`# RFC-014: Local-First Evidence Storage

## Decision
Persist full file blobs verbatim in IndexedDB while separating user edits into \`editedText\`.

## Guarantees
1. Originals remain immutable.
2. Self-contained HTML exports embed \`xReporter-data\` for offline viewing and re-import.`),z(`doc-yaml`,`rfc-014/02_Configuration/retention-policy.yaml`,`storage:
  engine: indexeddb
  preserveOriginalBlob: true
  inlinePreviewLimitBytes: 3145728
  htmlReportScanLimitBytes: 33554432`)]},visual:{id:`sample-visual`,reportName:`UI Visual Review`,summary:`Paired before/after screenshots automatically rendered with interactive slider comparison.`,entries:()=>[z(`vis-notes`,`visual-review/Notes.md`,"# Checkout Header Contrast Review\n\nPaired `before.svg` and `after.svg` files automatically generate interactive visual diffs."),z(`vis-before`,`visual-review/01_Header States/before.svg`,``,{kind:`image`,mime:`image/svg+xml`,isBinary:!0,size:1680,previewUrl:R(`Checkout Header — Before`,`Draft badge using low-contrast amber tint`,`#c28128`,`before`)}),z(`vis-after`,`visual-review/01_Header States/after.svg`,``,{kind:`image`,mime:`image/svg+xml`,isBinary:!0,size:1740,previewUrl:R(`Checkout Header — After`,`Confirmed state aligned to semantic token scale`,`#426e99`,`after`)})]}};function He(e){let t=e===`playwright-run`,n=t?`Playwright`:`JUnit`,r=t?`playwright-results.json`:`junit-results.xml`;return{id:`sample-${e}`,reportName:`Recorded browser run · ${n}`,recorded:!0,entries:()=>Object.entries(Be).filter(([e])=>!/^(playwright-results\.json|junit-results\.xml)$/.test(e)||e===r).map(([e,t],n)=>z(`recorded-${n}`,`browser-run/${e}`,t))}}function B(e){if(e===`playwright-run`||e===`junit`)return He(e);let t=Ae[e];if(!t)return Ve[e]||Ve.api;let{name:n,file:r,data:i}=t;return{id:`sample-${e}`,reportName:n,entries:()=>[...e===`cucumber`?[z(`refund-source`,`ci-cucumber/features/refunds.feature`,`@smoke @refunds
Feature: Refund eligibility
  Background:
    Given an order has settled

  Scenario: Refund a settled order
    When the customer requests a refund
    Then the refund is approved
    And the amount is "$89.00"`)]:[],z(`${e}-run`,`ci-${e}/01_Results/${r}`,typeof i==`string`?i:JSON.stringify(i,null,2))]}}var Ue=new Map,We=1765e9;function Ge(e,t){let n=0,r=e=>{let i=e.id===`root`?`root`:`${t}_${++n}`,a=Array.isArray(e.children)?e.children.map(r):void 0;return a?{...e,id:i,children:a}:{...e,id:i}};return r(e)}function Ke(e=`api`,t={}){let n=B(e);return{files:n.entries().map(e=>{let n=t[e.id]??e.text??``;!n&&e.previewUrl?.startsWith(`data:image/svg+xml;charset=utf-8,`)&&(n=decodeURIComponent(e.previewUrl.slice(33)));let r=new File([n],e.name,{type:e.mime||`text/plain`});return Object.defineProperty(r,"relativePath",{value:e.path}),r}),name:n.reportName}}function qe(e=`api`){if(Ue.has(e))return Ue.get(e);let t=B(e),n=t.entries().map(e=>({...e,ext:(e.name.match(/\.([a-z0-9]+)$/i)||[])[1]?.toLowerCase()||``})),{root:r,stats:i}=j(n),a=Ge(r,`sample_${e}`),o={id:t.id,schemaVersion:1,name:t.reportName,summary:t.summary,recorded:!!t.recorded,templateId:e,created_date:We,updated_date:We,root:a,files:n,stats:i,pinned:!1,favorite:!1,archived:!1};return Ue.set(e,o),o}function Je(){let[e,t]=(0,I.useState)(null),[n,r]=(0,I.useState)(!1);return(0,I.useEffect)(()=>{let e=e=>{e.preventDefault(),t(e)},n=()=>t(null),i=!0;return navigator.serviceWorker?.ready.then(()=>{i&&r(!0)}),window.addEventListener(`beforeinstallprompt`,e),window.addEventListener(`appinstalled`,n),()=>{i=!1,window.removeEventListener(`beforeinstallprompt`,e),window.removeEventListener(`appinstalled`,n)}},[]),e?(0,L.jsx)(T,{variant:`subtle`,size:`md`,icon:`download`,onClick:async()=>{await e.prompt();let{outcome:n}=await e.userChoice;n===`accepted`&&t(null)},disabled:!n,"aria-label":n?`Install xReporter for offline use`:`Preparing offline files`,title:n?`Install xReporter for offline use`:`Preparing offline files`,children:(0,L.jsx)(`span`,{className:`hidden sm:inline`,children:n?`Install offline app`:`Preparing offline files`})}):null}function Ye({icon:e,label:t,count:n,active:r,onClick:i,trailing:a=void 0}){return(0,L.jsxs)(`div`,{"data-current":r,className:y(`group flex items-center gap-1 rounded-lg pr-1 transition-colors`,r?`text-foreground`:`text-muted-foreground hover:bg-hover hover:text-foreground`),children:[(0,L.jsxs)(`button`,{type:`button`,"data-rail-item":``,onClick:i,className:`flex min-w-0 flex-1 items-center gap-2 px-2 py-1.5 text-left text-[12.5px]`,children:[(0,L.jsx)(C,{name:e,size:14,className:y(`shrink-0`,r?`text-foreground`:`text-subtle`)}),(0,L.jsx)(`span`,{className:y(`truncate`,r&&`font-medium`),children:t})]}),a,(0,L.jsx)(`span`,{className:`shrink-0 pr-1 text-[11px] tabular text-subtle`,children:n})]})}function Xe({onHide:e=void 0,folders:t=[],counts:n={all:0,none:0},active:r,onSelect:i,onCreate:a,onRename:o=void 0,onDelete:s=void 0,onBulkDelete:c=void 0,variant:u=`rail`}){let d=t.length&&c?(0,L.jsx)(v,{icon:`delete`,size:14,label:`Delete folders`,onClick:c}):null;if(u===`chips`){let e=[{id:`all`,label:`All reports`,count:n.all||0},{id:Ne,label:`Unfiled`,count:n.none||0},...t.map(e=>({id:e.id,label:e.name,count:n[e.id]||0}))];return(0,L.jsxs)(`div`,{className:`flex items-center gap-1.5 overflow-x-auto pb-1 md:hidden`,children:[d,e.map(e=>(0,L.jsxs)(`button`,{type:`button`,onClick:()=>i(e.id),className:y(`flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1 text-[12px] transition-colors`,r===e.id?`bg-accent font-medium text-foreground`:`bg-muted/60 text-muted-foreground`),children:[e.label,(0,L.jsx)(`span`,{className:`text-[10.5px] tabular text-subtle`,children:e.count})]},e.id)),(0,L.jsx)(`button`,{type:`button`,onClick:a,"aria-label":`New folder`,className:`grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-muted/60 text-subtle`,children:(0,L.jsx)(C,{name:`add`,size:14})})]})}return(0,L.jsxs)(de,{active:r,className:`reports-folder-rail`,children:[(0,L.jsxs)(`div`,{className:`flex items-center justify-between px-2 pb-1`,children:[(0,L.jsx)(`span`,{className:`text-[10.5px] font-medium uppercase tracking-[0.08em] text-subtle`,children:`Folders`}),(0,L.jsxs)(`div`,{className:`ml-auto flex`,children:[d,(0,L.jsx)(v,{icon:`add`,label:`New folder`,size:14,onClick:a}),(0,L.jsx)(v,{icon:`outline`,label:`Hide folders (Ctrl+B)`,size:14,onClick:e})]})]}),(0,L.jsxs)(`div`,{className:`space-y-0.5`,children:[(0,L.jsx)(Ye,{icon:`library`,label:`All reports`,count:n.all||0,active:r===`all`,onClick:()=>i(`all`)}),(0,L.jsx)(Ye,{icon:`folderOpen`,label:`Unfiled`,count:n.none||0,active:r===Ne,onClick:()=>i(Ne)})]}),t.length?(0,L.jsx)(`div`,{className:`mt-3 space-y-0.5`,children:t.map(e=>(0,L.jsx)(Ye,{icon:`folder`,label:e.name,count:n[e.id]||0,active:r===e.id,onClick:()=>i(e.id),trailing:(0,L.jsxs)(l,{trigger:(0,L.jsx)(v,{icon:`more`,label:`Actions for ${e.name}`,size:13,className:`h-6 w-6`}),children:[(0,L.jsx)(w,{icon:`edit`,onClick:()=>o?.(e),children:`Rename folder`}),(0,L.jsx)(h,{}),(0,L.jsx)(w,{icon:`delete`,danger:!0,onClick:()=>s(e),children:`Delete folder`})]})},e.id))}):(0,L.jsxs)(`p`,{className:`reports-folder-hint mt-3 flex items-start gap-2 px-2 text-[11.5px] leading-relaxed text-subtle`,children:[(0,L.jsx)(C,{name:`info`,size:14,className:`shrink-0`}),(0,L.jsx)(`span`,{children:`Group reports into folders to keep a workspace tidy.`})]})]})}function Ze({report:e,onOpen:t,onPin:n,actions:r=[],folderName:i=null,now:a=void 0}){let o=e.stats||{},s=o.files||0,c=o.folders||0;return(0,L.jsxs)(`div`,{"data-report-row":``,role:`button`,tabIndex:0,onClick:()=>t?.(e),onKeyDown:n=>{if(n.target===n.currentTarget){if([`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(n.key)){n.preventDefault();let e=Array.from(document.querySelectorAll(`[data-report-row]`)),t=e.indexOf(n.currentTarget);e[n.key===`Home`?0:n.key===`End`?e.length-1:t+(n.key===`ArrowUp`?-1:1)]?.focus()}else(n.key===`Enter`||n.key===` `)&&(n.preventDefault(),t?.(e))}},className:`reports-table-columns group cursor-pointer px-4 py-2 transition-colors first:rounded-t-2xl last:rounded-b-2xl hover:bg-hover/60 focus-visible:bg-hover/60 focus-visible:outline-none`,children:[(0,L.jsxs)(`div`,{className:`reports-row-name flex min-w-0 items-center gap-3`,children:[(0,L.jsx)(`div`,{className:`grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-muted text-muted-foreground`,children:(0,L.jsx)(C,{name:e.archived?`archiveBox`:`document`,size:16})}),(0,L.jsx)(`div`,{className:`min-w-0 flex-1`,children:(0,L.jsxs)(`div`,{className:`flex items-center gap-1.5`,children:[(0,L.jsx)(`span`,{className:`truncate text-[13.5px] font-medium text-foreground`,children:e.name}),e.pinned?(0,L.jsx)(C,{name:`pin`,size:12,className:`shrink-0 text-subtle`}):null]})})]}),(0,L.jsxs)(`div`,{className:`reports-row-details flex items-center gap-1.5 truncate text-[12px] tabular text-subtle`,children:[i?(0,L.jsxs)(`span`,{className:`flex min-w-0 items-center gap-1`,children:[(0,L.jsx)(C,{name:`folder`,size:11}),(0,L.jsx)(`span`,{className:`truncate`,children:i}),(0,L.jsx)(`span`,{className:`text-subtle`,children:`·`})]}):null,(0,L.jsxs)(`span`,{className:`truncate`,children:[O(s,`file`),` · `,O(c,`folder`),` · `,_e(o.size||0)]})]}),(0,L.jsx)(`span`,{className:`reports-row-updated shrink-0 text-[12px] tabular text-subtle`,children:ve(e.updated_date,a)}),(0,L.jsxs)(`div`,{className:`reports-row-actions flex shrink-0 items-center gap-0.5`,children:[(0,L.jsx)(v,{icon:`pin`,label:e.pinned?`Unpin report`:`Pin report`,size:14,active:e.pinned,onClick:t=>{t.stopPropagation(),n?.(e)}}),(0,L.jsx)(l,{trigger:(0,L.jsx)(v,{icon:`more`,label:`Report actions`,size:15}),children:r.map((e,t)=>e===`-`?(0,L.jsx)(h,{},`sep-${t}`):(0,L.jsx)(w,{icon:e.icon,danger:e.danger,onClick:e.onClick,children:e.label},e.label))}),(0,L.jsx)(ce,{local:!0,path:`/report/`+encodeURIComponent(e.id)+`/`+(e.defaultView===`dashboard`?`dashboard`:`document`),label:e.name})]})]})}function Qe({onFilesSelected:e,onEntriesCollected:t=void 0,onConnectFolder:n=void 0,folderInputRef:i,showImportResults:a=!1,onNewNote:o,dragging:s=!1,onPasteClick:c,trySample:l=null,busy:u=!1,title:d=`Drop files or folders anywhere`,subtitle:f=`Files, ZIP archives and previous exports`,className:ee}){let te=(0,I.useRef)(null),p=i??te,m=(0,I.useRef)(null),h=()=>p.current?.click(),g=async()=>{if(!u){if(t&&E())try{let e=await r();if(e.status===`cancelled`)return;if(e.status===`ok`){t(e.entries,e.issues);return}}catch{}h()}},_=()=>{u||m.current?.click()},ne=(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(`input`,{ref:p,type:`file`,webkitdirectory:``,directory:``,multiple:!0,tabIndex:-1,"aria-hidden":`true`,className:`sr-only`,onChange:t=>{let n=t.target.files;n?.length&&e?.(n,{source:`folder`}),t.target.value=``}}),(0,L.jsx)(`input`,{ref:m,type:`file`,multiple:!0,tabIndex:-1,"aria-hidden":`true`,className:`sr-only`,onChange:t=>{let n=t.target.files;n?.length&&e?.(n,{source:`files`}),t.target.value=``}})]});return l?(0,L.jsxs)(`div`,{className:`launch-pick`,"data-dragging":s,role:`region`,"aria-label":`Drop files or folders`,children:[ne,(0,L.jsxs)(`div`,{children:[(0,L.jsx)(T,{icon:`folderUp`,variant:`primary`,disabled:u,onClick:g,children:`Choose folder`}),(0,L.jsx)(T,{variant:`secondary`,icon:`layers`,disabled:u,onClick:l,children:`Try a sample report`})]}),(0,L.jsxs)(`div`,{className:`pick-alt`,"aria-live":`polite`,children:[(0,L.jsx)(C,{name:`folderUp`,size:19}),s?`Release to review files`:`Drop files or folders here`,(0,L.jsx)(`span`,{children:`·`}),(0,L.jsx)(`button`,{disabled:u,onClick:_,children:`Choose files`}),(0,L.jsx)(`span`,{children:`·`}),(0,L.jsx)(`button`,{disabled:u,onClick:c,children:`Paste content`})]})]}):(0,L.jsxs)(`section`,{"aria-label":`Create a report`,className:y(`flex w-full flex-col justify-between gap-4 rounded-[var(--radius-panel)] bg-card p-4 shadow-soft transition-[background-color,box-shadow] duration-150 sm:px-6 lg:min-h-[calc(var(--size-3xl)*2)] lg:flex-row lg:items-center lg:gap-6 lg:px-8`,s&&`bg-hover text-foreground`,ee),children:[ne,(0,L.jsxs)(`div`,{className:`flex min-w-0 items-center gap-4`,children:[(0,L.jsx)(C,{name:u?`loader`:`folderUp`,size:28,strokeWidth:1.35,className:y(`shrink-0 text-muted-foreground transition-transform duration-150 motion-reduce:transition-none`,s&&`scale-105 text-foreground`,u&&`animate-spin`)}),(0,L.jsxs)(`div`,{className:`min-w-0`,children:[(0,L.jsx)(`p`,{"aria-live":`polite`,className:`text-[15.5px] font-semibold leading-snug tracking-[-0.01em] text-foreground sm:text-[18px]`,children:s?`Release to review files`:d}),(0,L.jsx)(`p`,{className:`mt-0.5 text-[12.5px] leading-snug text-muted-foreground sm:text-[13px]`,children:f})]})]}),(0,L.jsxs)(`div`,{className:`flex min-w-0 flex-wrap items-center gap-3 lg:justify-end`,children:[(0,L.jsxs)(`div`,{role:`group`,"aria-label":`Folder actions`,className:`flex min-w-0 max-w-full items-stretch gap-2`,children:[(0,L.jsx)(T,{variant:`primary`,icon:`folder`,className:`min-w-0 shrink whitespace-normal px-2 text-xs sm:px-3.5 sm:text-[13px]`,disabled:u,onClick:g,children:`Choose folder`}),(a||n)&&(0,L.jsx)(T,{variant:`primary`,icon:`link`,className:`min-w-0 shrink whitespace-normal px-2 text-xs sm:px-3.5 sm:text-[13px]`,disabled:u,onClick:a?_:()=>n(h),children:a?`Import results`:`Connect automation folder`})]}),(0,L.jsxs)(`div`,{role:`group`,"aria-label":`Report utilities`,className:`inline-flex shrink-0 items-center rounded-[var(--radius-ctrl)] bg-muted/70`,children:[(0,L.jsx)(v,{icon:`upload`,density:`md`,label:`Choose files`,disabled:u,onClick:_}),c&&(0,L.jsx)(v,{icon:`paste`,density:`md`,label:`Paste content`,disabled:u,onClick:c}),o&&(0,L.jsx)(v,{icon:`edit`,density:`md`,label:`New note`,disabled:u,onClick:o})]})]})]})}var V=e=>e?.editedText??e?.text??``;function H(e){try{return JSON.parse(V(e))}catch{return null}}var U=e=>Number.isFinite(e)?Number(e.toFixed(2)):`—`,W=(e,t)=>t?Math.round(e/t*100)+`%`:`—`;function G({headers:e,rows:t,action:n=void 0}){return(0,L.jsx)(`div`,{className:`dash-scroll`,children:(0,L.jsxs)(`table`,{children:[(0,L.jsx)(`thead`,{children:(0,L.jsx)(`tr`,{children:e.map(e=>(0,L.jsx)(`th`,{children:e},e))})}),(0,L.jsx)(`tbody`,{children:t.map((e,t)=>(0,L.jsx)(`tr`,{children:e.map((e,r)=>(0,L.jsx)(`td`,{children:!r&&n?(0,L.jsxs)(`button`,{onClick:()=>n(t),children:[e,` ↗`]}):e},r))},t))})]})})}function K({parts:e}){let t=e.reduce((e,t)=>e+t[1],0);return(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(`div`,{className:`dash-stack`,children:e.map(([e,n,r])=>n>0?(0,L.jsx)(`i`,{style:{width:W(n,t),background:`hsl(var(--`+r+`))`}},e):null)}),(0,L.jsx)(`div`,{className:`dash-key`,children:e.map(([e,t,n])=>(0,L.jsxs)(`span`,{children:[(0,L.jsx)(`i`,{style:{background:`hsl(var(--`+n+`))`}}),t,` `,e]},e))})]})}function $e(e,t){let n=new Map;for(let r of e){let e=r[t]||`Unassigned`;n.set(e,[...n.get(e)||[],r])}return[...n.entries()]}function et({pair:e,open:t}){let[n,r]=(0,I.useState)(`Comparing…`);return(0,I.useEffect)(()=>{let t=!0;if(e.length!==2)r(`Missing image`);else return Promise.all(e.map(async e=>{let t=new Image;return t.src=e.previewUrl,await t.decode(),t})).then(([e,n])=>{if(!t)return;if(e.width!==n.width||e.height!==n.height)return r(`Dimensions changed`);let i=document.createElement(`canvas`);i.width=e.width,i.height=e.height;let a=i.getContext(`2d`,{willReadFrequently:!0}),o=t=>(a.clearRect(0,0,e.width,e.height),a.drawImage(t,0,0),a.getImageData(0,0,e.width,e.height).data),s=o(e),c=o(n),l=0;for(let e=0;e<s.length;e+=4)(s[e]!==c[e]||s[e+1]!==c[e+1]||s[e+2]!==c[e+2]||s[e+3]!==c[e+3])&&l++;r(l?l.toLocaleString()+` pixels changed · `+U(l*400/s.length)+`%`:`Identical`)}).catch(()=>{t&&r(`Comparison unavailable`)}),()=>{t=!1}},[e[0]?.previewUrl,e[1]?.previewUrl]),(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(`div`,{className:`dash-pair`,children:e.map(e=>(0,L.jsxs)(`button`,{onClick:()=>t(e),children:[(0,L.jsx)(`img`,{src:e.previewUrl,alt:e.name}),e.name]},e.id))}),(0,L.jsx)(`strong`,{children:n})]})}function q({cat:e,files:t,open:n,inspect:r}){let i=[],a=null,o=``,s=[],c=t.filter(e=>[`csv`,`tsv`].includes(e.kind)).map(e=>({...fe(V(e),e.kind===`tsv`?`	`:`,`),f:e})),l=Object.entries(t.reduce((e,t)=>(e[t.kind]=(e[t.kind]||0)+1,e),{})).map(([e,t])=>e.toUpperCase()+` `+t).join(` · `),u=(e,t)=>s.push([e,()=>n(t)]);if(e===`Manual QA`){let{f:e,headers:t,rows:n}=c[0],r=e=>t.indexOf(e),s=e=>String(e[r(`Result`)]||``).toLowerCase(),l=[[`Passed`,0,`success`],[`Failed`,0,`destructive`],[`Blocked`,0,`warning`],[`Not run`,0,`subtle`]];for(let t of n){let n=l.findIndex(e=>String(e[0]).toLowerCase()===s(t)),i=n>=0?l[n]:l[3];i[1]++,n!==0&&u(t[0]+` · `+t[1]+` · `+(t[r(`Result`)]||`Not run`),e)}i=l;let d=n.filter(e=>e[r(`Requirement`)]).length;o=`Execution results`,a=(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(K,{parts:l}),(0,L.jsxs)(`p`,{children:[d,` of `,n.length,` cases linked to requirements ·`,` `,new Set(n.map(e=>e[r(`Requirement`)]).filter(Boolean)).size,` `,`distinct requirements`]}),[`Browser`,`Owner`].map(e=>(0,L.jsx)(G,{headers:[e,`Passed`,`Failed`,`Blocked`,`Not run`],rows:$e(n,r(e)).map(([e,t])=>[e,...l.map(([e])=>t.filter(t=>s(t)===String(e).toLowerCase()).length)])},e))]})}else if(e===`Automation`){let e=t.find(e=>e.tests)?.tests?.cases||[],n=t=>e.filter(e=>e.status===t).length,c=n(`passed`),l=n(`failed`),u=c+l,d=e.filter(e=>e.status!==`skipped`&&Number.isFinite(e.duration)).sort((e,t)=>t.duration-e.duration).slice(0,5);i=[[`Pass rate`,W(c,u),`success`,c+` / `+u+` executed`],[`Failed`,l,`destructive`],[`Flaky`,e.filter(e=>e.flaky).length,`warning`],[`Skipped`,n(`skipped`)]],o=`Run outcomes`;let f=e.filter(e=>e.status===`failed`);for(let t of e.filter(e=>e.status===`failed`||e.flaky)){let n=t.message?f.filter(e=>e.message===t.message).length:0;s.push([t.name+` · `+(t.message?.split(`
`)[0]||t.status)+(n>1?` · repeated `+n+` times`:``),()=>r(e.indexOf(t))])}a=(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(K,{parts:[[`Passed`,c,`success`],[`Failed`,l,`destructive`],[`Skipped`,n(`skipped`),`subtle`],[`Other`,e.length-u-n(`skipped`),`muted`]]}),(0,L.jsx)(`h3`,{children:`Slowest tests`}),d.map((t,n)=>(0,L.jsxs)(`button`,{className:`dash-time`,onClick:()=>r(e.indexOf(t)),children:[(0,L.jsx)(`span`,{children:t.name}),(0,L.jsx)(`b`,{style:{width:W(t.duration,d[0].duration)}}),(0,L.jsxs)(`span`,{children:[U(t.duration*1e3),` ms`]})]},n))]})}else if(e===`API`){let e=t.filter(e=>e.name===`response.json`).map(e=>({f:e,req:H(t.find(t=>t.path===e.path.replace(/response\.json$/,`request.json`))),res:H(e)})),r=e=>!e.req?.url||!e.res?.status||e.res.status>=400,s=e.map(e=>e.res?.durationMs).filter(Number.isFinite);i=[[`Calls`,e.length],[`Failed or incomplete`,e.filter(r).length,`destructive`],[`Mean latency`,s.length?U(s.reduce((e,t)=>e+t,0)/s.length)+` ms`:`—`],[`Slowest`,s.length?Math.max(...s)+` ms`:`—`]],o=`Endpoint latency`,a=(0,L.jsxs)(L.Fragment,{children:[e.map(({req:e,res:t,f:r})=>(0,L.jsxs)(`button`,{className:`dash-time`,onClick:()=>n(r),children:[(0,L.jsxs)(`span`,{children:[e?.method,` `,e?.url?.replace(/^https?:\/\/[^/]+/,``)||`Missing request`,` `,`· `,t?.status||`Invalid response`]}),(0,L.jsx)(`b`,{style:{width:W(t?.durationMs||0,Math.max(1,...s))}}),(0,L.jsxs)(`span`,{children:[t?.durationMs??`—`,` ms`]})]},r.id)),(0,L.jsx)(`p`,{children:`Request and response pairs only. HAR entries are listed as supporting evidence.`})]}),e.filter(r).forEach(e=>u((e.req?.url||e.f.path)+` · `+(e.res?.status||`Check response`),e.f))}else if(e===`Data & CSV`){let e=[];c.forEach(({f:t,headers:n,rows:r})=>{r.forEach((e,r)=>{(e.length!==n.length||e.some(e=>!String(e).trim()))&&u(t.name+` · row `+(r+2)+` has missing or extra fields`,t)}),n.forEach((n,i)=>{let a=r.map(e=>String(e[i]??``).trim()).filter(Boolean),o=a.map(Number).filter(Number.isFinite).sort((e,t)=>e-t);o.length&&(o.length!==a.length&&u(t.name+` · `+n+` contains mixed types`,t),e.push([n,U(o[0]),U(o.reduce((e,t)=>e+t,0)/o.length),U(o[Math.ceil(.95*o.length)-1]),t]))})}),i=[[`Tables`,c.length],[`Rows`,c.reduce((e,t)=>e+t.rows.length,0)],[`Columns`,c.reduce((e,t)=>e+t.headers.length,0)],[`Issues`,s.length]],o=`Numeric columns`,a=(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(G,{headers:[`Column`,`Min`,`Mean`,`P95`],rows:e.map(e=>e.slice(0,4)),action:t=>n(e[t][4])}),(0,L.jsx)(`p`,{children:`Nearest-rank p95 of numeric cells. Select a column to open its table.`})]})}else if(e===`Visual QA`){let e=[`vis-before`,`vis-after`].map(e=>t.find(t=>t.id===e)).filter(Boolean);i=[[`Image pairs`,+(e.length===2)],[`Captures`,e.length],[`Review`,`Manual`]],o=`Header comparison`,a=(0,L.jsx)(et,{pair:e,open:n}),e.length&&u(`Inspect the contrast change with the divider`,e[0])}else if(e===`Incident`){let e=t.find(e=>e.kind===`log`),n=t.find(e=>e.kind===`md`),r=t.find(e=>e.name===`response.json`),s=e=>V(n).split(`
`).find(t=>t.includes(`**`+e+`**`))?.split(`**: `)[1],c=V(e).split(`
`).filter(Boolean);o=`Incident timeline · UTC`,i=[[`Severity`,s(`Severity`)||`Unspecified`],[`HTTP status`,H(r)?.status||`—`],[`Log events`,c.length]],a=(0,L.jsxs)(L.Fragment,{children:[(0,L.jsxs)(`p`,{children:[(0,L.jsx)(`strong`,{children:`Root cause`}),` · `,s(`Root Cause`)||`Not recorded`]}),(0,L.jsx)(`ol`,{children:c.map((e,t)=>(0,L.jsxs)(`li`,{children:[e.slice(11,19),` · `,e.slice(25)]},t))}),(0,L.jsxs)(`p`,{children:[(0,L.jsx)(`strong`,{children:`Mitigation`}),` · `,s(`Mitigation`)||`Not recorded`]})]}),u(`Inspect the failed response`,r),u(`View gateway logs`,e)}else{let r=t.filter(e=>e.kind===`md`),s=r.flatMap(e=>V(e).split(`
`).filter(e=>e.startsWith(`#`)));i=[[`Documents`,r.length],[`Headings`,s.length],[`Supporting files`,t.length-r.length]],o=e===`All files`?`Evidence index`:`Document outline`,a=(0,L.jsx)(L.Fragment,{children:t.map(e=>(0,L.jsxs)(`button`,{className:`dash-link`,onClick:()=>n(e),children:[e.name,` `,(0,L.jsx)(C,{name:`arrowRight`,size:14})]},e.id))}),t.filter(e=>/ERROR|TODO|FIXME/.test(V(e))).forEach(e=>u(e.name+` · Review flagged lines`,e))}return(0,L.jsxs)(`section`,{className:`template-dash`,children:[(0,L.jsx)(`div`,{className:`dash-cards`,children:i.map(([e,t,n,r])=>(0,L.jsxs)(`div`,{children:[(0,L.jsx)(`span`,{children:e}),(0,L.jsx)(`strong`,{style:{color:n?`hsl(var(--`+n+`))`:void 0},children:t}),r&&(0,L.jsx)(`small`,{children:r})]},e))}),(0,L.jsxs)(`div`,{className:`dash-body`,children:[(0,L.jsxs)(`article`,{children:[(0,L.jsx)(`h3`,{children:o}),a]}),(0,L.jsxs)(`aside`,{children:[(0,L.jsxs)(`article`,{children:[(0,L.jsx)(`h3`,{children:`Needs attention`}),s.length?s.map(([e,t],n)=>(0,L.jsxs)(`button`,{className:`dash-link`,onClick:t,children:[e,(0,L.jsx)(C,{name:`arrowRight`,size:14})]},n)):(0,L.jsx)(`p`,{children:`No issues detected in this sample.`})]}),(0,L.jsxs)(`article`,{children:[(0,L.jsx)(`h3`,{children:`Contents`}),(0,L.jsx)(`p`,{children:l})]})]})]})]})}var tt=[`All files`,`API`,`Manual QA`,`Automation`,`Incident`,`Data & CSV`,`Docs & Specs`,`Visual QA`],nt=[`Playwright`,`Cypress`,`Selenium`,`JUnit`,`TestNG`,`Cucumber`,`CTRF`,`Jest`];function rt({kind:e=``,rail:t,toggleRail:n,onOpenFullExample:r,openingExample:i}){let o=a(),s=se(),c=new URLSearchParams(o.searchStr),l=[...je,...F,...P].find(e=>e.id===c.get(`template`)),u=l&&P.some(e=>e.id===l.id),[f,ee]=(0,I.useState)(l?u?`Automation`:l.label:e===`Docs`?`Docs & Specs`:`Automation`),[p,m]=(0,I.useState)(u?l.label:`Playwright`),[h,g]=(0,I.useState)(u?c.get(`mode`)===`Dashboard`?`Dashboard`:c.get(`mode`)===`Source`?`Source`:`Tests`:l?[`Source`,`Dashboard`].includes(c.get(`mode`))?c.get(`mode`):`Document`:e===`Docs`?`Document`:`Tests`),[v,y]=(0,I.useState)(Math.max(0,Number(c.get(`file`))||0)),[ne,b]=(0,I.useState)(48);(0,I.useEffect)(()=>{if(l||e)return;let t=localStorage.getItem(`xr:template-framework`);P.some(e=>e.label===t)&&m(t)},[]);let x=f===`Automation`,S=x?p:f,re={"All files":`Import files`,API:`API evidence`,Selenium:`Selenium`,JUnit:`JUnit`}[S]||S,ie=(e,t,n)=>(0,L.jsx)(_,{variant:`segmented`,ariaLabel:e.join(` / `),options:e.map(e=>({label:e,value:e})),value:t,onChange:n});function ae(e,t=p){let n=(e===`Automation`?P:[...je,...F]).find(n=>n.label===(e===`Automation`?t:e))?.id;s({href:`/?template=`+encodeURIComponent(n)+`#examples`,replace:!0,resetScroll:!1,hashScrollIntoView:!1}),ee(e),m(t),e===`Automation`&&localStorage.setItem(`xr:template-framework`,t),y(0),g(e===`Automation`?`Tests`:`Document`)}let C=(x?P:[...je,...F]).find(e=>e.label===S),w=qe(C.id),[E,oe]=(0,I.useState)({}),ue=E[C.id]||{},D=[...w.files].sort((e,t)=>Number(!!t.tests)-Number(!!e.tests)||Number([`csv`,`tsv`,`xlsx`].includes(t.kind))-Number([`csv`,`tsv`,`xlsx`].includes(e.kind))),O=D[v]||D[0],k={...O,editedText:ue[O.id]??null},A=f===`Manual QA`&&k.kind===`csv`?fe(k.editedText??k.text??``):null,pe=A?.headers.indexOf(`Result`)??-1,me=`/?`+new URLSearchParams({template:C.id,mode:h,file:String(v)}).toString()+`#examples`,he=e=>{let t={...ue};e===null?delete t[k.id]:t[k.id]=e,oe({...E,[C.id]:t})};return(0,L.jsxs)(L.Fragment,{children:[(0,L.jsxs)(`section`,{"data-auto":x,className:`template-stage`,"aria-label":`Template preview`,children:[(0,L.jsxs)(`div`,{className:`mb-3 flex flex-wrap items-center justify-between gap-2`,children:[(0,L.jsx)(`p`,{children:{"Manual QA":`Change a result, then open Dashboard to review the totals.`,API:`Open a request and compare its JSON with the response.`,Automation:`Filter by result, then open a test to inspect its steps and evidence.`,Incident:`Follow the incident from detection through mitigation.`,"Data & CSV":`Edit a cell, then switch to Source to check the CSV.`,"Docs & Specs":`Switch between the rendered document and its source.`,"Visual QA":`Drag the divider to compare the two screenshots.`}[f]||`Select a file in the outline to preview its contents.`}),(0,L.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,L.jsx)(`small`,{children:`Sample data`}),(0,L.jsx)(ce,{path:`/#examples`,label:`templates`})]})]}),e!==`Automation`&&ie(tt.filter(t=>!e||t!==`Automation`),f,e=>ae(e)),(0,L.jsxs)(`div`,{className:`template-bar`,children:[x&&(0,L.jsx)(te,{ariaLabel:`Automation framework`,value:p,options:nt,onChange:e=>ae(f,e)}),ie([x?`Tests`:`Document`,`Dashboard`,`Source`],h,g),(0,L.jsxs)(d,{className:`template-guide`,href:`/docs?page=`+encodeURIComponent(Me(re)),children:[S,` guide →`]}),(0,L.jsx)(ce,{path:me,label:S+` template`})]}),(0,L.jsx)(`div`,{className:`preview-body`,children:x&&h===`Tests`?(0,L.jsx)(M,{templatePath:me,sidebar:t,onToggleSidebar:n,tests:k.tests,title:k.name,sourcePath:k.path,doc:w},p):h===`Dashboard`?(0,L.jsx)(q,{cat:f,files:D.map(e=>({...e,editedText:ue[e.id]})),open:e=>{y(D.findIndex(t=>t.id===e.id)),g(`Document`)},inspect:e=>{y(0),g(`Tests`),s({href:`/?`+new URLSearchParams({template:C.id,mode:`Tests`,test:String(e),result:D[0].path})+`#examples`})}}):(0,L.jsxs)(`div`,{className:`xr-template-reader`,children:[!t&&(0,L.jsx)(`div`,{className:`rail-heading`,children:(0,L.jsx)(le,{open:!1,toggle:n})}),t&&(0,L.jsxs)(de,{active:k.id,children:[(0,L.jsxs)(`div`,{className:`rail-heading`,children:[(0,L.jsxs)(`span`,{children:[`Outline · `,D.length]}),(0,L.jsx)(le,{open:!0,toggle:n})]}),D.map((e,t)=>(0,L.jsx)(T,{"data-current":e.id===k.id,"data-rail-item":``,variant:`ghost`,icon:e.table?`table`:`document`,onClick:()=>{y(t),f===`Visual QA`&&b(e.id===`vis-before`?100:0)},title:e.path,children:e.name},e.id))]}),(0,L.jsxs)(`section`,{className:`xr-template-content`,children:[pe>=0&&h===`Document`&&(0,L.jsx)(`div`,{className:`mb-3 flex gap-4 text-sm`,children:[`Passed`,`Failed`,`Skipped`].map(e=>(0,L.jsxs)(`span`,{className:e===`Passed`?`text-success`:e===`Failed`?`text-destructive`:`text-muted-foreground`,children:[A.rows.filter(t=>t[pe]===e).length,` `,e.toLowerCase()]},e))}),f===`Incident`&&h===`Document`&&(0,L.jsxs)(`ol`,{className:`mb-5 space-y-2 rounded-xl bg-card p-4 text-sm`,children:[(0,L.jsx)(`li`,{children:`14:12 UTC · Synthetic probe detected checkout errors`}),(0,L.jsx)(`li`,{children:`Mitigation · Reverted the connection pool timeout`}),(0,L.jsx)(`li`,{children:`After deployment · No further errors recorded`})]}),h===`Source`?(0,L.jsx)(Oe,{title:k.name,language:k.kind,children:k.editedText??k.text??k.path}):(f!==`Visual QA`||k.kind!==`image`)&&(0,L.jsx)(ke,{file:k,doc:w,node:null,onSaveText:k.text==null?void 0:he,onRestore:()=>he(null)},k.id),h!==`Source`&&f===`Visual QA`&&k.kind===`image`?(0,L.jsxs)(L.Fragment,{children:[(0,L.jsxs)(`div`,{className:`compare`,children:[(0,L.jsx)(`img`,{alt:`Updated checkout header`,src:D.find(e=>e.id===`vis-after`)?.previewUrl}),(0,L.jsx)(`img`,{alt:`Baseline checkout`,style:{clipPath:`inset(0 `+(100-ne)+`% 0 0)`},src:D.find(e=>e.id===`vis-before`)?.previewUrl})]}),(0,L.jsx)(`input`,{"aria-label":`Comparison divider`,type:`range`,value:ne,onChange:e=>b(Number(e.target.value))})]}):null]})]})})]}),C&&(0,L.jsxs)(T,{size:`sm`,iconRight:`arrowRight`,disabled:i,onClick:()=>r(C.id,h,ue),children:[`Open full `,S,` example`]})]})}var it=u({component:()=>J}),at=(0,I.lazy)(()=>b(()=>import(`./ImportDialog-CPXkngP7.js`),__vite__mapDeps([2,0,1,3,4,5,6,7,8]))),ot=(0,I.lazy)(()=>b(()=>import(`./ExportDialog-I4jQ4v2E.js`).then(e=>e.n),__vite__mapDeps([9,0,1,10,11,12,4,7,13,14,15,16,17,18,8,19,20,6]))),st=(0,I.lazy)(()=>b(()=>import(`./CommandPalette-C6JiYuJk.js`).then(e=>e.n),__vite__mapDeps([21,22,0,1,4,16])));async function ct(){if(!E())return S.error(`Open xReporter in Chrome or Edge to connect a writable root folder.`),!1;try{let e=await ee()??await n();if(await x(e,!0,`readwrite`))return!0}catch(e){if(e instanceof DOMException&&e.name===`AbortError`)return!1}return S.error(`Connect a writable xReporter root folder before starting a report.`),!1}var lt=(0,I.lazy)(()=>b(()=>import(`./RunsDialog-DGwXIgW3.js`),__vite__mapDeps([23,0,1,10,11,12,4,7,13,14,15,16,17,18,8,19,20,6,24,25]))),ut=(0,I.lazy)(()=>b(()=>import(`./SettingsDialog-BJSoVKhK.js`).then(e=>e.n),__vite__mapDeps([26,0,1,8,4]))),dt=()=>()=>{},ft=[{value:`updated`,label:`Recently updated`},{value:`name`,label:`Name (A–Z)`},{value:`size`,label:`Largest size`}];function J(){let t=a(),n=(0,I.useSyncExternalStore)(dt,()=>!0,()=>!1),r=se(),c=n?t.hash===`runs`?`runs`:t.hash===`examples`||new URLSearchParams(t.searchStr).get(`template`)?`templates`:`reports`:`reports`,[l,u]=(0,I.useState)(!1),d=()=>(matchMedia(`(max-width: 860px)`).matches?`xr:small-rail:`:`xr:rail:`)+c;(0,I.useEffect)(()=>{let e=localStorage.getItem(d());u(e?e===`open`:!matchMedia(`(max-width: 860px)`).matches)},[c]);let f=()=>{localStorage.setItem(d(),l?`closed`:`open`),u(!l)};ue(f,c!==`runs`);let p=e=>{if(e===`docs`)return r({to:`/docs`});r({to:`/`,hash:e===`templates`?`examples`:e===`runs`?`runs`:``,replace:!0})},[h,_]=(0,I.useState)(!1),[v,w]=(0,I.useState)(!1),[E,de]=(0,I.useState)({open:!1,mode:`review`,entries:null,issues:null}),[O,k]=(0,I.useState)(!1),[fe,A]=(0,I.useState)(``),me=(0,I.useRef)(null),j=(0,I.useRef)(0),[ve,Oe]=(0,I.useState)(!1),[M,ke]=(0,I.useState)(`all`),[N,Ae]=(0,I.useState)(``),[P,je]=(0,I.useState)(`updated`),Me=`xr:library:`+i(),[F,Pe]=(0,I.useState)(!1),[Be,R]=(0,I.useState)(!1),[z,Ve]=(0,I.useState)(null),[He,B]=(0,I.useState)(null),[Ue,We]=(0,I.useState)(``),[Ge,Ke]=(0,I.useState)(null),[qe,Ye]=(0,I.useState)(`root`),[V,H]=(0,I.useState)(null),[U,W]=(0,I.useState)(null),[G,K]=(0,I.useState)(null),[$e,et]=(0,I.useState)(!1),[q,tt]=(0,I.useState)({connected:!1,handleName:null,needsPermission:!1,syncing:!1}),[nt,it]=(0,I.useState)(null),J=(0,I.useCallback)(async()=>await x(await ee(),!1,`readwrite`).catch(()=>!1)?!0:new Promise(e=>it(()=>e)),[]),Y=q.connected&&!q.needsPermission,{data:pt=[],refetch:mt}=D({queryKey:[`library`],queryFn:()=>Ce()}),{data:X=[],refetch:ht,isSuccess:gt}=D({queryKey:[`folders`],queryFn:()=>Fe()});(0,I.useEffect)(()=>{if(gt&&!F){try{let e=JSON.parse(localStorage.getItem(Me)||`{}`);[`updated`,`name`,`size`].includes(e.sortBy)&&je(e.sortBy),(e.activeFolder===`none`||X.some(t=>t.id===e.activeFolder))&&ke(e.activeFolder)}catch{}Pe(!0)}},[gt,F,X,Me]),(0,I.useEffect)(()=>{if(F)try{localStorage.setItem(Me,JSON.stringify({sortBy:P,activeFolder:M}))}catch{}},[F,P,M,Me]);let{data:_t=0,refetch:vt}=D({queryKey:[`storage-usage`],queryFn:()=>De()}),Z=(0,I.useCallback)(async()=>{await Promise.all([mt(),ht(),vt()])},[ht,mt,vt]),Q=(0,I.useCallback)(async({requestPermission:e=!1,silent:t=!0}={})=>{tt(e=>({...e,syncing:!0}));try{let n=await Ee({requestPermission:e});tt({connected:!!n.connected,handleName:n.handleName||null,needsPermission:!!n.needsPermission||!!n.connected&&!await x(await ee(),!1,`readwrite`),syncing:!1});let r=(n.added||0)+(n.updated||0)+(n.importedRaw||0);return r>0&&await Z(),t||(n.connected?n.needsPermission?S.error(`Grant read access to "${n.handleName}" to restore reports.`):r>0?S.success(`Synced ${r} report${r===1?``:`s`} from "${n.handleName}"`):S.success(`"${n.handleName}" is up to date (${n.totalOnDisk} reports)`):S.info(`Choose a local workspace folder to keep reports synced.`)),n}catch(e){return tt(e=>({...e,syncing:!1})),!t&&e?.name!==`AbortError`&&S.error(e?.message||`Could not sync workspace folder.`),null}},[Z]);(0,I.useEffect)(()=>{Q({requestPermission:!1,silent:!0});let e=()=>{document.visibilityState!==`hidden`&&Q({requestPermission:!1,silent:!0})};return window.addEventListener(`focus`,e),document.addEventListener(`visibilitychange`,e),()=>{window.removeEventListener(`focus`,e),document.removeEventListener(`visibilitychange`,e)}},[Q]),(0,I.useEffect)(()=>{c===`reports`&&Q({requestPermission:!1,silent:!0})},[c,Q]),oe((0,I.useMemo)(()=>({"mod+k":e=>{e.preventDefault(),_(e=>!e)},"mod+,":e=>{e.preventDefault(),w(!0)}}),[]));let $=(0,I.useCallback)((n,i=!1,a=!1)=>{if(!n?.id)return;let o=a&&n.files?.find(e=>e.tests?.cases?.some(e=>e.status===`failed`)),s=n.defaultView===`dashboard`||n.reportType!==`Docs`&&(n.files?.some(e=>e.tests)||n.stats?.tests?.total>0)?`dashboard`:`document`;r({href:e(n.id,s,o?{result:o.id,test:o.tests.cases.findIndex(e=>e.status===`failed`)}:{}),replace:t.hash.startsWith(`try-`),state:{startEditing:i}})},[r,t.hash]),yt=async()=>{if(await J()&&!O){k(!0);try{let{createReportFromEntries:e}=await b(async()=>{let{createReportFromEntries:e}=await import(`./import-DNl8tfcD.js`).then(e=>e.s);return{createReportFromEntries:e}},__vite__mapDeps([5,4,0,1,3])),t=await e([],`Untitled note`);t.root.children.push({...ge(`Notes`),children:[pe()]}),await xe(he(t)),c===`reports`&&M!==`all`&&M!==`none`&&await Re(t.id,M),await Z(),$(t,!0)}catch(e){S.error(e?.message||`Could not start a note`)}finally{k(!1)}}},bt=async()=>{if(!O&&Y&&window.showDirectoryPicker){k(!0);try{let t=await ee();if(!t||!await x(t,!1,`readwrite`)){tt(e=>({...e,connected:!!t,needsPermission:!0})),S.info(`Reconnect local storage before choosing an automation folder.`);return}let n=await window.showDirectoryPicker({id:`xreporter-automation`,mode:`read`});A(`Reading automation results…`);let{connectRepository:i}=await b(async()=>{let{connectRepository:e}=await import(`./automation-folder-eLv11PWV.js`).then(e=>e.a);return{connectRepository:e}},__vite__mapDeps([27,15,0,1,5,4,3,8])),{doc:a,targetId:o,switchRequired:c}=await i(n,e=>A(`Scanning for results: ${e} files read.`),t);if(localStorage.setItem(`xr:import`,`1`),c){s(o,e(a.id,`dashboard`));return}await Z(),r({href:e(a.id,`dashboard`),replace:!0}),S.success(`Connected ${n.name}`)}catch(e){e instanceof Error&&e.name!==`AbortError`&&S.error(e.message)}finally{A(``),k(!1)}}},xt=(0,I.useCallback)(async(e,t=[],n=!1)=>{if(await J()){if(!e.length)t.length?S.error(`Could not read selected files.`):S.info(`No importable files were found in that selection.`);else{if(e.length===1&&(e[0].kind===`html`&&e[0].text?.includes(`xReporter-data`)||/\.xreporter\.json$/i.test(e[0].name))){let{extractEmbeddedReportAsync:t,importEmbeddedReport:n}=await b(async()=>{let{extractEmbeddedReportAsync:e,importEmbeddedReport:t}=await import(`./import-DNl8tfcD.js`).then(e=>e.s);return{extractEmbeddedReportAsync:e,importEmbeddedReport:t}},__vite__mapDeps([5,4,0,1,3])),r=await t(e[0].blob?await e[0].blob.text():e[0].text);if(r){let e=await n(r);await xe(e),await Z(),S.success(`Imported "${e.name}"`),$(e);return}}if(n){let{buildReportFromEntries:n}=await b(async()=>{let{buildReportFromEntries:e}=await import(`./import-DNl8tfcD.js`).then(e=>e.s);return{buildReportFromEntries:e}},__vite__mapDeps([5,4,0,1,3])),r=n(e),i=await xe({...r,folderId:M===`all`||M===`none`?null:M},[],e.map(({id:e,blob:t})=>[e,t]));localStorage.setItem(`xr:import`,`1`),await Z(),t.length&&S.warning(`Imported readable files. Could not read ${t[0].path}.`),$(i)}else de({open:!0,mode:`review`,entries:e,issues:t})}}},[M,$,Z,J]),St=(0,I.useCallback)(async(e,{source:t=`files`}={})=>{if(!e?.length)return;let n=Array.from(e),r=t===`folder`;k(!0),r&&A(`Scanning folder...`);let i=[];try{let{collectFromFileList:e,folderImportOptions:t}=await b(async()=>{let{collectFromFileList:e,folderImportOptions:t}=await import(`./import-DNl8tfcD.js`).then(e=>e.s);return{collectFromFileList:e,folderImportOptions:t}},__vite__mapDeps([5,4,0,1,3])),a=await e(n,void 0,void 0,e=>i.push(e),r?t:void 0);await xt(a,i,r)}catch(e){S.error(e?.message||`Could not read files`)}finally{A(``),k(!1)}},[xt]);(0,I.useEffect)(()=>{if(t.hash!==`open-report`||!window.opener)return;let e=window.opener;function n(t){if(t.source!==e||t.data?.type!==`xr:report`)return;let r=t.data.file;!(r instanceof File)||![`report.html`,`report.xreporter.json`].includes(r.name)||r.size>0xf000000||(window.removeEventListener(`message`,n),S(`Import this report into your local workspace?`,{description:t.origin===`null`?`Opened from a file or an unknown source`:t.origin,duration:1/0,action:{label:`Import`,onClick:()=>St([r])},cancel:{label:`Cancel`,onClick:()=>S.dismiss()}}))}return window.addEventListener(`message`,n),e.postMessage(`xr:report-ready`,`*`),()=>window.removeEventListener(`message`,n)},[t.hash,St]);let Ct=(0,I.useCallback)(async e=>{if(!e)return;let t=Array.from(e.items||[],e=>e.webkitGetAsEntry?.()).filter(Boolean),n=Array.from(e.files||[]),r=t.some(e=>e.isDirectory)||n.some(e=>e.webkitRelativePath);k(!0),r&&A(`Scanning folder...`);let i=[];try{let{collectFromDrop:e,folderImportOptions:a}=await b(async()=>{let{collectFromDrop:e,folderImportOptions:t}=await import(`./import-DNl8tfcD.js`).then(e=>e.s);return{collectFromDrop:e,folderImportOptions:t}},__vite__mapDeps([5,4,0,1,3])),o=await e({roots:t,files:n},void 0,void 0,e=>i.push(e),r?a:void 0);await xt(o,i,r)}catch(e){S.error(e?.message||`Could not read dropped items`)}finally{A(``),k(!1)}},[xt]),wt=(0,I.useCallback)(async()=>{await J()&&de({open:!0,mode:`paste`,entries:null,issues:null})},[J]),Tt=(0,I.useCallback)(async(e,t,n={},r=!1)=>{if(await J()){k(!0);try{let[{buildTemplateImportFiles:i},{collectFromFileList:a,createReportFromEntries:o}]=await Promise.all([b(()=>import(`./landing-templates-mQpcfFmm.js`),[]),b(()=>import(`./import-DNl8tfcD.js`).then(e=>e.s),__vite__mapDeps([5,4,0,1,3]))]),{files:s,name:c}=e===`trace`?(await b(async()=>{let{traceSample:e}=await import(`./traceSample-DrNScsvO.js`);return{traceSample:e}},[])).traceSample():e===`review`?(await b(async()=>{let{retrySample:e}=await import(`./retrySample-jxNQVMKA.js`);return{retrySample:e}},[])).retrySample():i(e,n),l=await o(await a(s),c,{defaultView:t===`Dashboard`?`dashboard`:`document`});await xe(l),await Z(),S.success(`Opened full "${l.name}" example`),localStorage.setItem(`xr:sample`,`1`),$(l,!1,r)}catch(e){S.error(e?.message||`Could not open example report`)}finally{k(!1)}}},[$,Z,J]),Et=(0,I.useRef)(``);(0,I.useEffect)(()=>{let e=t.hash===`try-trace`?`trace`:t.hash===`try-review`?`review`:t.hash===`try-playwright`?`playwright-run`:t.hash===`try-manual`?`manual`:``;e?Et.current!==e&&(Et.current=e,Tt(e,e===`manual`?`Document`:`Tests`,{},!0)):Et.current=``},[t.hash,Tt]),(0,I.useEffect)(()=>{if(c!==`reports`||t.hash===`welcome`){let e=e=>{e.dataTransfer?.types?.includes(`Files`)&&e.preventDefault()};return window.addEventListener(`dragover`,e),window.addEventListener(`drop`,e),()=>{window.removeEventListener(`dragover`,e),window.removeEventListener(`drop`,e)}}let e=e=>e.dataTransfer?.types&&Array.from(e.dataTransfer.types).includes(`Files`),n=t=>{e(t)&&(t.preventDefault(),j.current+=1,Oe(!0))},r=t=>{e(t)&&(t.preventDefault(),t.dataTransfer&&(t.dataTransfer.dropEffect=`copy`))},i=t=>{(e(t)||j.current!==0)&&(t.preventDefault(),j.current=Math.max(0,j.current-1),j.current===0&&Oe(!1))},a=t=>{e(t)&&(t.preventDefault(),j.current=0,Oe(!1),!O&&!E.open&&Ct(t.dataTransfer))};return window.addEventListener(`dragenter`,n),window.addEventListener(`dragover`,r),window.addEventListener(`dragleave`,i),window.addEventListener(`drop`,a),()=>{window.removeEventListener(`dragenter`,n),window.removeEventListener(`dragover`,r),window.removeEventListener(`dragleave`,i),window.removeEventListener(`drop`,a)}},[O,Ct,E.open,c,pt.length,t.hash]);let Dt=(0,I.useMemo)(()=>pt.filter(e=>!e.archived),[pt]),Ot=(0,I.useMemo)(()=>new Map(X.map(e=>[e.id,e.name])),[X]),kt=(0,I.useMemo)(()=>{let e={all:Dt.length,[Ne]:0};for(let t of Dt)t.folderId?e[t.folderId]=(e[t.folderId]||0)+1:e[Ne]+=1;return e},[Dt]),At=(0,I.useMemo)(()=>{let e=N.trim().toLowerCase(),t=pt.filter(t=>!(!Be&&t.archived||M===`none`&&t.folderId||M!==`all`&&M!==`none`&&t.folderId!==M||e&&!String(t.name||``).toLowerCase().includes(e)));return t.sort((e,t)=>!!e.pinned==!!t.pinned?P===`name`?String(e.name||``).localeCompare(String(t.name||``)):P===`size`?(t.stats?.size||0)-(e.stats?.size||0):(t.updated_date||0)-(e.updated_date||0):e.pinned?-1:1),t},[pt,Be,M,N,P]),jt=e=>[{label:`Rename`,icon:`edit`,onClick:()=>{We(e.name),B(e)}},{label:`Move to folder`,icon:`folder`,onClick:()=>{Ye(e.folderId||`root`),Ke(e)}},{label:`Duplicate`,icon:`copy`,onClick:async()=>{let t=await Te(e.id);await Z(),t&&S.success(`Duplicated "${e.name}"`)}},{label:`Export HTML`,icon:`export`,onClick:async()=>{let t=await ye(e.id);t&&Ve(t)}},`-`,{label:e.archived?`Restore`:`Archive`,icon:`archiveBox`,onClick:async()=>{await be(e.id,{archived:!e.archived}),await Z(),S.success(e.archived?`Restored report`:`Archived report`)}},{label:`Delete`,icon:`delete`,danger:!0,onClick:()=>H(e)}],Mt=async()=>{if(!U)return;let e=String(U.name||``).trim();if(e){if(U.mode===`create`){let t=await Ie(e);t&&ke(t.id),S.success(`Created folder "${e}"`)}else U.mode===`rename`&&U.id&&(await Le(U.id,e),S.success(`Renamed folder to "${e}"`));W(null),await Z()}};(0,I.useEffect)(()=>{t.hash===`welcome`&&r({href:`/docs?page=xreporter-in-action`,replace:!0})},[t.hash]),(0,I.useEffect)(()=>{document.title=`xReporter — one report for every test run`},[]),(0,I.useEffect)(()=>{n&&t.hash===`examples`&&window.scrollTo(0,0)},[n,t.hash]);let Nt=(0,L.jsxs)(`div`,{className:`reports-folder-connect grid min-w-0 gap-4 p-1 text-xs sm:grid-cols-2 md:grid-cols-1`,children:[(0,L.jsxs)(`div`,{className:`grid min-w-0 content-start gap-2`,children:[(0,L.jsx)(`strong`,{children:`1. Local storage`}),(0,L.jsx)(`p`,{className:`leading-relaxed text-muted-foreground`,id:`storage-purpose`,children:Y?(0,L.jsxs)(L.Fragment,{children:[`Reports and evidence are saved in `,(0,L.jsx)(`strong`,{className:`break-all text-foreground`,children:q.handleName}),`.`]}):`Choose a local folder for xReporter to save reports, run history and evidence.`}),(0,L.jsx)(T,{variant:Y?`subtle`:`primary`,size:`md`,icon:Y?`restore`:`storage`,"aria-describedby":`storage-purpose`,disabled:O||q.syncing,onClick:async()=>{(Y||await ct())&&await Q({silent:!Y})},children:Y?`Sync local folder`:q.connected?`Reconnect local folder`:`Connect local folder`})]}),(0,L.jsxs)(`div`,{className:`grid min-w-0 content-start gap-2`,children:[(0,L.jsx)(`strong`,{children:`2. Automation source`}),(0,L.jsx)(`p`,{className:`leading-relaxed text-muted-foreground`,id:`automation-purpose`,children:`Choose your project or test results folder. xReporter only reads runs from this source.`}),(0,L.jsx)(T,{variant:Y?`primary`:`subtle`,icon:`link`,size:`md`,"aria-describedby":`automation-purpose`,disabled:!Y||O,onClick:bt,children:`Connect automation folder`})]})]});ie({disabled:O||E.open,searchLabel:`Search reports`,searchTitle:`Global search (${g(`K`)})`,onSearch:()=>_(!0),onSettings:()=>w(!0)});let Pt=(0,L.jsx)(Qe,{busy:O,title:fe||void 0,onFilesSelected:St,folderInputRef:me,showImportResults:!0,className:`reports-drop-area`,onNewNote:yt,dragging:ve&&!O&&!E.open,onPasteClick:wt});return(0,L.jsxs)(`div`,{className:`flex min-h-0 flex-1 flex-col`,children:[c===`runs`?(0,L.jsx)(I.Suspense,{fallback:(0,L.jsx)(`p`,{className:`page-shell py-5`,role:`status`,children:`Loading runs...`}),children:q.connected&&!q.needsPermission?(0,L.jsx)(lt,{onBack:()=>p(`reports`)}):(0,L.jsxs)(`div`,{className:`p-4 space-y-3`,children:[(0,L.jsx)(`p`,{children:`Connect the xReporter root folder to manage automation runs.`}),(0,L.jsx)(T,{icon:`folder`,onClick:async()=>{await ct()&&await Q({requestPermission:!0})},children:`Connect root folder`})]})}):c===`templates`?(0,L.jsx)(`div`,{className:`unified`,children:(0,L.jsx)(`main`,{className:`page-shell workspace-content`,"aria-label":`Templates`,children:(0,L.jsx)(rt,{rail:l,toggleRail:f,onOpenFullExample:Tt,openingExample:O})})}):(0,L.jsx)(`main`,{className:`page-shell workspace-content flex-1 pb-5`,"aria-label":`Reports`,children:(0,L.jsxs)(`div`,{className:`reports-layout`,"data-folders-open":l,children:[(0,L.jsxs)(`aside`,{"aria-label":`Report folders`,className:y(`reports-folders`,l&&`rounded-[var(--radius-panel)] md:bg-card`),children:[(0,L.jsx)(`div`,{className:l?`md:hidden`:void 0,children:(0,L.jsx)(le,{name:`folders`,open:l,toggle:f})}),l&&Nt,(0,L.jsx)(`div`,{className:l?`md:hidden`:`hidden`,children:(0,L.jsx)(Xe,{variant:`chips`,folders:X,onBulkDelete:()=>K([]),counts:kt,active:M,onSelect:ke,onCreate:()=>W({mode:`create`,name:``})})}),l&&(0,L.jsx)(`div`,{className:`hidden min-h-0 flex-1 flex-col md:flex`,children:(0,L.jsx)(Xe,{onHide:f,variant:`rail`,folders:X,onBulkDelete:()=>K([]),counts:kt,active:M,onSelect:ke,onCreate:()=>W({mode:`create`,name:``}),onRename:e=>W({mode:`rename`,id:e.id,name:e.name}),onDelete:e=>K([e.id])})})]}),(0,L.jsxs)(`section`,{className:`reports-library min-w-0 space-y-4`,children:[!l&&Nt,Pt,n&&!localStorage.getItem(`xr:export`)&&(0,L.jsx)(`ol`,{className:`first-progress`,"aria-label":`Your first report`,children:[[`sample`,`Explore a sample`,`Open a failed test and review its steps.`],[`import`,`Import your results`,`Choose or drop a folder to open its report.`],[`export`,`Share your report`,`Open a report and choose Export → Download HTML.`]].map(([e,t,n],r)=>{let i=!!localStorage.getItem(`xr:`+e);return(0,L.jsxs)(`li`,{children:[r>0&&(0,L.jsx)(C,{name:`chevronRight`,size:20,className:`step-arrow`}),(0,L.jsxs)(`div`,{className:`first-step`,children:[(0,L.jsx)(`span`,{"aria-label":`Step `+(r+1)+(i?`, completed`:``),children:r+1}),(0,L.jsxs)(`div`,{children:[(0,L.jsx)(`b`,{children:t}),(0,L.jsx)(`small`,{children:n})]})]})]},e)})}),!Dt.length&&!N&&(0,L.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,L.jsx)(T,{size:`sm`,variant:`ghost`,disabled:O,onClick:()=>Tt(`playwright-run`,`Tests`,{},!0),children:`Try a sample report`}),(0,L.jsx)(T,{size:`sm`,variant:`ghost`,disabled:O,onClick:()=>Tt(`manual`,`Document`),children:`Start a test plan`})]}),(0,L.jsxs)(`div`,{className:`reports-toolbar flex flex-wrap items-center gap-2`,children:[(0,L.jsx)(`div`,{className:`reports-toolbar-filter`,children:(0,L.jsx)(ae,{density:`md`,value:N,onChange:e=>Ae(e.target.value),onClear:()=>Ae(``),placeholder:`Filter my reports…`,ariaLabel:`Filter reports`,className:`w-full`})}),(0,L.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[(0,L.jsx)(te,{density:`md`,value:P,onChange:je,options:ft,ariaLabel:`Sort reports`}),(0,L.jsx)(T,{variant:Be?`subtle`:`ghost`,size:`md`,icon:`archiveBox`,onClick:()=>R(e=>!e),children:Be?`Hiding nothing`:`Archived`}),(0,L.jsx)(T,{variant:`ghost`,size:`md`,icon:`chart`,onClick:()=>p(`runs`),children:`Run history`})]})]}),At.length?(0,L.jsxs)(`div`,{className:`reports-table divide-y divide-border/40 overflow-hidden rounded-[var(--radius-panel)] bg-card shadow-soft`,children:[(0,L.jsxs)(`div`,{className:`reports-table-heading reports-table-columns px-4 py-2 text-[11px] font-medium uppercase tracking-wide text-subtle`,"aria-hidden":`true`,children:[(0,L.jsx)(`span`,{children:`Name`}),(0,L.jsx)(`span`,{children:`Details`}),(0,L.jsx)(`span`,{children:`Updated`})]}),At.map(e=>(0,L.jsx)(Ze,{report:e,folderName:M===`all`&&e.folderId?Ot.get(e.folderId):null,onOpen:$,onPin:async e=>{await be(e.id,{pinned:!e.pinned}),await Z()},actions:jt(e)},e.id))]}):(0,L.jsx)(`div`,{hidden:!Dt.length&&!N,className:`rounded-[var(--radius-panel)] bg-card shadow-soft`,children:(0,L.jsx)(o,{icon:`document`,title:N?`No matching reports`:`No reports here yet`,description:N?`Try a different search query or folder filter.`:void 0})}),(0,L.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-2`,children:[(0,L.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,L.jsx)(Je,{}),(0,L.jsx)(ce,{path:`/#app`,label:`reports`})]}),(0,L.jsxs)(`span`,{className:`text-[12px] text-muted-foreground tabular`,children:[At.length,` `,At.length===1?`report`:`reports`,` ·`,` `,_e(_t)]})]})]})]})}),(0,L.jsx)(m,{open:!!nt,title:`Choose local storage`,size:`max-w-sm`,description:`Choose a writable folder for saved reports and evidence. You can connect an automation project separately.`,onClose:()=>{nt?.(!1),it(null)},footer:(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(T,{onClick:()=>{nt?.(!1),it(null)},children:`Cancel`}),(0,L.jsx)(T,{icon:`storage`,variant:`primary`,onClick:async()=>{let e=nt;it(null);let t=await ct();t&&await Q(),e?.(t)},children:`Connect local folder`})]}),children:(0,L.jsx)(`p`,{className:`text-sm text-muted-foreground`,children:`You only need to connect storage once per workspace.`})}),(0,L.jsxs)(I.Suspense,{fallback:null,children:[E.open?(0,L.jsx)(at,{open:!0,mode:E.mode,initialEntries:E.entries,initialIssues:E.issues,folderId:M!==`all`&&M!==`none`?M:null,onClose:()=>de({open:!1,mode:`review`,entries:null,issues:null}),onImported:async e=>{await Z(),localStorage.setItem(`xr:import`,`1`);let t=e.files.flatMap(e=>e.tests?.cases||[]),n=t.filter(e=>e.status===`failed`).length;S.success(t.length?(0,L.jsxs)(L.Fragment,{children:[`Imported `,t.length,` `,t.length===1?`test`:`tests`,` `,`·`,` `,n,` `,`Failed`]}):`Imported `+e.name,n?{action:{label:`Open first failure`,onClick:()=>$(e,!1,!0)}}:void 0),$(e)}}):null,z?(0,L.jsx)(ot,{open:!0,onClose:()=>Ve(null),doc:z}):null,h?(0,L.jsx)(st,{open:!0,onClose:()=>_(!1),reports:pt,onOpenReport:$,onImport:()=>p(`reports`),onSettings:()=>w(!0)}):null,v?(0,L.jsx)(ut,{open:!0,onClose:()=>w(!1),onSynced:async e=>{e&&tt({connected:!!e.connected,handleName:e.handleName||null,needsPermission:!!e.needsPermission,syncing:!1}),await Z()}}):null]}),(0,L.jsx)(m,{open:!!U,onClose:()=>W(null),title:U?.mode===`rename`?`Rename folder`:`New folder`,size:`max-w-sm`,footer:(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(T,{variant:`ghost`,size:`md`,onClick:()=>W(null),children:`Cancel`}),(0,L.jsx)(T,{variant:`primary`,size:`md`,onClick:Mt,children:U?.mode===`rename`?`Save`:`Create folder`})]}),children:(0,L.jsx)(`form`,{onSubmit:e=>{e.preventDefault(),Mt()},children:(0,L.jsx)(re,{label:`Folder name`,children:(0,L.jsx)(ne,{autoFocus:!0,value:U?.name||``,onChange:e=>W(t=>t?{...t,name:e.target.value}:null),placeholder:`e.g. Release 2.4 QA`})})})}),(0,L.jsx)(m,{open:G!==null,onClose:()=>!$e&&K(null),title:`Delete folders`,description:`Reports will move to Unfiled. Source folders and files on disk stay intact.`,size:`max-w-sm`,footer:(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(T,{disabled:$e,onClick:()=>K(null),children:`Cancel`}),(0,L.jsxs)(T,{variant:`danger`,disabled:!G?.length||$e,onClick:async()=>{if(G?.length&&!$e){et(!0);try{await ze(G),G.includes(M)&&ke(`all`),await Z(),K(null),S.success(G.length===1?`Folder removed`:G.length+` folders removed`)}catch{S.error(`Could not finish deleting folders. Check the library and retry.`)}finally{et(!1)}}},children:[`Delete `,G?.length||0,` `,G?.length===1?`folder`:`folders`]})]}),children:(0,L.jsxs)(`div`,{className:`max-h-[50vh] space-y-1 overflow-auto p-2`,children:[(0,L.jsxs)(`label`,{className:`flex items-center gap-2 rounded-lg bg-muted px-3 py-2 text-sm`,children:[(0,L.jsx)(`input`,{type:`checkbox`,disabled:$e,checked:G?.length===X.length,onChange:e=>K(e.target.checked?X.map(e=>e.id):[])}),`Select all folders`]}),X.map(e=>(0,L.jsxs)(`label`,{className:`flex items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-hover`,children:[(0,L.jsx)(`input`,{type:`checkbox`,disabled:$e,checked:!!G?.includes(e.id),"aria-label":`Select folder `+e.name,onChange:()=>K(t=>t?.includes(e.id)?t.filter(t=>t!==e.id):[...t??[],e.id])}),(0,L.jsx)(`span`,{className:`min-w-0 flex-1 break-words`,children:e.name}),(0,L.jsx)(`span`,{className:`text-xs text-subtle`,children:kt[e.id]??0})]},e.id))]})}),(0,L.jsx)(m,{open:!!He,onClose:()=>B(null),title:`Rename report`,size:`max-w-sm`,footer:(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(T,{variant:`ghost`,size:`md`,onClick:()=>B(null),children:`Cancel`}),(0,L.jsx)(T,{variant:`primary`,size:`md`,onClick:async()=>{let e=Ue.trim();e&&He&&(await we(He.id,e),B(null),await Z(),S.success(`Report renamed`))},children:`Save`})]}),children:(0,L.jsx)(`form`,{onSubmit:async e=>{e.preventDefault();let t=Ue.trim();t&&He&&(await we(He.id,t),B(null),await Z(),S.success(`Report renamed`))},children:(0,L.jsx)(re,{label:`Report title`,children:(0,L.jsx)(ne,{autoFocus:!0,value:Ue,onChange:e=>We(e.target.value)})})})}),(0,L.jsx)(m,{open:!!Ge,onClose:()=>Ke(null),title:`Move report`,size:`max-w-sm`,footer:(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(T,{variant:`ghost`,size:`md`,onClick:()=>Ke(null),children:`Cancel`}),(0,L.jsx)(T,{variant:`primary`,size:`md`,onClick:async()=>{Ge&&(await Re(Ge.id,qe===`root`?null:qe),Ke(null),await Z(),S.success(`Moved report`))},children:`Move`})]}),children:(0,L.jsx)(re,{label:`Destination folder`,children:(0,L.jsx)(te,{density:`md`,value:qe,onChange:Ye,ariaLabel:`Destination folder`,options:[{value:`root`,label:`Unfiled (workspace root)`},...X.map(e=>({value:e.id,label:e.name}))],className:`w-full`})})}),(0,L.jsx)(m,{open:!!V,onClose:()=>H(null),title:`Delete report?`,description:V?`Permanently delete "${V.name}" and its stored local files from this browser?`:void 0,size:`max-w-sm`,footer:(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(T,{variant:`ghost`,size:`md`,onClick:()=>H(null),children:`Cancel`}),(0,L.jsx)(T,{variant:`danger`,size:`md`,onClick:async()=>{V&&(await Se(V.id),H(null),await Z(),S.success(`Report deleted`))},children:`Delete permanently`})]})})]})}export{Re as a,J as component,Fe as i,qe as n,Ke as r,it as t};