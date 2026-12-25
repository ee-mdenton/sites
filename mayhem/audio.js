/* Pool Soccer Mayhem | a single Web Audio graph for the music, stadium,
 * impacts and announcer. The sequencer is only a fallback for unavailable files. */
(function (w) {
  'use strict';
  var ac, master, band, effects, stands, crowd, spool, pulse, timer, commentary, deck;
  var levels = { master: .85, music: .40, sfx: .90, voice: .84 };
  var enabled = { music: true, sfx: true };
  var talking=false, fallback=false, softDuck=0, lite=null;
  function syncDeck(){
    if(lite)lite.sync(mode,levels,paused);
    if(deck)deck.sync(mode,enabled.music && levels.master>0,levels.voice>0 && levels.master>0,paused,enabled.sfx && levels.master>0);
  }
  var bank = Object.create(null), last = Object.create(null);
  var paused = false, mode = 'off', next = 0, step = 0, power = 0, duck = 0;
  var voices = [], seed = 173, RATE = 24000, TAU = Math.PI * 2;
  var sin = Math.sin, exp = Math.exp, min = Math.min, max = Math.max;
  var pitch = function (semitones) { return Math.pow(2, semitones / 12); };
  var clamp = function (x) { return max(0, min(1, x || 0)); };
  function random() {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 2147483648 - 1;
  }

  // Soft attacks and sample tails keep fast impacts and stopped notes click-free.
  function sample(key, seconds, fn, stereo) {
    var count = Math.floor(seconds * RATE), channels = stereo ? 2 : 1;
    var clip = ac.createBuffer(channels, count, RATE);
    for (var c = 0; c < channels; c++) {
      var data = clip.getChannelData(c);
      for (var i = 0; i < count; i++) {
        var x = fn(i / RATE, i / count, i, c);
        data[i] = max(-1, min(1, x)) * min(1, i / 24, (count - i - 1) / 300);
      }
    }
    bank[key] = clip;
  }

  function makeKit() {
    sample('foot', .38, function (t) {
      var a = TAU * (57 * t + 2.7 * (1 - exp(-52 * t)));
      return (sin(a) + .24 * sin(2 * a)) * exp(-12 * t) + random() * .25 * exp(-380 * t);
    });
    var lo = 0, mid = 0;
    sample('clap', .34, function (t) {
      var v = random();
      mid += .61 * (v - mid);
      lo += .18 * (v - lo);
      return (mid - lo) * (t < .036 ? 1.5 * exp(-150 * (t % .012)) : 1.32 * exp(-17 * (t - .036))) +
        .22 * sin(TAU * (178 * t + .9 * (1 - exp(-60 * t)))) * exp(-29 * t);
    }, true);
    sample('tick', .135, function (t) {
      var v = random();
      lo += .72 * (v - lo);
      return (v - lo) * exp(-48 * t);
    });
    sample('bass', .32, function (t) {
      var a = TAU * (73.416 * t + .12 * (1 - exp(-60 * t)));
      return (.51 * sin(a + .4 * sin(a * 2)) + .4 * sin(a * 2) + .2 * sin(a * 3) +
        (.17 * sin(a * 5) + .13 * sin(a * 6)) * exp(-9 * t)) * min(1, t * 300) * exp(-7.5 * t);
    });
    sample('chop', .24, function (t, x, i, c) {
      var a = TAU * (293.665 + (c ? 1.1 : -1.1)) * t;
      return (.44 * sin(a) + .19 * sin(a * 2) + .16 * sin(a * 3) +
        .10 * sin(a * 4) * exp(-28 * t) + .08 * sin(a * 5)) * min(1, t * 160) * exp(-13 * t);
    }, true);
    sample('lead', .64, function (t, x, i, c) {
      var a = TAU * (c ? 585.16 : 589.5) * t + .13 * sin(TAU * 5.6 * t) + .21 * exp(-72 * t);
      return (.51 * sin(a + .42 * sin(a * 2) * exp(-12 * t)) + .26 * sin(a * 2) +
        .17 * sin(a * 3.003) + .12 * sin(a * 4.01) + .08 * sin(a * 5)) *
        min(1, t * 155) * min(1, 1.38 * exp(-6.9 * t));
    }, true);
    sample('brass', .62, function (t, x, i, c) {
      var a = TAU * ((c ? 294.53 : 292.81) * t + .18 * exp(-58 * t));
      return (.43 * sin(a) + .21 * sin(2 * a) + .17 * sin(3 * a) + .13 * sin(4 * a) +
        .11 * sin(5 * a) + .09 * sin(6 * a) + .06 * sin(7 * a)) *
        min(1, t * 70) * min(1, 1.32 * exp(-4.4 * t));
    }, true);
    sample('bell', .49, function (t) {
      var a = TAU * 587.33 * t;
      return (.72 * sin(a) + .21 * sin(a * 2.01) * exp(-14 * t) + .07 * sin(a * 4.03) * exp(-50 * t)) * exp(-11 * t);
    });
  }

  function makeFoley() {
    var low = 0, fast = 0;
    sample('disc', .155, function (t) {
      var a = TAU * 407 * t;
      return (.57 * sin(a) + .2 * sin(a * 2.71) + .21 * sin(a * 3.8)) * exp(-42 * t) +
        .36 * random() * exp(-210 * t);
    });
    sample('leather', .235, function (t) {
      var a = TAU * (106 * t + 1.4 * (1 - exp(-95 * t)));
      low += .48 * (random() - low);
      return (.78 * sin(a) + .25 * sin(1.8 * a)) * exp(-21 * t) + low * .76 * exp(-47 * t);
    });
    sample('air', .4, function (t, x) {
      var v = random();
      low += .085 * (v - low);
      fast += (.55 - .48 * x) * (v - fast);
      return (fast - low) * 2.7 * min(1, x * 9) * exp(-4.2 * x);
    });
    sample('boom', 1.2, function (t) {
      low += .035 * (random() - low);
      return (sin(TAU * (44 * t + 5 * (1 - exp(-15 * t)))) * .74 + low * 1.8) * exp(-4.2 * t);
    });
    sample('zap', .42, function (t) {
      fast += .33 * (random() - fast);
      var a = TAU * (94 * t + 52 * (1 - exp(-18 * t)));
      return (.45 * fast + .48 * sin(a + .6 * sin(160 * t))) * exp(-11 * t);
    });
    sample('growl', .89, function (t, x) {
      low += .09 * (random() - low);
      var a = TAU * (102 * t - 34 * t * t + .15 * sin(103 * t) + .038 * sin(250 * t));
      return (sin(a + 1.9 * sin(3 * a)) * .41 + .32 * sin(2 * a) + low * 1.4) *
        min(1, x * 9) * Math.pow(1 - x, 1.4);
    });
    sample('cluck', .17, function (t, x) {
      var a = TAU * (405 * t + 60 * t * sin(Math.PI * x) + 6 * (1 - exp(-80 * t)));
      return min(1, t * 110) * Math.pow(1 - x, 2) * (.53 * sin(a) + .32 * sin(2 * a) + .14 * sin(3 * a));
    });
    sample('charge', 1, function (t) {
      return (.48 * sin(TAU * 98 * t) + .32 * sin(TAU * 196 * t) + .17 * sin(TAU * 295 * t)) *
        (.72 + .24 * sin(TAU * 5 * t));
    });
    sample('ghost', .62, function (t, x) {
      var a = TAU * (236 * t + 51 * t * sin(4.1 * x) + .042 * sin(33 * t));
      return (.56 * sin(a) + .28 * sin(2 * a)) * sin(Math.PI * x) * (1 - x);
    });
    sample('swirl', .66, function (t, x) {
      var a = TAU * (52 * t + 33 * (1 - exp(-7 * t)));
      return (.56 * sin(a) + .21 * sin(2.02 * a)) * (.73 + .25 * sin(78 * t)) * (1 - x);
    });
  }

  // Layered formant resonators evoke a crowd's vowel sounds. Gently raised
  // voices sweep up and back down as a goal goes in, with crowd noise below.
  // Crossfade the loop seam so the quiet background never pumps or clicks.
  function makeStands() {
    var count = RATE * 3, fade = RATE / 4;
    var clip = ac.createBuffer(2, count, RATE);
    for (var c = 0; c < 2; c++) {
      var out = clip.getChannelData(c);
      var a = 0, b = 0, d = 0, e = 0, f = 0, g = 0;
      var a1 = 0, a2 = 0, b1 = 0, b2 = 0, x1 = 0, x2 = 0;
      var whoop = 0, whistle = 0;
      var ca = 1.99 * Math.cos(TAU * (455 + c * 34) / RATE);
      var cb = 1.986 * Math.cos(TAU * (763 + c * 42) / RATE);
      var cx = 1.972 * Math.cos(TAU * (1120 - c * 40) / RATE);
      for (var i = 0; i < count + fade; i++) {
        var v = random(), t = i / RATE;
        a += .118 * (v - a); b += .065 * (a - b);
        d += .46 * (v - d); e += .245 * (d - e);
        f += .002 * (random() - f); g += .00055 * (random() - g);
        var na = v + ca * a1 - .990025 * a2;
        var nb = v + cb * b1 - .986049 * b2;
        var nx = v + cx * x1 - .972196 * x2;
        a2 = a1; a1 = na; b2 = b1; b1 = nb; x2 = x1; x1 = nx;
        var x = (a - b) * (.61 + f * 10) + (e - a) * (.32 + g * 7) + .018 * v;
        x += .0023 * na + .0035 * nb + .004 * nx;
        var swell = min(1,t*4) * exp(-1.5*t), rise = 1 - Math.abs(t-.45);
        whoop += TAU * (364 + 290 * rise + 28 * c + 6 * sin(t*41)) / RATE;
        whistle += TAU * (1620 + 128 * sin(5.8*t) + c * 52) / RATE;
        if(t < 1.8) x += swell * (sin(whoop)*.044 + sin(2*whoop)*.022 + sin(whistle)*.024);
        if (i < count) out[i] = x;
        else {
          var j = i - count;
          out[j] = x * (1 - j / fade) + out[j] * j / fade;
        }
      }
    }
    bank.crowd = clip;
    // A short, pitched stadium "oh!" built from six detuned open vowels.
    var phases = [0, 0, 0, 0, 0, 0];
    var tones = [196, 222, 291, 303, 381, 432];
    sample('shout', .69, function (t, x) {
      var vowel = 0;
      for (var s = 0; s < tones.length; s++) {
        var t0 = t - s * .022;
        if (t0 < 0) break;
        var f0 = tones[s] * (1 + .046 * sin(18 * t0) - t0 * .18 + .033 * random());
        phases[s] += TAU * f0 / RATE;
        var h = sin(phases[s]), co = Math.cos(phases[s]);
        var h2 = 2 * co * h, h3 = 2 * co * h2 - h, h4 = 2 * co * h3 - h2;
        vowel += (.18 * h + .48 * h2 + .32 * h3 + .15 * h4) * min(1, t0 * 23);
      }
      return .34 * vowel * min(1, (1 - x) * 1.43);
    });
  }

  function gain(bus, level) {
    var node = ac.createGain();
    node.gain.value = level;
    node.connect(bus);
    return node;
  }
  function ramp(param, value, time) {
    var at = ac.currentTime;
    param.cancelScheduledValues(at);
    param.setTargetAtTime(value, at, time || .02);
  }
  function applyMix(){
    if(!ac)return;
    var live = !paused && mode !== 'off';
    var dip = duck>ac.currentTime ? .32 : (talking ? .46 : (softDuck>ac.currentTime ? .58 : 1));
    var level = (mode==='menu' ? .81 : .54)*levels.music;
    ramp(master.gain, paused ? 0 : levels.master*.9, .01);
    ramp(band.gain, live && enabled.music ? level*dip : 0, !enabled.music ? .009 : dip<1 ? .018 : .12);
    ramp(effects.gain, !paused ? levels.sfx*.9 : 0, .012);
    ramp(stands.gain, live ? levels.sfx*(mode==='menu' ? .038 : mode==='clutch' ? .13 : .09) : 0, levels.sfx ? .05 : .01);
    ramp(commentary.gain, paused ? 0 : levels.voice*.85, .012);
  }
  function loop(key, bus) {
    var source = ac.createBufferSource();
    source.buffer = bank[key];
    source.loop = true;
    source.connect(bus);
    source.start(0);
    return source;
  }
  function drop(predicate) {
    for (var i = voices.length - 1; i >= 0; i--) {
      var v = voices[i];
      if (predicate(v)) {
        ramp(v.amp.gain, 0, .005);
        try { v.source.stop(ac.currentTime + .024); } catch (_) {}
        voices.splice(i, 1);
      }
    }
  }
  function play(key, volume, rate, when, bus, envelope) {
    if (volume <= 0 || voices.length >= 40) {
      if (envelope) envelope.disconnect();
      return;
    }
    var source = ac.createBufferSource();
    var target = bus || effects;
    var amp = gain(envelope || target, volume);
    source.buffer = bank[key];
    source.playbackRate.value = rate;
    source.connect(amp);
    var voice = { source: source, amp: amp, bus: target };
    voices.push(voice);
    source.onended = function () {
      var i = voices.indexOf(voice);
      if (i >= 0) voices.splice(i, 1);
      source.disconnect();
      amp.disconnect();
      if (envelope) envelope.disconnect();
    };
    source.start(when);
  }

  // D / Bm / G / A. Sixteenth-note grid, with a little swing on the upbeats.
  var progression = [0, 1, 2, 3, 0, 1, 2, 3, 1, 2, 0, 3, 2, 3, 1, 3];
  var root = [0, -3, 5, -5];
  var chord = [[0, 4, 9], [-3, 2, 4], [-5, 0, 5], [-3, 2, 7]];
  var tune = [
    {0:4, 3:7, 6:9, 10:7, 12:4}, {0:2, 3:4, 6:2, 8:0, 12:-3},
    {0:0, 3:4, 6:7, 10:5, 12:4}, {0:2, 5:-1, 8:2, 14:7},
    {0:9, 3:7, 6:4, 10:2, 12:4}, {0:7, 3:4, 6:2, 10:0, 14:2},
    {0:4, 4:7, 6:9, 10:12, 12:9}, {0:7, 3:4, 6:2, 12:-1},
    {0:-3, 6:2, 12:4}, {0:5, 6:4, 12:0}, {0:4, 6:2, 12:0}, {0:-5, 6:-1, 10:2, 14:4},
    {0:5, 3:4, 6:0, 12:4}, {0:2, 4:-1, 6:2, 10:7}, {0:9, 3:7, 6:4, 12:2}, {0:2, 6:-1, 10:2, 14:7}
  ];
  function sequence(index, at) {
    var bar = Math.floor(index / 16) % 16, slot = index % 16;
    var id = progression[bar], n = tune[bar][slot], fill = bar % 4 === 3;
    var game = mode === 'game', clutch = mode === 'clutch';
    if (slot % 2) at += .012;
    if (slot === 0 || slot === 8 || slot === 6 || (clutch && slot % 4 === 0) || (fill && slot === 11)) {
      play('foot', slot === 6 ? .26 : .43, 1, at, band);
    }
    if (slot === 4 || slot === 12 || (slot === 15 && fill)) {
      play('clap', slot === 15 ? .127 : .23, slot === 15 ? 1.16 : .98, at, band);
      if (slot < 15) play('disc', .10, .44, at, band);
    }
    if (slot % 2 === 0 || (clutch && slot > 11)) {
      play('tick', slot % 4 === 2 ? .133 : .070, .91 + .09 * (bar % 3), at, band);
    }
    if (slot === 0 || slot === 3 || slot === 6 || slot === 8 || slot === 11 || slot === 14) {
      var offset = slot === 11 ? 7 : slot === 3 ? 12 : 0;
      play('bass', offset ? .21 : .325, pitch(root[id] + offset), at, band);
    }
    if (slot === 2 || slot === 10 || (slot === 6 && !game) || (slot === 14 && fill)) {
      for (var k = 0; k < 3; k++) {
        play('chop', .097, pitch(chord[id][k]), at + k * .007, band);
      }
    }
    if (n !== undefined && (!game || ((bar < 4 || bar > 7 && bar < 12) && !(slot % 2)))) {
      play('lead', game ? .105 : .161, pitch(n), at, band);
      if (!game && (slot === 0 || slot === 6)) play('brass', .18, pitch(n), at, band);
      if (!game && slot === 6) play('lead', .046, pitch(n), at + .32, band);
    }
  }
  function pump() {
    if (!ac || paused || ac.state === 'suspended') return;
    var now = ac.currentTime;
    if ((duck && duck<=now)||(softDuck && softDuck<=now)){
      if (duck<=now) duck=0;
      if (softDuck<=now) softDuck=0;
      applyMix();
    }
    if (!enabled.music || mode==='off' || (deck && !fallback)) return;
    var seconds = 15 / (mode === 'menu' ? 114 : mode === 'clutch' ? 134 : 116);
    if (next < now - .04) next = now + .02;
    while (next < now + .19) {
      sequence(step, next);
      next += seconds;
      step = (step + 1) % 256;
    }
  }

  function charge(value) {
    var p = clamp(value);
    if (!ac || paused || !enabled.sfx) { power = 0; return; }
    if (p === power || (p > 0 && power > 0 && Math.abs(p - power) < .015)) return;
    power = p;
    if (p) {
      if (!spool) spool = loop('charge', pulse);
      ramp(spool.playbackRate, 1 + 2.3 * p * p, .05);
    }
    ramp(pulse.gain, p ? .028 + .072 * p : 0, p ? .04 : .012);
    ramp(crowd.playbackRate, 1 + p * .14, .11);
  }

  function set(opts) {
    Object.keys(levels).forEach(function(k){
      var v=opts[k];
      if(typeof v==='boolean')v=v?100:0;
      if(Number.isFinite(v))levels[k]=clamp(v/100);
    });
    enabled.music=levels.music>0;
    enabled.sfx=levels.sfx>0;
    syncDeck();
    if(!ac)return;
    if (!enabled.sfx) { power = 0; ramp(pulse.gain, 0); ramp(crowd.playbackRate, 1); duck=softDuck=0; }
    drop(function(v){return v.bus===band?!enabled.music:!enabled.sfx});
    applyMix();
    pump();
  }
  function scene(name) {
    if (mode===name)return;
    mode=name;
    next=0;step=mode==='game'?64:0;
    if(!ac){syncDeck();return}
    charge(0);
    drop(function(v){return v.bus===band});
    syncDeck();applyMix();pump();
  }

  var cooldowns = { iron: .074, rumble: .135, wall: .067, hit: .044, kick: .054, ball: .22, roll: .045, tap: .045, near: .33, save: .3 };
  function fx(name, strength, variant) {
    if(lite){lite.effect(name);return}
    if (!ac || paused || !enabled.sfx) return;
    var now = ac.currentTime, s = strength === undefined ? 1 : clamp(strength);
    if (now - last[name] < (cooldowns[name] || .09)) return;
    last[name] = now;
    if(name==='shoot'||name==='kick'||name==='hit'||name==='wall'){
      softDuck=max(softDuck,now+(name==='kick'?.26:.17));applyMix();
    }
    var v = .4 + .6 * s, wiggle = 1 + random() * .055;
    function sound(key, level, rate, delay) {
      play(key, level * v, rate || 1, now + (delay || 0));
    }
    function phrase(key, notes, spacing, level, delay) {
      for (var i = 0; i < notes.length; i++) {
        sound(key, level, pitch(notes[i]), (delay || 0) + i * spacing);
      }
    }
    function cheer(level, delay) {
      var at = now + (delay || 0);
      var amp = gain(effects, .001);
      amp.gain.setValueAtTime(.001, at);
      amp.gain.linearRampToValueAtTime(level, at + .14);
      amp.gain.exponentialRampToValueAtTime(.001, at + 2.25);
      play('crowd', v, 1.09, at, effects, amp);
      sound('shout', level * .35, .95 * wiggle, delay);
      sound('shout', level * .28, .71 / wiggle, (delay || 0) + .073);
    }
    function accent(duration) {
      duck = max(duck, now + duration);
      applyMix();
    }
    function signature() {
      switch ((variant || 0) % 8) {
        case 0: sound('air', .4, .67); phrase('bell', [-8,-4,0,4,7,12], .052, .16); break;
        case 1: sound('zap', .34, .88); sound('zap', .22, 1.24, .15); sound('clap', .22, .55, .24); break;
        case 2: sound('growl', .44, .9); sound('boom', .37, 1.11, .31); break;
        case 3: phrase('brass', [0,7,12], .112, .23); sound('air', .27, .63); break;
        case 4: sound('leather', .46, .8); sound('disc', .22, 1.4, .095); sound('air', .28, .8, .13); break;
        case 5: phrase('lead', [0,4,7], .093, .25); phrase('bell', [7,12,16], .093, .12, .035); break;
        case 6: phrase('bell', [12,9,7,4,7,9,12], .06, .15); sound('chop', .22, 1.5, .31); break;
        case 7: sound('air', .35, .42); sound('air', .26, .8, .18); sound('leather', .29, .5, .28); break;
      }
    }
    switch (name) {
      case 'tap': sound('disc', .10, 1.42); sound('chop', .13, 1.5); break;
      case 'select': phrase('bell', [0, 7], .055, .16); break;
      case 'lock': accent(.72); sound('leather', .24, 1.32); phrase('lead', [0,4,7], .075, .14); break;
      case 'start': accent(.8); sound('foot', .39); phrase('brass', [0,0,7,12], .14, .22); cheer(.4); break;
      case 'roll': sound('disc', .14, 1.15 + s * .95); break;
      case 'reveal': sound('foot', .36); phrase('bell', [0,7,12], .057, .18); break;
      case 'turn': phrase('chop', variant === 1 ? [7,4] : [0,4], .086, .16); break;
      case 'shoot': charge(0); sound('air', .22 + .15 * s, 1.32 - .44 * s); sound('leather', .38, 1.05); break;
      case 'wall': sound('disc', .20, .7 * wiggle); break;
      case 'hit': sound('disc', .26, 1.06 * wiggle); break;
      // Layer the existing impact and air buffers on the effects bus.
      case 'iron':
        sound('disc', .45, .65 * wiggle); sound('disc', .19, 1.67, .012);
        sound('leather', .44, .57); break;
      case 'rumble':
        sound('air', .17 * s, .44 + s * .29);
        sound('disc', .15 * s, .19 + s * .15); break;
      case 'kick': sound('leather', .55, wiggle); sound('disc', .15, 1.35); break;
      case 'stomp': sound('growl', .29, .84); sound('boom', .37, .9); break;
      case 'crush':
        accent(.21); sound('boom', .38, .83); sound('foot', .27, .75);
        sound('air', .26, 1.14, .088); break;
      case 'chain': sound('zap', .24, 1.02 + .065 * variant); sound('bell', .09, pitch(variant * 2)); break;
      case 'flame': sound('boom', .24, 1.19); sound('air', .29, .69); break;
      case 'ball':
        switch (variant) {
          case 1: sound('air', .32, .66); sound('foot', .24, 1.09); break;
          case 2: sound('disc', .14, 1.68); phrase('bell', [16,7,12,19], .048, .092); break;
          case 3: sound('zap', .27); sound('zap', .13, 1.33, .09); break;
          case 4: phrase('bell', [0,2,4,7,9,12], .037, .11); break;
          case 5: sound('ghost', .27); sound('ghost', .18, 1.475, .051); break;
          case 6: sound('swirl', .33); sound('air', .11, .48); break;
          case 7: sound('leather', .31, 1.46); sound('leather', .18, 1.63, .157); break;
        }
        break;
      case 'save': sound('clap', .23, .68); cheer(.46); break;
      case 'near': cheer(.28); sound('lead', .11, .67); break;
      case 'ready': phrase('bell', [0,4,7,12], .07, .145); break;
      case 'super': accent(.54); signature(); break;
      case 'goal': accent(1.5); sound('boom', .48); cheer(.24, .06);
        phrase('brass', [0,4,7,12], .12, .24, .09); phrase('lead', [0,4,7,12], .12, .124, .09); break;
      case 'slowKick':
        accent(.39); sound('leather', .46, .59); sound('air', .16, .64); sound('disc', .14, .69); break;
      case 'replayBoom':
        accent(1.04); sound('boom', .56, .79); cheer(.12, .07); signature();
        if(variant===6)sound('cluck',.23,.88,.39);
        break;
      case 'burst': sound('boom', .33, .89); signature(); break;
      case 'replay': sound('air', .23, .84); phrase('chop', [7,0], .066, .17); break;
      case 'win': accent(2.25); cheer(.24); sound('boom', .38, 1.14);
        phrase('brass', [0,4,7,7,9,12], .168, .26); phrase('lead', [0,4,7,7,9,12], .168, .145);
        phrase('bell', [0,4,7,12,16,19], .069, .118, .94); break;
      case 'chicken': sound('cluck', .22, 1.05); sound('cluck', .23, 1.22, .126); sound('cluck', .28, .81, .27); break;
    }
  }

  function call(method) {
    if (!ac || !ac[method]) return;
    try {
      var p = ac[method]();
      if (p && p.catch) p.catch(function () {});
    } catch (_) {}
  }
  function suspend() {
    paused = true;
    syncDeck();
    if (!ac) return;
    power = 0;
    ramp(pulse.gain, 0);
    ramp(crowd.playbackRate, 1);
    drop(function () { return true; });
    last = Object.create(null);
    clearInterval(timer);
    timer = null;
    call('suspend');
  }
  function resume() {
    paused = false;
    syncDeck();
    if (!ac) return;
    if (ac.state !== 'running') call('resume');
    if (!timer) {
      next = 0;
      applyMix();
      timer = setInterval(pump, 54);
      pump();
    }
  }
  function lightAudio(){
    if(w.Audio&&w.StadiumLite){lite=w.StadiumLite();resume()}
  }
  function unlock() {
    if (ac||lite) { resume(); return; }
    var Context = w.AudioContext || w.webkitAudioContext;
    if (!Context){lightAudio();return}
    try {
      ac = new Context();
      call('resume');
      // iOS requires a source started during the gesture that opens the context.
      var silent = ac.createBufferSource();
      silent.buffer = ac.createBuffer(1, 1, ac.sampleRate);
      silent.connect(ac.destination);
      silent.start(0);
      var out=ac.destination;
      if(ac.createDynamicsCompressor){
        var limiter=ac.createDynamicsCompressor();
        limiter.threshold.value=-4;limiter.ratio.value=12;limiter.knee.value=3;
        limiter.attack.value=.003;limiter.release.value=.11;
        limiter.connect(out);out=limiter;
      }
      master=gain(out,0);
      commentary=gain(master,0);
      effects = gain(master, 0);
      band = gain(master, 0);
      stands = gain(master, 0);
      pulse = gain(effects, 0);
      makeKit();
      makeFoley();
      makeStands();
      crowd = loop('crowd', stands);
      if(w.StadiumDeck&&ac.decodeAudioData&&w.fetch){
        deck=w.StadiumDeck(ac,band,commentary,function(on){
          talking=on;applyMix();
        },function(on){
          fallback=on;
          if(!on)drop(function(v){return v.bus===band});
          else pump();
        },effects);
      }
      resume();
    } catch (_) {
      call('close');
      ac = null;deck=null;lightAudio();
    }
  }
  function announce(key){if(deck)deck.say(key);else if(lite)lite.say(key)}
  function silence(){if(deck)deck.stopVoice();else if(lite)lite.stopVoice()}
  function cheerFor(key){var bus=deck||lite;if(bus)bus.cheer(key)}
  function stopCrowd(){var bus=deck||lite;if(bus)bus.stopCrowd()}
  w.Music = { cheer:cheerFor,stopCrowd:stopCrowd,announce:announce, silence:silence, unlock: unlock, set: set, scene: scene, charge: charge, fx: fx, suspend: suspend, resume: resume };
})(window);
