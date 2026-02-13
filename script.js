const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const questionText = document.getElementById('question');
const mainGif = document.getElementById('main-gif');

const noTexts = [
    "Are you sure?",
    "Really sure?",
    "Think again!",
    "Last chance!",
    "Surely not?",
    "You might regret this!",
    "Give it another thought!",
    "Are you absolutely certain?",
    "This could be a mistake!",
    "Have a heart!",
    "Don't be so cold!",
    "Change of heart?",
    "Wouldn't you reconsider?",
    "Is that your final answer?",
    "You're breaking my heart ;(",
];

let clickCount = 0;

noBtn.addEventListener('click', () => {
    clickCount++;

    // 1. Change text of "No" button
    const randomText = noTexts[Math.min(clickCount, noTexts.length - 1)];
    noBtn.innerText = randomText;

    // 2. Make "Yes" button bigger
    const currentSize = parseFloat(window.getComputedStyle(yesBtn).fontSize);
    yesBtn.style.fontSize = `${currentSize * 1.5}px`;
    yesBtn.style.padding = `${parseFloat(window.getComputedStyle(yesBtn).paddingTop) * 1.2}px ${parseFloat(window.getComputedStyle(yesBtn).paddingRight) * 1.2}px`;

    // Limit "No" button movement/shrinking logic can also be added here,
    // but the growing "Yes" button is the most effective trope.
});

yesBtn.addEventListener('click', () => {
    // 1. Change the image to a celebration/romantic one
    mainGif.src = "u.jpg";

    // 2. Change the text
    questionText.innerText = "Yay! I knew you would say yes! ❤️";

    // 3. Hide the buttons
    yesBtn.style.display = 'none';
    noBtn.style.display = 'none';

    // 4. Add confetti
    createConfetti();
});

// Simple Confetti Effect
function createConfetti() {
    const colors = ['#ff4081', '#ffffff', '#ffd700', '#00e676', '#2979ff'];

    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = -10 + 'px';
        confetti.style.borderRadius = '50%';
        confetti.style.zIndex = '1000';
        confetti.style.animation = `fall ${Math.random() * 3 + 2}s linear forwards`;

        document.body.appendChild(confetti);
    }
}

// Add CSS keyframes for confetti dynamically
const style = document.createElement('style');
style.innerHTML = `
@keyframes fall {
    to {
        transform: translateY(100vh) rotate(720deg);
        opacity: 0;
    }
}
`;
document.head.appendChild(style);
