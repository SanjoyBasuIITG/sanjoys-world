document.addEventListener('DOMContentLoaded', () => {
    const clockElement = document.getElementById('clock');
    const greetingElement = document.getElementById('greeting');
    
    const bgLayers = {
        midnight: document.getElementById('bg-midnight'),
        earlyMorning: document.getElementById('bg-early-morning'),
        morning: document.getElementById('bg-morning'),
        afternoon: document.getElementById('bg-afternoon'),
        evening: document.getElementById('bg-evening'),
        night: document.getElementById('bg-night')
    };

    let currentSlot = '';

    function updateTimeAndBackground() {
        const now = new Date();
        const hours = now.getHours();
        const minutes = now.getMinutes();
        const seconds = now.getSeconds();

        const timeString = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        if (clockElement) {
            clockElement.textContent = timeString;
        }

        let newSlot = '';
        let greetingText = '';

        if (hours >= 0 && hours < 4) {
            newSlot = 'midnight';
            greetingText = "Sleeping peacefully... Zzz 🌙";
        } else if (hours >= 4 && hours < 7) {
            newSlot = 'earlyMorning';
            greetingText = "Early dawn. Catching the last bit of sleep 🌅";
        } else if (hours >= 7 && hours < 12) {
            newSlot = 'morning';
            greetingText = "Good morning! Actively studying 📚";
        } else if (hours >= 12 && hours < 16) {
            newSlot = 'afternoon';
            greetingText = "Good afternoon! Focused on a write-up 💻";
        } else if (hours >= 16 && hours < 19) {
            newSlot = 'evening';
            greetingText = "Golden hour. Relaxing and reading 📖";
        } else {
            newSlot = 'night';
            greetingText = "Good night! Studying under the lamp 💡";
        }

        if (newSlot !== currentSlot) {
            Object.values(bgLayers).forEach(layer => {
                if (layer) layer.classList.remove('active');
            });
            
            if (bgLayers[newSlot]) {
                bgLayers[newSlot].classList.add('active');
            }
            
            if (greetingElement) {
                greetingElement.textContent = greetingText;
            }
            currentSlot = newSlot;
        }
    }

    updateTimeAndBackground();
    setInterval(updateTimeAndBackground, 1000);
});
