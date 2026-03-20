const form = document.getElementById("nameForm");
const firstName = document.getElementById("firstName");
const lastName = document.getElementById("lastName");
const submitButton = document.getElementById("submitButton");
const errorMessage = document.getElementById("errorMessage");

// Button am Anfang deaktivieren
submitButton.disabled = true;

// Leerzeichen aus der Eingabe entfernen
function removeSpaces(value) {
  return value.replace(/\s+/g, "");
}

// Formular validieren
function validateForm() {
  firstName.value = removeSpaces(firstName.value);
  lastName.value = removeSpaces(lastName.value);

  const first = firstName.value;
  const last = lastName.value;

  firstName.classList.remove("invalid");
  lastName.classList.remove("invalid");
  errorMessage.textContent = "";

  if (first === "" && last === "") {
    errorMessage.textContent = "Bitte Vorname und Nachname eingeben.";
    firstName.classList.add("invalid");
    lastName.classList.add("invalid");
    submitButton.disabled = true;
    return false;
  }

  if (first === "") {
    errorMessage.textContent = "Bitte geben Sie Ihren Vornamen ein.";
    firstName.classList.add("invalid");
    submitButton.disabled = true;
    return false;
  }

  if (last === "") {
    errorMessage.textContent = "Bitte geben Sie Ihren Nachnamen ein.";
    lastName.classList.add("invalid");
    submitButton.disabled = true;
    return false;
  }

  if (first.length < 2) {
    errorMessage.textContent =
      "Der Vorname muss mindestens 2 Zeichen lang sein.";
    firstName.classList.add("invalid");
    submitButton.disabled = true;
    return false;
  }

  if (last.length < 2) {
    errorMessage.textContent =
      "Der Nachname muss mindestens 2 Zeichen lang sein.";
    lastName.classList.add("invalid");
    submitButton.disabled = true;
    return false;
  }

  submitButton.disabled = false;
  return true;
}

// Bei jeder Eingabe prüfen
firstName.addEventListener("input", validateForm);
lastName.addEventListener("input", validateForm);

// Absenden abfangen und Meldung anzeigen
form.addEventListener("submit", function (event) {
  event.preventDefault();

  if (validateForm()) {
    alert(`Erfolgreich abgesendet: ${firstName.value} ${lastName.value}`);
    form.reset();
    submitButton.disabled = true;
    errorMessage.textContent = "";
  }
});
