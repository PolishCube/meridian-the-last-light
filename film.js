const shots = [
  ['Heading home','Pip','Our work here is done. Let’s head home. We might even make it back for breakfast!', ['planet','ship']],
  ['Lookout  /  Sudden stop','Mike','Whoa! The engines stopped. Rae, I’m stuck in the Lookout! The door won’t open.', ['lookout-start','shutter','shutter']],
  ['Galley  /  Pilot','Rae','Mike is my brother. Please help him open that door. I’ll steer the ship from here.', ['galley-start','rae-close','desk']],
  ['Lookout  /  Window','Mike','Wait. I tapped twice on the glass. That little light outside blinked twice back!', ['planet','window','light','mike-close']],
  ['Docking Bay  /  Door','Pip','See the toolkit near the floor? Take the red tool. We’ll use it to open the cover on the door crank.', ['docking-bay-start']]
];
export const $ = selector => document.querySelector(selector);
export const icon = name => `<svg aria-hidden="true" class="i"><use href="#${name}"/></svg>`;
export const art = name => `<img src="./art/${name}.webp" alt="" draggable="false">`;

let index, paused, onFinish, animation, elapsed, last;
const host = $('#opening');
const duration = 7400;

export function startFilm(motion, finish) {
  $('main').hidden = true;
  host.hidden = false;
  onFinish = finish;
  paused = !motion;
  for (const shot of shots) for (const layer of shot[3]) new Image().src = './art/' + layer + '.webp';
  show(0);
  window.scrollTo(0,0);
}

function show(i) {
  cancelAnimationFrame(animation);
  if (i === shots.length) {
    host.hidden = true;
    $('#screen').replaceChildren();
    $('main').hidden = false;
    onFinish();
    return;
  }
  index = Math.max(0,i);
  const [place,who,line,layers] = shots[index];
  $('#screen').className = 'shot' + index;
  $('#screen').innerHTML = layers.map(art).join('') + (index === 0
    ? '<div class="titles"><span>MERIDIAN</span><strong>The Last Light</strong></div>' : '');
  $('#line').innerHTML = `${art(who === 'Pip' ? 'pip' : who.toLowerCase() + '-worried')}<div><b>${who}</b><small>${place}</small><p>${line}</p></div>`;
  $('#reel').innerHTML = shots.map((_,n) => `<span class="${n===index?'now':n<index?'past':''}"></span>`).join('');
  $('[data-do=prev]').disabled = !index;
  $('[data-do=advance]').innerHTML = (index === shots.length-1 ? 'Start rescue' : 'Next') + icon('arrow');
  elapsed = 0;
  host.style.setProperty('--elapsed','0%');
  if (paused) for (const animation of $('#screen').getAnimations({subtree:true})) animation.currentTime = 3400;
  sync();
}
function tick(now) {
  elapsed += Math.min(100, Math.max(0,now-last));
  last = now;
  if (elapsed >= duration) return show(index+1);
  host.style.setProperty('--elapsed', elapsed/duration*100 + '%');
  animation = requestAnimationFrame(tick);
}
function sync() {
  cancelAnimationFrame(animation);
  host.classList.toggle('paused',paused || document.hidden);
  $('[data-do=pause]').innerHTML = paused ? icon('play')+' Play' : icon('pause')+' Pause';
  if (!paused && !document.hidden) {
    last = performance.now();
    animation = requestAnimationFrame(tick);
  }
}
export function filmAction(action) {
  if (action === 'prev') show(index-1);
  if (action === 'advance') show(index+1);
  if (action === 'skip') show(shots.length);
  if (action === 'pause') { paused = !paused; sync(); }
}
document.addEventListener('visibilitychange', () => { if (!host.hidden) sync(); });
