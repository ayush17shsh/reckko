const page = document.getElementById("page");
let lastQuestion = "";
let firstAnswer = false;

page.addEventListener("keydown", async (e) => {
    if (e.key !== "Enter" || e.shiftKey) return;
    e.preventDefault();

    const lines = page.innerText.split("\n");
    let text = lines[lines.length - 1].trim();

    // New question
    if (text && !text.startsWith("•")) {
        lastQuestion = text;
        firstAnswer = true;
    } else {
        text = lastQuestion;
    }

    if (!text) return;

    page.innerText += "...";

   try {
    const res = await fetch("http://127.0.0.1:8000/note", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ text: text })
    });

    // 🔴 check backend status
    if (!res.ok) {
        const errorText = await res.text();
        console.error("SERVER ERROR:", errorText);
        throw new Error("Server failed");
    }

    const data = await res.json();

    let bullet = "• " + data.answer;

    if (firstAnswer) {
        bullet = "\n" + bullet;
        firstAnswer = false;
    }

    page.innerText = page.innerText.replace("...", bullet) + "\n";

} catch (err) {
    console.error(err);

    let bullet = "• (Reckko couldn't observe right now)";
    if (firstAnswer) {
        bullet = "\n" + bullet;
        firstAnswer = false;
    }

    page.innerText = page.innerText.replace("...", bullet) + "\n";
}

    moveCursorToEnd(page);
});

function moveCursorToEnd(el) {
    const range = document.createRange();
    const sel = window.getSelection();
    range.selectNodeContents(el);
    range.collapse(false);
    sel.removeAllRanges();
    sel.addRange(range);
}