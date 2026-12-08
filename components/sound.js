const cache = new Map();

// Sounds are small bundled mp3s, played from the tap itself so mobile browsers allow it.
export function playSound(name, enabled = true) {
  if (!enabled || typeof window === "undefined") return;
  try {
    let audio = cache.get(name);
    if (!audio) {
      audio = new window.Audio(`/sounds/${name}.mp3`);
      audio.preload = "auto";
      cache.set(name, audio);
    }
    audio.currentTime = 0;
    audio.volume = name === "cha-ching" ? 0.5 : 0.32;
    const played = audio.play();
    if (played && played.catch) played.catch(() => {});
  } catch {}
}
