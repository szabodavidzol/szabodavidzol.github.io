const jatekter = document.getElementById("jatekter");
const negyzet = document.getElementById("negyzet");
const scoreDisplay = document.getElementById("score");
const highScoreDisplay = document.getElementById("highscore");
const audio = document.getElementById("hang");

const step = 25;
let posX = negyzet.offsetLeft;
let posY = negyzet.offsetTop;
let score = 0;
const kukacSegments = [];

// Játéktér rácsozása egységesen
const createGridLines = (size, max, className, styleProp) => {
    for (let i = 0; i < max; i += size) {
        const line = document.createElement("div");
        line.className = className;
        line.style[styleProp] = i + "px";
        jatekter.appendChild(line);
    }
};
createGridLines(step, jatekter.offsetWidth, "vertical-line", "left");
createGridLines(step, jatekter.offsetHeight, "horizontal-line", "top");

// Alma létrehozása
const alma = document.createElement("div");
alma.className = "alma";
jatekter.appendChild(alma);

const getRandomCoord = (max) => Math.floor(Math.random() * (max / step)) * step;

const updateAlmaPosition = () => {
    alma.style.left = getRandomCoord(jatekter.offsetWidth - step) + "px";
    alma.style.top = getRandomCoord(jatekter.offsetHeight - step) + "px";
};
updateAlmaPosition();

// Magas pontszám kezelése
const getHighScore = () => localStorage.getItem("highScore") || 0;
const updateHighScoreDisplay = () => {
    highScoreDisplay.textContent = "Legjobb pontszám: " + getHighScore();
};
updateHighScoreDisplay();

// Billentyűzet események (Mozgás, Ütközés és Logika)
document.addEventListener("keydown", (event) => {   
    
    const keyActions = {
        ArrowUp: () => posY > 0 && (posY -= step),
        ArrowDown: () => posY < jatekter.offsetHeight - negyzet.offsetHeight && (posY += step),
        ArrowLeft: () => posX > 0 && (posX -= step),
        ArrowRight: () => posX < jatekter.offsetWidth - negyzet.offsetWidth && (posX += step)
    };

    if (!keyActions[event.key]) return;
    keyActions[event.key]();

    // Saját testtel való ütközés vizsgálata (Game Over)
    const hitSelf = kukacSegments.some(segment => 
        parseInt(segment.style.left) === posX && parseInt(segment.style.top) === posY
    );

    if (hitSelf) {
        audio.pause();
        alert("Játék vége! Pontszám: " + score);        
        location.reload(); // Újrakezdés az oldal újratöltésével
        return;
    }

    // Kukac test elemeinek frissítése (hátulról előre)
    let prevX = posX, prevY = posY;
    kukacSegments.forEach(segment => {
        const [currX, currY] = [parseInt(segment.style.left), parseInt(segment.style.top)];
        segment.style.left = prevX + "px";
        segment.style.top = prevY + "px";
        [prevX, prevY] = [currX, currY];
    });

    // Fej pozíciójának frissítése a DOM-ban
    negyzet.style.top = posY + "px";
    negyzet.style.left = posX + "px";

    // Alma elérése
    if (posX === alma.offsetLeft && posY === alma.offsetTop) {
        updateAlmaPosition();
        playEffect();
        // Új szegmens hozzáadása
        const newSegment = document.createElement("div");
        newSegment.className = "kukac-segment";
        newSegment.style.left = prevX + "px";
        newSegment.style.top = prevY + "px";
        jatekter.appendChild(newSegment);
        kukacSegments.push(newSegment);

        // Pontszám növelés
        score++;
        scoreDisplay.textContent = "Pontszám: " + score;
        if (score > getHighScore()) {
            localStorage.setItem("highScore", score);
            updateHighScoreDisplay();
        }
    }
});

//háttérzene lejátszása
function playBackgroundMusic() { 
    audio.volume = 0.1; // Hangerő beállítása (0.0 - 1.0)
    audio.play();
    audio.loop = true;
}
document.getElementById("playButton").addEventListener("click", playBackgroundMusic);
function pauseBackgroundMusic() {        
    audio.pause();
}
document.getElementById("pauseButton").addEventListener("click", pauseBackgroundMusic);
//effekt lejátszása alma felvételekor
function playEffect() {
    const effectAudio = new Audio('./audio/bite.mp3');
    effectAudio.volume = 0.2; // Hangerő beállítása (0.0 - 1.0)
    effectAudio.play();
}

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js')
            .then(registration => {
                console.log('ServiceWorker regisztrálva a következő scope-pal: ', registration.scope);
            })
            .catch(error => {
                console.log('ServiceWorker regisztráció sikertelen: ', error);
            });
    });
}