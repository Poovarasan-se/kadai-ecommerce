(() => {
  const panel = document.getElementById('chat');
  const toggle = document.getElementById('chat-toggle');
  const log = document.getElementById('chat-log');
  const form = document.getElementById('chat-form');
  const input = document.getElementById('chat-input');
  if (!panel) return;

  const open = (show) => {
    panel.hidden = !show;
    toggle.hidden = show;
    if (show) input.focus();
  };
  toggle.addEventListener('click', () => open(true));
  document.getElementById('chat-close').addEventListener('click', () => open(false));

  const add = (text, who) => {
    const p = document.createElement('p');
    p.className = 'msg ' + who;
    p.textContent = text;
    log.appendChild(p);
    log.scrollTop = log.scrollHeight;
    return p;
  };

  // Backend contract: POST /api/chat  {"message": "..."}  ->  {"reply": "..."}
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const message = input.value.trim();
    if (!message) return;
    add(message, 'user');
    input.value = '';
    const wait = add('Typing…', 'bot wait');
    const headers = { 'Content-Type': 'application/json' };
    const token = document.querySelector('meta[name="_csrf"]');
    const name = document.querySelector('meta[name="_csrf_header"]');
    if (token && name) headers[name.content] = token.content;
    try {
      const res = await fetch('/api/chat', { method: 'POST', headers, body: JSON.stringify({ message }) });
      if (!res.ok) throw new Error(res.status);
      const data = await res.json();
      wait.textContent = data.reply;
    } catch (err) {
      wait.textContent = 'Sorry, I could not reach the assistant. Please try again.';
    }
    wait.classList.remove('wait');
  });
})();
