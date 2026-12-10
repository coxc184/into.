const endpoint = 'https://awmoqvvsnmcbcafncvbc.supabase.co/rest/v1/confessions';
const publicKey = 'sb_publishable_bELhant6AXu5rfRUbjO0bQ_UUcPCsq0';
const headers = { apikey: publicKey, 'Content-Type': 'application/json' };
for (const section of document.querySelectorAll('.confession-group')) {
  const status = section.querySelector('.archive-status');
  const entries = section.querySelector('.entries');
  const more = section.querySelector('.more');
  let offset = 0;
  async function load() {
    more.disabled = true;
    status.textContent = 'Loading approved confessions…';
    try {
      const params = new URLSearchParams({select:'confession',status:'eq.approved',category:'eq.'+section.dataset.category,order:'created_at.desc,id.desc',limit:'20',offset:String(offset)});
      const response = await fetch(endpoint+'?'+params, {headers,cache:'no-store'});
      if (!response.ok) throw new Error('Archive unavailable');
      const rows = await response.json();
      for (const row of rows) {
        const article = document.createElement('article'); article.className='confession-entry';
        const label = document.createElement('div'); label.className='meta'; label.textContent='ANONYMOUS';
        const text = document.createElement('p'); text.textContent=row.confession;
        article.append(label,text); entries.append(article);
      }
      offset += rows.length;
      status.textContent = offset ? '' : 'No approved confessions in this category yet.';
      more.hidden = rows.length < 20;
      more.textContent = '[ load more ]';
    } catch { status.textContent='Unable to load this category. Please try again.'; more.hidden=false; more.textContent='[ retry ]'; }
    finally { more.disabled=false; }
  }
  more.addEventListener('click',load); load();
}
