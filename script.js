const darkBtn = document.getElementById("darkBtn");

darkBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        darkBtn.textContent = "☀️";
    }else{
        darkBtn.textContent = "🌙";
    }
});

const searchInput = document.querySelector(".navbar input");
const articles = document.querySelectorAll(".article");

searchInput.addEventListener("keyup", () => {
    const value = searchInput.value.toLowerCase();

    articles.forEach(article => {
        const title = article.querySelector("h2").textContent.toLowerCase();

        if(title.includes(value)){
            article.style.display = "flex";
        }else{
            article.style.display = "none";
        }
    });
});

const likeButtons = document.querySelectorAll(".article-actions span:first-child");

likeButtons.forEach(button => {
    let liked = false;

    button.addEventListener("click", () => {
        const text = button.textContent;
        let count = parseInt(text.match(/\d+/)[0]);

        if(!liked){
            count++;
            button.textContent = `❤️ ${count}`;
            liked = true;
        }else{
            count--;
            button.textContent = `❤️ ${count}`;
            liked = false;
        }
    });
});

const bookmarkButtons = document.querySelectorAll(".article-actions span:last-child");

bookmarkButtons.forEach(button => {
    button.addEventListener("click", () => {

        if(button.textContent === "🔖 Save"){
            button.textContent = "✅ Saved";
        }else{
            button.textContent = "🔖 Save";
        }

    });
});

const tabs = document.querySelectorAll(".tabs span");

tabs.forEach(tab => {
    tab.addEventListener("click", () => {

        tabs.forEach(t => {
            t.classList.remove("active-tab");
        });

        tab.classList.add("active-tab");

    });
});