document.addEventListener('DOMContentLoaded', () => {
    // --- ELEMENTS ---
    const els = {
        questionSection: document.getElementById('questionSection'),
        giftSection: document.getElementById('giftSection'),
        slideshowSection: document.getElementById('slideshowSection'),
        proposalSection: document.getElementById('proposalSection'),
        successMessage: document.getElementById('successMessage'),

        yesBtn: document.getElementById('yesBtn'),
        noBtn: document.getElementById('noBtn'),

        giftBox: document.getElementById('giftBox'),

        slideImage: document.getElementById('slideImage'),
        slideText: document.getElementById('slideText'),
        nextBtn: document.getElementById('nextBtn'),

        finalYesBtn: document.getElementById('finalYesBtn'),
        finalNoBtn: document.getElementById('finalNoBtn')
    };

    // --- CONFIGURATION ---
    const slides = [
        { image: 'images/pic7.jpg', text: "Remember where it all started? 💕" },
        { image: 'images/pic2.jpg', text: "Every memory with you is a treasure." },
        { image: 'images/pic3.jpg', text: "Your smile lights up my darkest days." },
        { image: 'images/pic4.jpg', text: "I fall for you more every single day." },
        { image: 'images/pic5.jpg', text: "Adventures are better with you by my side." },
        { image: 'images/pic6.jpg', text: "You are my best friend and my soulmate." },
        { image: 'images/pic1.jpg', text: "I can't imagine my life without you." },
        { image: 'images/pic8.jpg', text: "You make me the happiest person alive." },
        // IMPORTANT: The last slide translates to the Proposal Section next
        { image: 'images/proposal1.jpg', text: "But I know there is more than just Valentine's..." }
    ];
    let currentSlide = 0;

    // --- REUSABLE FUNCTIONS ---

    // Move any button randomly (The "Run Away" effect)
    function moveButtonRandomly(btn) {
        // Position fixed is tricky with transforms, let's append to body to be safe
        if (btn.parentNode !== document.body) {
            // Need to save width/height before moving to body to avoid shrinking
            const rect = btn.getBoundingClientRect();
            btn.style.width = rect.width + 'px'; // Fix width
            document.body.appendChild(btn);
        }

        const windowW = window.innerWidth;
        const windowH = window.innerHeight;
        const btnRect = btn.getBoundingClientRect();

        const padding = 20; // Safe zone from edges
        const maxX = windowW - btnRect.width - padding;
        const maxY = windowH - btnRect.height - padding;

        const randomX = Math.max(padding, Math.floor(Math.random() * maxX));
        const randomY = Math.max(padding, Math.floor(Math.random() * maxY));

        // Use fixed positioning
        btn.style.position = 'fixed';
        btn.style.left = randomX + 'px';
        btn.style.top = randomY + 'px';
        btn.style.zIndex = '9999'; // On top of everything

        // Random rotation for fun
        const rotation = Math.floor(Math.random() * 60) - 30;
        btn.style.transform = `rotate(${rotation}deg)`;
    }

    // Attach runaway logic to a button
    function makeButtonRunAway(btn) {
        const triggers = ['mouseover', 'touchstart', 'click'];
        triggers.forEach(event => {
            btn.addEventListener(event, (e) => {
                e.preventDefault(); // Stop click
                moveButtonRandomly(btn);
            });
        });
    }

    // --- INIT LOGIC ---

    // 1. Initial "No" Button
    makeButtonRunAway(els.noBtn);

    // 2. Initial "Yes" Button
    els.yesBtn.addEventListener('click', () => {
        els.questionSection.classList.add('hidden');
        els.noBtn.style.display = 'none'; // Hide runaway button
        els.giftSection.classList.remove('hidden');
    });

    // 3. Gift Box Open
    els.giftBox.addEventListener('click', () => {
        if (els.giftBox.classList.contains('open')) return; // Already opened

        els.giftBox.classList.add('open');
        createConfetti(); // Little pop

        setTimeout(() => {
            els.giftSection.classList.add('hidden');
            startSlideshow();
        }, 1000);
    });

    // 4. Slideshow Logic
    function startSlideshow() {
        els.slideshowSection.classList.remove('hidden');
        loadSlide(0);
    }

    function loadSlide(index) {
        const slide = slides[index];
        // Fade out
        els.slideImage.classList.add('hidden-img');

        setTimeout(() => {
            // Update source
            els.slideImage.src = slide.image;
            els.slideText.textContent = slide.text;

            // Handle error
            els.slideImage.onerror = () => {
                els.slideImage.src = 'https://placehold.co/600x400/ffccd5/590d22?text=Our+Memory+❤️';
            };

            // Fade in
            els.slideImage.onload = () => {
                els.slideImage.classList.remove('hidden-img');
            };
            // Fallback for cached images that don't trigger onload
            if (els.slideImage.complete) {
                els.slideImage.classList.remove('hidden-img');
            }
        }, 300);
    }

    els.nextBtn.addEventListener('click', () => {
        currentSlide++;
        if (currentSlide < slides.length) {
            loadSlide(currentSlide);
        } else {
            // End of slides -> Go to Proposal
            els.slideshowSection.classList.add('hidden');
            showProposal();
        }
    });

    // 5. Proposal Section
    function showProposal() {
        els.proposalSection.classList.remove('hidden');
        createBurst(); // Mood change

        // Attach runaway logic to FINAL No button
        makeButtonRunAway(els.finalNoBtn);
    }

    // 6. Final Acceptance
    els.finalYesBtn.addEventListener('click', () => {
        els.proposalSection.classList.add('hidden');
        els.finalNoBtn.style.display = 'none'; // Hide runaway button
        els.successMessage.classList.remove('hidden');

        // BIG Celebration
        createConfetti();
        setInterval(createConfetti, 2000); // Continuous Rain
        createBurst();
    });

    // --- EFFECTS ---
    function createConfetti() {
        for (let i = 0; i < 100; i++) {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 60%)`;
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.top = '-10px';
            confetti.style.borderRadius = '50%';
            confetti.style.zIndex = '10000';
            document.body.appendChild(confetti);

            const anim = confetti.animate([
                { transform: `translate(0, 0)`, opacity: 1 },
                { transform: `translate(${Math.random() * 100 - 50}px, 100vh)`, opacity: 0 }
            ], {
                duration: Math.random() * 2000 + 1500,
                easing: 'linear'
            });

            anim.onfinish = () => confetti.remove();
        }
    }

    function createBurst() {
        const colors = ["#ff9a9e", "#fad0c4", "#ffecd2"];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        document.body.style.background = `linear-gradient(135deg, ${randomColor} 0%, #ffccd5 100%)`;
    }

    // --- HEARTS BACKGROUND ---
    function createHearts() {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = Math.random() * 3 + 5 + 's';
        heart.style.opacity = Math.random() * 0.5 + 0.1;
        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 8000);
    }

    setInterval(createHearts, 300);
});
