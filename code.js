// ❤️ лайки
document.querySelectorAll(".like").forEach(btn => {
    btn.addEventListener("click", () => {
        btn.classList.toggle("active");
    });
});

// 🔎 фільтр
const search = document.getElementById("search");
const filter = document.getElementById("filter");
const cards = document.querySelectorAll(".card");

function update() {
    const text = search.value.toLowerCase();
    const cat = filter.value;

    cards.forEach(card => {
        const name = card.querySelector("p").innerText;

        const okText = name.toLowerCase().includes(text);
        const okCat = cat === "all" || name.includes(cat);

        card.style.display = (okText && okCat) ? "block" : "none";
    });
}

search.addEventListener("input", update);
filter.addEventListener("change", update);

document.querySelectorAll('.like').forEach(like => {
    like.addEventListener('click', () => {

        let img = like.querySelector('img');

        // toggle active
        like.classList.toggle('active');

        // анімація
        like.classList.add('animate');
        setTimeout(() => {
            like.classList.remove('animate');
        }, 300);

        // зміна іконки
        if (like.classList.contains('active')) {
          img.src = 'resours/like_icon_187448.ico';
        } else {
          img.src = 'resours/like_icon_187566.ico';
        }
    });
});