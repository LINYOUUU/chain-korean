// Audio utility for Korean TTS playback
// Uses local /tts proxy endpoint to fetch Google Translate TTS audio

let lastPlayedText = "";
let lastPlayTime = 0;
let currentAudio = null;

function initAudio() {
    // Play a silent audio to unlock the audio context on mobile/Safari
    const silent = new Audio('data:audio/mp3;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjU5LjE2LjEwMAAAAAAAAAAAAAAA//tQAAAAAAAAAAAAAAAAAAAAWGluZwAAAA8AAAACAAABhgC7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7//////////////////////////////////////////////////////////////////8AAAAATGF2YzU5LjE4AAAAAAAAAAAAAAAAJAAAAAAAAAABhkVNRwAAAAAAAAAAAAAAAAAA//tQAAAAAAAAAAAAAAAAAAAAWGluZwAAAA8AAAACAAABhgC7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7u7//////////////////////////////////////////////////////////////////8AAAAATGF2YzU5LjE4AAAAAAAAAAAAAAAAJAAAAAAAAAABhkVNRwAAAAAAAAAAAAAAAAAA');
    silent.volume = 0.01;
    silent.play().catch(() => { });
}

function playKoreanAudio(text) {
    if (!text) return;

    // Debounce: Prevent double-playing the exact same text within 500ms
    const now = Date.now();
    if (text === lastPlayedText && (now - lastPlayTime) < 500) {
        return;
    }
    lastPlayedText = text;
    lastPlayTime = now;

    // Stop any currently playing audio
    if (currentAudio) {
        currentAudio.pause();
        currentAudio = null;
    }

    // Fetch TTS audio from local proxy (bypasses CORS/ORB)
    const ttsUrl = `/tts?text=${encodeURIComponent(text)}`;
    const audio = new Audio(ttsUrl);
    currentAudio = audio;

    audio.play().catch((err) => {
        console.warn("[Audio] Playback failed:", err);
    });
}
