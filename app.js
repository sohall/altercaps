// Register service worker for PWA functionality
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('service-worker.js')
        .then(registration => {
            console.log('Service Worker registered:', registration);
        })
        .catch(error => {
            console.log('Service Worker registration failed:', error);
        });
}

const textInput = document.getElementById('textInput');
const textOutput = document.getElementById('textOutput');
const copyBtn = document.getElementById('copyBtn');
const clearBtn = document.getElementById('clearBtn');
const toast = document.getElementById('toast');

// Function to alternate capitalization
function alternateCapitalize(text) {
    let result = '';
    let charIndex = 0;

    for (let i = 0; i < text.length; i++) {
        const char = text[i];

        if (/[a-z]/i.test(char)) {
            result += charIndex % 2 === 0 
                ? char.toLowerCase() 
                : char.toUpperCase();
            charIndex++;
        } else {
            result += char;
        }
    }

    return result;
}

// Handle input changes
textInput.addEventListener('input', () => {
    textOutput.textContent = alternateCapitalize(textInput.value);
});

// Handle copy button
copyBtn.addEventListener('click', async () => {
    const text = textOutput.textContent;

    if (!text) {
        showToast('Nothing to copy!');
        return;
    }

    try {
        await navigator.clipboard.writeText(text);
        copyBtn.classList.add('copied');
        showToast('Copied to clipboard!');

        setTimeout(() => {
            copyBtn.classList.remove('copied');
        }, 2000);
    } catch (err) {
        // Fallback for older iOS
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);

        copyBtn.classList.add('copied');
        showToast('Copied to clipboard!');

        setTimeout(() => {
            copyBtn.classList.remove('copied');
        }, 2000);
    }
});

// Handle clear button
clearBtn.addEventListener('click', () => {
    textInput.value = '';
    textOutput.textContent = '';
    textInput.focus();
});

// Show toast notification
function showToast(message) {
    toast.textContent = message;
    toast.classList.remove('hidden');

    setTimeout(() => {
        toast.classList.add('hidden');
    }, 2500);
}

// Prevent zoom on iOS
document.addEventListener('touchmove', (e) => {
    if (e.scale !== 1) {
        e.preventDefault();
    }
}, { passive: false });
