const btn = document.getElementById("changeBtn");

btn.addEventListener("click", function() {
    const colors = ["red", "green", "blue", "orange", "purple", "yellow"];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    document.body.style.backgroundColor = randomColor;
});
