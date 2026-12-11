
// ======================================
// 1. MILLIY TAOMLAR MA'LUMOTLARI
// ======================================

const recipes = {
    palov: {
        name: "O'zbek palovi",
        history: "Palov O'zbekistonda eng mashhur taomlardan biri bo'lib, turli hududlarda o'ziga xos tayyorlash usullariga ega. U ko'pincha oilaviy yig'inlar, bayramlar va to'y dasturxonlarida tortiladi.",
        ingredients: "Guruch, qo'y yoki mol go'shti, sabzi, piyoz, o'simlik yog'i, zira va boshqa ziravorlar.",
        preparation: "Avval qozonda yog' qizdirilib, go'sht va piyoz qovuriladi. Sabzi solinib, ziravorlar qo'shiladi. So'ng suv va guruch solinib, taom dimlab pishiriladi.",
        type: "Asosiy taom"
    },

    somsa: {
        name: "Tandir somsasi",
        history: "Somsa Markaziy Osiyo oshxonasida qadimdan tayyorlanib keladigan xamirli taomlardan biridir. Uning shakli, masalliq turi va tayyorlash usuli hududlarga qarab farqlanadi.",
        ingredients: "Un, suv, tuz, go'sht, piyoz, murch va boshqa ziravorlar.",
        preparation: "Xamir tayyorlanadi va bo'laklarga ajratiladi. Ichiga go'shtli masalliq solinib, shakl beriladi. So'ng tandirda yoki pechda pishiriladi.",
        type: "Xamirli taom"
    },

    lagmon: {
        name: "Lag'mon",
        history: "Lag'mon Markaziy Osiyoning turli xalqlari oshxonasida uchraydigan taomdir. O'zbek oshxonasida uning suyuq va qovurma kabi ko'rinishlari mavjud.",
        ingredients: "Un, suv, go'sht, piyoz, pomidor, bulg'or qalampiri, sabzi va ziravorlar.",
        preparation: "Xamir qorilib, cho'ziladi. Alohida idishda go'sht va sabzavotlardan qayla tayyorlanadi. Pishirilgan xamir ustiga qayla solib tortiladi.",
        type: "Xamirli taom"
    },

    manti: {
        name: "Manti",
        history: "Manti Markaziy Osiyo va boshqa mintaqalarda keng tarqalgan bug'da pishiriladigan xamirli taomdir. O'zbek dasturxonida u turli shakl va masalliqlarda tayyorlanadi.",
        ingredients: "Un, suv, tuz, go'sht qiymasi, piyoz, murch va ziravorlar.",
        preparation: "Xamir yupqa yoyilib, bo'laklarga kesiladi. Har bir bo'lakka qiymali masalliq solinib tugiladi. Maxsus qozonda bug'da pishiriladi.",
        type: "Xamirli taom"
    },

    shorva: {
        name: "Qaynatma sho'rva",
        history: "Sho'rva o'zbek oilaviy oshxonasida qadimdan tayyorlanadigan suyuq taomlardan biridir. Uning tarkibi hudud va oilaviy an'analarga qarab o'zgaradi.",
        ingredients: "Go'sht, kartoshka, sabzi, piyoz, pomidor, ko'kat va ziravorlar.",
        preparation: "Go'sht suvda qaynatiladi. So'ng sabzavotlar va ziravorlar qo'shilib, masalliqlar pishguncha past olovda qaynatiladi.",
        type: "Suyuq taom"
    },

    chuchvara: {
        name: "Chuchvara",
        history: "Chuchvara o'zbek uy oshxonasida keng tarqalgan xamirli taomdir. Uni tayyorlash ko'pincha oila a'zolarining birgalikdagi mehnati bilan bog'liq.",
        ingredients: "Un, suv, tuz, qiymalangan go'sht, piyoz va ziravorlar.",
        preparation: "Yupqa xamir mayda bo'laklarga kesiladi. Har biriga qiymali masalliq solinib, tugiladi. Keyin qaynatib pishiriladi.",
        type: "Xamirli taom"
    },

    norin: {
        name: "Norin",
        history: "Norin ayniqsa Toshkent va uning atrofidagi hududlarda mashhur. U yupqa xamirni mayda kesish va go'sht bilan birlashtirish orqali tayyorlanadi.",
        ingredients: "Un, suv, tuz, go'sht, ziravorlar va an'anaviy usulda tayyorlangan masalliqlar.",
        preparation: "Xamir yupqa yoyilib, pishiriladi va ingichka kesiladi. Go'sht alohida tayyorlanib, kesilgan xamir bilan aralashtiriladi.",
        type: "Asosiy taom"
    },

    dimlama: {
        name: "Dimlama",
        history: "Dimlama o'zbek uy oshxonasining an'anaviy taomlaridan biri. Uning asosiy xususiyati masalliqlarning o'z sharbatida past olovda pishishidir.",
        ingredients: "Go'sht, kartoshka, sabzi, piyoz, karam, pomidor, ko'kat va ziravorlar.",
        preparation: "Qozonga go'sht va sabzavotlar qatlam qilib joylashtiriladi. Oz miqdorda suv qo'shilib, qopqog'i yopilgan holda past olovda dimlanadi.",
        type: "Asosiy taom"
    },

    gumma: {
        name: "Gumma",
        history: "Gumma ayrim hududlarda, ayniqsa ko'cha taomlari orasida mashhur bo'lgan xamirli pishiriqdir.",
        ingredients: "Un, suv, tuz, go'sht yoki boshqa masalliqlar, piyoz va ziravorlar.",
        preparation: "Xamir tayyorlanadi, ichiga masalliq solinadi va shakl beriladi. So'ng yog'da yoki tegishli usulda pishiriladi.",
        type: "Xamirli taom"
    },

    mastava: {
        name: "Mastava",
        history: "Mastava o'zbek oshxonasidagi guruchli suyuq taomlardan biridir. U ko'pincha kundalik oilaviy dasturxonda uchraydi.",
        ingredients: "Guruch, go'sht, piyoz, sabzi, pomidor, kartoshka va ziravorlar.",
        preparation: "Go'sht va sabzavotlardan asos tayyorlanadi. Suv va guruch qo'shilib, barcha masalliqlar pishguncha qaynatiladi.",
        type: "Suyuq taom"
    },

    hasip: {
        name: "Hasip",
        history: "Hasip ayrim hududlarda avlodlardan avlodlarga o'tib kelayotgan an'anaviy taomlardan hisoblanadi. Uning retsepti hududga qarab farq qilishi mumkin.",
        ingredients: "An'anaviy retseptga qarab go'sht, guruch, piyoz va turli ziravorlar ishlatiladi.",
        preparation: "Masalliqlar tayyorlanib, an'anaviy usulda maxsus qobiq ichiga joylashtiriladi va pishiriladi.",
        type: "Asosiy taom"
    },

    xonim: {
        name: "Xonim",
        history: "Xonim o'zbek oshxonasida bug'da pishiriladigan xamirli taomlardan biridir. U ayrim hududlarda boshqa nomlar bilan ham tanilgan.",
        ingredients: "Un, suv, tuz, kartoshka yoki go'sht, piyoz va ziravorlar.",
        preparation: "Xamir yupqa yoyilib, ustiga tayyorlangan masalliq yoyiladi. Xamir o'ralib, maxsus qozonda bug'da pishiriladi.",
        type: "Xamirli taom"
    }
};


