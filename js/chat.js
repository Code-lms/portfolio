(function () {
  var messages = document.getElementById('chat-messages');
  var form = document.getElementById('chat-form');
  var input = document.getElementById('chat-input');

  // Names that get the special answer (lowercase)
  var LOVED = ['rana', 'asali'];

  function addMessage(text, who) {
    var bubble = document.createElement('div');
    bubble.className = 'chat__msg chat__msg--' + who;
    bubble.textContent = text;
    messages.appendChild(bubble);
    messages.scrollTop = messages.scrollHeight;
  }

  function botSays(text) {
    setTimeout(function () { addMessage(text, 'bot'); }, 500);
  }

  function reply(answer) {
    var words = answer.toLowerCase().replace(/[^a-zäöüß\s]/g, ' ').split(/\s+/);
    var match = words.some(function (w) { return LOVED.indexOf(w) !== -1; });
    if (match) {
      botSays('Lukas liebt dich ❤️');
    } else {
      botSays('Schön, dich kennenzulernen! Wer bist du denn wirklich? 😉');
    }
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var text = input.value.trim();
    if (!text) return;
    addMessage(text, 'user');
    input.value = '';
    reply(text);
  });

  botSays('Wer bist du?');
})();
