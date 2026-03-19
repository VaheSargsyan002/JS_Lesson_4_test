const form = document.getElementById("customer-form");
const first = document.getElementById("first-name");
const last = document.getElementById("last-name");
const error = document.getElementById("name-error");
const group = document.getElementById("full-name-group");

const street = document.getElementById("street");
const street2 = document.getElementById("street2");
const city = document.getElementById("city");
const state = document.getElementById("state");
const zip = document.getElementById("zip");
const addressError = document.getElementById("address-error");
const addressGroup = document.getElementById("address-group");

const phoneNum = document.getElementById("phone");
const phoneError = document.getElementById("phone-error");
const phoneGroup = document.getElementById("phone-group");

const email = document.getElementById("email");
const emailError = document.getElementById("email-error");
const emailGroup = document.getElementById("email-group");

const select = document.getElementById("option");
const selectError = document.getElementById("list-error");
const listGroup = document.getElementById("list-group");
const otherFieldContainer = document.getElementById("otherFieldContainer");
const otherField = document.getElementById("otherField");

const feedback = document.getElementById("feedback");
const suggestions = document.getElementById("suggestions");

const referenceGroup = document.getElementById("reference-group");
const referenceError = document.getElementById("reference-error")




let submittedData = null;

function checkName() {
  const f = first.value.trim();
  const l = last.value.trim();

  if (f === "" || l === "") {
    error.textContent = "This field is required";
    first.style.border = "1px solid red";
    last.style.border = "1px solid red";
    return false;
  }

  if (f.length < 2 || l.length < 2) {
    error.textContent = "Wrong name!";
    first.style.border = "1px solid red";
    last.style.border = "1px solid red";
    return false;
  }

  error.textContent = "";
  first.style.border = "";
  last.style.border = "";
  group.classList.remove("group-error");
  return true;
}

function checkAddress() {
  const s = street.value.trim();
  const c = city.value.trim();
  const st = state.value.trim();
  const z = zip.value.trim();

  if (s === "" || c === "" || st === "" || z === "") {
    addressError.textContent = "All address fields are required";
    street.style.border = "1px solid red";
    city.style.border = "1px solid red";
    state.style.border = "1px solid red";
    zip.style.border = "1px solid red";
    return false;
  }

  if (!/^\d+$/.test(z)) {
    addressError.textContent = "Zip code must contain only numbers";
    zip.style.border = "1px solid red";
    return false;
  }

  addressError.textContent = "";
  street.style.border = "";
  city.style.border = "";
  state.style.border = "";
  zip.style.border = "";
  addressGroup.classList.remove("group-error");
  return true;
}

function checkPhone() {
  const p = phoneNum.value.trim();
  console.log(p)

  if (p === "") {
    phoneError.textContent = "Phone number is required";
    phoneNum.style.border = "1px solid red";
    return false;
  }

  if (!/^\d+$/.test(p)) {
    phoneError.textContent = "Phone must contain only numbers";
    phoneNum.style.border = "1px solid red";
    return false;
  }

  phoneError.textContent = "";
  phoneNum.style.border = "";
  phoneGroup.classList.remove("group-error");
  return true;
}

function checkEmail() {
  const e = email.value.trim();

  if (e === "") {
    emailError.textContent = "";
    email.style.border = "";
    emailGroup.classList.remove("group-error");
    return true;
  }

  if (!e.includes("@") || !e.includes(".")) {
    emailError.textContent = "Enter a valid email address";
    email.style.border = "1px solid red";
    return false;
  }

  emailError.textContent = "";
  email.style.border = "";
  emailGroup.classList.remove("group-error");
  return true;
}

function checkSelect() {
  const value = select.value;

  if (value === "") {
    selectError.textContent = "Please select an option";
    select.style.border = "1px solid red";
    return false;
  }

  if (value === "other" && otherField.value.trim() === "") {
    selectError.textContent = "Please specify the other option";
    select.style.border = "1px solid red";
    otherField.style.border = "1px solid red";
    return false;
  }

  selectError.textContent = "";
  select.style.border = "";
  otherField.style.border = "";
  listGroup.classList.remove("group-error");
  return true;
}

function showOtherField() {
  if (select.value === "other") {
    otherFieldContainer.style.display = "block";
  } else {
    otherFieldContainer.style.display = "none";
    otherField.value = "";
    otherField.style.border = "";
  }
}

