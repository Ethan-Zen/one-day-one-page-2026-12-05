// Appends a measuring script to a copy of page.html and prints what it found:
// the page's own height and every block whose content is taller than its box.
import { readFileSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";

const dir = new URL(".", import.meta.url).pathname;
const html = readFileSync(dir + "page.html", "utf8");
const probe = `<script>
(function(){
  const out=[];
  const page=document.getElementById('page');
  out.push('page='+page.scrollWidth+'x'+page.scrollHeight);
  document.querySelectorAll('#page > *, .card, .lead, .briefs, .leadbody, .cardtext').forEach((el,i)=>{
    if(el.scrollHeight-el.clientHeight>1||el.scrollWidth-el.clientWidth>1)
      out.push((el.className||el.id||('node'+i))+':'+el.clientWidth+'x'+el.clientHeight+'>'+el.scrollWidth+'x'+el.scrollHeight);
  });
  document.title='M '+out.join(' | ')+' END';
})();
</script>`;
writeFileSync(dir + "page-probe.html", html.replace("</body></html>", probe + "</body></html>"));

const dom = execFileSync(
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  ["--headless=new", "--disable-gpu", "--dump-dom", "file://" + dir + "page-probe.html"],
  { encoding: "utf8", maxBuffer: 1 << 26 }
);
const m = dom.match(/<title>([\s\S]*?)<\/title>/);
console.log(m ? m[1] : "no title found");
