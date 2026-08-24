/* =========================================================
   CONTROLE DE TELAS
========================================================= */

function showScreen(id) {

    const screens = document.querySelectorAll(".screen");

    screens.forEach(screen => {
        screen.classList.remove("active");
    });

    const target = document.getElementById(id);

    target.classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "instant"
    });
}


/* =========================================================
   INTRO
========================================================= */

function startInvestigation() {

    const button = document.querySelector("#intro .main-button");

    button.innerHTML = "ACESSANDO ARQUIVO...";

    button.disabled = true;

    setTimeout(() => {

        showScreen("evidence");

        animateEvidence();

    }, 1200);
}


/* =========================================================
   EVIDÊNCIAS
========================================================= */

function animateEvidence() {

    const photos = document.querySelectorAll(".polaroid");

    photos.forEach((photo, index) => {

        photo.style.opacity = "0";
        photo.style.transform += " translateY(40px)";

        setTimeout(() => {

            photo.style.transition =
                "opacity 0.7s ease, transform 0.7s ease";

            photo.style.opacity = "1";

            photo.style.transform =
                getOriginalTransform(index);

        }, index * 350);

    });
}


function getOriginalTransform(index) {

    if (window.innerWidth <= 800) {

        return index % 2 === 0
            ? "rotate(-2deg)"
            : "rotate(2deg)";
    }

    const transforms = [
        "rotate(-9deg) translate(-240px, -20px)",
        "rotate(6deg) translate(-70px, 20px)",
        "rotate(-4deg) translate(110px, -30px)",
        "rotate(10deg) translate(270px, 30px)"
    ];

    return transforms[index];
}


function showAnalysis() {

    showScreen("analysis");

}


/* =========================================================
   ANÁLISE
========================================================= */

function animateNumber(element, target, duration = 1500) {

    let start = 0;

    const startTime = performance.now();

    function update(currentTime) {

        const elapsed = currentTime - startTime;

        const progress = Math.min(elapsed / duration, 1);

        const value = Math.floor(
            progress * target
        );

        element.textContent = value + "%";

        if (progress < 1) {

            requestAnimationFrame(update);

        }

    }

    requestAnimationFrame(update);
}


function runAnalysis() {

    const button =
        document.getElementById("analyze-button");

    button.disabled = true;

    button.innerHTML =
        "ANALISANDO...";

    const data = [

        {
            bar: "interest-bar",
            value: "interest-value",
            percentage: 82
        },

        {
            bar: "nonsense-bar",
            value: "nonsense-value",
            percentage: 100
        },

        {
            bar: "problem-bar",
            value: "problem-value",
            percentage: 73
        },

        {
            bar: "sense-bar",
            value: "sense-value",
            percentage: 17
        }

    ];


    data.forEach((item, index) => {

        setTimeout(() => {

            document.getElementById(item.bar).style.width =
                item.percentage + "%";

            animateNumber(
                document.getElementById(item.value),
                item.percentage
            );

        }, index * 250);

    });


    setTimeout(() => {

        button.classList.add("hidden");

        document
            .getElementById("analysis-result")
            .classList.remove("hidden-result");

    }, 2400);

}


function showOverthinking() {

    showScreen("overthinking");

}


/* =========================================================
   FUTURO
========================================================= */

function showFuture() {

    showScreen("future");

}


function calculateFuture() {

    const button =
        document.getElementById("future-button");

    const loading =
        document.getElementById("loading");

    const result =
        document.getElementById("future-result");


    button.classList.add("hidden");

    loading.classList.remove("hidden");


    setTimeout(() => {

        loading.classList.add("hidden");

        result.classList.remove("hidden");

    }, 4500);

}


/* =========================================================
   FINAL
========================================================= */

function showFinal() {

    showScreen("final");

}


function showGallery() {

    showScreen("gallery");

}