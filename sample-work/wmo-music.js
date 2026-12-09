/* Background music: a soft synthesized ambient loop (no copyright). To use your own royalty-free file, add <meta name="music-file" content="music/bg.mp3"> to the page. Browsers only allow sound after a click, so music starts when the visitor presses the music button. */
(function(){var C,M,on=false,tm,st=0,au,F=document.querySelector('meta[name=music-file]');
var CH=[[220,261.63,329.63],[174.61,220,261.63],[261.63,329.63,392],[196,246.94,293.66]];
function init(){var A=window.AudioContext||window.webkitAudioContext;if(!A)return false;C=new A();M=C.createGain();M.gain.value=0;var f=C.createBiquadFilter();f.type='lowpass';f.frequency.value=1400;M.connect(f);f.connect(C.destination);return true}
function note(fr,t,d,ty,v){var o=C.createOscillator(),g=C.createGain();o.type=ty;o.frequency.value=fr;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+Math.min(.6,d/3));g.gain.linearRampToValueAtTime(0,t+d);o.connect(g);g.connect(M);o.start(t);o.stop(t+d+.05)}
function tick(){var t=C.currentTime+.05,c=CH[Math.floor(st/8)%4],k=st%8;if(k===0)c.forEach(function(f){note(f/2,t,4.2,'sine',.16);note(f,t,4.2,'sine',.06)});if(k%2===0)note(c[(k/2)%3]*2,t,1.3,'triangle',.07);st++}
function ui(){document.querySelectorAll('[data-music]').forEach(function(b){b.setAttribute('aria-pressed',on);b.textContent=on?'🎵 Music on':'🎵 Music off'})}
function start(){if(F){if(!au){au=new Audio(F.content);au.loop=true;au.volume=.35}au.play();return}
if(!C&&!init())return;C.resume();M.gain.setTargetAtTime(.9,C.currentTime,.4);clearInterval(tm);tick();tm=setInterval(tick,500)}
function stop(){if(au)au.pause();if(C){M.gain.setTargetAtTime(0,C.currentTime,.3);var t=tm;setTimeout(function(){clearInterval(t)},900)}}
window.TCMusic={toggle:function(){on=!on;on?start():stop();ui()},get on(){return on}};
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-music]');if(b)TCMusic.toggle()});
document.addEventListener('visibilitychange',function(){if(!on)return;if(document.hidden)stop();else start()});
})();
