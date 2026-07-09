const fetchBtn = document.getElementById("fetchBtn");
const sortBtn = document.getElementById("sortBtn");
const bars = document.getElementById("bars");

let numbers = [];

fetchBtn.addEventListener("click", fetchData);
sortBtn.addEventListener("click", bubbleSort);

async function fetchData() {
    bars.innerHTML = "";

    try {
        const response = await fetch("https://dummyjson.com/products");
        const data = await response.json();

        numbers = data.products.slice(0, 10).map(product => product.price);

        displayBars();

    } catch (error) {
        alert("API Error");
        console.log(error);
    }
}

function displayBars() {
    bars.innerHTML = "";

    numbers.forEach(num => {
        const bar = document.createElement("div");
        bar.className = "bar";
        bar.style.height = num * 2 + "px";
        bar.textContent = num;
        bars.appendChild(bar);
    });
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function bubbleSort() {

    for (let i = 0; i < numbers.length - 1; i++) {

        for (let j = 0; j < numbers.length - i - 1; j++) {

            if (numbers[j] > numbers[j + 1]) {

                let temp = numbers[j];
                numbers[j] = numbers[j + 1];
                numbers[j + 1] = temp;

                displayBars();

                await sleep(400);
            }
        }
    }

    alert("Sorting Completed!");
}