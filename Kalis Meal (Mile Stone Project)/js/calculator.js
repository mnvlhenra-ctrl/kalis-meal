function calculateMeal() {

    var weight = Number(document.getElementById("weight").value);

    var height = Number(document.getElementById("height").value);

    var age = Number(document.getElementById("age").value);

    var gender = document.getElementById("gender").value;

    var activity = Number(document.getElementById("activity").value);

    if (weight <= 0 || height <= 0 || age <= 0) {

        alert("Please complete all fields.");

        return;

    }

    // BMI

    var bmi = weight / ((height / 100) * (height / 100));

    // CATEGORY

    var category = "";

    if (bmi < 18.5) {

        category = "Underweight";

    } else if (bmi < 25) {

        category = "Normal Weight";

    } else if (bmi < 30) {

        category = "Overweight";

    } else {

        category = "Obese";

    }

    // BMR

    var bmr = 0;

    if (gender == "male") {

        bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5;

    } else {

        bmr = (10 * weight) + (6.25 * height) - (5 * age) - 161;

    }

    // DAILY CALORIES

    var calories = bmr * activity;

    // PROTEIN

    var protein = weight * 2;

    // FAT

    var fat = (calories * 0.25) / 9;

    // CARBS

    var carbs = (calories - (protein * 4) - (fat * 9)) / 4;

    // RECOMMENDATION

    var recommendation = "";

    if (category == "Underweight") {

        recommendation = "Increase your calorie intake by around 300 kcal/day.";

    } else if (category == "Normal Weight") {

        recommendation = "Maintain your current healthy eating habits.";

    } else {

        recommendation = "Reduce your calorie intake by around 300-500 kcal/day.";

    }

    // OUTPUT

    document.getElementById("bmi").innerHTML = bmi.toFixed(2);

    document.getElementById("category").innerHTML = category;

    document.getElementById("bmr").innerHTML = Math.round(bmr) + " kcal";

    document.getElementById("calories").innerHTML = Math.round(calories) + " kcal";

    document.getElementById("protein").innerHTML = Math.round(protein) + " g";

    document.getElementById("fat").innerHTML = Math.round(fat) + " g";

    document.getElementById("carbs").innerHTML = Math.round(carbs) + " g";

    document.getElementById("recommendation").innerHTML = recommendation;

}