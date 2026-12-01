(function () {
  var messages = document.getElementById('chat-messages');
  var form = document.getElementById('chat-form');
  var input = document.getElementById('chat-input');

  // Names that get the final answer (lowercase)
  var LOVED = ['rana', 'asali'];

  var FINAL = 'Lukas liebt dich ❤️';

  // Replies for wrong answers, one per attempt. The last one always ends with the final answer.
  var HINTS = [
    'Hmm, das glaube ich dir nicht so ganz 🤔 Wer bist du wirklich?',
    'Kleiner Tipp: Dein Name fängt mit R an… oder vielleicht mit A? 😏',
    'Okay, letzter Versuch! Ra… oder Asa… 👀',
    'Ach, ich weiß doch längst, wer du bist 😊 ' + FINAL
  ];

  // Reply for anything written after the final answer
  var AFTER = 'Mehr muss ich nicht sagen 😌❤️';

  var wrongAttempts = 0;
  var done = false;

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

  // Number of single-letter edits needed to turn a into b
  function distance(a, b) {
    var prev = [], cur, i, j;
    for (j = 0; j <= b.length; j++) prev[j] = j;
    for (i = 1; i <= a.length; i++) {
      cur = [i];
      for (j = 1; j <= b.length; j++) {
        cur[j] = Math.min(
          prev[j] + 1,
          cur[j - 1] + 1,
          prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
        );
      }
      prev = cur;
    }
    return prev[b.length];
  }

  // True if any word is one of the names, allowing one typo ("Rna", "Asaly")
  function isLoved(answer) {
    var words = answer.toLowerCase().replace(/[^a-zäöüß\s]/g, ' ').split(/\s+/);
    return words.some(function (w) {
      if (w.length < 3) return false;
      return LOVED.some(function (name) { return distance(w, name) <= 1; });
    });
  }

  function reply(answer) {
    if (done) {
      botSays(AFTER);
    } else if (isLoved(answer)) {
      done = true;
      botSays(FINAL);
    } else {
      botSays(HINTS[wrongAttempts]);
      wrongAttempts++;
      if (wrongAttempts >= HINTS.length) done = true;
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