function getReferences() {
  const rows = document.querySelectorAll("#reference-table tbody tr");
  const references = [];

  rows.forEach(function (row) {
    const nameInput = row.querySelector(".ref-name");
    const addressInput = row.querySelector(".ref-address");
    const phoneInput = row.querySelector(".ref-phone");

    references.push({
      fullName: nameInput.value.trim(),
      address: addressInput.value.trim(),
      contactNumber: phoneInput.value.trim()
    });
  });

  return references;
}

function checkReferences() {
  const rows = document.querySelectorAll("#reference-table tbody tr");
  let allValid = true;

  referenceError.textContent = "";
  referenceGroup.classList.remove("group-error");

  rows.forEach(function (row) {
    const nameInput = row.querySelector(".ref-name");
    const addressInput = row.querySelector(".ref-address");
    const phoneInput = row.querySelector(".ref-phone");

    const name = nameInput.value.trim();
    const address = addressInput.value.trim();
    const phone = phoneInput.value.trim();

    nameInput.classList.remove("input-error");
    addressInput.classList.remove("input-error");
    phoneInput.classList.remove("input-error");

    if (name === "" || address === "" || phone === "") {
      allValid = false;
      referenceError.textContent = "All reference fields are required";
      if (name === "") {
        nameInput.classList.add("input-error");
      }
      if (address === "") {
        addressInput.classList.add("input-error");
      }
      if (phone === "") {
        phoneInput.classList.add("input-error");
      }
      return;
    }

    if (name.length < 2) {
      allValid = false;
      referenceError.textContent = "Reference name is too short";
      nameInput.classList.add("input-error");
      return;
    }

    if (!/^\d+$/.test(phone)) {
      allValid = false;
      referenceError.textContent = "Reference contact number must contain only numbers";
      phoneInput.classList.add("input-error");
    }
  });

  if (!allValid) {
    referenceGroup.classList.add("group-error");
  }

  return allValid;
}

function getRecommendations() {
  const checkedBoxes = document.querySelectorAll('input[name="recommend"]:checked');
  const values = [];

  checkedBoxes.forEach(function (box) {
    values.push(box.value);
  });

  return values;
}

function getFormData() {
  return {
    fullName: {
      firstName: first.value.trim(),
      lastName: last.value.trim()
    },
    address: {
      street: street.value.trim(),
      street2: street2.value.trim(),
      city: city.value.trim(),
      state: state.value.trim(),
      zip: zip.value.trim()
    },
    phone: phoneNum.value.trim(),
    email: email.value.trim(),
    heardFrom: select.value,
    otherSource: otherField.value.trim(),
    feedback: feedback.value.trim(),
    suggestions: suggestions.value.trim(),
    recommendations: getRecommendations(),
    references: getReferences()
  };
}

function clearFormView() {
  form.reset();
  otherFieldContainer.style.display = "none";
  form.style.display = "none";
}

first.oninput = checkName;
last.oninput = checkName;
street.oninput = checkAddress;
city.oninput = checkAddress;
state.oninput = checkAddress;
zip.oninput = checkAddress;
phoneNum.oninput = checkPhone;
email.oninput = checkEmail;
select.onchange = function () {
  showOtherField();
  checkSelect();
};
otherField.oninput = checkSelect;

form.onsubmit = function (e) {

console.log(phoneNum)
  e.preventDefault();
  console.log('IM here',email)
  const nameValid = checkName();
  const addressValid = checkAddress();
  const phoneValid = checkPhone();
  const emailValid = checkEmail();
  const selectValid = checkSelect();
  const referencesValid = checkReferences();

  if (!nameValid || !addressValid || !phoneValid || !emailValid || !selectValid || !referencesValid) {
    if (!nameValid) {
      group.classList.add("group-error");
    }

    if (!addressValid) {
      addressGroup.classList.add("group-error");
    }

    if (!phoneValid) {
      phoneGroup.classList.add("group-error");
    }

    if (!emailValid) {
      emailGroup.classList.add("group-error");
    }

    if (!selectValid) {
      listGroup.classList.add("group-error");
    }

    if (!referencesValid) {
      referenceGroup.classList.add("group-error");
    }

    return;
  }

  submittedData = getFormData();
  console.log(submittedData);
    clearFormView();

  form.style.display = "none";

// show success image
document.getElementById("success-message").style.display = "block";
};



