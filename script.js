const form = document.getElementById("bmiForm");
const resultCard = document.getElementById("resultCard");
const resetButton = document.getElementById("resetBtn");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const age = parseInt(document.getElementById("age").value);
  const sex = document.getElementById("sex").value;
  const weight = parseFloat(document.getElementById("weight").value);
  const heightCm = parseFloat(document.getElementById("height").value);

  // for validation purposes
  const namePattern = /^[A-Za-z\s.'-]+$/;

  // loop for checking empty fields
  const fields = [
    { value: name, label: "Name" },
    { value: age, label: "Age" },
    { value: sex, label: "Sex" },
    { value: weight, label: "Weight (kg)" },
    { value: heightCm, label: "Height (cm)" },
  ];

  for (let field of fields) {
    if (!field.value || field.value <= 0) {
      alert(`Please fill out the "${field.label}" field with a valid value.`);
      return;
    }
  }
  // Name check
  if (!namePattern.test(name)) {
    alert(
      "Name must contain only letters",
    );
    return;
  }

  // age check
  if (age < 1 || age > 120) {
    alert("Please enter a valid age.");
    return;
  } 

  const heightM = heightCm / 100;
  const bmi = +(weight / (heightM * heightM)).toFixed(1);

  let category, message, color;

  // switch-case: classify BMI
  switch (true) {
    case bmi < 18.5:
      category = "Underweight";
      color = "#5DADE2";
      message = "Consider a balanced, calorie-sufficient diet.";
      break;

    case bmi < 25:
      category = "Normal";
      color = "#58D68D";
      message = "Great! Keep up your healthy habits.";
      break;

    case bmi < 30:
      category = "Overweight";
      color = "#F5B041";
      message = "Consider more physical activity and mindful eating.";
      break;

    default:
      category = "Obese";
      color = "#EC7063";
      message = "We recommend consulting a healthcare provider.";
  }

  showResult(name, bmi, category, message, color);

  recordSubmission({
    name,
    age,
    sex,
    weight,
    heightCm,
    bmi,
    category,
  });
});

function showResult(name, bmi, category, message, color) {
  resultCard.classList.remove("hidden");

  resultCard.style.background = `
        linear-gradient(
            135deg,
            ${color},
            ${color}dd
        )
    `;

  resultCard.innerHTML = `
        <div class="bmi-label">Health Self Check Result</div>

        <h2>Hello, ${name}</h2>

        <h3>${bmi}</h3>

        <div class="category-badge">
            ${category}
        </div>

        <p class="message">${message}</p>
    `;
}

function recordSubmission(record) {
  fetch(
    "https://script.google.com/macros/s/AKfycbxiIjJYKy8F87_cy4-F6oqiIJLJfkLTZl7GdcS3pFf1pM-rmCKJ-xoyAmYVCTfAWJLN/exec",
    {
      method: "POST",
      body: JSON.stringify(record),
    },
  )
    .then((response) => response.text())
    .then((data) => console.log("Saved:", data))
    .catch((err) => console.error("Could not record submission:", err));
}

form.addEventListener("reset", function () {
  resultCard.classList.add("hidden");
  resultCard.style.backgroundColor = "";
  resultCard.innerHTML = "";
});
