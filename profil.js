/* Profil de l'élève — partagé par toutes les pages du site.
   Tout reste dans le navigateur de cet iPad (localStorage) : rien n'est envoyé sur Internet. */
(function () {
  "use strict";
  var K = "profil", LAST = "derniere";
  var PROGRESS = ["dfr-best", "kdt-best", "reg-best", "pp-best", "rect-best", "dfr-name", "reg-name", "pp-name", LAST];

  function ls(k, v) {
    try {
      if (v === undefined) return window.localStorage.getItem(k);
      if (v === null) window.localStorage.removeItem(k); else window.localStorage.setItem(k, v);
    } catch (e) { return null; }
    return null;
  }
  function parse(k) { try { return JSON.parse(ls(k) || "null"); } catch (e) { return null; } }

  var P = {};
  P.get = function () { var o = parse(K); return o && o.prenom ? o : null; };
  P.set = function (o) { ls(K, JSON.stringify(o)); };
  P.short = function () {
    var p = P.get(); if (!p) return "";
    return p.prenom + (p.nom ? " " + p.nom.charAt(0).toUpperCase() + "." : "");
  };
  P.label = function () {
    var p = P.get(); if (!p) return "";
    return p.prenom + (p.nom ? " " + p.nom : "") + (p.numero ? " · n° " + p.numero : "");
  };
  P.resetProgress = function () { PROGRESS.forEach(function (k) { ls(k, null); }); };
  P.clearAll = function () { P.resetProgress(); ls(K, null); };
  P.setLast = function (page, id, label) { ls(LAST, JSON.stringify({ page: page, id: id, label: label })); };
  P.getLast = function () { var l = parse(LAST); return l && l.page ? l : null; };
  P.wantsResume = function (page) {
    if (window.location.hash !== "#reprise") return null;
    var l = P.getLast();
    return l && l.page === page ? l : null;
  };

  /* Petit encadré « profil » affiché en haut des pages de jeu. */
  P.badge = function () {
    if (!document.getElementById("profil-css")) {
      var st = document.createElement("style");
      st.id = "profil-css";
      st.textContent =
        ".profil-badge{display:grid;gap:4px;justify-items:end;text-align:right}" +
        ".profil-badge .qui{font-weight:700;font-size:1.1rem}" +
        ".profil-badge a{font-size:.95rem;color:var(--soft,#5b6682)}";
      document.head.appendChild(st);
    }
    var p = P.get();
    var box = document.createElement("div");
    box.className = "profil-badge";
    var who = document.createElement("span");
    who.className = "qui";
    who.textContent = p ? P.short() : "Pas de profil";
    var a = document.createElement("a");
    a.href = "index.html#profil";
    a.textContent = p ? "Mon profil" : "Créer mon profil";
    box.appendChild(who); box.appendChild(a);
    return box;
  };

  window.Profil = P;
})();
