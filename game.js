import {story, Mission, rooms, systems, roomBy, itemBy, clues, device, load, saveKey, add, fresh, matches, reading} from './mission.js?v=4';
import {startFilm, filmAction, $, icon, art} from './film.js?v=4';

let game = new Mission(load());
let state = game.state;
let selected, held, message, step = 0;
const sheet = $('#sheet');
const button = (action, label, cls='', key='') =>
  `<button class="${cls}" data-do="${action}" data-id="${key}">${label}</button>`;
const spotBy = id => game.room.hotspots.find(s => s.id === id);
const lead = () => game.next(selected,held);
const shortNames = {
  'linkage-plate':'Linkage', 'hatch-marker':'Marker', 'clamp-crank':'Crank', 'toolkit':'Toolkit',
  'blue-pump':'Pump','batch-log':'Log','amber-meter':'Amber','key-case':'Case','battery-rack':'Rack',
  'tray-schematic':'Trays','reserve-cells':'Cells','burst-trace':'Trace','receiver':'Radio','pulse-recorder':'Pulses',
  'manifest':'Manifest','berth-selector':'Berths','storage-map':'Map','tether-locker':'Locker',
  'ignition-blueprint':'Ignition','recovery-winch':'Winch','reserve-meter':'Reserve',
  'lookout-lift':'Dock','galley-lift':'Dock','med-lift':'Dock','galley-lab':'Lab','knocks':'Signal','scope':'Scope',
  'cards':'Cards','helm':'Helm','cabinet':'Cabinet','monitor':'Monitor','med-exit':'Galley'
};

function persist() {
  try { localStorage.setItem(saveKey,JSON.stringify(state)); $('#warning').hidden = true; }
  catch { $('#warning').hidden = false; }
}

function say(text, speaker='Pip') { message = {text, speaker}; }
function arrive() {
  const r = game.room;
  held = selected = null;
  if (game.complete) return say(story.completeDialogue);
  if (game.done()) return say(lead().guide);
  if (r.id === 'docking-bay' && !game.found('multitool')) return say(story.opening);
  if (!game.crewReady) return say('The winch needs a spotter and a pilot. Find Mike in the Lookout and Rae in the Galley.');
  if (r.id === 'galley' && game.helping('rae')) return say('I’ve got the helm. You can count on me.', 'Rae');
  if (r.id === 'lookout' && game.helping('mike')) return say('I’m tracking that light. It’s drifting under the port wing.', 'Mike');
  if (r.id === 'med-bay' && game.found('inhaler')) return say('That empty clip is where we found Rae’s inhaler.');
  say(r.entryDialogue,r.entrySpeaker);
}

function marker(s,next) {
  const locked = game.locked(s);
  const suggested = s.id === next.target;
  const done = (s.itemId && game.found(s.itemId)) || (s.kind === 'device' && game.done()) ||
    (s.kind === 'character' && game.helping(s.id)) || (s.kind === 'detail' && game.seen(s.id));
  const symbol = locked ? 'lock' : done ? 'check' : s.kind === 'exit' ? 'arrow' : s.kind === 'character' ? 'talk' : 'search';
  const name = shortNames[s.id] || (s.kind === 'exit' && s.title.includes('passage') ? 'Exit' : s.title);
  const title = s.kind === 'exit' ? 'Go to ' + roomBy(s.targetRoomId).title : s.title;
  const cls = [suggested?'gold':'', selected===s?'active':'', done?'done':'', locked?'locked':'',s.x>670?'edge':''].join(' ');
  return `<button class="mark ${cls}" style="left:${(s.x+s.width/2)/8}%;top:${(s.y+s.height/2)/4.4}%;width:${s.width/8}%;height:${s.height/4.4}%"
    data-do="spot" data-id="${s.id}" aria-label="${title}${locked?', locked':''}" title="${title}">
    <span>${icon(symbol)}<small>${locked && s.kind==='exit' ? '' : name}</small></span></button>`;
}

