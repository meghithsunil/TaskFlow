
// =====================================
// DAILY QUOTE SERVICE
// =====================================

async function fetchQuote() {

    const quoteText = document.getElementById("quote-text");

    const quoteAuthor = document.getElementById("quote-author");


    try {

        const response = await fetch(
            "https://dummyjson.com/quotes/random"
        );


        if (!response.ok) {

            throw new Error("Unable to fetch quote");

        }


        const data = await response.json();


        quoteText.textContent = data.quote;

        quoteAuthor.textContent = "— " + data.author;


    } catch (error) {

        quoteText.textContent =
            "Success is the result of consistent effort.";

        quoteAuthor.textContent = "— TaskFlow";

        console.error("Quote Error:", error.message);

    }

}


export { fetchQuote };
