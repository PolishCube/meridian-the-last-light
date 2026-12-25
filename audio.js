// The browser can start audio only after a player gesture. Keep one ship loop
// across rooms and reuse the decoded effects on subsequent visits.
let context, muted = false;
const clips = new Map();
const effects = new Set();
const media = new Map();

// Some browsers can play WAV files but have no Web Audio API.
function playFile(name,loop) {
  if (!media.has(name)) {
    const file = new Audio(`./audio/${name}.wav`);
    file.loop = loop;
    media.set(name,file);
  }
  const file = media.get(name);
  if (loop && !file.paused) return;
  if (!loop) file.currentTime = 0;
  file.play().catch(() => {});
}

function clip(name) {
  if (!clips.has(name)) {
    const buffer = fetch(`./audio/${name}.wav`)
      .then(response => response.arrayBuffer())
      .then(bytes => context.decodeAudioData(bytes))
      .catch(() => null); // Missing audio must never block play.
    clips.set(name,buffer);
  }
  return clips.get(name);
}

async function play(name,loop) {
  const buffer = await clip(name);
  if (!buffer || (!loop && (muted || document.hidden))) return;
  const source = context.createBufferSource();
  source.buffer = buffer;
  source.loop = loop;
  source.connect(context.destination);
  if (!loop) {
    effects.add(source);
    source.onended = () => effects.delete(source);
  }
  source.start();
}

export function startAudio() {
  if (muted || document.hidden) return;
  if (!context && !media.size) {
    try { context = new AudioContext(); }
    catch { return playFile('ship',true); }
    play('ship',true);
  }
  if (!context) return playFile('ship',true);
  if (context.state !== 'running') context.resume().catch(() => {});
}

export function cue(name) {
  if (muted || document.hidden) return;
  if (context) play(name,false);
  else if (media.size) playFile(name,false);
}

function sync() {
  if (!context && !media.size) return;
  if (muted || document.hidden) {
    for (const file of media.values()) file.pause();
    for (const source of effects) source.stop();
    effects.clear();
    context?.suspend().catch(() => {});
  } else startAudio();
}

export function setMuted(value) {
  muted = value;
  sync();
}

document.addEventListener('visibilitychange',sync);
