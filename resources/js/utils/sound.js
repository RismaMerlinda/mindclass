// Lightweight Web Audio API & Web Speech API helpers for MINDCLASS Live Demo
// Zero external audio assets required; respects user mute setting.

let audioCtx = null;

function getAudioContext() {
    if (typeof window === 'undefined') return null;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    if (!audioCtx) {
        audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
    }
    return audioCtx;
}

function playTone(freq, duration = 0.14, delay = 0, gainPeak = 0.08, type = 'sine') {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
}

export function playClickTone(enabled = true) {
    if (!enabled) return;
    playTone(540, 0.07, 0, 0.04, 'sine');
}

export function playSuccessChime(enabled = true) {
    if (!enabled) return;
    // Cheerful, gentle C5 - E5 - G5 arpeggio
    playTone(523.25, 0.15, 0, 0.07, 'triangle');
    playTone(659.25, 0.15, 0.09, 0.07, 'triangle');
    playTone(783.99, 0.25, 0.18, 0.08, 'triangle');
}

export function playGentleEncourageTone(enabled = true) {
    if (!enabled) return;
    // Soft, non-harsh encouraging double note
    playTone(349.23, 0.14, 0, 0.05, 'sine');
    playTone(392.0, 0.18, 0.12, 0.05, 'sine');
}

export function speakIndonesian(text, enabled = true, onEnd = null) {
    if (!enabled || typeof window === 'undefined' || !('speechSynthesis' in window)) {
        if (onEnd) onEnd();
        return;
    }

    try {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'id-ID';
        utterance.rate = 0.94; // Slightly slower & clearer for children
        utterance.pitch = 1.08;
        if (onEnd) {
            utterance.onend = onEnd;
            utterance.onerror = onEnd;
        }
        window.speechSynthesis.speak(utterance);
    } catch {
        if (onEnd) onEnd();
    }
}

export function stopSpeaking() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        try {
            window.speechSynthesis.cancel();
        } catch {
            // ignore
        }
    }
}
