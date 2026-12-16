"use strict";

window.addEventListener("DOMContentLoaded", function () {
    const prices = {
        notebook: 150,
        backpack: 450,
        headphones: 1200,
        keyboard: 3500
    };

    const form = document.getElementById("calculator");
    const quantity = document.getElementById("quantity");
    const options = document.getElementById("options");
    const option = document.getElementById("option");
    const properties = document.getElementById("properties");
    const property = document.getElementById("property");
    const result = document.getElementById("result");

    function calculate() {
        const product = document.querySelector("input[name=product]:checked").value;
        let price = prices[product];

        options.hidden = product !== "backpack";
        properties.hidden = product !== "headphones";

        if (product === "backpack") {
            price += Number(option.value);
        }

        if (product === "headphones" && property.checked) {
            price += 300;
        }

        if (!/^[1-9]\d*$/.test(quantity.value)) {
            result.textContent = "Введите целое положительное количество.";
            return;
        }

        const total = price * Number(quantity.value);

        if (!Number.isSafeInteger(total)) {
            result.textContent = "Слишком большое количество.";
            return;
        }

        result.textContent = "Итого: " + total + " руб.";
    }

    quantity.addEventListener("input", calculate);
    form.addEventListener("change", calculate);

    form.addEventListener("submit", function (event) {
        event.preventDefault();
    });

    calculate();
});
