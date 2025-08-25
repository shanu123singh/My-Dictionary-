const wordInput = document.querySelector(".words input"); 
const button = document.querySelector(".btn");
const meaning = document.querySelector(".meaning");

const showMeaning = async () => {
    const word = wordInput.value.trim(); 
    if (!word) {
        meaning.innerHTML = "Please enter a word.";
        return;
    }

    const url = `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`; 

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (response.ok) {
            displayMeaning(data);
        } else {
            meaning.innerHTML = data.message || "Word not found.";
        }
    } catch (error) {
        meaning.innerHTML = error.message || "An error occurred.";
    }
};

function displayMeaning(data) {
    const wordData = data[0];
    const word = wordData.word;
    const phonetic = wordData.phonetic || "Not available";
    const definition = wordData.meanings[0].definitions[0].definition;
    const example = wordData.meanings[0].definitions[0].example || "No example available.";

    const result = `
        <h2>${word}</h2>
        <p><strong>Phonetic:</strong> ${phonetic}</p>
        <p><strong>Definition:</strong> ${definition}</p>
        <p><strong>Example:</strong> ${example}</p>
    `;
    meaning.innerHTML = result;
}

button.addEventListener("click", showMeaning);
