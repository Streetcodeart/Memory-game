(function () {
  var grid = document.getElementById("grid"),
    msg = document.getElementById("msg"),
    startBtn = document.getElementById("start");
  var REVEAL_MS = 6000,
    nums = [],
    target = 0,
    guesses = 0,
    state = "idle",
    squares = [];
  for (var i = 0; i < 50; i++) {
    var b = document.createElement("button");
    b.className = "sq";
    b.disabled = true;
    b.addEventListener("click", onPick.bind(null, i));
    grid.appendChild(b);
    squares.push(b);
  }

  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i];
      a[i] = a[j];
      a[j] = t;
    }
    return a;
  }

  function setAll(show) {
    squares.forEach(function (s, i) {
      s.textContent = show ? nums[i] : "";
      s.className = "sq";
      s.disabled = true;
    });
  }

  function start() {
    nums = shuffle(
      Array.from(
        {
          length: 50,
        },
        function (_, i) {
          return i + 1;
        },
      ),
    );
    state = "reveal";
    guesses = 5;
    startBtn.disabled = true;
    setAll(true);
    var left = Math.round(REVEAL_MS / 1000);
    msg.textContent = "Memorise! Hiding in " + left + "…";
    var t = setInterval(function () {
      left--;
      if (left > 0) {
        msg.textContent = "Memorise! Hiding in " + left + "…";
      } else {
        clearInterval(t);
        hide();
      }
    }, 1000);
  }

  function hide() {
    setAll(false);
    target = 1 + Math.floor(Math.random() * 50);
    state = "guess";
    squares.forEach(function (s) {
      s.disabled = false;
    });
    prompt_();
  }

  function prompt_() {
    msg.innerHTML =
      "Which square was number <strong>" +
      target +
      "</strong>? Guesses left: " +
      guesses;
  }

  function onPick(i) {
    if (state !== "guess") return;
    var s = squares[i];
    s.disabled = true;
    s.textContent = nums[i];
    if (nums[i] === target) {
      s.classList.add("ok");
      end("You found it! 🎉 Number " + target + " was right there.");
    } else {
      s.classList.add("bad");
      guesses--;
      if (guesses === 0) {
        var c = nums.indexOf(target);
        squares[c].textContent = target;
        squares[c].classList.add("ok");
        end("Out of guesses. The " + target + " was in the green square.");
      } else {
        prompt_();
      }
    }
  }

  function end(text) {
    state = "over";
    msg.textContent = text;
    squares.forEach(function (s) {
      s.disabled = true;
    });
    startBtn.disabled = false;
    startBtn.textContent = "Play again";
  }
  startBtn.addEventListener("click", start);
})();
