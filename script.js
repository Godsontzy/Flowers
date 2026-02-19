const introScreen = document.getElementById('introScreen');
const garden = document.getElementById('garden');
const finalMessage = document.getElementById('finalMessage');
const startBtn = document.getElementById('startBtn');
const bgMusic = document.getElementById('bgMusic');

startBtn.addEventListener('click', () => {
    // 1. Play Music
    bgMusic.volume = 0.5;
    bgMusic.play().catch(e => alert("Please click again to play music"));

    // 2. Hide Intro
    introScreen.classList.add('hidden');

    // 3. Start Blooming Flowers
    createGarden();

    // 4. Show Message after 5 seconds
    setTimeout(() => {
        finalMessage.classList.remove('hidden');
    }, 5000);
});

function createGarden() {
    // Gusto natin ng 15 tulips
    const numberOfFlowers = 15;

    for (let i = 0; i < numberOfFlowers; i++) {
        createTulip();
    }
}

function createTulip() {
    const tulip = document.createElement('div');
    tulip.classList.add('tulip');

    // Random Position (left 5% to 95%)
    const randomLeft = Math.random() * 90 + 5;
    tulip.style.left = `${randomLeft}%`;

    // Random Height for Stem (150px to 300px)
    const randomHeight = Math.random() * 150 + 150;
    
    // Create Stem
    const stem = document.createElement('div');
    stem.classList.add('stem');
    // Set the height variable for CSS animation
    stem.style.setProperty('--stem-height', `${randomHeight}px`);
    
    // Random Delay para hindi sabay-sabay tumubo (natural look)
    const randomDelay = Math.random() * 2; // 0 to 2 seconds delay
    stem.style.animationDelay = `${randomDelay}s`;

    // Create Leaves
    const leafLeft = document.createElement('div');
    leafLeft.classList.add('leaf', 'leaf-left');
    leafLeft.style.animationDelay = `${randomDelay + 0.5}s`;

    const leafRight = document.createElement('div');
    leafRight.classList.add('leaf', 'leaf-right');
    leafRight.style.animationDelay = `${randomDelay + 0.7}s`;

    // Create Flower Head
    const head = document.createElement('div');
    head.classList.add('flower-head');
    head.style.animationDelay = `${randomDelay + 1.5}s`; // Bloom after stem grows

    // Petals
    const pCenter = document.createElement('div');
    pCenter.classList.add('petal', 'petal-center');
    const pLeft = document.createElement('div');
    pLeft.classList.add('petal', 'petal-left');
    const pRight = document.createElement('div');
    pRight.classList.add('petal', 'petal-right');

    // Assemble Flower
    head.appendChild(pLeft);
    head.appendChild(pRight);
    head.appendChild(pCenter);

    stem.appendChild(leafLeft);
    stem.appendChild(leafRight);

    tulip.appendChild(head);
    tulip.appendChild(stem);

    // Add to Garden
    garden.appendChild(tulip);
}