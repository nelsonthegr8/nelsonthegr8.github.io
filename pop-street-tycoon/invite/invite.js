// Shared by join/ and friend/. Only a code that fits the page's pattern is ever used from the link.
{
  const page = document.body.dataset, code = (new URLSearchParams(location.search).get('code') || '').toUpperCase();
  const $ = id => document.getElementById(id);
  if (new RegExp(page.pattern).test(code)) {
    const link = 'popstreet://' + page.what + '?code=' + code;
    for (const c of code) { const i = document.createElement('i'); i.textContent = c; $('code').append(i); }
    $('code').classList.toggle('long', code.length > 6);
    $('code').setAttribute('aria-label', 'Copy code ' + code);
    $('open').href = link;
    const copy = async () => {
      try { await navigator.clipboard.writeText(code); $('copy').textContent = 'Copied!'; }
      catch { $('copy').textContent = 'Your code is ' + code; }
    };
    $('code').onclick = $('copy').onclick = copy;
    location.href = link;
  } else {
    document.querySelectorAll('.ok').forEach(e => e.hidden = true);
    document.querySelectorAll('.lost').forEach(e => e.hidden = false);
  }
}