function render() {
  const r = game.room, next = lead();
  document.body.classList.toggle('still',!state.motion);
  $('#progress').innerHTML = `<div>Systems <b>${state.solved.length} / 6</b></div><div class="segments">${systems.map(x =>
    `<span class="${game.done(x)?'online':r===x?'current':''}"></span>`).join('')}</div>`;
  $('#deck').textContent = r.puzzle ? 'DECK 0' + (rooms.indexOf(r)+1) : 'CREW';
  $('#room').textContent = r.title;
  $('#scene').classList.toggle('minimal',!state.labels);
  $('#scene').innerHTML = `<img class="background" src="${game.image()}" alt="${r.title} aboard the Meridian">
    ${r.hotspots.map(s => marker(s,next)).join('')}
    <button class="bot" data-do="hint" aria-label="Pip’s hint">${art(game.done()?'pip-happy':'pip')}</button>`;
  const speaker = message.speaker;
  const face = speaker === 'Pip' ? game.done()?'pip-happy':'pip' : speaker.toLowerCase() + (game.helping(speaker.toLowerCase())?'':'-worried');
  $('#radio').innerHTML = `${art(face)}<div><b>${speaker}</b><small>${{Mike:'Spotter',Rae:'Pilot',Pip:'Maintenance drone'}[speaker]}</small><p>${message.text}</p></div>`;
  $('#count').textContent = game.inventory.length;
  $('[data-do=kit]').classList.toggle('chosen',!!held);
  const selectedInfo = selected && !held;
  const kind = held ? 'In hand' : !selected ? (game.done()?'System restored':'Objective') :
    ({exit:'Passage locked',pickup:game.found(selected.itemId)?'Collected':game.locked(selected)?'Locked':'Found item',
      character:'Crew',detail:'Clue',device:game.done()?'System restored':'Mechanism'})[selected.kind];
  const title = held ? itemBy(held).name : selectedInfo ? selected.title : game.objective();
  let text = selected ? game.describe(selected) : r.briefing;
  if (held) text = 'Tap a matching object in the scene, or put the item away to keep exploring.';
  else if (selected?.kind === 'character') text = selected.id === 'mike'
    ? 'Mike slips on a headset and trains the telescope on the distant light.'
    : game.used('rae') ? 'Rae clips the inhaler to her belt. The helm lights turn green.' : 'Rae shows you the empty clip on her belt. There’s a star on it.';
  else if (selected?.kind === 'device' && !game.crewReady) text = 'The winch needs a spotter and a pilot before it can run.';
  else if (!selected && (game.done() || !r.puzzle || game.complete)) text = next.guide;
  const showGuide = next.guide && next.guide !== text && next.guide !== message.text && !held && !['answer','take','finale'].includes(next.action);
  const details = clues(r);
  $('#panel').innerHTML = `<div class="leadHead"><div><small class="eyebrow">${kind}</small><h2>${title}</h2></div>
    ${selected || held ? '<button data-do="dismiss" aria-label="Back to room">'+icon('close')+'</button>' : ''}</div>
    <p>${text}</p>
    ${next.action === 'answer' ? answerPanel(r) :
      (selected?.kind === 'device' && game.done() ? `<div class="solved">${icon('check')} Correct <strong>${r.puzzle.solution}</strong></div>` : '') +
      (showGuide ? `<p class="guide">${next.guide}</p>` : '') +
      button('next',next.label + icon('arrow'),'primary wide')}
    ${held && next.action !== 'away' ? button('away','Put away','wide secondary') : ''}
    ${r.puzzle && (game.done() || next.action === 'answer') ? button('steps','Show me the steps','wide secondary') : ''}
    ${!selected && !held && !game.done() ? `<div class="clues"><small>Clues · ${details.filter(s=>game.seen(s.id)).length}/${details.length}</small>
       ${details.map(s=>button('spot', (game.seen(s.id)?icon('check'):'') + s.title,'',s.id)).join('')}</div>` : ''}`;
  if ($('#answer')) {
    $('#answer').value = state.drafts[r.id] || '';
    preview();
  }
  // Keep the suggested action above the tool bar on short screens.
  const viewport = $('#adventure');
  if (!selected && !held) viewport.scrollTop = 0;
  else if (viewport.scrollHeight > viewport.clientHeight) {
    const cutoff = viewport.getBoundingClientRect().bottom - 10;
    const bottom = $('#panel .primary').getBoundingClientRect().bottom;
    if (bottom > cutoff) viewport.scrollTop += Math.max(bottom - cutoff, $('.location').getBoundingClientRect().height - viewport.scrollTop);
  }
  persist();
}

