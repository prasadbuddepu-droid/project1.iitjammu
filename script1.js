// Fade-in for phone
document.querySelector(".phone").style.opacity = "0";
setTimeout(() => {
    document.querySelector(".phone").style.transition = "1s";
    document.querySelector(".phone").style.opacity = "1";
}, 150);

// Slide-up animation for items
document.querySelectorAll(".slide-up").forEach((el, i) => {
    setTimeout(() => {
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
    }, 300 * i);
});

// Delete button elements
const deleteBtn = document.getElementById("openDelete");
const popup = document.getElementById("popupOverlay");
const cancelDelete = document.getElementById("cancelDelete");
const confirmDelete = document.getElementById("confirmDelete");
const deleteCountText = document.getElementById("deleteCount");

// Show Delete Selected button when checkboxes selected
function updateDeleteButton() {
    const selected = document.querySelectorAll("input[type='checkbox']:checked");
    deleteBtn.style.display = selected.length > 0 ? "block" : "none";
}

document.querySelectorAll("input[type='checkbox']").forEach(box => {
    box.addEventListener("change", updateDeleteButton);
});

// OPEN POPUP
deleteBtn.onclick = () => {
    const selected = document.querySelectorAll("input[type='checkbox']:checked");
    deleteCountText.textContent = `${selected.length} items`;
    popup.style.display = "flex";
};

// CANCEL POPUP
cancelDelete.onclick = () => {
    popup.style.display = "none";
};

// CONFIRM DELETE ACTION
confirmDelete.onclick = () => {
    document.querySelectorAll("input[type='checkbox']:checked").forEach(checked => {
        checked.closest(".item").remove();
    });

    popup.style.display = "none";
    deleteBtn.style.display = "none";
};