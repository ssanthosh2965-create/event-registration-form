(function () {
  "use strict";

  var form = document.getElementById("reg-form");
  var summaryBox = document.getElementById("error-summary");
  var confirmation = document.getElementById("confirmation");
  var summaryList = document.getElementById("summary-list");
  var againBtn = document.getElementById("again");

  // Each rule returns an error message, or "" when the field is valid.
  var rules = {
    name: function () {
      var v = form.elements.name.value.trim();
      if (v === "") return "Enter your full name.";
      if (v.length < 2) return "Name must be at least 2 characters.";
      return "";
    },
    email: function () {
      var v = form.elements.email.value.trim();
      if (v === "") return "Enter your email address.";
      if (!/^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/.test(v)) {
        return "Enter a valid email, like name@example.com.";
      }
      // Catch common typos of popular email domains
      var domain = v.split("@")[1].toLowerCase();
      var typos = {
        "gmail.co": "gmail.com",
        "gmail.con": "gmail.com",
        "gmail.cm": "gmail.com",
        "gmail.comm": "gmail.com",
        "gmial.com": "gmail.com",
        "gamil.com": "gmail.com",
        "gmail.in": "gmail.com",
        "yahoo.con": "yahoo.com",
        "yahoo.co": "yahoo.com",
        "hotmail.con": "hotmail.com",
        "outlook.con": "outlook.com"
      };
      if (typos[domain]) {
        return "Check your email. Did you mean " + v.split("@")[0] + "@" + typos[domain] + "?";
      }
      return "";
    },
    phone: function () {
      var v = form.elements.phone.value.trim();
      if (v === "") return "Enter your phone number.";
      if (!/^\d{10}$/.test(v)) return "Phone number must be exactly 10 digits.";
      return "";
    },
    year: function () {
      if (form.elements.year.value === "") return "Select your year of study.";
      return "";
    },
    workshop: function () {
      if (!form.querySelector('input[name="workshop"]:checked')) {
        return "Choose one workshop.";
      }
      return "";
    },
    terms: function () {
      if (!form.elements.terms.checked) return "You must accept the terms to register.";
      return "";
    }
  };

  var order = ["name", "email", "phone", "year", "workshop", "terms"];

  function firstControl(key) {
    if (key === "workshop") return form.querySelector('input[name="workshop"]');
    return form.elements[key];
  }

  function showError(key, message) {
    var box = document.getElementById(key + "-error");
    box.querySelector(".msg").textContent = message;
    box.hidden = false;
    if (key === "workshop") {
      document.getElementById("workshop").setAttribute("aria-invalid", "true");
    } else {
      form.elements[key].setAttribute("aria-invalid", "true");
      form.elements[key].classList.add("invalid");
    }
  }

  function clearError(key) {
    var box = document.getElementById(key + "-error");
    box.querySelector(".msg").textContent = "";
    box.hidden = true;
    if (key === "workshop") {
      document.getElementById("workshop").removeAttribute("aria-invalid");
    } else {
      form.elements[key].removeAttribute("aria-invalid");
      form.elements[key].classList.remove("invalid");
    }
  }

  function checkField(key) {
    var message = rules[key]();
    if (message) {
      showError(key, message);
    } else {
      clearError(key);
    }
    return message;
  }

  function updateSummary(count) {
    if (count === 0) {
      summaryBox.hidden = true;
      summaryBox.textContent = "";
      return;
    }
    summaryBox.hidden = false;
    summaryBox.textContent =
      "\u26A0 Please fix " + count + (count === 1 ? " error" : " errors") + " below.";
  }

  function countErrors() {
    var count = 0;
    order.forEach(function (key) {
      if (!document.getElementById(key + "-error").hidden) count += 1;
    });
    return count;
  }

  // Submit: validate everything at once.
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var firstBad = null;
    order.forEach(function (key) {
      if (checkField(key) && !firstBad) firstBad = key;
    });

    if (firstBad) {
      updateSummary(countErrors());
      firstControl(firstBad).focus();
      return;
    }

    updateSummary(0);
    showConfirmation();
  });

  // Live: re-check a field as soon as it changes, so its error disappears when fixed.
  order.forEach(function (key) {
    var handler = function () {
      var box = document.getElementById(key + "-error");
      if (!box.hidden) {
        checkField(key);
        updateSummary(countErrors());
      }
    };
    if (key === "workshop") {
      form.querySelectorAll('input[name="workshop"]').forEach(function (r) {
        r.addEventListener("change", handler);
      });
    } else {
      form.elements[key].addEventListener("input", handler);
      form.elements[key].addEventListener("change", handler);
    }
  });

  function showConfirmation() {
    var data = [
      ["Name", form.elements.name.value.trim()],
      ["Email", form.elements.email.value.trim()],
      ["Phone", form.elements.phone.value.trim()],
      ["Year of study", form.elements.year.value],
      ["Workshop", form.querySelector('input[name="workshop"]:checked').value]
    ];

    summaryList.textContent = "";
    data.forEach(function (pair) {
      var dt = document.createElement("dt");
      var dd = document.createElement("dd");
      dt.textContent = pair[0];
      dd.textContent = pair[1];
      summaryList.appendChild(dt);
      summaryList.appendChild(dd);
    });

    form.hidden = true;
    confirmation.hidden = false;
    document.getElementById("confirm-title").focus();
  }

  againBtn.addEventListener("click", function () {
    form.reset();
    order.forEach(clearError);
    updateSummary(0);
    confirmation.hidden = true;
    form.hidden = false;
    form.elements.name.focus();
  });
})();