function answerPanel(r) {
  return `<form id="solve"><label for="answer">${r.puzzle.question}</label>
    <div class="stepper"><button type="button" aria-label="Decrease" data-do="minus">−</button>
    <div><input id="answer" type="text" inputmode="numeric" enterkeyhint="done" maxlength="48" autocomplete="off" placeholder="?" aria-describedby="units">
    <span id="units">${r.puzzle.units}</span></div>
    <button type="button" aria-label="Increase" data-do="plus">+</button></div>
    <div id="reading" aria-live="polite"></div>
    <button type="submit" class="primary wide">${r.puzzle.actionLabel} ${icon('arrow')}</button></form>`;
}
function preview() {
  const input = $('#answer'), output = $('#reading');
  output.className = '';
  output.textContent = /^\d{1,4}$/.test(input.value.trim()) ? reading(game.room.id,Number(input.value)) : '';
  state.drafts[state.room] = input.value;
  persist();
}
function submit() {
  if (!game.ready || selected !== device(game.room)) return;
  const r = game.room, p = r.puzzle;
  const input = $('#answer');
  if (!matches(input.value, p.solution)) {
    preview();
    $('#reading').className = 'error';
    $('#reading').textContent = !input.value.trim() ? 'Enter a number or tap + to begin.' :
      'Try again. ' + ($('#reading').textContent || p.hints[0]);
    input.select();
    return;
  }
  input.blur();
  add(state.solved,r.id);
  say(p.companionReaction,p.reactionSpeaker);
  render();
  if (game.complete) finale();
  window.scrollTo(0,0);
}
function travel(id) {
  if (!game.open(roomBy(id))) return;
  state.room = id;
  add(state.visited,id);
  arrive();
  render();
  window.scrollTo(0,0);
}
function inspect(s) {
  if (!s) return;
  if (held && (held !== s.requiredItemId || game.used(s.id))) {
    say('That doesn’t fit here. Try another object or put the item away.');
    render();
    return;
  }
  if (s.kind === 'exit' && !game.locked(s)) return travel(s.targetRoomId);
  selected = s;
  add(state.seen,s.id);
  if (held) {
    add(state.used,s.id);
    held = null;
    say(s.activationText,s.kind === 'character' ? s.title : 'Pip');
  } else if (s.kind === 'character') {
    let text = game.describe(s);
    if (game.complete) text = s.id === 'mike' ? 'Two knocks from the cradle. That’s how we say goodnight.' : 'Pull up a chair! I’m feeling lucky this time.';
    else if (s.id === 'rae' && !game.used('rae')) {
      if (game.found('inhaler')) text = 'You found my inhaler! My brother painted that little star for me.';
      else if (game.helping('mike')) text = 'Mike’s safe? Thank you! Could you grab my blue space inhaler from the lit cabinet in Med Bay?';
    }
    if (!game.complete && s.id==='mike' && game.used('rae')) text = 'Thanks for getting me out! Rae has the helm. I’ll track that little light.';
    say(text,s.title);
  } else if (s.kind === 'device' && game.ready) say('Try a setting. You can always change it or ask me for help.');
  else if (s.kind === 'pickup' && !game.found(s.itemId) && !game.locked(s)) say('That looks useful! Take it to keep it in your kit.');
  else say(lead().guide || 'Let’s check the other clues.');
  render();
}
function follow() {
  const n = lead(), target = spotBy(n.target);
  switch(n.action) {
    case 'travel': return travel(n.to);
    case 'inspect': return inspect(target);
    case 'fit':
      if (game.inventory.some(i => i.id === target.requiredItemId)) {
        held = target.requiredItemId;
        inspect(target);
      }
      return;
    case 'take':
      add(state.found,target.itemId);
      say(target.activationText || itemBy(target.itemId).description);
      break;
    case 'away': arrive(); break;
    case 'answer': return submit();
    case 'finale': return finale();
  }
  render();
}

