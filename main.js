import { createProfileCard, updateCount } from "./profileManager.js";

const addProfileBtn = document.getElementById("addProfileBtn");
const clearAllBtn = document.getElementById("clearAllBtn");
const modal = document.getElementById("modal");
const cancelBtn = document.getElementById("cancelBtn");
const saveBtn = document.getElementById("saveBtn");

const nameInput = document.getElementById("nameInput");
const roleInput = document.getElementById("roleInput");
const colorInput = document.getElementById("colorInput");
const cardContainer = document.getElementById("cardContainer");

addProfileBtn.addEventListener("click", () => {
    modal.classList.remove("hidden");
});

cancelBtn.addEventListener("click", () => {
    modal.classList.add("hidden");
});

saveBtn.addEventListener("click", () => {
    const name = nameInput.value.trim();
    const role = roleInput.value.trim();
    const color = colorInput.value;

    if (name && role) {
        cardContainer.querySelector(".no-data")?.remove();
        const card = createProfileCard(name, role, color);
        cardContainer.appendChild(card);
        updateCount(1);
        modal.classList.add("hidden");
        nameInput.value = "";
        roleInput.value = "";
    }
});

clearAllBtn.addEventListener("click", () => {
    cardContainer.innerHTML = `<p class="no-data">No profiles yet. Click "Add Profile" to get started 🎯</p>`;
    document.getElementById("profileCount").textContent = "0";
});
