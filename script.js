const characters = [
    "Goku", "Vegeta", "Gohan", "Piccolo", "Kuririn", "Trunks do Futuro",
    "Freeza", "Cell", "Majin Buu", "Androide 18", "Androide 17",
    "Tenshinhan", "Yamcha", "Mestre Kame", "Goten", "Trunks (criança)",
    "Bills", "Whis", "Broly", "Bardock", "Jiren", "Hit", "Zamasu",
    "Goku Black", "Pan", "Videl", "Mr. Satan", "Raditz", "Nappa"
];

const generateBtn = document.getElementById('generate-btn');
const teamDisplay = document.getElementById('team-display');

generateBtn.addEventListener('click', generateTeam);

function generateTeam() {
    // Limpa o time anterior
    teamDisplay.innerHTML = '';
    
    // Embaralha a lista de personagens para pegar 6 únicos
    const shuffled = [...characters].sort(() => 0.5 - Math.random());
    const selectedTeam = shuffled.slice(0, 6);

    // Exibe o novo time
    selectedTeam.forEach(character => {
        const characterCard = document.createElement('div');
        characterCard.classList.add('character-card');
        characterCard.textContent = character;
        teamDisplay.appendChild(characterCard);
    });
}