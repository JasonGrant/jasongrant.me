// Runs in <head> before first paint, so the page never flashes the wrong theme, the hidden
// bar or the Ask Jason entry the visitor turned off (data-model.md; research R5, R13).
// Plain ES5, wrapped so a storage error (private mode, blocked cookies) changes nothing.
//
//   html.js                  scripting is on; Depth collapses its levels only then (R6)
//   data-site-theme          "light" or "contrast"; dark is the default and sets nothing
//   data-ask="off"           the visitor switched the Ask Jason entry off (FR-027)
//   data-bar="hidden"        the visitor hid the docked bar
//
// The presentation deck is never themed or given a bar.
export const PRE_PAINT = `(function(){try{
var d=document.documentElement;d.classList.add("js");
if(location.pathname.indexOf("/deck")===0)return;
var s=localStorage,t=s.getItem("jg.theme");
if(t!=="dark"&&t!=="light"&&t!=="contrast"){
t=matchMedia("(prefers-contrast: more)").matches?"contrast":matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";}
if(t!=="dark"){d.setAttribute("data-site-theme",t);}
if(s.getItem("jg.ask")==="off"){d.setAttribute("data-ask","off");}
if(s.getItem("jg.bar")==="hidden"){d.setAttribute("data-bar","hidden");}
}catch(e){}})();`;
