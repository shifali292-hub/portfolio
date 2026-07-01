// SCROLL
document.getElementById("exploreBtn").onclick = () => {
    document.getElementById("sections").scrollIntoView({
        behavior: "smooth"
    });
};

// COMMENTS
function addComment() {
    const input = document.getElementById("commentInput");
    const list = document.getElementById("commentList");

    if (input.value.trim() !== "") {
        const li = document.createElement("li");
        li.textContent = input.value;
        list.appendChild(li);
        input.value = "";
    }
}

// SECTION OPEN FUNCTION
function openSection(id) {
    document.querySelectorAll(".detail-section").forEach(sec => {
        sec.classList.remove("active");
    });

    const section = document.getElementById(id);
    section.classList.add("active");

    section.scrollIntoView({
        behavior: "smooth"
    });
}