/* --- NAVIGATION & REDIRECTS --- */
function bundlesRedirect() {
  window.location.href = "bundles.html";
}

function signinRedirect() {
  window.location.href = "signup.html";
}

function createAccountRedirect() {
  window.location.href = "signup.html#create-section";
}

/* --- BUNDLE FILTERING --- */
function travelSort(num) {
  if (num == 1) {
    document.getElementById("caribbean_sort_air").style.display = "none";
    document.getElementById("medellin_sort_air").style.display = "block";
    document.getElementById("caribbean_sort_no_air").style.display = "none";
    document.getElementById("medellin_sort_no_air").style.display = "block";
  } else if (num == 0) {
    document.getElementById("caribbean_sort_air").style.display = "block";
    document.getElementById("medellin_sort_air").style.display = "none";
    document.getElementById("caribbean_sort_no_air").style.display = "block";
    document.getElementById("medellin_sort_no_air").style.display = "none";
  } else {
    document.getElementById("caribbean_sort_air").style.display = "block";
    document.getElementById("medellin_sort_air").style.display = "block";
    document.getElementById("caribbean_sort_no_air").style.display = "none";
    document.getElementById("medellin_sort_no_air").style.display = "none";
  }
}

function search() {
  document.getElementById("caribbean_sort_air").style.display = "inline";
  document.getElementById("medellin_sort_air").style.display = "inline";
  document.getElementById("caribbean_sort_no_air").style.display = "inline";
  document.getElementById("medellin_sort_no_air").style.display = "inline";
  var ele = document.getElementsByName("sort");
  for (var i = 0; i < ele.length; i++) ele[i].checked = false;
}

/* --- LOGIN LOGIC --- */
function login() {
  const email = document.getElementById("inputEmailSign").value;
  const psw = document.getElementById("inputPasswordSign").value;

  if (email == "admin@yahoo.com" && psw == "admin") {
    window.location.href = "account.html";
  } else {
    $("#dialog").html(
      "<p style='text-align:center; padding-top:10px;'>" +
        "<strong style='color:#d9534f;'>Access Denied</strong><br><br>" +
        "Your log in credentials are incorrect. Please try again." +
        "</p>",
    );

    $("#dialog").dialog({
      modal: true,
      title: "Login Error",
      resizable: false,
      width: 400,
      buttons: {
        "Try Again": function () {
          $(this).dialog("close");
        },
      },
    });
  }
}

/* --- JQUERY UI & WINDOW SETTINGS --- */
jQuery(document).ready(function ($) {
  // Initialize UI Widgets
  $("#sortable").sortable({ placeholder: "ui-state-highlight" });
  $("#sortable").disableSelection();
  $("#datepicker").datepicker();

  // One-time Welcome Pop-up
  var hasSeenWelcome = localStorage.getItem("hasSeenWelcome");
  if (!hasSeenWelcome) {
    $("#dialog").dialog({
      modal: true,
      title: "Welcome!",
      resizable: false,
      width: 400,
      autoOpen: true,
      buttons: {
        Close: function () {
          $(this).dialog("close");
        },
      },
    });
    localStorage.setItem("hasSeenWelcome", "true");
  }

  // Force scroll to top on page load
  $(window).on("load", function () {
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);
    setTimeout(function () {
      window.scrollTo(0, 0);
    }, 50);
  });
});

/* --- VALIDATION LOGIC --- */
function validate() {
  var emailInput = document.getElementById("email");
  var emailValue = emailInput.value;
  var check = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;

  if (check.test(emailValue)) {
    emailInput.style.border = "1px solid #ced4da";
    $("#dialog").html(
      "Thank you for subscribing to our WanderSoul newsletter!",
    );
    $("#dialog").dialog({
      modal: true,
      title: "Subscription Confirmed",
      resizable: false,
      width: 400,
      buttons: {
        Close: function () {
          $(this).dialog("close");
        },
      },
    });
    emailInput.value = "";
    return false;
  } else {
    emailInput.style.border = "2px solid red";
    emailInput.focus();
    return false;
  }
}

function validateCreate() {
  var name = document.getElementById("inputFirst").value;
  var name2 = document.getElementById("inputFirst");
  var last = document.getElementById("inputLast").value;
  var last2 = document.getElementById("inputLast");
  var email = document.getElementById("inputEmail").value;
  var email2 = document.getElementById("inputEmail");
  var passw = document.getElementById("inputPassword").value;
  var passw2 = document.getElementById("inputPassword");
  var phone = document.getElementById("inputPhone").value;
  var phone2 = document.getElementById("inputPhone");
  var text = document.getElementById("inputText").value;
  var text2 = document.getElementById("inputText");

  var check = /^[a-zA-Z ]+$/;
  var check3 = /^([A-Za-z0-9_\-.])+@([A-Za-z0-9_\-.])+\.([A-Za-z]{2,4})$/;
  var check4 =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@.#$!%*?&^])[A-Za-z\d@.#$!%*?&]{5,15}$/;
  var check6 = /[0-9]{3}-[0-9]{3}-[0-9]{4}/;
  var check7 = /^.{1,200}$/;

  if (
    check.test(name) &&
    check.test(last) &&
    check3.test(email) &&
    check4.test(passw) &&
    (phone === "" || check6.test(phone)) &&
    (text === "" || check7.test(text))
  ) {
    $("#dialog").html("We are creating your account...");
    $("#dialog").dialog({
      modal: true,
      title: "Success",
      resizable: false,
      width: 400,
      buttons: {
        Close: function () {
          $(this).dialog("close");
        },
      },
    });
    return false;
  } else {
    name2.style.border = "red solid 2px";
    last2.style.border = "red solid 2px";
    email2.style.border = "red solid 2px";
    passw2.style.border = "red solid 2px";
    phone2.style.border = "red solid 2px";
    text2.style.border = "red solid 2px";
    return false;
  }
}
