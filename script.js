function calculate() {
    const playerName = document.getElementById("playerName").value.trim();
    const input = document.getElementById("inputData").value.trim();
    const outputEl = document.getElementById("outputData");

    if (!playerName || !input) {
        return showModal("Kérlek add meg a játékosnevet és a bemeneti adatokat!");
    }

    const lines = input.split(/\r?\n/);
    const results = [];

    const parseNum = s => parseInt(s.replace(/,/g, ""), 10) || 0;
    const totalXpForLevel = lvl => lvl > 0 ? (lvl * (2 * 1020 + (lvl - 1) * 20)) / 2 : 0;
    const normalizeSkillName = n => n.trim() === "Szelídítés" ? "Szelidítés" : n.trim();

    try {
        for (const line of lines) {
            if (!line.includes("XP(")) continue;

            const m = line.match(/\]\s*(.+?):\s*([\d,]+)\s*XP\(([\d,]+)\s*\/[\d,]+\)/);
            if (!m) continue;

            const [ , rawSkill, rawLevel, rawCurrentXp ] = m;
            const skill = normalizeSkillName(rawSkill);
            const level = parseNum(rawLevel);
            const currentXp = parseNum(rawCurrentXp);
            const totalXp = totalXpForLevel(level) + currentXp;

            results.push(`/addxp ${playerName} ${skill} ${totalXp}`);
        }

        outputEl.value = results.length ? results.join("\n") : "Nincs feldolgozható adat.";
    } catch (err) {
        console.error(err);
        showModal("A program valamilyen nem várt hibába ütközött!");
    }
}

// --- MODAL kezelése ---
function showModal(message) {
    const modal = document.getElementById("errorModal");
    const msg = document.getElementById("errorMessage");
    msg.textContent = message;
    modal.style.display = "flex";
}

function closeModal() {
    document.getElementById("errorModal").style.display = "none";
}

// Bezárás ESC gombbal is
window.addEventListener("keydown", e => {
    if (e.key === "Escape") closeModal();
});
