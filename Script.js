'use strict';

    const body = document.body;
    const lightBtn = document.getElementById("lightBtn");
    const darkBtn = document.getElementById("darkBtn");

    lightBtn.addEventListener("click", () => {
      body.classList.remove("dark-theme");
      body.style.background = "#fff";
      body.style.color = "#222";
    });


    darkBtn.addEventListener("click", () => {
      body.removeAttribute("style");
      body.classList.add("dark-theme");
    });


            const toggleBtn = document.getElementById("toggle-btn");
            const cardContent = document.getElementById("card-content");

            toggleBtn.addEventListener("click", () => {
                cardContent.classList.toggle("show");

                if (cardContent.classList.contains("show")) {
                    toggleBtn.textContent = "Hide Special";
                } else {
                    toggleBtn.textContent = "Show Special";
                }
            });
       

        
            const form = document.getElementById("reservation-form");
            const emailInput = document.getElementById("email");
            const errorMessage = document.getElementById("error-message");

            function isValidEmail(email) {
                return email.includes("@") && email.indexOf("@") > 0 && email.indexOf("@") < email.length - 1;
            }

            form.addEventListener("submit", (e) => {
                if (!isValidEmail(emailInput.value)) {
                    e.preventDefault();
                    emailInput.classList.add("error");
                    errorMessage.classList.add("show");
                }
            });

            emailInput.addEventListener("input", () => {
                emailInput.classList.remove("error");
                errorMessage.classList.remove("show");
            });
    