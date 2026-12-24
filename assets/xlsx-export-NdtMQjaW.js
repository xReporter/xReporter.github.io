import{Kt as e}from"./index-BbNtgM4q.js";import{R as t}from"./organize-CbPx8wdj.js";import{D as n,E as r,S as i,a,g as o,l as s,o as c,p as l,x as u}from"./qa-CN6K05j9.js";var d=e({buildWorkbookBytes:()=>T});function f(e){let t=``;for(let n=0;n<e.length;n+=1){let r=e.charCodeAt(n);(r===9||r===10||r===13||r>=32)&&(t+=e[n])}return t}function p(e){return f(String(e??``)).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&apos;`)}function m(e){let t=e+1,n=``;for(;t>0;){let e=(t-1)%26;n=String.fromCharCode(65+e)+n,t=Math.floor((t-1)/26)}return n}function h(e,t){let n=String(e||`Sheet`).replace(/[\\/?*[\]:]/g,` `).trim()||`Sheet`;n=n.slice(0,31);let r=n,i=2;for(;t.has(r.toLowerCase());){let e=` (${i})`;r=`${n.slice(0,31-e.length)}${e}`,i+=1}return t.add(r.toLowerCase()),r}var g=new Set([`passed`,`covered`,`verified`,`resolved`,`closed`,`approved`,`go`,`ok`]),_=new Set([`failed`,`uncovered`,`critical`,`blocker`,`high`,`rejected`,`no-go`,`nogo`]),v=new Set([`blocked`,`skipped`,`partial`,`medium`,`open`,`conditional`,`warning`]),y=new Set([`not run`,`notrun`,`unknown`,`low`,`draft`,`manual`,`gherkin`,`spreadsheet`]);function b(e){let t=String(e??``).trim().toLowerCase();return g.has(t)?6:_.has(t)?7:v.has(t)?8:y.has(t)?9:null}function x(e,t){let n=e.map(e=>String(e??``).length+4);for(let r of t)for(let t=0;t<e.length;t+=1){let e=String(r[t]??``).split(/\r?\n/).reduce((e,t)=>Math.max(e,t.length),0);e>(n[t]||0)&&(n[t]=e)}return n.map(e=>Math.min(58,Math.max(12,e+5)))}function S(){return`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <fonts count="7">
    <font><sz val="10"/><color rgb="FF18181B"/><name val="Calibri"/></font>
    <font><b/><sz val="10"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>
    <font><b/><sz val="11"/><color rgb="FF18181B"/><name val="Calibri"/></font>
    <font><b/><sz val="10"/><color rgb="FF166534"/><name val="Calibri"/></font>
    <font><b/><sz val="10"/><color rgb="FF991B1B"/><name val="Calibri"/></font>
    <font><b/><sz val="10"/><color rgb="FF92400E"/><name val="Calibri"/></font>
    <font><sz val="10"/><color rgb="FF4B5563"/><name val="Calibri"/></font>
  </fonts>
  <fills count="9">
    <fill><patternFill patternType="none"/></fill>
    <fill><patternFill patternType="gray125"/></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FF1F2937"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFF9FAFB"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFF3F4F6"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFDCFCE7"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFFEE2E2"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFFEF3C7"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFFFFFFF"/></patternFill></fill>
  </fills>
  <borders count="2">
    <border><left/><right/><top/><bottom/><diagonal/></border>
    <border>
      <left style="thin"><color rgb="FFE5E7EB"/></left>
      <right style="thin"><color rgb="FFE5E7EB"/></right>
      <top style="thin"><color rgb="FFE5E7EB"/></top>
      <bottom style="thin"><color rgb="FFE5E7EB"/></bottom>
      <diagonal/>
    </border>
  </borders>
  <cellStyleXfs count="1">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0"/>
  </cellStyleXfs>
  <cellXfs count="12">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0"/>
    <xf numFmtId="0" fontId="0" fillId="8" borderId="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="top" indent="1" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="0" fillId="3" borderId="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="top" indent="1" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="1" fillId="2" borderId="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" indent="1" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="2" fillId="4" borderId="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center" indent="1"/></xf>
    <xf numFmtId="0" fontId="2" fillId="3" borderId="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="top" indent="1"/></xf>
    <xf numFmtId="0" fontId="3" fillId="5" borderId="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="top" indent="1"/></xf>
    <xf numFmtId="0" fontId="4" fillId="6" borderId="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="top" indent="1"/></xf>
    <xf numFmtId="0" fontId="5" fillId="7" borderId="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="top" indent="1"/></xf>
    <xf numFmtId="0" fontId="6" fillId="4" borderId="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="top" indent="1"/></xf>
    <xf numFmtId="0" fontId="0" fillId="8" borderId="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="top" indent="1"/></xf>
    <xf numFmtId="0" fontId="0" fillId="3" borderId="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="top" indent="1"/></xf>
  </cellXfs>
</styleSheet>`}function C(e,t,n,r){return r&&t!==``&&t!=null&&Number.isFinite(Number(t))?`<c r="${e}" s="${n}" t="n"><v>${Number(t)}</v></c>`:`<c r="${e}" s="${n}" t="inlineStr"><is><t xml:space="preserve">${p(t)}</t></is></c>`}function w(e){let t=e.headers||[],n=e.rows||[],r=new Set(e.statusCols||[]),i=new Set(e.numCols||[]),a=e.freezeHeader!==!1&&t.length>0,o=e.autoFilter!==!1&&t.length>0&&n.length>0,s=x(t,n).map((e,t)=>`<col min="${t+1}" max="${t+1}" width="${e}" customWidth="1"/>`).join(``),c=a?`<sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>`:`<sheetViews><sheetView workbookViewId="0"/></sheetViews>`,l=[];if(t.length){let e=t.map((e,t)=>C(`${m(t)}1`,e,3,!1)).join(``);l.push(`<row r="1" ht="24" customHeight="1">${e}</row>`)}let u=t.length?2:1;n.forEach((n,a)=>{let o=u+a,s=a%2==1,c=[];for(let a=0;a<t.length;a+=1){let t=n[a]??``,l=`${m(a)}${o}`,u=i.has(a),d=s?u?11:2:u?10:1;if(r.has(a)){let e=b(t);e!==null&&(d=e)}else e.kv&&a===0&&(d=5);c.push(C(l,t,d,u))}l.push(`<row r="${o}">${c.join(``)}</row>`)});let d=m(Math.max(0,t.length-1)),f=u+Math.max(0,n.length-1),p=o?`<autoFilter ref="A1:${d}${f}"/>`:``;return`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  ${c}
  <sheetFormatPr defaultRowHeight="18"/>
  <cols>${s}</cols>
  <sheetData>${l.join(``)}</sheetData>
  ${p}
</worksheet>`}function T(e){let n=new Set,r=(e||[]).filter(e=>e&&(e.headers?.length||e.rows?.length)),i=(r.length?r:[{name:`Summary`,headers:[`Report`],rows:[[`No data`]]}]).map((e,t)=>({...e,name:h(e.name||`Sheet ${t+1}`,n)})),a=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
  <Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>
  ${i.map((e,t)=>`<Override PartName="/xl/worksheets/sheet${t+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join(``)}
</Types>`,o=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheets>
    ${i.map((e,t)=>`<sheet name="${p(e.name)}" sheetId="${t+1}" r:id="rId${t+1}"/>`).join(``)}
  </sheets>
</workbook>`,s=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  ${i.map((e,t)=>`<Relationship Id="rId${t+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${t+1}.xml"/>`).join(``)}
  <Relationship Id="rId${i.length+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`,c=[{path:`[Content_Types].xml`,bytes:a},{path:`_rels/.rels`,bytes:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`},{path:`xl/workbook.xml`,bytes:o},{path:`xl/_rels/workbook.xml.rels`,bytes:s},{path:`xl/styles.xml`,bytes:S()},...i.map((e,t)=>({path:`xl/worksheets/sheet${t+1}.xml`,bytes:w(e)}))];return t(c)}function E(e){return{name:`Test Cases`,headers:[`Case ID`,`Title`,`Status`,`Status source`,`Source`,`Section`,`Tester`,`Environment`,`Requirements`,`Defects`,`Notes`],statusCols:[2],rows:(e||[]).map(e=>[e.caseId||``,e.title,a[e.status]||e.status,e.statusFrom,e.source,e.section,e.tester,e.environment,(e.reqs||[]).join(` `),(e.defects||[]).join(` `),e.notes])}}function D(e){return{name:`Traceability`,headers:c,statusCols:[2],numCols:[3,4,5,6],rows:r(e?.rows||[])}}function O(e){return{name:`Defects`,headers:[`ID`,`Title`,`Severity`,`Status`,`Link`,`Linked cases`],statusCols:[2,3],numCols:[5],rows:(e?.rows||[]).map(e=>[e.id,e.title,e.severity,e.status,e.link||``,e.cases.length])}}function k(e){return{name:`API Interactions`,headers:[`Section`,`Method`,`URL`,`HTTP status`,`Duration (ms)`],numCols:[3,4],rows:(e?.items||[]).map(e=>[e.section,e.method||``,e.url||e.title,e.status||``,e.duration||``])}}function A(e){return T([e])}function j(e){let t=o(e),r=u(e),a=i(r),c=n(e,r),d=l(e,r),f=s(e),p=t.signoff||{},m=[{name:`Summary`,headers:[`Metric`,`Value`],kv:!0,statusCols:[1],autoFilter:!1,rows:[[`Report`,e.name||`Untitled report`],[`Exported at`,new Date().toISOString().slice(0,19).replace(`T`,` `)+` UTC`],[`Files`,(e.files||[]).length],[`Test cases`,a.total],[`Passed`,a.counts.passed],[`Failed`,a.counts.failed],[`Blocked`,a.counts.blocked],[`Skipped`,a.counts.skipped],[`Not run`,a.counts.notrun],[`Pass rate`,a.passRate==null?`—`:`${Math.round(a.passRate*100)}%`],[`Requirements`,c.total],[`Requirements covered`,c.covered],[`Requirements verified`,c.verified],[`Defects (open)`,d.open],[`Critical open defects`,d.openCritical],[`API interactions`,f?.count??0],[`API median (ms)`,f?.p50??`—`],[`API p95 (ms)`,f?.p95??`—`],[`Sign-off decision`,p.decision||`Draft`],[`Sign-off owner`,p.owner||`—`],[`Sign-off notes`,p.notes||``]]}];return r.length&&m.push(E(r)),c.total&&m.push(D(c)),d.rows.length&&m.push(O(d)),f?.count&&m.push(k(f)),(e.files||[]).length&&m.push({name:`Files`,headers:[`Path`,`Name`,`Kind`,`Size (bytes)`],numCols:[3],rows:e.files.map(e=>[e.path||e.name,e.name,e.kind||`file`,e.size||0])}),T(m)}export{j as a,d as c,O as i,T as n,A as o,E as r,D as s,k as t};