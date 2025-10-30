const textArea = document.getElementById('textArea');
const wordCountEl = document.getElementById('wordCount');
const charCountEl = document.getElementById('charCount');
const charNoSpaceEl = document.getElementById('charNoSpace');
const paragraphCountEl = document.getElementById('paragraphCount');
const sentenceCountEl = document.getElementById('sentenceCount');
const readingTimeEl = document.getElementById('readingTime');

textArea.addEventListener('input', updateStats);

function updateStats() {
    const text = textArea.value;
    
    // Compteur de mots
    const words = text.trim().split(/\s+/).filter(word => word.length > 0);
    wordCountEl.textContent = words.length;
    
    // Compteur de caractères
    charCountEl.textContent = text.length;
    
    // Caractères sans espaces
    charNoSpaceEl.textContent = text.replace(/\s/g, '').length;
    
    // Nombre de paragraphes
    const paragraphs = text.split('\n\n').filter(p => p.trim().length > 0);
    paragraphCountEl.textContent = paragraphs.length;
    
    // Nombre de phrases
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
    sentenceCountEl.textContent = sentences.length;
    
    // Temps de lecture (moyenne 200 mots/min)
    const readingTime = Math.ceil(words.length / 200);
    readingTimeEl.textContent = readingTime + (readingTime > 1 ? ' min' : ' min');
}

function clearText() {
    if (confirm('Voulez-vous effacer tout le texte ?')) {
        textArea.value = '';
        updateStats();
    }
}

async function copyText() {
    const text = textArea.value;
    if (!text) {
        alert('Aucun texte à copier');
        return;
    }
    
    try {
        await navigator.clipboard.writeText(text);
        alert('Texte copié dans le presse-papier !');
    } catch (err) {
        // Fallback
        textArea.select();
        document.execCommand('copy');
        alert('Texte copié dans le presse-papier !');
    }
}

