
const textBox = document.getElementById('text-box');
const overlay = document.getElementById('overlay');
const resetButton = document.getElementById('reset-button');
const printButton = document.getElementById('print-button');
const langSelect = document.getElementById('lang-select');

const translations = {
    'en-US': {
        'Backspace': 'Backspace',
        'Enter': 'Enter'
    },
    'hu-HU': {
        'Backspace': 'Törlés',
        'Enter': 'Enter'
    },
    'es-ES': {
        'Backspace': 'Retroceso',
        'Enter': 'Enter'
    },
    'fr-FR': {
        'Backspace': 'Effacer',
        'Enter': 'Entrée'
    },
    'de-DE': {
        'Backspace': 'Rücktaste',
        'Enter': 'Eingabetaste'
    },
    'it-IT': {
        'Backspace': 'Cancella',
        'Enter': 'Invio'
    },
    'pt-PT': {
        'Backspace': 'Apagar',
        'Enter': 'Enter'
    },
    'ru-RU': {
        'Backspace': 'Стереть',
        'Enter': 'Ввод'
    },
    'ja-JP': {
        'Backspace': 'バックスペース',
        'Enter': 'エンター'
    },
    'ko-KR': {
        'Backspace': '백스페이스',
        'Enter': '엔터'
    },
    'zh-CN': {
        'Backspace': '退格',
        'Enter': '输入'
    }
};

document.addEventListener('keydown', (event) => {
    const key = event.key;
    const lang = langSelect.value;
    const isSpecialKey = key.length > 1 && key !== 'Backspace' && key !== 'Enter';

    if (isSpecialKey) {
        return;
    }

    let displayKey = key.toUpperCase();
    let spokenKey = key;

    if (key === 'Backspace') {
        textBox.textContent = textBox.textContent.slice(0, -1);
        displayKey = '⌫'; // Backspace symbol
        spokenKey = translations[lang]['Backspace'];
        event.preventDefault(); // Prevent browser back navigation
    } else if (key === 'Enter') {
        textBox.textContent += '\n';
        displayKey = '⏎'; // Enter symbol
        spokenKey = translations[lang]['Enter'];
        event.preventDefault(); // Prevent default enter behavior
    } else {
        textBox.textContent += displayKey;
    }

    // Show the overlay with the pressed key
    overlay.textContent = displayKey;
    overlay.classList.add('show');

    // Hide the overlay after a short delay
    setTimeout(() => {
        overlay.classList.remove('show');
    }, 1000);

    // Play the sound for the key
    speak(spokenKey);
});

resetButton.addEventListener('click', () => {
    textBox.textContent = '';
});

printButton.addEventListener('click', () => {
    window.print();
});

function speak(letter) {
    const utterance = new SpeechSynthesisUtterance(letter);
    utterance.lang = langSelect.value;
    speechSynthesis.speak(utterance);
}