function modal(title,html) {
  $('#sheetTitle').textContent = title;
  $('#content').innerHTML = html;
  if (!sheet.open) sheet.showModal();
  $('#content').scrollTop = 0;
}
function map() {
  modal('Deck map', `<div class="controls"><p>Choose an open room.</p>${button('restart','Reset progress','danger')}</div>
    <div class="map">${rooms.map(r =>
    `<button data-do="travel" data-id="${r.id}" ${!game.open(r)?'disabled':''} class="${game.room===r?'here':''}">
    <img src="${game.image(r)}" alt=""><div><small>${r===game.room?'You are here':game.done(r)?'Restored':!game.open(r)?'Locked':r.puzzle?'Open':'Crew'}</small>
    <strong>${r.title}</strong><span>${game.open(r)?game.objective(r):'Needs '+roomBy(r.requiredRooms[0]).title}</span></div></button>`).join('')}</div>`);
}
function kit() {
  modal('Your kit', game.inventory.length ? `<p>Select an item, then tap the person or object that needs it.</p>${game.inventory.map(i=>
    button('hold',`${art(i.icon)}<div><strong>${i.name}</strong><p>${i.description}</p></div>`,'item wide',i.id)).join('')}` :
    '<p>Items you take will appear here. Look for the service toolkit in the Docking Bay.</p>');
}
function notes() {
  const entries = [['Pip’s first transmission',story.opening]];
  for (const r of rooms) {
    for (const s of r.hotspots.filter(s => game.seen(s.id) && s.kind !== 'exit' && s.kind !== 'device'))
      entries.push([r.title + ' · ' + s.title, game.describe(s,r)]);
    if (game.done(r)) entries.push([r.title + ' · ' + r.puzzle.solution,r.puzzle.resolution]);
  }
  if (game.complete) entries.push(['The flight record',story.finale]);
  modal('Notebook',`${button('replay',icon('play')+' Replay opening','wide')}<article><small>Next step</small><p>${lead().guide || lead().label}</p></article>
    ${entries.reverse().map(([name,text])=>`<article><strong>${name}</strong><p>${text}</p></article>`).join('')}`);
}
function objects() {
  modal(game.room.title,game.room.hotspots.map(s=>button('spot',
    icon(game.locked(s)?'lock':s.kind==='exit'?'arrow':s.kind==='character'?'talk':game.seen(s.id)?'check':'search') +
    (s.kind==='exit'?'Go to '+roomBy(s.targetRoomId).title:s.title),'wide object',s.id)).join(''));
}
function diagram(frame) {
  const tiles = g => [
    g.unknowns && (g.unknowns === 1 ? 'one x tile' : g.unknowns+' x tiles'),
    g.counters && (g.counters === 1 ? 'one dot' : g.counters+' dots')
  ].filter(Boolean).join(' and ');
  const side = (label,groups) => `<div><strong>${label}</strong>${groups.map(g =>
    `<div class="group"><span>${g.label}</span><div class="tiles" role="img" aria-label="${tiles(g)}">${'<b>x</b>'.repeat(g.unknowns)}${'<i></i>'.repeat(g.counters)}</div></div>`).join('')}</div>`;
  return `<div class="diagram">${side(frame.leftLabel,frame.left)}${side(frame.rightLabel,frame.right)}</div>`;
}
function steps(index) {
  step = index;
  const frames = game.room.puzzle.workbench;
  const frame = frames[index];
  modal('Pip’s sketchbook',`<small>Step ${index+1} of ${frames.length}</small><h2 class="equation">${frame.equation}</h2>
    ${diagram(frame)}
    <p>${frame.caption}</p><p>Each dot is one unit. Each x is the same unknown amount.</p>
    <div class="controls">${index ? button('earlier','Back') : ''}${index<frames.length-1 ? button('later','Next step '+icon('arrow'),'primary') : button('close','Back to room','primary')}</div>`);
}
function hint() {
  const hints = game.room.puzzle?.hints;
  const solving = lead().action === 'answer';
  const n = state.hints[state.room] || 0;
  if (solving && n >= hints.length) return steps(0);
  if (solving) state.hints[state.room] = n+1;
  const text = solving ? hints[n] : lead().guide || lead().label;
  persist();
  modal('Pip’s hint',`<div class="tip">${art('pip')}<p>${text}</p></div>
    ${solving ? button('steps','Show me the steps','wide') : ''}${solving && n+1<hints.length ? button('hint','Next hint','primary wide') : button('close','Back to room','primary wide')}`);
}
function settings() {
  modal('Game settings', `${button('replay',icon('play')+' Replay opening','wide')}
    ${button('restart','Reset progress','wide danger')}
    ${button('motion',state.motion?'Pause motion':'Enable motion','wide')}
    ${button('labels',state.labels?'Hide object names':'Show object names','wide')}
    <article><strong>Captain Vega update</strong><p>After the rescue, open the flight record to see how you used algebra.</p>
    ${button('update','Check for updates','wide')}</article>
    <article><strong>Play on your iPhone</strong><p>In Safari, tap Share, then Add to Home Screen. Turn on Open as Web App and tap Add.</p>
    <p>Progress is saved in this browser or installed app. It stays on this device.</p></article>`);
}
function finale(index = -1) {
  if (!game.complete) return;
  const review = systems.filter(r => game.done(r)).flatMap(({puzzle}) =>
    (puzzle.workbench || []).filter(frame => frame.review).map(frame => ({puzzle,frame})));
  // Keep short calculations together when the captain’s words wrap on a phone.
  const maths = text => text.replace(/\b(?:\d+|x)(?: [+=−÷] (?:\d+|x))+\b/g,'<strong class="calculation">$&</strong>');
  const captain = line => `<div class="captain">${art('vega')}<div><b>Captain Vega</b>
    ${index >= 0 ? `<small>${index+1} of ${review.length}</small>` : ''}<p>${maths(line)}</p></div></div>`;
  if (index < 0) {
    modal('Lumen is home',`<div class="ending">${art('lumen')}<small>Everyone accounted for</small>
      ${story.finale.split('\n\n').map(line => `<p>${line}</p>`).join('')}</div>
      ${captain(story.reviewIntro)}
      <div class="controls">${button('review','See how you used algebra '+icon('arrow'),'primary',0)}</div>`);
  } else {
    const {puzzle,frame} = review[index];
    const equation = frame === puzzle.workbench.at(-1) ? puzzle.solution : frame.equation;
    const next = index === review.length-1
      ? button('close','Back aboard the Meridian','primary')
      : button('review',(frame.review.action || 'Next repair')+icon('arrow'),'primary',index+1);
    modal(puzzle.name,`<div class="review">
      ${captain(frame.review.dialogue)}
      <h2 class="equation">${equation}</h2>${diagram(frame)}
      <p>${maths(frame.review.explanation)}</p>
      <div class="controls">${button('review','Back','',index-1)}${next}</div></div>`);
  }
  $('#sheetTitle').focus({preventScroll:true});
}
function start() {
  $('main').hidden = !state.intro;
  arrive();
  render();
  if (!state.intro) intro();
  else if (game.complete) finale();
}
function intro() {
  sheet.close();
  startFilm(state.motion, () => {
    state.intro = true;
    render();
    window.scrollTo(0,0);
  });
}

