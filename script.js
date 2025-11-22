document.getElementById('calorieForm').addEventListener('submit', function(e) {
    e.preventDefault();

    // Get inputs
    const age = parseInt(document.getElementById('age').value);
    const weight = parseFloat(document.getElementById('weight').value);
    const height = parseFloat(document.getElementById('height').value);
    const gender = document.getElementById('gender').value;
    const activity = document.getElementById('activity').value;
    const goal = document.getElementById('goal').value;

    // Calculate BMR using Mifflin-St Jeor formula
    let bmr;
    if (gender === 'male') {
        bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
        bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    }

    // Activity multipliers
    const activityMultipliers = {
        sedentary: 1.2,
        light: 1.375,
        moderate: 1.55,
        active: 1.725,
        extra: 1.9
    };
    const tdee = bmr * activityMultipliers[activity];

    // Adjust for goal (approx. 500 kcal deficit/surplus for 0.5 kg/week)
    let calories;
    if (goal === 'maintain') {
        calories = tdee;
    } else if (goal === 'lose') {
        calories = tdee - 500;
    } else {
        calories = tdee + 500;
    }

    // Display result
    document.getElementById('result').innerHTML = `
        <p>Your estimated daily calorie needs: <strong>${Math.round(calories)} kcal</strong></p>
        <p>(BMR: ${Math.round(bmr)} kcal, TDEE: ${Math.round(tdee)} kcal)</p>
        <p>Note: This is an estimate. Adjust based on your progress and consult a professional.</p>
    `;
});