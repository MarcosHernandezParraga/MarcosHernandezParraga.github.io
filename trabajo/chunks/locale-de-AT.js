"use strict";(()=>{var k=Object.create;var m=Object.defineProperty;var v=Object.getOwnPropertyDescriptor;var A=Object.getOwnPropertyNames;var q=Object.getPrototypeOf,x=Object.prototype.hasOwnProperty;var K=(e,r)=>()=>(e&&(r=e(e=0)),r);var u=(e,r)=>()=>(r||e((r={exports:{}}).exports,r),r.exports);var L=(e,r,s,i)=>{if(r&&typeof r=="object"||typeof r=="function")for(let n of A(r))!x.call(e,n)&&n!==s&&m(e,n,{get:()=>r[n],enumerable:!(i=v(r,n))||i.enumerable});return e};var l=(e,r,s)=>(s=e!=null?k(q(e)):{},L(r||!e||!e.__esModule?m(s,"default",{value:e,enumerable:!0}):s,e));var t=K(()=>{});var d=u((j,p)=>{"use strict";t();p.exports=globalThis.__workLib["@work/shared/dom"]});var c=u((V,g)=>{"use strict";t();g.exports=globalThis.__workLib["@work/i18n"]});t();t();t();var T=l(d(),1),a=l(c(),1),w="tpl.";function f(e,r){(0,a.register)(e,Object.fromEntries(r.trim().split(`
`).map(s=>{let i=s.indexOf("|");return[w+s.slice(0,i),s.slice(i+1)]})))}f("de-AT",`
Factura con IVA|Rechnung mit USt.
IVA del trimestre|USt. des Quartals
Autónomos: IVA, IRPF y lo que te queda|Selbstständige (Spanien): USt., Einkommensteuer und was bleibt
Cierre de caja|Kassaabschluss
Nóminas sencillas|Einfache Lohnverrechnung
Clase de música (Primaria)|Musikunterricht (Volksschule)
Cuadrante de turnos|Dienstplan
`);t();var h=l(c(),1);t();var b={"docs.env.size":"Größe des Kuverts","docs.env.create":"Kuvert erstellen","qr.m.sobre":"Kuvert","qr.m.caramelo":"Zuckerl","qr.m.bolsa":"Einkaufssackerl","qr.m.recibo":"Kassabon","qr.m.taza":"Kaffeehäferl","slides.obj.mug":"Häferl"};(0,h.register)("de-AT",b);})();