document.addEventListener('click',event => {
  const el = event.target.closest('button[data-do]');
  if (!el) return;
  const {do:action, id} = el.dataset;
  if (!$('#opening').hidden) return filmAction(action);
  switch (action) {
    case 'close': return sheet.close();
    case 'spot': sheet.close(); return inspect(spotBy(id));
    case 'travel': sheet.close(); return travel(id);
    case 'next': return follow();
    case 'dismiss': case 'away': arrive(); return render();
    case 'plus': case 'minus': {
      const input = $('#answer');
      input.value = Math.max(0, Math.min(9999,(parseInt(input.value,10)||0)+(action==='plus'?1:-1)));
      return preview();
    }
    case 'hold':
      sheet.close();
      selected = null;
      held = id;
      say(itemBy(id).description);
      return render();
    case 'map': return map();
    case 'kit': return kit();
    case 'notes': return notes();
    case 'objects': return objects();
    case 'hint': return hint();
    case 'steps': return steps(0);
    case 'earlier': return steps(step-1);
    case 'later': return steps(step+1);
    case 'review': return finale(Number(id));
    case 'settings': return settings();
    case 'update': return location.assign('./update.html');
    case 'labels': case 'motion': state[action] = !state[action]; render(); return settings();
    case 'replay': return intro();
    case 'restart':
      modal('Reset progress?', `<p>This permanently erases your save for <strong>The Last Light</strong> in this browser or app. Your settings and other saves stay the same.</p>
        ${button('close','Keep my progress','primary wide') + button('reset','Reset and restart','wide danger')}`);
      return $('#content [data-do=close]').focus({preventScroll:true});
    case 'reset':
      sheet.close();
      game = new Mission({...fresh(),motion:state.motion,labels:state.labels});
      state = game.state;
      return start();
  }
});
document.addEventListener('submit', e => { e.preventDefault(); submit(); });
document.addEventListener('input', e => { if (e.target.id === 'answer') preview(); });
document.addEventListener('keydown',e => {
  if (sheet.open || e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
  if (!$('#opening').hidden) {
    const action = {Escape:'skip',ArrowLeft:'prev',ArrowRight:'advance'}[e.key];
    if (action) { e.preventDefault(); filmAction(action); }
  } else if (e.key === 'Escape') { arrive(); render(); }
  else if (e.target.id !== 'answer') {
    const fn = {m:map,n:notes,h:hint,i:kit}[e.key];
    if (fn) fn();
  }
});
start();
if ('serviceWorker' in navigator) {
  // Refresh an older page at launch, without interrupting a turn already in progress.
  if (navigator.serviceWorker.controller) {
    const refresh = () => {
      if ($('#warning').hidden) location.reload();
    };
    const keepPlaying = () => navigator.serviceWorker.removeEventListener('controllerchange',refresh);
    navigator.serviceWorker.addEventListener('controllerchange',refresh,{once:true});
    document.addEventListener('pointerdown',keepPlaying,{once:true});
    document.addEventListener('keydown',keepPlaying,{once:true});
  }
  navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).catch(() => {});
}
