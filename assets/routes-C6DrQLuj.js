const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/index-C4nDG-p-.js","assets/index-OfPNYZc1.css","assets/ImportDialog-RXYs1qpH.js","assets/controls-vffvf5TH.js","assets/detect-BcacWYmT.js","assets/organize-CNEz-_gZ.js","assets/import-DNkJjj87.js","assets/zip-ClZ__bPr.js","assets/report-profile-DHlVFMyv.js","assets/qa-CMWt1bDj.js","assets/apicompare-DXjYX9vV.js","assets/workspace-BUViNrbl.js","assets/ExportDialog-DODvku73.js","assets/export-aeBxhR4R.js","assets/context-rows-DYwwJ81I.js","assets/case-evidence-ChrcLbVf.js","assets/highlight-D6fTLxyd.js","assets/TestReportBlock-mtSvjTHI.js","assets/useLocation-D17nsvho.js","assets/Rail-BBrMGoLO.js","assets/FileRenderer-DMpojV44.js","assets/ImageLightbox-C9OhTR5Y.js","assets/TestReportBlock-Bf-6gL6a.css","assets/automation-view-CT1oDr1H.js","assets/report-search-DqKILa1c.js","assets/line-diff-CMop4_cR.js","assets/xlsx-export-C4yMN5vF.js","assets/CommandPalette-Bhsd7GV_.js","assets/RunsDialog-xoV5He-L.js","assets/SettingsDialog-CqAFgIQv.js","assets/automation-folder-BkSPAbXt.js"])))=>i.map(i=>d[i]);
import{n as e}from"./WorkspaceHeader-CXcxeZ-M.js";import{i as t,n,r,t as i}from"./Rail-BBrMGoLO.js";import{At as a,Et as o,Ft as s,I as c,J as l,K as u,L as d,Lt as f,M as p,Mt as m,N as h,P as g,Q as _,S as ee,St as v,W as te,_t as ne,bt as y,c as re,d as ie,dt as b,et as x,ft as S,g as C,gt as w,h as T,ht as E,lt as ae,mt as D,nt as O,pt as k,rt as A,tt as j,u as oe,ut as M,vt as N,wt as se,xt as P,y as ce,yt as le,z as ue}from"./index-C4nDG-p-.js";import{t as de}from"./useLocation-D17nsvho.js";import{C as F,E as fe,O as I,T as pe,f as me,g as he,m as ge,p as _e,t as ve,v as ye,y as be}from"./organize-CNEz-_gZ.js";import{m as xe,t as Se}from"./FileRenderer-DMpojV44.js";import{_ as Ce,c as we,d as Te,m as Ee,n as De,o as Oe,p as ke,r as Ae,v as je}from"./workspace-BUViNrbl.js";import{r as Me,t as Ne}from"./TestReportBlock-mtSvjTHI.js";import{t as Pe}from"./detect-BcacWYmT.js";import{a as Fe,i as L,n as Ie,r as Le,t as Re}from"./example-options-D1DfRxb2.js";import{o as ze}from"./controls-vffvf5TH.js";var R=f(m(),1),z=R.createContext(!1),Be=()=>R.useContext(z);z.Provider;var B=a();function V(){let e=!1;return{clearReset:()=>{e=!1},reset:()=>{e=!0},isReset:()=>e}}var H=R.createContext(V()),U=()=>R.useContext(H),Ve=class extends P{#e;#t=void 0;#n=void 0;#r=void 0;#i;#a;#o;#s;#c;#l;#u;#d;#f;#p=new Set;constructor(e,t){super(),this.options=t,this.#e=e,this.#a=null,this.bindMethods(),this.setOptions(t)}bindMethods(){this.refetch=this.refetch.bind(this)}onSubscribe(){this.listeners.size===1&&(this.#t.addObserver(this),He(this.#t,this.options)?this.#m():this.updateResult(),this.#y())}onUnsubscribe(){this.hasListeners()||this.destroy()}shouldFetchOnReconnect(){return G(this.#t,this.options,this.options.refetchOnReconnect)}shouldFetchOnWindowFocus(){return G(this.#t,this.options,this.options.refetchOnWindowFocus)}destroy(){this.listeners=new Set,this.#b(),this.#x(),this.#t.removeObserver(this)}setOptions(e){let t=this.options,n=this.#t;if(this.options=this.#e.defaultQueryOptions(e),this.options.enabled!==void 0&&typeof this.options.enabled!=`boolean`&&typeof this.options.enabled!=`function`&&typeof E(this.options.enabled,this.#t)!=`boolean`)throw Error(`Expected enabled to be a boolean or a callback that returns a boolean`);this.#S(),this.#t.setOptions(this.options),t._defaulted&&!w(this.options,t)&&this.#e.getQueryCache().notify({type:`observerOptionsUpdated`,query:this.#t,observer:this});let r=this.hasListeners();r&&Ue(this.#t,n,this.options,t)&&this.#m(),this.updateResult(),r&&(this.#t!==n||E(this.options.enabled,this.#t)!==E(t.enabled,this.#t)||E(this.options.staleTime,this.#t)!==E(t.staleTime,this.#t))&&this.#g();let i=this.#_();r&&(this.#t!==n||E(this.options.enabled,this.#t)!==E(t.enabled,this.#t)||i!==this.#f)&&this.#v(i)}getOptimisticResult(e){let t=this.#e.getQueryCache().build(this.#e,e),n=this.createResult(t,e);return w(this.getCurrentResult(),n)||(this.#r=n,this.#i=e),n}getCurrentResult(){return this.#r}trackResult(e,t){return new Proxy(e,{get:(e,n)=>(this.trackProp(n),t?.(n),Reflect.get(e,n))})}trackProp(e){this.#p.add(e)}getCurrentQuery(){return this.#t}refetch({...e}={}){return this.fetch({...e})}fetchOptimistic(e){let t=this.#e.defaultQueryOptions(e),n=this.#e.getQueryCache().build(this.#e,t),r=()=>{},i,a=new Promise(e=>{i=e,r=this.#e.getQueryCache().subscribe(i=>{i.type===`updated`&&i.query.queryHash===n.queryHash&&n.state.data!==void 0&&(r(),e(this.createResult(n,t)))})});return Promise.race([n.fetch(t).then(()=>{let e=this.createResult(n,t);return i?.(e),e}).finally(()=>{r()}),a])}fetch(e){return this.#m({...e,cancelRefetch:e.cancelRefetch??!0}).then(()=>(this.updateResult(),this.#r))}#m(e){this.#S();let t=this.#t.fetch(this.options,e);return e?.throwOnError||(t=t.catch(k)),t}#h(e){return!b()&&E(this.options.enabled,this.#t)!==!1&&S(e)}#g(){this.#b();let e=E(this.options.staleTime,this.#t);if(this.#r.isStale||!this.#h(e))return;let t=N(this.#r.dataUpdatedAt,e)+1;this.#u=le.setTimeout(()=>{this.#r.isStale||this.updateResult()},t)}#_(){return E(this.options.refetchInterval,this.#t)??!1}#v(e){this.#x(),this.#f=e,this.#f!==0&&this.#h(this.#f)&&(this.#d=le.setInterval(()=>{(this.options.refetchIntervalInBackground||y.isFocused())&&this.#m()},this.#f))}#y(){this.#g(),this.#v(this.#_())}#b(){this.#u!==void 0&&(le.clearTimeout(this.#u),this.#u=void 0)}#x(){this.#d!==void 0&&(le.clearInterval(this.#d),this.#d=void 0)}createResult(e,t){let n=this.#t,r=this.options,i=this.#r,a=this.#i,o=e===n?this.#n:e.state,{state:s}=e,c={...s},l=!1,u;if(t._optimisticResults){let i=this.hasListeners(),a=!i&&He(e,t),o=i&&Ue(e,n,t,r);(a||o)&&(c={...c,...ae(s.data,e.options)}),t._optimisticResults===`isRestoring`&&(c.fetchStatus=`idle`)}let{error:d,errorUpdatedAt:f,status:p}=c;u=c.data;let m=!1;if(t.placeholderData!==void 0&&u===void 0&&p===`pending`){let e,n=i?.isPlaceholderData&&t.placeholderData===a?.placeholderData;n?(e=i.data,m=!0):e=typeof t.placeholderData==`function`?t.placeholderData(this.#l?.state.data,this.#l):t.placeholderData,(n||e!==void 0)&&(p=`success`,u=D(t.select&&!m?this.#s:i?.data,e,t),l=!0)}if(t.select&&u!==void 0&&!m){if(u===this.#s&&t.select===this.#o)u=this.#c;else try{this.#o=t.select,this.#s=u,u=t.select(u),u=D(i?.data,u,t),this.#c=u,this.#a=null}catch(e){this.#a=e}}else u===void 0&&(this.#s=void 0,this.#a=null);this.#a&&(d=this.#a,u=this.#c,f=i?.error===d?i.errorUpdatedAt:Date.now(),p=`error`,l=!1);let h=c.fetchStatus===`fetching`,g=p===`pending`,_=p===`error`,ee=g&&h,v=u!==void 0;return{status:p,fetchStatus:c.fetchStatus,isPending:g,isSuccess:p===`success`,isError:_,isInitialLoading:ee,isLoading:ee,data:u,dataUpdatedAt:c.dataUpdatedAt,error:d,errorUpdatedAt:f,failureCount:c.fetchFailureCount,failureReason:c.fetchFailureReason,errorUpdateCount:c.errorUpdateCount,isFetched:e.isFetched(),isFetchedAfterMount:c.dataUpdateCount>o.dataUpdateCount||c.errorUpdateCount>o.errorUpdateCount,isFetching:h,isRefetching:h&&!g,isLoadingError:_&&!v,isPaused:c.fetchStatus===`paused`,isPlaceholderData:l,isRefetchError:_&&v,isStale:K(e,t),refetch:this.refetch,isEnabled:E(t.enabled,e)!==!1}}updateResult(){let e=this.#r,t=this.createResult(this.#t,this.options);if(this.#i=this.options,this.#t.state.data!==void 0&&(this.#l=this.#t),w(t,e))return;this.#r=t;let n=(()=>{if(!e)return!0;let{notifyOnChangeProps:t}=this.options,n=typeof t==`function`?t():t;if(n===`all`||!n&&!this.#p.size||this.options.throwOnError&&this.#r.error!==e.error)return!0;for(let t of n??this.#p)if(this.#r[t]!==e[t])return!0;return!1})();M.batch(()=>{n&&this.listeners.forEach(e=>{e(this.#r)}),this.#e.getQueryCache().notify({query:this.#t,type:`observerResultsUpdated`})})}#S(){let e=this.#e.getQueryCache().build(this.#e,this.options);if(e===this.#t)return;let t=this.#t;this.#t=e,this.#n=e.state,this.hasListeners()&&(t?.removeObserver(this),e.addObserver(this))}onQueryUpdate(){this.updateResult(),this.hasListeners()&&this.#y()}};function W(e,t){return E(t.enabled,e)!==!1&&e.state.data===void 0&&(e.state.status!==`error`||E(t.retryOnMount,e)!==!1)}function He(e,t){return W(e,t)||e.state.data!==void 0&&G(e,t,t.refetchOnMount)}function G(e,t,n){if(E(t.enabled,e)!==!1&&E(t.staleTime,e)!==`static`){let r=E(n,e);return r===`always`||r!==!1&&K(e,t)}return!1}function Ue(e,t,n,r){return(e!==t||E(r.enabled,e)===!1)&&(!n.suspense||e.state.status!==`error`)&&K(e,n)}function K(e,t){return E(t.enabled,e)!==!1&&e.isStaleByTime(E(t.staleTime,e))}var We=(e,t,n)=>{let r=n?.state.status===`error`&&typeof e.throwOnError==`function`?ne(e.throwOnError,[n.state.error,n]):e.throwOnError;(e.suspense||r)&&(t.isReset()||(e.retryOnMount=!1))},Ge=e=>{R.useEffect(()=>{e.clearReset()},[e])},Ke=({result:e,errorResetBoundary:t,throwOnError:n,query:r,suspense:i})=>e.isError&&!t.isReset()&&!e.isFetching&&r&&(i&&e.data===void 0||ne(n,[e.error,r])),qe=e=>{if(e.suspense){let t=1e3,n=e=>e===`static`?e:Math.max(e??t,t),r=e.staleTime;e.staleTime=typeof r==`function`?(...e)=>n(r(...e)):n(r),typeof e.gcTime==`number`&&(e.gcTime=Math.max(e.gcTime,t))}},q=(e,t)=>e?.suspense&&t.isPending,J=(e,t,n)=>t.fetchOptimistic(e).catch(()=>{n.clearReset()});function Y(e,t,n){let r=Be(),i=U(),a=v(n),o=a.defaultQueryOptions(e),s=a.getQueryCache().get(o.queryHash),c=e.subscribed!==!1;o._optimisticResults=r?`isRestoring`:c?`optimistic`:void 0,qe(o),We(o,i,s),Ge(i);let[l]=R.useState(()=>new t(a,o)),u=l.getOptimisticResult(o);R.useEffect(()=>{l.setOptions(o)},[o,l]);let d=!r&&c;if(R.useSyncExternalStore(R.useCallback(e=>{let t=d?l.subscribe(M.batchCalls(e)):k;return l.updateResult(),t},[l,d]),()=>l.getCurrentResult(),()=>l.getCurrentResult()),q(o,u))throw J(o,l,i);if(Ke({result:u,errorResetBoundary:i,throwOnError:o.throwOnError,query:s,suspense:o.suspense}))throw u.error;return o.notifyOnChangeProps?u:l.trackResult(u)}function Je(e,t){return Y(e,Ve,t)}var Ye=`none`;async function Xe(){try{let{storedHandle:e,verifyPermission:t,writeFoldersToDisk:n}=await T(async()=>{let{storedHandle:e,verifyPermission:t,writeFoldersToDisk:n}=await import(`./index-C4nDG-p-.js`).then(e=>e.l);return{storedHandle:e,verifyPermission:t,writeFoldersToDisk:n}},__vite__mapDeps([0,1])),r=await e();if(!r||!await t(r,!1))return;await n(r,await C.getAll(`folders`))}catch{}}async function Ze(){return(await C.getAll(`folders`)).sort((e,t)=>String(e.name||``).localeCompare(String(t.name||``)))}async function Qe(e){let t=String(e||``).trim();if(!t)return null;let n={id:he(`fld`),name:t,created_date:Date.now()};return await C.put(`folders`,n),Xe(),n}async function $e(e,t){let n=await C.get(`folders`,e);if(!n)return null;let r=String(t||``).trim();if(!r)return null;let i={...n,name:r};return await C.put(`folders`,i),Xe(),i}async function et(e,t){let n=t||null,r=await C.get(`library`,e);r&&await C.put(`library`,{...r,folderId:n});let i=await C.get(`reports`,e);if(i){let t={...i,folderId:n};await C.put(`reports`,t);try{let{storedHandle:n,verifyPermission:r,writeReportToDisk:i}=await T(async()=>{let{storedHandle:e,verifyPermission:t,writeReportToDisk:n}=await import(`./index-C4nDG-p-.js`).then(e=>e.l);return{storedHandle:e,verifyPermission:t,writeReportToDisk:n}},__vite__mapDeps([0,1])),a=await n();a&&await r(a,!1)&&await i(a,t,t=>C.get(`files`,`${e}:${t}`))}catch{}}}async function tt(e){let t=(await C.getAll(`library`)).filter(t=>t.folderId===e);await Promise.all(t.map(e=>et(e.id,null))),await C.del(`folders`,e),Xe()}var nt={"playwright-results.json":`{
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

Playwright Test ran these three tests against the xReporter offline demo in Chromium with network access disabled. The final test deliberately asks for a missing heading to demonstrate assertion errors and stack traces. Reporter output and the failure context come from that run. Local runner paths were made relative.`};function X(e,t,n=`#426e99`,r=`card`){let i=`<svg xmlns="http://www.w3.org/2000/svg" width="560" height="260" viewBox="0 0 560 260">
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
</svg>`;return`data:image/svg+xml;charset=utf-8,${encodeURIComponent(i)}`}function Z(e,t,n=``,r={}){let i=t.split(`/`).pop(),a=r.kind||Pe(i,r.mime||``,n),o={id:e,path:t,name:i,size:r.size??Math.max(24,n.length),mime:r.mime||``,kind:a,text:r.isBinary?null:n,editedText:null,textTruncated:!1,importStatus:r.importStatus||`full`,previewUrl:r.previewUrl||null,tests:null,table:null,tables:null,har:null};return o.text&&(a===`json`||a===`xml`||a===`html`)&&(o.tests=fe(a,o.text)),o.text&&(a===`json`||a===`har`)&&(o.har=pe(a,o.text)),o.text&&a===`csv`&&(o.table=I(o.text,`,`)),o.text&&a===`tsv`&&(o.table=I(o.text,`	`)),o}var rt={api:{id:`sample-api`,reportName:`Payments API Run`,summary:`Nested request/response pairs, HAR trace summary, and UI confirmation screenshots.`,entries:()=>[Z(`api-md`,`payments-api/Overview.md`,"# Payments API Verification\n\nVerified **Authentication** and **Checkout Payment** endpoints locally without backend dependencies.\n\n| Endpoint | Purpose | Captured Artifact |\n|---|---|---|\n| `POST /api/login` | Issue bearer session | `request.json` + `response.json` |\n| `POST /api/payments` | Capture card charge | Paired JSON + `evidence.svg` |"),Z(`api-spec`,`payments-api/03_API Reference/openapi.json`,JSON.stringify({openapi:`3.1.0`,info:{title:`Payments API`,version:`1.0.0`},servers:[{url:`https://sandbox.example.dev`}],paths:{"/api/payments":{post:{summary:`Create a payment`,requestBody:{required:!0,content:{"application/json":{schema:{type:`object`,required:[`orderId`,`amount`,`currency`],properties:{orderId:{type:`string`},amount:{type:`integer`,description:`Amount in minor currency units`},currency:{type:`string`}}}}}},responses:{200:{description:`Payment created`},409:{description:`Duplicate payment`}}}}}},null,2)),Z(`api-login-req`,`payments-api/01_Authentication/Login/request.json`,JSON.stringify({method:`POST`,url:`https://sandbox.example.dev/api/login`,headers:{"Content-Type":`application/json`,"X-Client":`web-checkout`},body:{email:`qa.user@example.dev`,workspace:`retail-eu`}},null,2)),Z(`api-login-res`,`payments-api/01_Authentication/Login/response.json`,JSON.stringify({status:200,statusText:`OK`,durationMs:94,headers:{"content-type":`application/json`,"x-request-id":`req_81f2a`},body:{sessionId:`sess_9402`,expiresIn:3600,scopes:[`payments:write`,`orders:read`]}},null,2)),Z(`api-pay-req`,`payments-api/02_Payments/Create payment/request.json`,JSON.stringify({method:`POST`,url:`https://sandbox.example.dev/api/payments`,headers:{Authorization:`Bearer ***`,"Idempotency-Key":`idem_500_usd`},body:{orderId:`ord_10482`,amount:500,currency:`USD`,capture:!0}},null,2)),Z(`api-pay-res`,`payments-api/02_Payments/Create payment/response.json`,JSON.stringify({status:200,statusText:`OK`,durationMs:142,headers:{"content-type":`application/json`,"x-trace-id":`tr_72c91`},body:{paymentId:`pay_7190a`,status:`paid`,amount:500,receiptNumber:`RCPT-2026-104`}},null,2)),Z(`api-network`,`payments-api/02_Payments/Create payment/network.har`,JSON.stringify({log:{version:`1.2`,creator:{name:`xReporter sample`,version:`1.0`},entries:[{startedDateTime:`2026-12-01T10:00:00.000Z`,time:142,request:{method:`POST`,url:`https://sandbox.example.dev/api/payments`},response:{status:200,content:{mimeType:`application/json`}}}]}},null,2)),Z(`api-pay-img`,`payments-api/02_Payments/Create payment/evidence.svg`,``,{kind:`image`,mime:`image/svg+xml`,isBinary:!0,size:1840,previewUrl:X(`Order #10482 Confirmed`,`Receipt RCPT-2026-104 captured after 200 OK response`,`#426e99`,`after`)})]},manual:{id:`sample-manual`,reportName:`Release 2.4 Manual QA`,summary:`Gherkin test scenarios, execution matrix CSV, and visual verification captures.`,entries:()=>[Z(`man-notes`,`release-qa/01_Summary/Release Sign-off.md`,`# Release 2.4 Manual QA

Exploratory pass across checkout and refund workflows.

- **Scope**: Checkout validation, promo redemption, receipt download
- **Environment**: Staging build \`2.4.18\`
- **Attachments**: Scenarios in Gherkin, execution matrix in CSV, before/after state captures`),Z(`man-feature`,`release-qa/02_Checkout/TC-104_Promo Code.feature`,`@checkout @smoke @REQ-204
Feature: Apply promo code at checkout

  Background:
    Given the user has an active cart totaling "$100.00"

  Scenario: Valid seasonal code discounts subtotal
    When the user submits code "SPRING20"
    Then the discount row shows "-$20.00"
    And the payable total updates to "$80.00"`),Z(`man-checkout-proof`,`release-qa/02_Checkout/checkout-verified.svg`,``,{kind:`image`,mime:`image/svg+xml`,isBinary:!0,size:1640,previewUrl:X(`TC-104 Verified`,`Discount row -$20.00 and total $80.00 rendered`,`#426e99`,`after`)}),Z(`man-csv`,`release-qa/02_Checkout/Execution Matrix.csv`,`Case ID,Title,Browser,Result,Owner,Requirement
TC-101,Guest checkout submit,Chromium 134,Passed,A. Patel,REQ-101
TC-102,Invalid card error focus,Firefox 136,Passed,A. Patel,REQ-102
TC-104,Promo code SPRING20 discount,WebKit 18,Passed,M. Chen,REQ-103
TC-108,Expired coupon inline banner,Chromium 134,Failed,M. Chen,REQ-103`),Z(`man-before`,`release-qa/03_Evidence/before-discount.svg`,``,{kind:`image`,mime:`image/svg+xml`,isBinary:!0,size:1720,previewUrl:X(`Checkout — Before Promo`,`Subtotal $100.00 awaiting promo verification`,`#c28128`,`before`)}),Z(`man-after`,`release-qa/03_Evidence/after-discount.svg`,``,{kind:`image`,mime:`image/svg+xml`,isBinary:!0,size:1790,previewUrl:X(`Checkout — After Promo`,`Promo SPRING20 applied · Total $80.00`,`#426e99`,`after`)})]},automation:{id:`sample-automation`,reportName:`CI Playwright Suite`,summary:`Sample Playwright JSON test run parsed into suite metrics, timings, and failure tracebacks.`,entries:()=>[Z(`auto-summary`,`ci-playwright/Run Notes.md`,`# Nightly E2E Run (#842)

Generated directly from Playwright JSON reporter output paired with environment metadata.`),Z(`auto-pw`,`ci-playwright/01_Test Results/playwright-report.json`,JSON.stringify({config:{rootDir:`/workspace/e2e`,workers:4},suites:[{title:`checkout.spec.ts`,specs:[{title:`completes checkout with saved card`,ok:!0,tests:[{results:[{status:`passed`,duration:1420}]}]},{title:`enforces idempotency on double submit`,ok:!0,tests:[{results:[{status:`passed`,duration:980}]}]},{title:`handles 504 gateway timeout banner`,ok:!1,tests:[{results:[{status:`failed`,duration:2150,error:{message:`Expected alert text 'Payment gateway timed out' to be visible within 5000ms`,stack:`Error: Expected alert text 'Payment gateway timed out' to be visible within 5000ms
    at checkout.spec.ts:74:19
    at checkout.spec.ts:68:5`}}]}]}]},{title:`auth.spec.ts`,specs:[{title:`rotates refresh token cleanly`,ok:!0,tests:[{results:[{status:`passed`,duration:640}]}]}]}],stats:{duration:5190,expected:3,unexpected:1,skipped:0,flaky:0}},null,2)),Z(`auto-env`,`ci-playwright/02_Config/environment.yaml`,`runner: ubuntu-24.04
browser: chromium-134
baseUrl: https://staging.example.dev
retries: 1
workers: 4`)]},incident:{id:`sample-incident`,reportName:`INC-419 Checkout 502`,summary:`Timeline notes, upstream gateway log, failing request/response pair, and config diff.`,entries:()=>[Z(`inc-postmortem`,`INC-419/Postmortem.md`,`# INC-419 — Checkout Gateway 502

- **Detected**: 14:12 UTC via synthetic probe
- **Root Cause**: Connection pool timeout exceeded upstream idle keepalive (4s vs 5s)
- **Mitigation**: Reverted \`pool_timeout_ms\` to \`3500\`; 0 errors after deploy`),Z(`inc-log`,`INC-419/01_Logs/gateway-edge.log`,`2026-12-07T14:12:03.112Z WARN  upstream_pool idle socket closed unexpectedly peer=10.4.18.92:8443
2026-12-07T14:12:03.114Z ERROR POST /api/payments -> 502 Bad Gateway trace=tr_9918c duration=12ms
2026-12-07T14:14:21.402Z INFO  config reloaded keepalive_ms=3500 health=ok`),Z(`inc-req`,`INC-419/02_Failing Call/request.json`,JSON.stringify({method:`POST`,url:`https://edge.example.dev/api/payments`,body:{orderId:`ord_9910`}},null,2)),Z(`inc-res`,`INC-419/02_Failing Call/response.json`,JSON.stringify({status:502,statusText:`Bad Gateway`,durationMs:12,body:{error:`upstream_reset`,traceId:`tr_9918c`}},null,2))]},universal:{id:`sample-universal`,reportName:`Weekly Delivery Bundle`,summary:`Release notes, API evidence and tabular metrics in one report.`,entries:()=>[Z(`uni-md`,`delivery-bundle/Summary.md`,`# Weekly Delivery Bundle

Any arbitrary folder hierarchy maps directly to navigable sections while keeping original files intact.`),Z(`uni-csv`,`delivery-bundle/01_Metrics/Latency Benchmarks.csv`,`Service,p50 (ms),p95 (ms),p99 (ms),Error Rate
auth-service,18,41,72,0.02%
payments-api,64,142,218,0.04%
search-index,12,29,48,0.00%`),Z(`uni-req`,`delivery-bundle/02_Smoke Check/request.json`,JSON.stringify({method:`GET`,url:`https://api.example.dev/health`},null,2)),Z(`uni-log`,`delivery-bundle/03_Operations/worker.log`,`09:10:17 INFO Deployment completed
09:10:24 INFO Health check returned 200`),Z(`uni-yaml`,`delivery-bundle/04_Configuration/worker.yaml`,`environment: staging
worker:
  concurrency: 4
  tracing: true`),Z(`uni-screenshot`,`delivery-bundle/05_Evidence/checkout.svg`,``,{kind:`image`,mime:`image/svg+xml`,isBinary:!0,previewUrl:X(`Checkout receipt`,`Sample confirmation`,`#426e99`,`after`)}),Z(`uni-res`,`delivery-bundle/02_Smoke Check/response.json`,JSON.stringify({status:200,durationMs:21,body:{ok:!0,region:`eu-west-1`}},null,2))]},data:{id:`sample-data`,reportName:`CSV & Benchmark Data`,summary:`Multi-file CSV & TSV datasets rendered as filterable, editable structured tables.`,entries:()=>[Z(`data-md`,`benchmarks/Methodology.md`,`# Q4 Export & Parser Benchmarks

Measured local browser parsing throughput on mixed QA artifacts.`),Z(`data-csv`,`benchmarks/01_Throughput/Parser Results.csv`,`Format,Fixture Size,Parse Time (ms),Memory Delta,Status
Playwright JSON,480 KB,14,1.2 MB,Verified
JUnit XML,310 KB,11,0.9 MB,Verified
HAR Archive,1.8 MB,42,3.4 MB,Verified
Multi-sheet XLSX,620 KB,38,2.1 MB,Verified`),Z(`data-tsv`,`benchmarks/02_Regions/Regional Latency.tsv`,`Region	Median (ms)	p95 (ms)	Availability
eu-west-1	42	108	99.98%
us-east-1	37	94	99.99%
ap-south-1	56	134	99.95%`)]},docs:{id:`sample-docs`,reportName:`Platform RFC-014`,summary:`Nested architecture notes, YAML config, and schema contracts arranged into readable chapters.`,entries:()=>[Z(`doc-rfc`,`rfc-014/01_Architecture/Overview.md`,`# RFC-014: Local-First Evidence Storage

## Decision
Persist full file blobs verbatim in IndexedDB while separating user edits into \`editedText\`.

## Guarantees
1. Originals remain immutable.
2. Self-contained HTML exports embed \`xReporter-data\` for offline viewing and re-import.`),Z(`doc-yaml`,`rfc-014/02_Configuration/retention-policy.yaml`,`storage:
  engine: indexeddb
  preserveOriginalBlob: true
  inlinePreviewLimitBytes: 3145728
  htmlReportScanLimitBytes: 33554432`)]},visual:{id:`sample-visual`,reportName:`UI Visual Review`,summary:`Paired before/after screenshots automatically rendered with interactive slider comparison.`,entries:()=>[Z(`vis-notes`,`visual-review/Notes.md`,"# Checkout Header Contrast Review\n\nPaired `before.svg` and `after.svg` files automatically generate interactive visual diffs."),Z(`vis-before`,`visual-review/01_Header States/before.svg`,``,{kind:`image`,mime:`image/svg+xml`,isBinary:!0,size:1680,previewUrl:X(`Checkout Header — Before`,`Draft badge using low-contrast amber tint`,`#c28128`,`before`)}),Z(`vis-after`,`visual-review/01_Header States/after.svg`,``,{kind:`image`,mime:`image/svg+xml`,isBinary:!0,size:1740,previewUrl:X(`Checkout Header — After`,`Confirmed state aligned to semantic token scale`,`#426e99`,`after`)})]}};function it(e){let t=e===`playwright-run`,n=t?`Playwright`:`JUnit`,r=t?`playwright-results.json`:`junit-results.xml`;return{id:`sample-${e}`,reportName:`Recorded browser run · ${n}`,recorded:!0,entries:()=>Object.entries(nt).filter(([e])=>!/^(playwright-results\.json|junit-results\.xml)$/.test(e)||e===r).map(([e,t],n)=>Z(`recorded-${n}`,`browser-run/${e}`,t))}}function at(e){if(e===`playwright-run`||e===`junit`)return it(e);let t=Fe[e];if(!t)return rt[e]||rt.api;let{name:n,file:r,data:i}=t;return{id:`sample-${e}`,reportName:n,entries:()=>[...e===`cucumber`?[Z(`refund-source`,`ci-cucumber/features/refunds.feature`,`@smoke @refunds
Feature: Refund eligibility
  Background:
    Given an order has settled

  Scenario: Refund a settled order
    When the customer requests a refund
    Then the refund is approved
    And the amount is "$89.00"`)]:[],Z(`${e}-run`,`ci-${e}/01_Results/${r}`,typeof i==`string`?i:JSON.stringify(i,null,2))]}}var ot=new Map,st=1765e9;function ct(e,t){let n=0,r=e=>{let i=e.id===`root`?`root`:`${t}_${++n}`,a=Array.isArray(e.children)?e.children.map(r):void 0;return a?{...e,id:i,children:a}:{...e,id:i}};return r(e)}function lt(e=`api`,t={}){let n=at(e);return{files:n.entries().map(e=>{let n=t[e.id]??e.text??``;!n&&e.previewUrl?.startsWith(`data:image/svg+xml;charset=utf-8,`)&&(n=decodeURIComponent(e.previewUrl.slice(33)));let r=new File([n],e.name,{type:e.mime||`text/plain`});return Object.defineProperty(r,"relativePath",{value:e.path}),r}),name:n.reportName}}function ut(e=`api`){if(ot.has(e))return ot.get(e);let t=at(e),n=t.entries().map(e=>({...e,ext:(e.name.match(/\.([a-z0-9]+)$/i)||[])[1]?.toLowerCase()||``})),{root:r,stats:i}=ve(n),a=ct(r,`sample_${e}`),o={id:t.id,schemaVersion:1,name:t.reportName,summary:t.summary,recorded:!!t.recorded,templateId:e,created_date:st,updated_date:st,root:a,files:n,stats:i,pinned:!1,favorite:!1,archived:!1};return ot.set(e,o),o}function dt(){let[e,t]=(0,R.useState)(null),[n,r]=(0,R.useState)(!1);return(0,R.useEffect)(()=>{let e=e=>{e.preventDefault(),t(e)},n=()=>t(null),i=!0;return navigator.serviceWorker?.ready.then(()=>{i&&r(!0)}),window.addEventListener(`beforeinstallprompt`,e),window.addEventListener(`appinstalled`,n),()=>{i=!1,window.removeEventListener(`beforeinstallprompt`,e),window.removeEventListener(`appinstalled`,n)}},[]),e?(0,B.jsx)(_,{variant:`subtle`,size:`md`,icon:`download`,onClick:async()=>{await e.prompt();let{outcome:n}=await e.userChoice;n===`accepted`&&t(null)},disabled:!n,"aria-label":n?`Install xReporter for offline use`:`Preparing offline files`,title:n?`Install xReporter for offline use`:`Preparing offline files`,children:(0,B.jsx)(`span`,{className:`hidden sm:inline`,children:n?`Install offline app`:`Preparing offline files`})}):null}function ft({icon:e,label:t,count:n,active:r,onClick:i,trailing:a}){return(0,B.jsxs)(`div`,{"data-current":r,className:A(`group flex items-center gap-1 rounded-lg pr-1 transition-colors`,r?`text-foreground`:`text-muted-foreground hover:bg-hover hover:text-foreground`),children:[(0,B.jsxs)(`button`,{type:`button`,"data-rail-item":``,onClick:i,className:`flex min-w-0 flex-1 items-center gap-2 px-2 py-1.5 text-left text-[12.5px]`,children:[(0,B.jsx)(j,{name:e,size:14,className:A(`shrink-0`,r?`text-foreground`:`text-subtle`)}),(0,B.jsx)(`span`,{className:A(`truncate`,r&&`font-medium`),children:t})]}),a,(0,B.jsx)(`span`,{className:`shrink-0 pr-1 text-[11px] tabular text-subtle`,children:n})]})}function pt({onHide:e,folders:t=[],counts:n={},active:r,onSelect:a,onCreate:o,onRename:s,onDelete:l,variant:u=`rail`}){if(u===`chips`){let e=[{id:`all`,label:`All reports`,count:n.all||0},{id:Ye,label:`Unfiled`,count:n.none||0},...t.map(e=>({id:e.id,label:e.name,count:n[e.id]||0}))];return(0,B.jsxs)(`div`,{className:`flex items-center gap-1.5 overflow-x-auto pb-1 md:hidden`,children:[e.map(e=>(0,B.jsxs)(`button`,{type:`button`,onClick:()=>a(e.id),className:A(`flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1 text-[12px] transition-colors`,r===e.id?`bg-accent font-medium text-foreground`:`bg-muted/60 text-muted-foreground`),children:[e.label,(0,B.jsx)(`span`,{className:`text-[10.5px] tabular text-subtle`,children:e.count})]},e.id)),(0,B.jsx)(`button`,{type:`button`,onClick:o,"aria-label":`New folder`,className:`grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-muted/60 text-subtle`,children:(0,B.jsx)(j,{name:`add`,size:14})})]})}return(0,B.jsxs)(i,{active:r,children:[(0,B.jsxs)(`div`,{className:`flex items-center justify-between px-2 pb-1`,children:[(0,B.jsx)(`span`,{className:`text-[10.5px] font-medium uppercase tracking-[0.08em] text-subtle`,children:`Folders`}),(0,B.jsxs)(`div`,{className:`ml-auto flex`,children:[(0,B.jsx)(x,{icon:`add`,label:`New folder`,size:14,onClick:o}),(0,B.jsx)(x,{icon:`outline`,label:`Hide folders (Ctrl+B)`,size:14,onClick:e})]})]}),(0,B.jsxs)(`div`,{className:`space-y-0.5`,children:[(0,B.jsx)(ft,{icon:`library`,label:`All reports`,count:n.all||0,active:r===`all`,onClick:()=>a(`all`)}),(0,B.jsx)(ft,{icon:`folderOpen`,label:`Unfiled`,count:n.none||0,active:r===Ye,onClick:()=>a(Ye)})]}),t.length?(0,B.jsx)(`div`,{className:`mt-3 space-y-0.5`,children:t.map(e=>(0,B.jsx)(ft,{icon:`folder`,label:e.name,count:n[e.id]||0,active:r===e.id,onClick:()=>a(e.id),trailing:(0,B.jsxs)(h,{trigger:(0,B.jsx)(x,{icon:`more`,label:`Actions for ${e.name}`,size:13,className:`h-6 w-6`}),children:[(0,B.jsx)(g,{icon:`edit`,onClick:()=>s?.(e),children:`Rename folder`}),(0,B.jsx)(c,{}),(0,B.jsx)(g,{icon:`delete`,danger:!0,onClick:()=>l(e),children:`Delete folder`})]})},e.id))}):(0,B.jsx)(`p`,{className:`mt-3 px-2 text-[11.5px] leading-relaxed text-subtle`,children:`Group reports into folders to keep a workspace tidy.`})]})}function mt({report:e,onOpen:n,onPin:r,actions:i=[],folderName:a=null,now:o}){let s=e.stats||{},l=s.files||0,u=s.folders||0;return(0,B.jsxs)(`div`,{"data-report-row":``,role:`button`,tabIndex:0,onClick:()=>n?.(e),onKeyDown:t=>{if(t.target===t.currentTarget){if([`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(t.key)){t.preventDefault();let e=Array.from(document.querySelectorAll(`[data-report-row]`)),n=e.indexOf(t.currentTarget);e[t.key===`Home`?0:t.key===`End`?e.length-1:n+(t.key===`ArrowUp`?-1:1)]?.focus()}else(t.key===`Enter`||t.key===` `)&&(t.preventDefault(),n?.(e))}},className:`group flex cursor-pointer items-center gap-3 px-4 py-3 transition-colors first:rounded-t-2xl last:rounded-b-2xl hover:bg-hover/60 focus-visible:bg-hover/60 focus-visible:outline-none`,children:[(0,B.jsx)(`div`,{className:`grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-muted text-muted-foreground`,children:(0,B.jsx)(j,{name:e.archived?`archiveBox`:`document`,size:16})}),(0,B.jsxs)(`div`,{className:`min-w-0 flex-1`,children:[(0,B.jsxs)(`div`,{className:`flex items-center gap-1.5`,children:[(0,B.jsx)(`span`,{className:`truncate text-[13.5px] font-medium text-foreground`,children:e.name}),e.pinned?(0,B.jsx)(j,{name:`pin`,size:12,className:`shrink-0 text-subtle`}):null]}),(0,B.jsxs)(`div`,{className:`mt-0.5 flex items-center gap-1.5 truncate text-[12px] tabular text-subtle`,children:[a?(0,B.jsxs)(`span`,{className:`flex shrink-0 items-center gap-1`,children:[(0,B.jsx)(j,{name:`folder`,size:11}),a,(0,B.jsx)(`span`,{className:`text-subtle`,children:`·`})]}):null,(0,B.jsxs)(`span`,{className:`truncate`,children:[F(l,`file`),` · `,F(u,`folder`),` · `,ye(s.size||0)]})]})]}),(0,B.jsx)(`span`,{className:`hidden shrink-0 text-[12px] tabular text-subtle sm:block`,children:be(e.updated_date,o)}),(0,B.jsxs)(`div`,{className:`flex shrink-0 items-center gap-0.5 transition-opacity md:opacity-0 md:focus-within:opacity-100 md:group-hover:opacity-100`,children:[(0,B.jsx)(x,{icon:`pin`,label:e.pinned?`Unpin report`:`Pin report`,size:14,active:e.pinned,onClick:t=>{t.stopPropagation(),r?.(e)}}),(0,B.jsx)(h,{trigger:(0,B.jsx)(x,{icon:`more`,label:`Report actions`,size:15}),children:i.map((e,t)=>e===`-`?(0,B.jsx)(c,{},`sep-${t}`):(0,B.jsx)(g,{icon:e.icon,danger:e.danger,onClick:e.onClick,children:e.label},e.label))}),(0,B.jsx)(t,{local:!0,path:`/report/`+encodeURIComponent(e.id)+`/`+(e.defaultView===`dashboard`?`dashboard`:`document`),label:e.name})]})]})}function ht({onFilesSelected:e,onEntriesCollected:t,dragging:n=!1,onPasteClick:r,trySample:i=null,busy:a=!1,title:o=`Drop files or folders anywhere`,subtitle:s=`Files, ZIP archives and previous exports`,className:c}){let l=(0,R.useRef)(null),u=(0,R.useRef)(null),d=async()=>{if(!a){if(t&&re())try{let e=await oe();if(e.status===`cancelled`)return;if(e.status===`ok`){t(e.entries,e.issues);return}}catch{}l.current?.click()}},f=()=>{a||u.current?.click()},p=(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(`input`,{ref:l,type:`file`,webkitdirectory:``,directory:``,multiple:!0,tabIndex:-1,"aria-hidden":`true`,className:`sr-only`,onChange:t=>{let n=t.target.files;n?.length&&e?.(n,{source:`folder`}),t.target.value=``}}),(0,B.jsx)(`input`,{ref:u,type:`file`,multiple:!0,tabIndex:-1,"aria-hidden":`true`,className:`sr-only`,onChange:t=>{let n=t.target.files;n?.length&&e?.(n,{source:`files`}),t.target.value=``}})]});return i?(0,B.jsxs)(`div`,{className:`launch-pick`,"data-dragging":n,role:`region`,"aria-label":`Drop files or folders`,children:[p,(0,B.jsxs)(`div`,{children:[(0,B.jsx)(_,{icon:`folderUp`,variant:`primary`,disabled:a,onClick:d,children:`Choose folder`}),(0,B.jsx)(_,{variant:`secondary`,icon:`layers`,disabled:a,onClick:i,children:`Try a sample report`})]}),(0,B.jsxs)(`div`,{className:`pick-alt`,"aria-live":`polite`,children:[(0,B.jsx)(j,{name:`folderUp`,size:19}),n?`Release to review files`:`Drop files or folders here`,(0,B.jsx)(`span`,{children:`·`}),(0,B.jsx)(`button`,{disabled:a,onClick:f,children:`Choose files`}),(0,B.jsx)(`span`,{children:`·`}),(0,B.jsx)(`button`,{disabled:a,onClick:r,children:`Paste content`})]})]}):(0,B.jsxs)(`section`,{"aria-label":`Create a report`,className:A(`flex w-full flex-col justify-between gap-4 rounded-[var(--radius-panel)] bg-card px-5 py-4 shadow-soft transition-[background-color,box-shadow] duration-150 sm:px-6 lg:min-h-[104px] lg:flex-row lg:items-center lg:gap-6`,n&&`bg-hover text-foreground`,c),children:[p,(0,B.jsxs)(`div`,{className:`flex min-w-0 items-center gap-4`,children:[(0,B.jsx)(j,{name:a?`loader`:`folderUp`,size:28,strokeWidth:1.35,className:A(`shrink-0 text-muted-foreground transition-transform duration-150 motion-reduce:transition-none`,n&&`scale-105 text-foreground`,a&&`animate-spin`)}),(0,B.jsxs)(`div`,{className:`min-w-0`,children:[(0,B.jsx)(`p`,{"aria-live":`polite`,className:`text-[15.5px] font-semibold leading-snug tracking-[-0.01em] text-foreground sm:text-[16px]`,children:n?`Release to review files`:o}),(0,B.jsx)(`p`,{className:`mt-0.5 text-[12.5px] leading-snug text-muted-foreground`,children:s})]})]}),(0,B.jsxs)(`div`,{className:`flex w-full shrink-0 flex-col gap-2 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-2.5`,children:[(0,B.jsx)(_,{variant:`primary`,size:`md`,icon:`folderUp`,disabled:a,loading:a,onClick:d,className:`w-full sm:w-auto`,children:`Choose folder`}),(0,B.jsx)(_,{variant:`secondary`,size:`md`,icon:`document`,disabled:a,onClick:f,className:`w-full sm:w-auto`,children:`Choose files`}),r?(0,B.jsx)(_,{variant:`secondary`,size:`md`,icon:`paste`,disabled:a,onClick:r,className:`w-full sm:w-auto`,children:`Paste content`}):null]})]})}var Q=e=>e?.editedText??e?.text??``;function gt(e){try{return JSON.parse(Q(e))}catch{return null}}var $=e=>Number.isFinite(e)?Number(e.toFixed(2)):`—`,_t=(e,t)=>t?Math.round(e/t*100)+`%`:`—`;function vt({headers:e,rows:t,action:n}){return(0,B.jsx)(`div`,{className:`dash-scroll`,children:(0,B.jsxs)(`table`,{children:[(0,B.jsx)(`thead`,{children:(0,B.jsx)(`tr`,{children:e.map(e=>(0,B.jsx)(`th`,{children:e},e))})}),(0,B.jsx)(`tbody`,{children:t.map((e,t)=>(0,B.jsx)(`tr`,{children:e.map((e,r)=>(0,B.jsx)(`td`,{children:!r&&n?(0,B.jsxs)(`button`,{onClick:()=>n(t),children:[e,` ↗`]}):e},r))},t))})]})})}function yt({parts:e}){let t=e.reduce((e,t)=>e+t[1],0);return(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(`div`,{className:`dash-stack`,children:e.map(([e,n,r])=>n>0?(0,B.jsx)(`i`,{style:{width:_t(n,t),background:`hsl(var(--`+r+`))`}},e):null)}),(0,B.jsx)(`div`,{className:`dash-key`,children:e.map(([e,t,n])=>(0,B.jsxs)(`span`,{children:[(0,B.jsx)(`i`,{style:{background:`hsl(var(--`+n+`))`}}),t,` `,e]},e))})]})}function bt(e,t){let n=new Map;for(let r of e){let e=r[t]||`Unassigned`;n.set(e,[...n.get(e)||[],r])}return[...n.entries()]}function xt({pair:e,open:t}){let[n,r]=(0,R.useState)(`Comparing…`);return(0,R.useEffect)(()=>{let t=!0;if(e.length!==2)r(`Missing image`);else return Promise.all(e.map(async e=>{let t=new Image;return t.src=e.previewUrl,await t.decode(),t})).then(([e,n])=>{if(!t)return;if(e.width!==n.width||e.height!==n.height)return r(`Dimensions changed`);let i=document.createElement(`canvas`);i.width=e.width,i.height=e.height;let a=i.getContext(`2d`,{willReadFrequently:!0}),o=t=>(a.clearRect(0,0,e.width,e.height),a.drawImage(t,0,0),a.getImageData(0,0,e.width,e.height).data),s=o(e),c=o(n),l=0;for(let e=0;e<s.length;e+=4)(s[e]!==c[e]||s[e+1]!==c[e+1]||s[e+2]!==c[e+2]||s[e+3]!==c[e+3])&&l++;r(l?l.toLocaleString()+` pixels changed · `+$(l*400/s.length)+`%`:`Identical`)}).catch(()=>{t&&r(`Comparison unavailable`)}),()=>{t=!1}},[e[0]?.previewUrl,e[1]?.previewUrl]),(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(`div`,{className:`dash-pair`,children:e.map(e=>(0,B.jsxs)(`button`,{onClick:()=>t(e),children:[(0,B.jsx)(`img`,{src:e.previewUrl,alt:e.name}),e.name]},e.id))}),(0,B.jsx)(`strong`,{children:n})]})}function St({cat:e,files:t,open:n,inspect:r}){let i=[],a=null,o=``,s=[],c=t.filter(e=>[`csv`,`tsv`].includes(e.kind)).map(e=>({...I(Q(e),e.kind===`tsv`?`	`:`,`),f:e})),l=Object.entries(t.reduce((e,t)=>(e[t.kind]=(e[t.kind]||0)+1,e),{})).map(([e,t])=>e.toUpperCase()+` `+t).join(` · `),u=(e,t)=>s.push([e,()=>n(t)]);if(e===`Manual QA`){let{f:e,headers:t,rows:n}=c[0],r=e=>t.indexOf(e),s=e=>String(e[r(`Result`)]||``).toLowerCase(),l=[[`Passed`,0,`success`],[`Failed`,0,`destructive`],[`Blocked`,0,`warning`],[`Not run`,0,`subtle`]];for(let t of n){let n=l.findIndex(e=>String(e[0]).toLowerCase()===s(t)),i=n>=0?l[n]:l[3];i[1]++,n!==0&&u(t[0]+` · `+t[1]+` · `+(t[r(`Result`)]||`Not run`),e)}i=l;let d=n.filter(e=>e[r(`Requirement`)]).length;o=`Execution results`,a=(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(yt,{parts:l}),(0,B.jsxs)(`p`,{children:[d,` of `,n.length,` cases linked to requirements ·`,` `,new Set(n.map(e=>e[r(`Requirement`)]).filter(Boolean)).size,` `,`distinct requirements`]}),[`Browser`,`Owner`].map(e=>(0,B.jsx)(vt,{headers:[e,`Passed`,`Failed`,`Blocked`,`Not run`],rows:bt(n,r(e)).map(([e,t])=>[e,...l.map(([e])=>t.filter(t=>s(t)===String(e).toLowerCase()).length)])},e))]})}else if(e===`Automation`){let e=t.find(e=>e.tests)?.tests?.cases||[],n=t=>e.filter(e=>e.status===t).length,c=n(`passed`),l=n(`failed`),u=c+l,d=e.filter(e=>e.status!==`skipped`&&Number.isFinite(e.duration)).sort((e,t)=>t.duration-e.duration).slice(0,5);i=[[`Pass rate`,_t(c,u),`success`,c+` / `+u+` executed`],[`Failed`,l,`destructive`],[`Flaky`,e.filter(e=>e.flaky).length,`warning`],[`Skipped`,n(`skipped`)]],o=`Run outcomes`;let f=e.filter(e=>e.status===`failed`);for(let t of e.filter(e=>e.status===`failed`||e.flaky)){let n=t.message?f.filter(e=>e.message===t.message).length:0;s.push([t.name+` · `+(t.message?.split(`
`)[0]||t.status)+(n>1?` · repeated `+n+` times`:``),()=>r(e.indexOf(t))])}a=(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(yt,{parts:[[`Passed`,c,`success`],[`Failed`,l,`destructive`],[`Skipped`,n(`skipped`),`subtle`],[`Other`,e.length-u-n(`skipped`),`muted`]]}),(0,B.jsx)(`h3`,{children:`Slowest tests`}),d.map((t,n)=>(0,B.jsxs)(`button`,{className:`dash-time`,onClick:()=>r(e.indexOf(t)),children:[(0,B.jsx)(`span`,{children:t.name}),(0,B.jsx)(`b`,{style:{width:_t(t.duration,d[0].duration)}}),(0,B.jsxs)(`span`,{children:[$(t.duration*1e3),` ms`]})]},n))]})}else if(e===`API`){let e=t.filter(e=>e.name===`response.json`).map(e=>({f:e,req:gt(t.find(t=>t.path===e.path.replace(/response\.json$/,`request.json`))),res:gt(e)})),r=e=>!e.req?.url||!e.res?.status||e.res.status>=400,s=e.map(e=>e.res?.durationMs).filter(Number.isFinite);i=[[`Calls`,e.length],[`Failed or incomplete`,e.filter(r).length,`destructive`],[`Mean latency`,s.length?$(s.reduce((e,t)=>e+t,0)/s.length)+` ms`:`—`],[`Slowest`,s.length?Math.max(...s)+` ms`:`—`]],o=`Endpoint latency`,a=(0,B.jsxs)(B.Fragment,{children:[e.map(({req:e,res:t,f:r})=>(0,B.jsxs)(`button`,{className:`dash-time`,onClick:()=>n(r),children:[(0,B.jsxs)(`span`,{children:[e?.method,` `,e?.url?.replace(/^https?:\/\/[^/]+/,``)||`Missing request`,` `,`· `,t?.status||`Invalid response`]}),(0,B.jsx)(`b`,{style:{width:_t(t?.durationMs||0,Math.max(1,...s))}}),(0,B.jsxs)(`span`,{children:[t?.durationMs??`—`,` ms`]})]},r.id)),(0,B.jsx)(`p`,{children:`Request and response pairs only. HAR entries are listed as supporting evidence.`})]}),e.filter(r).forEach(e=>u((e.req?.url||e.f.path)+` · `+(e.res?.status||`Check response`),e.f))}else if(e===`Data & CSV`){let e=[];c.forEach(({f:t,headers:n,rows:r})=>{r.forEach((e,r)=>{(e.length!==n.length||e.some(e=>!String(e).trim()))&&u(t.name+` · row `+(r+2)+` has missing or extra fields`,t)}),n.forEach((n,i)=>{let a=r.map(e=>String(e[i]??``).trim()).filter(Boolean),o=a.map(Number).filter(Number.isFinite).sort((e,t)=>e-t);o.length&&(o.length!==a.length&&u(t.name+` · `+n+` contains mixed types`,t),e.push([n,$(o[0]),$(o.reduce((e,t)=>e+t,0)/o.length),$(o[Math.ceil(.95*o.length)-1]),t]))})}),i=[[`Tables`,c.length],[`Rows`,c.reduce((e,t)=>e+t.rows.length,0)],[`Columns`,c.reduce((e,t)=>e+t.headers.length,0)],[`Issues`,s.length]],o=`Numeric columns`,a=(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(vt,{headers:[`Column`,`Min`,`Mean`,`P95`],rows:e.map(e=>e.slice(0,4)),action:t=>n(e[t][4])}),(0,B.jsx)(`p`,{children:`Nearest-rank p95 of numeric cells. Select a column to open its table.`})]})}else if(e===`Visual QA`){let e=[`vis-before`,`vis-after`].map(e=>t.find(t=>t.id===e)).filter(Boolean);i=[[`Image pairs`,+(e.length===2)],[`Captures`,e.length],[`Review`,`Manual`]],o=`Header comparison`,a=(0,B.jsx)(xt,{pair:e,open:n}),e.length&&u(`Inspect the contrast change with the divider`,e[0])}else if(e===`Incident`){let e=t.find(e=>e.kind===`log`),n=t.find(e=>e.kind===`md`),r=t.find(e=>e.name===`response.json`),s=e=>Q(n).split(`
`).find(t=>t.includes(`**`+e+`**`))?.split(`**: `)[1],c=Q(e).split(`
`).filter(Boolean);o=`Incident timeline · UTC`,i=[[`Severity`,s(`Severity`)||`Unspecified`],[`HTTP status`,gt(r)?.status||`—`],[`Log events`,c.length]],a=(0,B.jsxs)(B.Fragment,{children:[(0,B.jsxs)(`p`,{children:[(0,B.jsx)(`strong`,{children:`Root cause`}),` · `,s(`Root Cause`)||`Not recorded`]}),(0,B.jsx)(`ol`,{children:c.map((e,t)=>(0,B.jsxs)(`li`,{children:[e.slice(11,19),` · `,e.slice(25)]},t))}),(0,B.jsxs)(`p`,{children:[(0,B.jsx)(`strong`,{children:`Mitigation`}),` · `,s(`Mitigation`)||`Not recorded`]})]}),u(`Inspect the failed response`,r),u(`View gateway logs`,e)}else{let r=t.filter(e=>e.kind===`md`),s=r.flatMap(e=>Q(e).split(`
`).filter(e=>e.startsWith(`#`)));i=[[`Documents`,r.length],[`Headings`,s.length],[`Supporting files`,t.length-r.length]],o=e===`All files`?`Evidence index`:`Document outline`,a=(0,B.jsx)(B.Fragment,{children:t.map(e=>(0,B.jsxs)(`button`,{className:`dash-link`,onClick:()=>n(e),children:[e.name,` `,(0,B.jsx)(j,{name:`arrowRight`,size:14})]},e.id))}),t.filter(e=>/ERROR|TODO|FIXME/.test(Q(e))).forEach(e=>u(e.name+` · Review flagged lines`,e))}return(0,B.jsxs)(`section`,{className:`template-dash`,children:[(0,B.jsx)(`div`,{className:`dash-cards`,children:i.map(([e,t,n,r])=>(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`span`,{children:e}),(0,B.jsx)(`strong`,{style:{color:n?`hsl(var(--`+n+`))`:void 0},children:t}),r&&(0,B.jsx)(`small`,{children:r})]},e))}),(0,B.jsxs)(`div`,{className:`dash-body`,children:[(0,B.jsxs)(`article`,{children:[(0,B.jsx)(`h3`,{children:o}),a]}),(0,B.jsxs)(`aside`,{children:[(0,B.jsxs)(`article`,{children:[(0,B.jsx)(`h3`,{children:`Needs attention`}),s.length?s.map(([e,t],n)=>(0,B.jsxs)(`button`,{className:`dash-link`,onClick:t,children:[e,(0,B.jsx)(j,{name:`arrowRight`,size:14})]},n)):(0,B.jsx)(`p`,{children:`No issues detected in this sample.`})]}),(0,B.jsxs)(`article`,{children:[(0,B.jsx)(`h3`,{children:`Contents`}),(0,B.jsx)(`p`,{children:l})]})]})]})]})}var Ct=[`All files`,`API`,`Manual QA`,`Automation`,`Incident`,`Data & CSV`,`Docs & Specs`,`Visual QA`],wt=[`Playwright`,`Cypress`,`Selenium`,`JUnit`,`TestNG`,`Cucumber`,`CTRF`,`Jest`];function Tt({kind:e=``,rail:r,toggleRail:a,onOpenFullExample:s,openingExample:c}){let l=de(),u=o(),d=new URLSearchParams(l.searchStr),f=[...Ie,...Re,...L].find(e=>e.id===d.get(`template`)),p=f&&L.some(e=>e.id===f.id),[m,h]=(0,R.useState)(f?p?`Automation`:f.label:e===`Docs`?`Docs & Specs`:`Automation`),[g,ee]=(0,R.useState)(p?f.label:`Playwright`),[v,te]=(0,R.useState)(p?d.get(`mode`)===`Dashboard`?`Dashboard`:d.get(`mode`)===`Source`?`Source`:`Tests`:f?[`Source`,`Dashboard`].includes(d.get(`mode`))?d.get(`mode`):`Document`:e===`Docs`?`Document`:`Tests`),[ne,y]=(0,R.useState)(Math.max(0,Number(d.get(`file`))||0)),[re,ie]=(0,R.useState)(48);(0,R.useEffect)(()=>{if(f||e)return;let t=localStorage.getItem(`xr:template-framework`);L.some(e=>e.label===t)&&ee(t)},[]);let b=m===`Automation`,x=b?g:m,S={"All files":`Import files`,API:`API evidence`,Selenium:`Selenium`,JUnit:`JUnit`}[x]||x,C=(e,t,n)=>(0,B.jsx)(ze,{variant:`segmented`,ariaLabel:e.join(` / `),options:e.map(e=>({label:e,value:e})),value:t,onChange:n});function w(e,t=g){let n=(e===`Automation`?L:[...Ie,...Re]).find(n=>n.label===(e===`Automation`?t:e))?.id;u({to:`/`,search:{template:n},hash:`examples`,replace:!0,resetScroll:!1,hashScrollIntoView:!1}),h(e),ee(t),e===`Automation`&&localStorage.setItem(`xr:template-framework`,t),y(0),te(e===`Automation`?`Tests`:`Document`)}let T=(b?L:[...Ie,...Re]).find(e=>e.label===x),E=ut(T.id),[ae,D]=(0,R.useState)({}),O=ae[T.id]||{},k=[...E.files].sort((e,t)=>Number(!!t.tests)-Number(!!e.tests)||Number([`csv`,`tsv`,`xlsx`].includes(t.kind))-Number([`csv`,`tsv`,`xlsx`].includes(e.kind))),A=k[ne]||k[0],j={...A,editedText:O[A.id]??null},oe=m===`Manual QA`&&j.kind===`csv`?I(j.editedText??j.text??``):null,M=oe?.headers.indexOf(`Result`)??-1,N=`/?`+new URLSearchParams({template:T.id,mode:v,file:String(ne)}).toString()+`#examples`,P=e=>{let t={...O};e===null?delete t[j.id]:t[j.id]=e,D({...ae,[T.id]:t})};return(0,B.jsxs)(B.Fragment,{children:[(0,B.jsxs)(`section`,{"data-auto":b,className:`template-stage`,"aria-label":`Template preview`,children:[(0,B.jsxs)(`div`,{className:`mb-3 flex flex-wrap items-center justify-between gap-2`,children:[(0,B.jsx)(`p`,{children:{"Manual QA":`Change a result, then open Dashboard to review the totals.`,API:`Open a request and compare its JSON with the response.`,Automation:`Filter by result, then open a test to inspect its steps and evidence.`,Incident:`Follow the incident from detection through mitigation.`,"Data & CSV":`Edit a cell, then switch to Source to check the CSV.`,"Docs & Specs":`Switch between the rendered document and its source.`,"Visual QA":`Drag the divider to compare the two screenshots.`}[m]||`Select a file in the outline to preview its contents.`}),(0,B.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,B.jsx)(`small`,{children:`Sample data`}),(0,B.jsx)(t,{path:`/#examples`,label:`templates`})]})]}),e!==`Automation`&&C(Ct.filter(t=>!e||t!==`Automation`),m,e=>w(e)),(0,B.jsxs)(`div`,{className:`template-bar`,children:[b&&(0,B.jsx)(ue,{ariaLabel:`Automation framework`,value:g,options:wt,onChange:e=>w(m,e)}),C([b?`Tests`:`Document`,`Dashboard`,`Source`],v,te),(0,B.jsxs)(se,{className:`template-guide`,to:`/docs`,search:{page:Le(S)},children:[x,` guide →`]}),(0,B.jsx)(t,{path:N,label:x+` template`})]}),(0,B.jsx)(`div`,{className:`preview-body`,children:b&&v===`Tests`?(0,B.jsx)(Ne,{templatePath:N,sidebar:r,onToggleSidebar:a,tests:j.tests,title:j.name,sourcePath:j.path,doc:E},g):v===`Dashboard`?(0,B.jsx)(St,{cat:m,files:k.map(e=>({...e,editedText:O[e.id]})),open:e=>{y(k.findIndex(t=>t.id===e.id)),te(`Document`)},inspect:e=>{y(0),te(`Tests`),u({to:`/`,hash:`examples`,search:{template:T.id,mode:`Tests`,test:e,result:k[0].path}})}}):(0,B.jsxs)(`div`,{className:`xr-template-reader`,children:[!r&&(0,B.jsx)(`div`,{className:`rail-heading`,children:(0,B.jsx)(n,{open:!1,toggle:a})}),r&&(0,B.jsxs)(i,{active:j.id,children:[(0,B.jsxs)(`div`,{className:`rail-heading`,children:[(0,B.jsxs)(`span`,{children:[`Outline · `,k.length]}),(0,B.jsx)(n,{open:!0,toggle:a})]}),k.map((e,t)=>(0,B.jsx)(_,{"data-current":e.id===j.id,"data-rail-item":``,variant:`ghost`,icon:e.table?`table`:`document`,onClick:()=>{y(t),m===`Visual QA`&&ie(e.id===`vis-before`?100:0)},title:e.path,children:e.name},e.id))]}),(0,B.jsxs)(`section`,{className:`xr-template-content`,children:[M>=0&&v===`Document`&&(0,B.jsx)(`div`,{className:`mb-3 flex gap-4 text-sm`,children:[`Passed`,`Failed`,`Skipped`].map(e=>(0,B.jsxs)(`span`,{className:e===`Passed`?`text-success`:e===`Failed`?`text-destructive`:`text-muted-foreground`,children:[oe.rows.filter(t=>t[M]===e).length,` `,e.toLowerCase()]},e))}),m===`Incident`&&v===`Document`&&(0,B.jsxs)(`ol`,{className:`mb-5 space-y-2 rounded-xl bg-card p-4 text-sm`,children:[(0,B.jsx)(`li`,{children:`14:12 UTC · Synthetic probe detected checkout errors`}),(0,B.jsx)(`li`,{children:`Mitigation · Reverted the connection pool timeout`}),(0,B.jsx)(`li`,{children:`After deployment · No further errors recorded`})]}),v===`Source`?(0,B.jsx)(Me,{title:j.name,language:j.kind,children:j.editedText??j.text??j.path}):(m!==`Visual QA`||j.kind!==`image`)&&(0,B.jsx)(Se,{file:j,doc:E,node:null,onSaveText:j.text==null?void 0:P,onRestore:()=>P(null)},j.id),v!==`Source`&&m===`Visual QA`&&j.kind===`image`?(0,B.jsxs)(B.Fragment,{children:[(0,B.jsxs)(`div`,{className:`compare`,children:[(0,B.jsx)(`img`,{alt:`Updated checkout header`,src:k.find(e=>e.id===`vis-after`)?.previewUrl}),(0,B.jsx)(`img`,{alt:`Baseline checkout`,style:{clipPath:`inset(0 `+(100-re)+`% 0 0)`},src:k.find(e=>e.id===`vis-before`)?.previewUrl})]}),(0,B.jsx)(`input`,{"aria-label":`Comparison divider`,type:`range`,value:re,onChange:e=>ie(Number(e.target.value))})]}):null]})]})})]}),T&&(0,B.jsxs)(_,{size:`sm`,iconRight:`arrowRight`,disabled:c,onClick:()=>s(T.id,v,O),children:[`Open full `,x,` example`]})]})}var Et=s({component:()=>Pt}),Dt=(0,R.lazy)(()=>T(()=>import(`./ImportDialog-RXYs1qpH.js`),__vite__mapDeps([2,0,1,3,4,5,6,7,8,9,10,11]))),Ot=(0,R.lazy)(()=>T(()=>import(`./ExportDialog-DODvku73.js`).then(e=>e.n),__vite__mapDeps([12,0,1,13,14,15,7,10,5,9,16,17,18,19,3,20,11,21,22,23,24,25,26,8]))),kt=(0,R.lazy)(()=>T(()=>import(`./CommandPalette-Bhsd7GV_.js`).then(e=>e.n),__vite__mapDeps([27,0,1,20,16,3,5,7,11,24]))),At=(0,R.lazy)(()=>T(()=>import(`./RunsDialog-xoV5He-L.js`),__vite__mapDeps([28,0,1,9,10,5,13,14,15,7,16,17,18,19,3,20,11,21,22,23,24,25,26,8]))),jt=(0,R.lazy)(()=>T(()=>import(`./SettingsDialog-CqAFgIQv.js`).then(e=>e.n),__vite__mapDeps([29,0,1,3,11,5,20,16,7]))),Mt=()=>()=>{},Nt=[{value:`updated`,label:`Recently updated`},{value:`name`,label:`Name (A–Z)`},{value:`size`,label:`Largest size`}];function Pt(){let i=de(),a=(0,R.useSyncExternalStore)(Mt,()=>!0,()=>!1),s=o();(0,R.useEffect)(()=>{i.searchStr||i.hash||sessionStorage.getItem(`xr:entered`)||sessionStorage.getItem(`xr:connected:`+ce())||(sessionStorage.setItem(`xr:entered`,`1`),s({to:`/docs`,replace:!0}))},[]);let c=a?i.hash===`runs`?`runs`:i.hash===`examples`||i.search.template?`templates`:`reports`:`reports`,[f,m]=(0,R.useState)(!1),h=()=>(matchMedia(`(max-width: 860px)`).matches?`xr:small-rail:`:`xr:rail:`)+c;(0,R.useEffect)(()=>{let e=localStorage.getItem(h());m(e?e===`open`:!matchMedia(`(max-width: 860px)`).matches)},[c]);let g=()=>{localStorage.setItem(h(),f?`closed`:`open`),m(!f)};r(g,c!==`runs`);let v=e=>{if(sessionStorage.setItem(`xr:entered`,`1`),e===`docs`)return s({to:`/docs`});s({to:`/`,hash:e===`templates`?`examples`:e===`runs`?`runs`:``,search:{},replace:!0})};(0,R.useEffect)(()=>{let e=`xr:connected:`+ce(),t=sessionStorage.getItem(e);t&&(sessionStorage.removeItem(e),s({to:`/report/$reportId/dashboard`,params:{reportId:t},search:{view:`tests`},replace:!0}))},[]);let[ne,y]=(0,R.useState)(!1),[b,x]=(0,R.useState)(!1),[S,C]=(0,R.useState)({open:!1,mode:`review`,entries:null,issues:null}),[w,E]=(0,R.useState)(!1),[ae,D]=(0,R.useState)(``),k=(0,R.useRef)(0),[oe,M]=(0,R.useState)(!1),[N,se]=(0,R.useState)(`all`),[P,le]=(0,R.useState)(``),[F,fe]=(0,R.useState)(`updated`),I=`xr:library:`+ce(),[pe,he]=(0,R.useState)(!1),[ve,be]=(0,R.useState)(!1),[Se,Me]=(0,R.useState)(null),[Ne,Pe]=(0,R.useState)(null),[Fe,L]=(0,R.useState)(``),[Ie,Le]=(0,R.useState)(null),[Re,ze]=(0,R.useState)(`root`),[z,Be]=(0,R.useState)(null),[V,H]=(0,R.useState)(null),[U,Ve]=(0,R.useState)(null),[W,He]=(0,R.useState)({connected:!1,handleName:null,needsPermission:!1,syncing:!1}),{data:G=[],refetch:Ue}=Je({queryKey:[`library`],queryFn:()=>Oe({includeArchived:!0})}),{data:K=[],refetch:We,isSuccess:Ge}=Je({queryKey:[`folders`],queryFn:()=>Ze()});(0,R.useEffect)(()=>{if(Ge&&!pe){try{let e=JSON.parse(localStorage.getItem(I)||`{}`);[`updated`,`name`,`size`].includes(e.sortBy)&&fe(e.sortBy),(e.activeFolder===`none`||K.some(t=>t.id===e.activeFolder))&&se(e.activeFolder)}catch{}he(!0)}},[Ge,pe,K,I]),(0,R.useEffect)(()=>{if(pe)try{localStorage.setItem(I,JSON.stringify({sortBy:F,activeFolder:N}))}catch{}},[pe,F,N,I]);let{data:Ke=0,refetch:qe}=Je({queryKey:[`storage-usage`],queryFn:()=>je()}),q=(0,R.useCallback)(async()=>{await Promise.all([Ue(),We(),qe()])},[We,Ue,qe]),J=(0,R.useCallback)(async({requestPermission:e=!1,silent:t=!0,pickIfMissing:n=!1}={})=>{He(e=>({...e,syncing:!0}));try{let r=await Ce({requestPermission:e});!r.connected&&n&&re()&&(await ie(),r=await Ce({requestPermission:!0})),He({connected:!!r.connected,handleName:r.handleName||null,needsPermission:!!r.needsPermission,syncing:!1});let i=(r.added||0)+(r.updated||0)+(r.importedRaw||0);return i>0&&await q(),t||(r.connected?r.needsPermission?O.error(`Grant read access to "${r.handleName}" to restore reports.`):i>0?O.success(`Synced ${i} report${i===1?``:`s`} from "${r.handleName}"`):O.success(`"${r.handleName}" is up to date (${r.totalOnDisk} reports)`):O.info(`Choose a local workspace folder to keep reports synced.`)),r}catch(e){return He(e=>({...e,syncing:!1})),!t&&e?.name!==`AbortError`&&O.error(e?.message||`Could not sync workspace folder.`),null}},[q]);(0,R.useEffect)(()=>{J({requestPermission:!1,silent:!0});let e=()=>{document.visibilityState!==`hidden`&&J({requestPermission:!1,silent:!0})};return window.addEventListener(`focus`,e),document.addEventListener(`visibilitychange`,e),()=>{window.removeEventListener(`focus`,e),document.removeEventListener(`visibilitychange`,e)}},[J]),(0,R.useEffect)(()=>{c===`reports`&&J({requestPermission:!1,silent:!0})},[c,J]),xe((0,R.useMemo)(()=>({"mod+k":e=>{e.preventDefault(),y(e=>!e)},"mod+,":e=>{e.preventDefault(),x(!0)}}),[]));let Y=(0,R.useCallback)((e,t=!1,n=!1)=>{if(!e?.id)return;let r=n&&e.files?.find(e=>e.tests?.cases?.some(e=>e.status===`failed`)),a=e.defaultView===`dashboard`?`dashboard`:`document`;s({to:`/report/$reportId/${a}`,params:{reportId:e.id},search:r?{result:r.id,test:r.tests.cases.findIndex(e=>e.status===`failed`)}:{},replace:i.hash.startsWith(`try-`),state:{startEditing:t}})},[s,i.hash]),Xe=async()=>{if(!w){E(!0);try{let{createReportFromEntries:e}=await T(async()=>{let{createReportFromEntries:e}=await import(`./import-DNkJjj87.js`).then(e=>e.o);return{createReportFromEntries:e}},__vite__mapDeps([6,5,0,1,4,7])),t=await e([],`Untitled note`);t.root.children.push({..._e(`Notes`),children:[me()]}),await Ee(ge(t)),c===`reports`&&N!==`all`&&N!==`none`&&await et(t.id,N),await q(),Y(t,!0)}catch(e){O.error(e?.message||`Could not start a note`)}finally{E(!1)}}},nt=async()=>{if(!w){if(!re())O.info(`Connecting a folder requires a browser with local folder access. Choose files or a folder to import results instead.`);else{E(!0),D(`Choose your automation results folder.`);try{let e=await window.showDirectoryPicker({id:`xreporter-automation`,mode:`read`});D(`Reading automation results…`);let{connectRepository:t}=await T(async()=>{let{connectRepository:e}=await import(`./automation-folder-BkSPAbXt.js`).then(e=>e.r);return{connectRepository:e}},__vite__mapDeps([30,23,0,1,6,5,4,7,11])),{doc:n,targetId:r,switchRequired:i}=await t(e,e=>D(`Scanned ${e} files.`));if(i){sessionStorage.setItem(`xr:connected:`+r,n.id),ee(r);return}await q(),await s({to:`/report/$reportId/dashboard`,params:{reportId:n.id},search:{view:`tests`}}),O.success(`Connected ${e.name}`)}catch(e){e instanceof Error&&e.name!==`AbortError`&&O.error(e.message)}finally{D(``),E(!1)}}}},X=(0,R.useCallback)(async(e,t=[])=>{if(!e.length)t.length?O.error(`Could not read selected files.`):O.info(`No importable files were found in that selection.`);else{if(e.length===1&&e[0].kind===`html`&&e[0].text?.includes(`xReporter-data`)){let{extractEmbeddedReportAsync:t,importEmbeddedReport:n}=await T(async()=>{let{extractEmbeddedReportAsync:e,importEmbeddedReport:t}=await import(`./import-DNkJjj87.js`).then(e=>e.o);return{extractEmbeddedReportAsync:e,importEmbeddedReport:t}},__vite__mapDeps([6,5,0,1,4,7])),r=await t(e[0].text);if(r){let e=await n(r);await Ee(e),await q(),O.success(`Imported "${e.name}"`),Y(e);return}}C({open:!0,mode:`review`,entries:e,issues:t})}},[Y,q]),Z=(0,R.useCallback)(async e=>{if(!e?.length)return;let t=Array.from(e);E(!0);let n=[];try{let{collectFromFileList:e}=await T(async()=>{let{collectFromFileList:e}=await import(`./import-DNkJjj87.js`).then(e=>e.o);return{collectFromFileList:e}},__vite__mapDeps([6,5,0,1,4,7])),r=await e(t,void 0,void 0,e=>n.push(e));await X(r,n)}catch(e){O.error(e?.message||`Could not read files`)}finally{E(!1)}},[X]),rt=(0,R.useCallback)(async e=>{if(!e)return;let t=Array.from(e.items||[],e=>e.webkitGetAsEntry?.()).filter(Boolean),n=Array.from(e.files||[]);E(!0);let r=[];try{let{collectFromDrop:e}=await T(async()=>{let{collectFromDrop:e}=await import(`./import-DNkJjj87.js`).then(e=>e.o);return{collectFromDrop:e}},__vite__mapDeps([6,5,0,1,4,7])),i=await e({roots:t,files:n},void 0,void 0,e=>r.push(e));await X(i,r)}catch(e){O.error(e?.message||`Could not read dropped items`)}finally{E(!1)}},[X]),it=(0,R.useCallback)(()=>{C({open:!0,mode:`paste`,entries:null,issues:null})},[]),at=(0,R.useCallback)(async(e,t,n={},r=!1)=>{E(!0);try{let[{buildTemplateImportFiles:i},{collectFromFileList:a,createReportFromEntries:o}]=await Promise.all([T(()=>import(`./landing-templates-CDTvGRj7.js`),[]),T(()=>import(`./import-DNkJjj87.js`).then(e=>e.o),__vite__mapDeps([6,5,0,1,4,7]))]),{files:s,name:c}=e===`trace`?(await T(async()=>{let{traceSample:e}=await import(`./traceSample-DrNScsvO.js`);return{traceSample:e}},[])).traceSample():e===`review`?(await T(async()=>{let{retrySample:e}=await import(`./retrySample-jxNQVMKA.js`);return{retrySample:e}},[])).retrySample():i(e,n),l=await o(await a(s),c,{defaultView:t===`Dashboard`?`dashboard`:`document`});await Ee(l),await q(),O.success(`Opened full "${l.name}" example`),localStorage.setItem(`xr:sample`,`1`),Y(l,!1,r)}catch(e){O.error(e?.message||`Could not open example report`)}finally{E(!1)}},[Y,q]),ot=(0,R.useRef)(``);(0,R.useEffect)(()=>{let e=i.hash===`try-trace`?`trace`:i.hash===`try-review`?`review`:i.hash===`try-playwright`?`playwright-run`:i.hash===`try-manual`?`manual`:``;e?ot.current!==e&&(ot.current=e,at(e,e===`manual`?`Document`:`Tests`,{},!0)):ot.current=``},[i.hash,at]),(0,R.useEffect)(()=>{if(c!==`reports`||i.hash===`welcome`){let e=e=>{e.dataTransfer?.types?.includes(`Files`)&&e.preventDefault()};return window.addEventListener(`dragover`,e),window.addEventListener(`drop`,e),()=>{window.removeEventListener(`dragover`,e),window.removeEventListener(`drop`,e)}}let e=e=>e.dataTransfer?.types&&Array.from(e.dataTransfer.types).includes(`Files`),t=t=>{e(t)&&(t.preventDefault(),k.current+=1,M(!0))},n=t=>{e(t)&&(t.preventDefault(),t.dataTransfer&&(t.dataTransfer.dropEffect=`copy`))},r=t=>{(e(t)||k.current!==0)&&(t.preventDefault(),k.current=Math.max(0,k.current-1),k.current===0&&M(!1))},a=t=>{e(t)&&(t.preventDefault(),k.current=0,M(!1),!w&&!S.open&&rt(t.dataTransfer))};return window.addEventListener(`dragenter`,t),window.addEventListener(`dragover`,n),window.addEventListener(`dragleave`,r),window.addEventListener(`drop`,a),()=>{window.removeEventListener(`dragenter`,t),window.removeEventListener(`dragover`,n),window.removeEventListener(`dragleave`,r),window.removeEventListener(`drop`,a)}},[w,rt,S.open,c,G.length,i.hash]);let st=(0,R.useMemo)(()=>G.filter(e=>!e.archived),[G]),ct=(0,R.useMemo)(()=>new Map(K.map(e=>[e.id,e.name])),[K]),lt=(0,R.useMemo)(()=>{let e={all:st.length,[Ye]:0};for(let t of st)t.folderId?e[t.folderId]=(e[t.folderId]||0)+1:e[Ye]+=1;return e},[st]),ut=(0,R.useMemo)(()=>{let e=P.trim().toLowerCase(),t=G.filter(t=>!(!ve&&t.archived||N===`none`&&t.folderId||N!==`all`&&N!==`none`&&t.folderId!==N||e&&!String(t.name||``).toLowerCase().includes(e)));return t.sort((e,t)=>!!e.pinned==!!t.pinned?F===`name`?String(e.name||``).localeCompare(String(t.name||``)):F===`size`?(t.stats?.size||0)-(e.stats?.size||0):(t.updated_date||0)-(e.updated_date||0):e.pinned?-1:1),t},[G,ve,N,P,F]),ft=e=>[{label:`Rename`,icon:`edit`,onClick:()=>{L(e.name),Pe(e)}},{label:`Move to folder`,icon:`folder`,onClick:()=>{ze(e.folderId||`root`),Le(e)}},{label:`Duplicate`,icon:`copy`,onClick:async()=>{let t=await Ae(e.id);await q(),t&&O.success(`Duplicated "${e.name}"`)}},{label:`Export HTML`,icon:`export`,onClick:async()=>{let t=await we(e.id);t&&Me(t)}},`-`,{label:e.archived?`Restore`:`Archive`,icon:`archiveBox`,onClick:async()=>{await Te(e.id,{archived:!e.archived}),await q(),O.success(e.archived?`Restored report`:`Archived report`)}},{label:`Delete`,icon:`delete`,danger:!0,onClick:()=>Be(e)}],Q=async()=>{if(!V)return;let e=String(V.name||``).trim();if(e){if(V.mode===`create`){let t=await Qe(e);t&&se(t.id),O.success(`Created folder "${e}"`)}else V.mode===`rename`&&V.id&&(await $e(V.id,e),O.success(`Renamed folder to "${e}"`));H(null),await q()}},gt=U?K.find(e=>e.id===U):null;(0,R.useEffect)(()=>{i.hash===`welcome`&&s({to:`/docs`,search:{page:`xreporter-in-action`},replace:!0})},[i.hash]),(0,R.useEffect)(()=>{document.title=`xReporter — one report for every test run`},[]),(0,R.useEffect)(()=>{a&&i.hash===`examples`&&window.scrollTo(0,0)},[a,i.hash]);let $=(0,B.jsx)(ht,{busy:w,onFilesSelected:Z,onEntriesCollected:X,dragging:oe&&!w&&!S.open,onPasteClick:it});return(0,B.jsxs)(`div`,{className:`flex min-h-screen flex-col bg-background text-foreground`,children:[(0,B.jsx)(`div`,{className:`unified sticky top-0 z-30 bg-background`,children:(0,B.jsxs)(e,{value:c===`runs`?`reports`:c,onChange:v,disabled:w||S.open,children:[(0,B.jsx)(_,{size:`sm`,icon:`search`,"aria-label":`Search reports`,title:`Search reports`,onClick:()=>y(!0)}),(0,B.jsx)(_,{size:`sm`,icon:`settings`,"aria-label":`Settings`,title:`Settings`,onClick:()=>x(!0)})]})}),c===`runs`?(0,B.jsx)(R.Suspense,{fallback:(0,B.jsx)(`p`,{className:`page-shell py-5`,role:`status`,children:`Loading runs...`}),children:(0,B.jsx)(At,{onBack:()=>v(`reports`)})}):c===`templates`?(0,B.jsx)(`div`,{className:`unified`,children:(0,B.jsx)(`main`,{className:`page-shell workspace-content`,"aria-label":`Templates`,children:(0,B.jsx)(Tt,{rail:f,toggleRail:g,onOpenFullExample:at,openingExample:w})})}):(0,B.jsx)(`main`,{className:`page-shell workspace-content flex-1 pb-5`,"aria-label":`Reports`,children:(0,B.jsxs)(`div`,{className:`space-y-4`,children:[(0,B.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[(0,B.jsx)(dt,{}),(0,B.jsx)(_,{icon:`folderOpen`,variant:`subtle`,onClick:nt,disabled:w,children:`Connect automation folder`}),(0,B.jsx)(_,{variant:`subtle`,icon:`edit`,disabled:w,onClick:Xe,children:`New note`}),(0,B.jsx)(t,{path:`/#app`,label:`reports`})]}),!st.length&&!P?(0,B.jsxs)(`div`,{className:`first-steps`,children:[(0,B.jsxs)(`button`,{disabled:w,onClick:()=>at(`playwright-run`,`Tests`,{},!0),children:[(0,B.jsx)(`strong`,{children:`Try a sample report`}),(0,B.jsx)(`span`,{children:`Open a failed Playwright test and inspect the error and evidence.`}),(0,B.jsx)(`span`,{className:`text-foreground`,children:`Review failure →`})]}),(0,B.jsx)(`div`,{children:$}),(0,B.jsxs)(`button`,{disabled:w,onClick:()=>at(`manual`,`Document`),children:[(0,B.jsx)(`strong`,{children:`Start a manual test plan`}),(0,B.jsx)(`span`,{children:`Edit the sample checklist, record results and attach evidence.`}),(0,B.jsx)(`span`,{className:`text-foreground`,children:`Start a plan →`})]})]}):$,a&&!localStorage.getItem(`xr:export`)&&(0,B.jsx)(`ol`,{className:`first-progress`,"aria-label":`Your first report`,children:[[`sample`,`Explore a sample`,`Open a failed test and review its steps.`],[`import`,`Import your results`,`Drop files here and confirm the detected format.`],[`export`,`Share your report`,`Open a report and choose Export → Download HTML.`]].map(([e,t,n],r)=>{let i=!!localStorage.getItem(`xr:`+e);return(0,B.jsxs)(`li`,{children:[r>0&&(0,B.jsx)(j,{name:`arrowRight`,size:20,className:`step-arrow`}),(0,B.jsxs)(`div`,{className:`first-step`,children:[(0,B.jsx)(`span`,{"aria-label":`Step `+(r+1)+(i?`, completed`:``),children:r+1}),(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`b`,{children:t}),(0,B.jsx)(`small`,{children:n})]})]})]},e)})}),(0,B.jsx)(`div`,{className:`md:hidden`,children:(0,B.jsx)(n,{name:`folders`,open:f,toggle:g})}),(0,B.jsx)(`div`,{className:f?`md:hidden`:`hidden`,children:(0,B.jsx)(pt,{variant:`chips`,folders:K,counts:lt,active:N,onSelect:se,onCreate:()=>H({mode:`create`,name:``})})}),(0,B.jsxs)(`div`,{className:A(`grid grid-cols-1 gap-5`,f?`md:grid-cols-[220px_minmax(0,1fr)]`:`md:grid-cols-[34px_minmax(0,1fr)]`),children:[!f&&(0,B.jsx)(`div`,{className:`hidden md:block`,children:(0,B.jsx)(n,{name:`folders`,open:f,toggle:g})}),(0,B.jsx)(`aside`,{className:f?`hidden md:block`:`hidden`,children:(0,B.jsx)(pt,{onHide:g,variant:`rail`,folders:K,counts:lt,active:N,onSelect:se,onCreate:()=>H({mode:`create`,name:``}),onRename:e=>H({mode:`rename`,id:e.id,name:e.name}),onDelete:e=>Ve(e.id)})}),(0,B.jsxs)(`section`,{className:`min-w-0 space-y-3`,children:[(0,B.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-2`,children:[(0,B.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[(0,B.jsx)(l,{density:`md`,value:P,onChange:e=>le(e.target.value),onClear:()=>le(``),placeholder:`Filter my reports…`,ariaLabel:`Filter reports`,className:`w-[220px]`}),(0,B.jsx)(ue,{density:`md`,value:F,onChange:fe,options:Nt,ariaLabel:`Sort reports`}),(0,B.jsx)(_,{variant:ve?`subtle`:`ghost`,size:`md`,icon:`archiveBox`,onClick:()=>be(e=>!e),children:ve?`Hiding nothing`:`Archived`})]}),(0,B.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[(0,B.jsx)(_,{variant:`ghost`,size:`md`,icon:`chart`,onClick:()=>v(`runs`),children:`Run history`}),a&&re()?W.connected&&W.needsPermission?(0,B.jsx)(_,{variant:`subtle`,size:`md`,icon:`storage`,disabled:W.syncing,onClick:()=>J({requestPermission:!0,silent:!1}),children:W.syncing?`Restoring…`:`Reconnect ${W.handleName}`}):W.connected?(0,B.jsx)(_,{variant:`ghost`,size:`md`,icon:`restore`,disabled:W.syncing,onClick:()=>J({requestPermission:!1,silent:!1}),children:W.syncing?`Syncing…`:`Sync folder`}):(0,B.jsx)(_,{variant:`ghost`,size:`md`,icon:`storage`,disabled:W.syncing,onClick:()=>J({requestPermission:!0,pickIfMissing:!0,silent:!1}),children:`Save to folder`}):null,(0,B.jsxs)(`span`,{className:`text-[12px] text-muted-foreground tabular`,children:[ut.length,` `,ut.length===1?`report`:`reports`,` ·`,` `,ye(Ke)]})]})]}),ut.length?(0,B.jsx)(`div`,{className:`divide-y divide-border/40 overflow-hidden rounded-[var(--radius-panel)] bg-card shadow-soft`,children:ut.map(e=>(0,B.jsx)(mt,{report:e,folderName:N===`all`&&e.folderId?ct.get(e.folderId):null,onOpen:Y,onPin:async e=>{await Te(e.id,{pinned:!e.pinned}),await q()},actions:ft(e)},e.id))}):(0,B.jsx)(`div`,{hidden:!st.length&&!P,className:`rounded-[var(--radius-panel)] bg-card shadow-soft`,children:(0,B.jsx)(p,{icon:`document`,title:P?`No matching reports`:`No reports here yet`,description:P?`Try a different search query or folder filter.`:void 0})})]})]})]})}),(0,B.jsxs)(R.Suspense,{fallback:null,children:[S.open?(0,B.jsx)(Dt,{open:!0,mode:S.mode,initialEntries:S.entries,initialIssues:S.issues,folderId:N!==`all`&&N!==`none`?N:null,onClose:()=>C({open:!1,mode:`review`,entries:null,issues:null}),onImported:async e=>{await q(),localStorage.setItem(`xr:import`,`1`);let t=e.files.flatMap(e=>e.tests?.cases||[]),n=t.filter(e=>e.status===`failed`).length;O.success(t.length?(0,B.jsxs)(B.Fragment,{children:[`Imported `,t.length,` `,t.length===1?`test`:`tests`,` `,`·`,` `,n,` `,`Failed`]}):`Imported `+e.name,n?{action:{label:`Open first failure`,onClick:()=>Y(e,!1,!0)}}:void 0),Y(e)}}):null,Se?(0,B.jsx)(Ot,{open:!0,onClose:()=>Me(null),doc:Se}):null,ne?(0,B.jsx)(kt,{open:!0,onClose:()=>y(!1),reports:G,onNewImport:()=>v(`reports`),onOpenSettings:()=>x(!0)}):null,b?(0,B.jsx)(jt,{open:!0,onClose:()=>x(!1),onSynced:async e=>{e&&He({connected:!!e.connected,handleName:e.handleName||null,needsPermission:!!e.needsPermission,syncing:!1}),await q()}}):null]}),(0,B.jsx)(d,{open:!!V,onClose:()=>H(null),title:V?.mode===`rename`?`Rename folder`:`New folder`,size:`max-w-sm`,footer:(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(_,{variant:`ghost`,size:`md`,onClick:()=>H(null),children:`Cancel`}),(0,B.jsx)(_,{variant:`primary`,size:`md`,onClick:Q,children:V?.mode===`rename`?`Save`:`Create folder`})]}),children:(0,B.jsx)(`form`,{onSubmit:e=>{e.preventDefault(),Q()},children:(0,B.jsx)(te,{label:`Folder name`,children:(0,B.jsx)(u,{autoFocus:!0,value:V?.name||``,onChange:e=>H(t=>t?{...t,name:e.target.value}:null),placeholder:`e.g. Release 2.4 QA`})})})}),(0,B.jsx)(d,{open:!!U,onClose:()=>Ve(null),title:`Delete folder?`,description:gt?`"${gt.name}" will be removed. Reports inside stay intact as unfiled.`:void 0,size:`max-w-sm`,footer:(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(_,{variant:`ghost`,size:`md`,onClick:()=>Ve(null),children:`Cancel`}),(0,B.jsx)(_,{variant:`danger`,size:`md`,onClick:async()=>{U&&(await tt(U),N===U&&se(`all`),Ve(null),await q(),O.success(`Folder removed`))},children:`Delete folder`})]})}),(0,B.jsx)(d,{open:!!Ne,onClose:()=>Pe(null),title:`Rename report`,size:`max-w-sm`,footer:(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(_,{variant:`ghost`,size:`md`,onClick:()=>Pe(null),children:`Cancel`}),(0,B.jsx)(_,{variant:`primary`,size:`md`,onClick:async()=>{let e=Fe.trim();e&&Ne&&(await ke(Ne.id,e),Pe(null),await q(),O.success(`Report renamed`))},children:`Save`})]}),children:(0,B.jsx)(`form`,{onSubmit:async e=>{e.preventDefault();let t=Fe.trim();t&&Ne&&(await ke(Ne.id,t),Pe(null),await q(),O.success(`Report renamed`))},children:(0,B.jsx)(te,{label:`Report title`,children:(0,B.jsx)(u,{autoFocus:!0,value:Fe,onChange:e=>L(e.target.value)})})})}),(0,B.jsx)(d,{open:!!Ie,onClose:()=>Le(null),title:`Move report`,size:`max-w-sm`,footer:(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(_,{variant:`ghost`,size:`md`,onClick:()=>Le(null),children:`Cancel`}),(0,B.jsx)(_,{variant:`primary`,size:`md`,onClick:async()=>{Ie&&(await et(Ie.id,Re===`root`?null:Re),Le(null),await q(),O.success(`Moved report`))},children:`Move`})]}),children:(0,B.jsx)(te,{label:`Destination folder`,children:(0,B.jsx)(ue,{density:`md`,value:Re,onChange:ze,ariaLabel:`Destination folder`,options:[{value:`root`,label:`Unfiled (workspace root)`},...K.map(e=>({value:e.id,label:e.name}))],className:`w-full`})})}),(0,B.jsx)(d,{open:!!z,onClose:()=>Be(null),title:`Delete report?`,description:z?`Permanently delete "${z.name}" and its stored local files from this browser?`:void 0,size:`max-w-sm`,footer:(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(_,{variant:`ghost`,size:`md`,onClick:()=>Be(null),children:`Cancel`}),(0,B.jsx)(_,{variant:`danger`,size:`md`,onClick:async()=>{z&&(await De(z.id),Be(null),await q(),O.success(`Report deleted`))},children:`Delete permanently`})]})})]})}export{et as a,Pt as component,Ze as i,ut as n,lt as r,Et as t};