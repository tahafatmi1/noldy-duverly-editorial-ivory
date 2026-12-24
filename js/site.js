(function(){var N=Noldy,$=N.$,$$=N.$$;
$('#list').innerHTML=N.TRACKS.map(function(t){return '<li class="row"><button data-play="'+t.id+'"><b>'+t.t+'</b><span class="du">'+N.time(t.d)+'</span><span class="pi" data-s="22"></span></button><button class="ic" data-like="'+t.id+'">'+N.icon('heart')+'</button></li>'}).join('');
N.mount();
// mixtape maker
var tp=N.load('tape',{s:['porch','gold'],n:'Sunday drive',c:'#7a1626'}),live=false;
function draw(){$('#adds').innerHTML=N.TRACKS.map(function(t){var i=tp.s.indexOf(t.id)>-1;return '<button data-t="'+t.id+'"'+(i?' disabled':'')+'>'+N.icon('plus',18)+t.t+'</button>'}).join('');
 $('#side').innerHTML=tp.s.length?tp.s.map(function(id,i){var t=N.by(N.TRACKS,id).t;return '<li><b>'+t+'</b><button class="ic" data-m="'+i+',-1"'+(i?'':' disabled')+' aria-label="Move '+t+' up">'+N.icon('up')+'</button><button class="ic" data-m="'+i+',1"'+(i<tp.s.length-1?'':' disabled')+' aria-label="Move '+t+' down">'+N.icon('down')+'</button><button class="ic" data-x="'+i+'" aria-label="Take '+t+' off the tape">'+N.icon('x')+'</button></li>'}).join(''):'<li class="none">Blank tape. Add a song to start</li>';
 $('#cass').style.setProperty('--shell',tp.c);$$('.sw button').forEach(function(b){b.style.background=b.dataset.c;b.setAttribute('aria-pressed',b.dataset.c===tp.c)});N.save('tape',tp);if(live)N.setQueue(tp.s.slice())}
$('#tname').value=tp.n;$('#tname').addEventListener('input',function(){tp.n=this.value;N.save('tape',tp)});
$('#tape').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var d=b.dataset;
 if(d.t){tp.s.push(d.t);draw()}else if(d.m){var a=d.m.split(',').map(Number),x=tp.s.splice(a[0],1)[0];tp.s.splice(a[0]+a[1],0,x);draw();var f=$('[data-m="'+(a[0]+a[1])+','+a[1]+'"]');f&&!f.disabled&&f.focus()}
 else if(d.x){tp.s.splice(+d.x,1);draw()}else if(d.c){tp.c=d.c;draw()}
 else if(b.id==='clr'){tp.s=[];live=false;N.setQueue([]);draw()}
 else if(b.id==='ptape'){if(!tp.s.length)return N.toast('Add a song to the tape first');live=true;N.setQueue(tp.s.slice());N.play(tp.s[0]);N.audio.currentTime=0;N.toast('Playing '+(tp.n||'your tape'))}});
draw();
})();
