// إظهار رسالة ترحيب عند الضغط على الزر
const welcomeButton = document.getElementById("welcomeButton");
const welcomeMessage = document.getElementById("welcomeMessage");

welcomeButton.addEventListener("click", function () {
    welcomeMessage.textContent = "أهلًا بك! نتمنى لك قراءة ممتعة ومفيدة 💗";
});

// تغيير لون خلفية الصفحة عند الضغط على الزر
const themeButton = document.getElementById("themeButton");
let alternateBackground = false;

themeButton.addEventListener("click", function () {
    alternateBackground = !alternateBackground;

    if (alternateBackground) {
        document.body.style.backgroundColor = "#f7efff";
        themeButton.textContent = "إرجاع لون الخلفية";
    } else {
        document.body.style.backgroundColor = "";
        themeButton.textContent = "تغيير لون الخلفية";
    }
});
