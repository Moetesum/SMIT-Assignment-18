const students = ["Ali", "Ayesha", "Bilal", "Zainab", "Moetesum"];
const enteredName = prompt("Enter your name:");

let isFound = false;
let foundIndex = -1;

for (let i = 0; i < students.length; i++) {
    if (students[i] === enteredName) {
        isFound = true;
        foundIndex = i;
        break;
    }
}

const displayName = enteredName ? enteredName : "(No name entered)";
const resultMessage = isFound
    ? "Welcome! You are allowed."
    : "Sorry! You are not allowed.";

if (isFound) {
    alert(resultMessage);
    console.log("Access Granted");
    console.log("Student Index: " + foundIndex);
} else {
    alert(resultMessage);
    console.log("Access Denied");
}

const resultBox = document.createElement("div");
resultBox.style.marginTop = "20px";
resultBox.style.padding = "14px 18px";
resultBox.style.borderRadius = "8px";
resultBox.style.fontFamily = "system-ui, sans-serif";
resultBox.style.fontSize = "16px";
resultBox.style.fontWeight = "600";
resultBox.style.maxWidth = "420px";
resultBox.style.backgroundColor = isFound ? "#dcfce7" : "#fee2e2";
resultBox.style.color = isFound ? "#166534" : "#991b1b";
resultBox.style.border = isFound ? "1px solid #86efac" : "1px solid #fca5a5";

resultBox.innerHTML = `
    <div>Searched Name: ${displayName}</div>
    <div style="margin-top: 6px;">Status: ${resultMessage}</div>
`;

document.body.appendChild(resultBox);