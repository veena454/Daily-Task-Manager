let days = JSON.parse(localStorage.getItem("days")) || [];

function saveData() {
    localStorage.setItem("days", JSON.stringify(days));
}

function createDay() {
    const date = document.getElementById("dayDate").value;
    if (!date) return alert("Select a date");

    if (days.find(d => d.date === date)) {
        alert("This day already exists");
        return;
    }

    days.push({
        date,
        tasks: []
    });

    saveData();
    renderDays();
}

function addTask(dayIndex, inputId) {
    const input = document.getElementById(inputId);
    const text = input.value.trim();
    if (!text) return;

    days[dayIndex].tasks.push(text);
    input.value = "";
    saveData();
    renderDays();
}

function completeTask(dayIndex, taskIndex) {
    days[dayIndex].tasks.splice(taskIndex, 1); // auto delete
    saveData();
    renderDays();
}

function renderDays() {
    const container = document.getElementById("daysContainer");
    container.innerHTML = "";

    days.forEach((day, dayIndex) => {
        const div = document.createElement("div");
        div.className = "day";

        const inputId = `task-${dayIndex}`;

        div.innerHTML = `
            <h3>Date: ${day.date}</h3>

            <div class="task-input">
                <input type="text" id="${inputId}" placeholder="Add task">
                <button onclick="addTask(${dayIndex}, '${inputId}')">Add</button>
            </div>

            ${day.tasks.map((task, taskIndex) => `
                <div class="task">
                    <span>${task}</span>
                    <div>
                        <button class="complete" onclick="completeTask(${dayIndex}, ${taskIndex})">Completed</button>
                        <button class="pending">Pending</button>
                    </div>
                </div>
            `).join("")}
        `;

        container.appendChild(div);
    });
}

renderDays();
