export function createProfileCard(name, role, color) {
    const card = document.createElement("div");
    card.classList.add("card");
    card.style.background = color;

    card.innerHTML = `
        <h3>${name}</h3>
        <p>${role}</p>
        <button class="delete-btn">X</button>
    `;

    card.querySelector(".delete-btn").addEventListener("click", () => {
        card.remove();
        updateCount(-1);
    });

    return card;
}

export function updateCount(change) {
    const countElem = document.getElementById("profileCount");
    let count = parseInt(countElem.textContent) + change;
    countElem.textContent = count;

    const container = document.getElementById("cardContainer");
    if (count === 0) {
        container.innerHTML = `<p class="no-data">No profiles yet. Click "Add Profile" to get started 🎯</p>`;
    }
}
