// --- Math ---
document.getElementById("math").addEventListener("input", () => {
    updateGrade("math", 125, "grade_math", mathGrade);
});

function mathGrade(score) {
    if (score >= 112) return 'A';
    if (score >= 100) return 'B';
    if (score >= 87) return 'C';
    if (score >= 75) return 'D';
    if (score >= 63) return 'E';
    return 'F';
}

// --- Khmer, Physics, Chemistry, Biology ---
const scienceSubjects = ["khmer", "Chemistry", "Physics", "Biology"];
scienceSubjects.forEach(sub => {
    document.getElementById(sub).addEventListener("input", () => {
        updateGrade(sub, 75, "grade_" + sub.toLowerCase(), scienceGrade);
    });
});

function scienceGrade(score) {
    if (score >= 67) return 'A';
    if (score >= 60) return 'B';
    if (score >= 51) return 'C';
    if (score >= 45) return 'D';
    if (score >= 37) return 'E';
    return 'F';
}

// --- History ---
document.getElementById("History").addEventListener("input", () => {
    updateGrade("History", 50, "grade_history", historyGrade);
});

function historyGrade(score) {
    if (score >= 45) return 'A';
    if (score >= 40) return 'B';
    if (score >= 35) return 'C';
    if (score >= 30) return 'D';
    if (score >= 25) return 'E';
    return 'F';
}
// --- English ---
document.getElementById("English").addEventListener("input", () => {
    updateGrade("English", 50, "grade_english", englishGrade);
});

function englishGrade(score) {
    // Convert 25–50 → 0–25
    const converted = score - 25;
    if (converted >= 20) return 'A';
    if (converted >= 15) return 'B';
    if (converted >= 10) return 'C';
    if (converted >= 5) return 'D';
    if (converted >= 0) return 'E';
    return 'F';
}

// --- Reusable function ---
function updateGrade(subjectId, maxValue, gradeBoxId, gradeFunction) {
    const score = Number(document.getElementById(subjectId).value);
    const gradeBox = document.getElementById(gradeBoxId);

    if (score > maxValue || score < 0 || isNaN(score)) {
        gradeBox.textContent = "";
        document.getElementById(subjectId).value = "";
        return;
    }

    gradeBox.textContent = gradeFunction(score);
}

// --- Submit & Total Calculation ---
function submitScore() {
    // List of all 7 subjects
    const fields = ["math", "khmer", "Chemistry", "Physics", "Biology", "History", "English"];

    // Check if ALL 7 subjects have a score
    for (let id of fields) {
        const value = document.getElementById(id).value.trim();

        if (value === "" || isNaN(value)) {
            alert("⚠️ You must input score for all 7 subjects !");
            return; // STOP submit
        }
    }

    // ------- Continue Calculation After Validation -------
    let total = 0;

    // Math
    total += Number(document.getElementById("math").value);

    // Science (khmer, Chemistry, Physics, Biology)
    scienceSubjects.forEach(sub => {
        total += Number(document.getElementById(sub).value);
    });

    // History
    total += Number(document.getElementById("History").value);

    // English convert (25–50 → 0–25)
    let eng = Number(document.getElementById("English").value);
    if (eng >= 25 && eng <= 50) eng -= 25;
    total += eng;

    document.getElementById("totalScore").textContent = "Total Score: " + total;
    document.getElementById("finalGrade").textContent = "Final Grade: " + finalGrade(total);
}
function finalGrade(score) { 
    if (score >= 428) return 'A'; // 428 - 475 
    if (score >= 380) return 'B'; // 380 - 427 
    if (score >= 330) return 'C'; // 330 - 379 
    if (score >= 280) return 'D'; // 280 - 329
    return 'F'; // below 280
}
