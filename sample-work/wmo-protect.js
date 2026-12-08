/* Deterrence only: stops casual copying, saving and printing. It cannot stop screenshots or a determined person. */
(function(){var m='Application sample by Timothy Castillon. Copying, saving and printing are disabled.';
function toast(){var t=document.getElementById('tcxToast');if(!t){t=document.createElement('div');t.id='tcxToast';t.className='toast';t.setAttribute('role','status');document.body.appendChild(t)}
t.textContent=m;t.style.opacity='1';clearTimeout(t._h);t._h=setTimeout(function(){t.style.opacity='0'},2200)}
['copy','cut','paste','contextmenu','dragstart','selectstart'].forEach(function(n){document.addEventListener(n,function(e){
if(n==='selectstart'&&/^(INPUT|TEXTAREA)$/.test(e.target.tagName||''))return;
if(n==='copy'||n==='cut'){try{e.clipboardData.setData('text/plain',m)}catch(x){}}
e.preventDefault();if(n!=='selectstart')toast()},true)});
document.addEventListener('keydown',function(e){var k=(e.key||'').toLowerCase(),c=e.ctrlKey||e.metaKey;
if(e.key==='F12'||e.key==='PrintScreen'||(c&&/^[usparcx]$/.test(k))||(c&&e.shiftKey&&/^[ijc]$/.test(k))||(e.metaKey&&e.altKey&&/^[ijcu]$/.test(k))){
if(e.key==='PrintScreen'){try{navigator.clipboard.writeText(m)}catch(x){}}e.preventDefault();toast()}},true);
window.addEventListener('beforeprint',function(){document.body.style.visibility='hidden'});
window.addEventListener('afterprint',function(){document.body.style.visibility=''});
document.addEventListener('visibilitychange',function(){document.body.style.filter=document.hidden?'blur(14px)':''});
})();
