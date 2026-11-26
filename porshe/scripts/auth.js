(function () {
  var USERS = "porsheUsers";
  var SESSION = "porsheSession";

  function read(key) {
    try {
      return JSON.parse(localStorage.getItem(key) || "null");
    } catch (e) {
      return null;
    }
  }

  function write(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function currentUser() {
    var session = read(SESSION);
    return session && session.username ? session.username : "";
  }

  function hash(password, salt) {
    var data = new TextEncoder().encode(salt + ":" + password);
    return crypto.subtle.digest("SHA-256", data).then(function (buf) {
      return Array.from(new Uint8Array(buf)).map(function (b) {
        return b.toString(16).padStart(2, "0");
      }).join("");
    });
  }

  function homeHref() {
    var links = document.querySelectorAll(".navbar-nav a.nav-link");
    for (var i = 0; i < links.length; i++) {
      if (links[i].textContent.trim() === "Главная") return links[i].getAttribute("href");
    }
    return "./";
  }

  function showError(message) {
    var form = document.querySelector("#login-form");
    if (!form) return;
    var box = form.querySelector("[data-auth-error]");
    if (!box) {
      box = document.createElement("div");
      box.className = "alert alert-danger";
      box.setAttribute("data-auth-error", "");
      form.insertBefore(box, form.firstChild);
    }
    box.textContent = message;
  }

  function paintNav() {
    var links = document.querySelectorAll(".navbar-nav a.nav-link");
    var item = null;
    for (var i = 0; i < links.length; i++) {
      if (links[i].textContent.trim() === "Войти") item = links[i].parentElement;
    }
    if (!item) return;
    var name = currentUser();
    if (!name) return;
    item.textContent = "";
    var button = document.createElement("button");
    button.type = "button";
    button.className = "nav-link";
    button.textContent = "Выйти";
    button.addEventListener("click", function () {
      localStorage.removeItem(SESSION);
      location.reload();
    });
    item.appendChild(button);
  }

  function paintHello() {
    var hello = document.querySelector(".hello");
    if (!hello) return;
    var name = currentUser();
    hello.textContent = name
      ? "Привет " + name
      : "Модели открыты. Войдите, если хотите, чтобы сайт запомнил вас.";
  }

  function paintCounter() {
    var nodes = document.querySelectorAll(".hero-copy p");
    var node = null;
    for (var i = 0; i < nodes.length; i++) {
      if (nodes[i].textContent.indexOf("Счётчик") !== -1) node = nodes[i];
    }
    if (!node) return;
    var n = Number(localStorage.getItem("porsheCounter") || "0") + 1;
    localStorage.setItem("porsheCounter", String(n));
    node.textContent = "Счётчик: " + n;
  }

  function onSubmit(event) {
    event.preventDefault();
    var form = event.currentTarget;
    var username = (form.username.value || "").trim();
    var password = form.password.value || "";
    if (!username || !password) {
      showError("Введите имя и пароль");
      return;
    }
    var users = read(USERS) || [];
    var found = null;
    for (var i = 0; i < users.length; i++) {
      if (users[i].username === username) found = users[i];
    }

    var done;
    if (found) {
      done = hash(password, found.salt).then(function (digest) {
        if (digest !== found.hash) {
          showError("Пароль не верный");
          return false;
        }
        return true;
      });
    } else {
      var salt = String(Math.random());
      done = hash(password, salt).then(function (digest) {
        users.push({ username: username, salt: salt, hash: digest });
        write(USERS, users);
        return true;
      });
    }

    done.then(function (ok) {
      if (!ok) return;
      write(SESSION, { username: username });
      location.href = homeHref();
    }).catch(function () {
      showError("Не удалось сохранить вход в этом браузере");
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    paintNav();
    paintHello();
    paintCounter();
    var form = document.querySelector("#login-form");
    if (form) form.addEventListener("submit", onSubmit);
  });
})();
