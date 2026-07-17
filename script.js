const accordion = document.querySelectorAll(".accordion");

accordion.forEach(btn => {

    btn.addEventListener("click", () => {

        const answer = btn.nextElementSibling;

        if(answer.style.display === "block"){
            answer.style.display = "none";
        } else {
            answer.style.display = "block";
        }

    });

});