// ======================================
// 2. TAOM HAQIDA BATAFSIL MA'LUMOT
// ======================================

function showRecipe(food) {
    const recipe = recipes[food];

    if (!recipe) return;

    const panel = document.getElementById("recipe-result");

    if (!panel) return;

    panel.innerHTML = `
        <span class="section-tag">${recipe.type}</span>
        <h3>${recipe.name}</h3>

        <p><strong>Tarixi:</strong> ${recipe.history}</p>

        <p><strong>Asosiy masalliqlar:</strong> ${recipe.ingredients}</p>

        <p><strong>Tayyorlanishi:</strong> ${recipe.preparation}</p>
    `;

    panel.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}


// ======================================
// 3. TAOMLARNI KATEGORIYA BO'YICHA SARALASH
// ======================================

function filterFoods(category, button) {

    const cards = document.querySelectorAll(".food-card");

    const buttons = document.querySelectorAll(".filter-btn");

    buttons.forEach(btn => {
        btn.classList.remove("active");
    });

    if (button) {
        button.classList.add("active");
    }

    cards.forEach(card => {

        const cardCategory = card.dataset.category;

        const matches =
            category === "all" || cardCategory === category;

        card.style.display = matches ? "block" : "none";

    });

    checkResults();
}


// ======================================
// 4. TAOMLARNI QIDIRISH
// ======================================

const searchInput = document.getElementById("foodSearch");

if (searchInput) {

    searchInput.addEventListener("input", function() {

        const searchValue = this.value
            .toLowerCase()
            .trim();

        const cards = document.querySelectorAll(".food-card");

        cards.forEach(card => {

            const foodName = card.dataset.name.toLowerCase();

            const foodText = card.textContent.toLowerCase();

            const matches =
                foodName.includes(searchValue) ||
                foodText.includes(searchValue);

            card.style.display = matches ? "block" : "none";

        });

        document.querySelectorAll(".filter-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        checkResults();
    });
}


// ======================================
// 5. QIDIRUV NATIJALARINI TEKSHIRISH
// ======================================

function checkResults() {

    const cards = document.querySelectorAll(".food-card");

    const noResults = document.getElementById("noResults");

    if (!noResults) return;

    let visibleCount = 0;

    cards.forEach(card => {

        if (card.style.display !== "none") {
            visibleCount++;
        }

    });

    noResults.style.display =
        visibleCount === 0 ? "block" : "none";
}


// ======================================
// 6. TUNGI REJIM
// ======================================

function toggleTheme() {

    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");

    localStorage.setItem("milliyTheme", isDark ? "dark" : "light");

    updateThemeButton();
}


function updateThemeButton() {

    const button = document.querySelector(".theme-btn");

    if (!button) return;

    button.textContent =
        document.body.classList.contains("dark") ? "☀" : "☾";
}


// Oldingi tanlangan rejimni tiklash
if (localStorage.getItem("milliyTheme") === "dark") {

    document.body.classList.add("dark");

}


// ======================================
// 7. ALOQA FORMASI
// ======================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("fullName").value.trim();

        const email = document.getElementById("email").value.trim();

        const topic = document.getElementById("topic").value;

        const message = document.getElementById("message").value.trim();

        const agreement = document.getElementById("agreement").checked;

        const result = document.getElementById("formResult");

        if (name.length < 3) {

            result.textContent = "Ism va familiyangizni to'g'ri kiriting.";

            return;
        }

        if (!email.includes("@") || !email.includes(".")) {

            result.textContent = "Elektron pochta manzilini tekshiring.";

            return;
        }

        if (!topic || message.length < 10 || !agreement) {

            result.textContent = "Iltimos, barcha kerakli maydonlarni to'ldiring.";

            return;
        }

        result.textContent =
            "Rahmat, " + name + "! Murojaatingiz brauzerda qabul qilindi.";

        contactForm.reset();

    });

}


// ======================================
// 8. SAHIFA YUKLANISHI
// ======================================

document.addEventListener("DOMContentLoaded", function() {

    updateThemeButton();

    console.log("Milliy Taomlar sayti ishga tushdi!");

});
