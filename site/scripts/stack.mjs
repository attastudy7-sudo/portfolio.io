// Rebuild the Stack columns in index.html with real brand marks from simple-icons (CC0). Paystack is not in that set, so its mark is the official path taken from paystack.com.
import fs from 'fs';
import * as si from 'simple-icons';
const icon = (k) => { const i = si[k]; return `<svg viewBox="0 0 24 24" width="40" height="40" role="img" aria-hidden="true" focusable="false"><path fill="#${i.hex === '000000' ? 'currentColor' : i.hex}" d="${i.path}"/></svg>`; };
const card = `<svg viewBox="0 2.6 25 24.9" width="40" height="40" aria-hidden="true" focusable="false"><path fill="#00C3F7" d="M22.32 2.663H1.306C.594 2.663 0 3.263 0 3.985v2.37c0 .74.594 1.324 1.307 1.324h21.012c.73 0 1.307-.602 1.324-1.323V4.002c0-.738-.594-1.34-1.323-1.34zm0 13.192H1.306a1.3 1.3 0 00-.924.388 1.33 1.33 0 00-.383.935v2.37c0 .74.594 1.323 1.307 1.323h21.012c.73 0 1.307-.584 1.324-1.322v-2.371c0-.739-.594-1.323-1.323-1.323zm-9.183 6.58H1.307c-.347 0-.68.139-.924.387a1.33 1.33 0 00-.383.935v2.37c0 .74.594 1.323 1.307 1.323H13.12c.73 0 1.307-.6 1.307-1.322v-2.371a1.29 1.29 0 00-1.29-1.323zM23.643 9.258H1.307c-.347 0-.68.14-.924.387a1.33 1.33 0 00-.383.936v2.37c0 .739.594 1.323 1.307 1.323h22.32c.73 0 1.306-.601 1.306-1.323v-2.37a1.301 1.301 0 00-1.29-1.323z"/></svg>`;
const cols = [
  ['Languages &amp; frameworks', [['siHtml5', 'HTML'], ['siCss', 'CSS'], ['siSass', 'Sass'], ['siJavascript', 'JavaScript'], ['siPython', 'Python'], ['siNodedotjs', 'Node.js'], ['siFlask', 'Flask'], ['siJinja', 'Jinja'], ['siTauri', 'Tauri']]],
  ['Data &amp; libraries', [['siPostgresql', 'PostgreSQL'], ['siSqlite', 'SQLite'], ['siSqlalchemy', 'SQLAlchemy'], ['siSupabase', 'Supabase'], ['siNeon', 'Neon'], ['siRedis', 'Redis'], ['siPandas', 'pandas'], ['siCloudinary', 'Cloudinary']]],
  ['Services &amp; deploy', [['siGooglegemini', 'Gemini API'], ['card', 'Paystack'], ['siStripe', 'Stripe'], ['siVercel', 'Vercel'], ['siRender', 'Render'], ['siDocker', 'Docker'], ['siGunicorn', 'Gunicorn'], ['siGit', 'Git'], ['siGithub', 'GitHub']]],
];
const html = cols.map(([t, items], n) => `<div class="col"><h3><span>${t}</span><i>0${n + 1}</i></h3><ul>${items.map(([k, x]) => `<li><b aria-hidden="true">${k === 'card' ? card : icon(k)}</b>${x}</li>`).join('')}</ul></div>`).join('\n          ');
let s = fs.readFileSync('index.html', 'utf8').replace(/\r\n/g, '\n');
s = s.replace(/<div class="cols">[\s\S]*?<\/div>\n      <\/div>\n    <\/section>/, `<div class="cols">\n          ${html}\n        </div>\n      </div>\n    </section>`);
s = s.replace(/<dt>\d+<\/dt><dd>Tools in my stack/, `<dt>${cols.flatMap((c) => c[1]).length}</dt><dd>Tools in my stack`);
fs.writeFileSync('index.html', s);
console.log('tools:', cols.flatMap((c) => c[1]).length);
