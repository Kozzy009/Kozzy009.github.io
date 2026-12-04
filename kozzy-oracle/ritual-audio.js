let context;
let muted = true;
const currentCues = new Set();

export function setRitualSound(enabled) {
  muted = !enabled;
  if (muted) {
    for (const release of currentCues) release();
    currentCues.clear();
  }
}

// Additive synthesis gives the bronze bell its uneven upper partials.
function voice(bus, start, notes, {type = 'sine', decay = 0.8, strength = 0.04, drift = 0} = {}) {
  const gain = context.createGain();
  // Build the voice envelope before connecting it to the output.
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(strength, start + 0.025);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + decay);
  gain.connect(bus);
  for (const [frequency, level] of notes) {
    const oscillator = context.createOscillator();
    const mix = context.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, start);
    oscillator.frequency.exponentialRampToValueAtTime(frequency + drift, start + decay);
    mix.gain.value = level;
    oscillator.connect(mix).connect(gain);
    oscillator.start(start);
    oscillator.stop(start + decay + 0.025);
  }
}

function bell(bus, time, root, strength) {
  voice(bus, time, [[root,1],[root*1.47,.31],[root*2.12,.22],[root*2.78,.11]], {decay:1.7,strength});
  voice(bus, time, [[root*4.23,.45],[root*5.48,.2]], {decay:.22,strength:strength*.42});
}

function organ(bus, time, root, decay, strength) {
  voice(bus,time,[[root,.45],[root*1.497,.22],[root*2.014,.14]],{type:'triangle',decay,strength,drift:-.8});
}

export async function playRitual(cue) {
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) throw new Error('Web Audio unavailable');
  context ??= new Audio();
  if (context.state !== 'running') await context.resume();
  if (muted) return;

  const bus = context.createGain();
  bus.gain.value = 0.86;
  bus.connect(context.destination);
  const echo = context.createDelay(.9);
  const distance = context.createGain();
  echo.delayTime.value = .21;
  distance.gain.value = .24;
  bus.connect(echo).connect(distance).connect(context.destination);
  const time = context.currentTime + .025;

  if (cue === 'arrival') {
    organ(bus,time,63,1.65,.062);
    bell(bus,time+.12,247,.066);
    bell(bus,time+.52,184,.044);
  } else if (cue === 'seal') {
    organ(bus,time,79,1.23,.052);
    bell(bus,time+.1,320,.044);
    bell(bus,time+.28,301,.032);
  } else if (cue === 'closing') {
    organ(bus,time,70,1.28,.048);
    bell(bus,time+.06,188,.047);
    bell(bus,time+.44,251,.035);
  } else {
    voice(bus,time,[[123,1],[273,.31],[586,.15]],{decay:.23,strength:.044,drift:-39});
    bell(bus,time+.135,354,.026);
  }

  const release = () => {
    if (!currentCues.delete(release)) return;
    bus.disconnect();
    echo.disconnect();
    distance.disconnect();
  };
  currentCues.add(release);
  setTimeout(release, 2950);
}
