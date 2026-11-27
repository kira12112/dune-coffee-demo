(function(){
var root=document.documentElement,clamp=function(v){return Math.max(0,Math.min(1,v))};
var pour=document.getElementById('pour'),dots=document.querySelectorAll('#dots i');
var H=document.getElementById('steph'),P=document.getElementById('stepp'),N=document.getElementById('stepno'),pin=pour.querySelector('.pour__pin'),txt=pour.querySelector('.pour__txt');
var S=[['Weigh.','18 grams of fresh beans, to the tenth of a gram. Consistency starts on the scale.','#f3e9dc','#3b2314'],
['Grind.','Medium-fine, like soft sand. Ground seconds before water touches it, so nothing fades.','#e5d0b0','#3b2314'],
['Bloom.','A small pour wakes the coffee. Thirty seconds of gas and perfume rising from the bed.','#c98b4f','#2a170b'],
['Pour.','Slow circles to 300 grams. Three minutes later you have a cup that tastes like the farm.','#3b2314','#f3e9dc']];
var kettle=document.getElementById('kettle'),stream=document.getElementById('stream'),drip=document.getElementById('dripper'),mug=document.getElementById('mug'),fill=document.getElementById('fill'),scale=document.getElementById('scale'),gram=document.getElementById('gram'),pile=document.getElementById('beanpile');
// beans on scale
var bs='';for(var i=0;i<26;i++){var x=130+Math.random()*140,y=440+Math.random()*26,r=Math.random()*180;bs+='<ellipse cx="'+x+'" cy="'+y+'" rx="14" ry="9" transform="rotate('+r+' '+x+' '+y+')" fill="#4a2a16"/><path d="M'+(x-9)+' '+y+'q9 -3 18 0" transform="rotate('+r+' '+x+' '+y+')" stroke="#1d0f07" stroke-width="1.5" fill="none"/>'}
pile.insertAdjacentHTML('beforeend','<g id="beans">'+bs+'</g>');var beans=document.getElementById('beans');
var cur=-1;
function setStep(k){if(k===cur)return;cur=k;var s=S[k];N.textContent='Step '+(k+1)+' of 4';H.textContent=s[0];P.textContent=s[1];
 pour.style.background=s[2];txt.style.color=s[3];dots.forEach(function(d,i){d.className=i===k?'on':''})}
function f(){
 root.style.setProperty('--s',clamp(scrollY/innerHeight));
 var r=pour.getBoundingClientRect(),a=clamp(-r.top/(r.height-innerHeight)),k=Math.min(3,Math.floor(a*4)),t=a*4-k;
 setStep(k);
 var show=function(el,v){el.style.opacity=v};
 // scene states
 show(scale,k<=1?1:0);show(beans,k===0?1:(k===1?.5:0));
 gram.textContent=k===0?(18*clamp(t*1.6)).toFixed(1)+' g':'18.0 g';
 beans.style.transform='translateY('+(k===1?t*-10:0)+'px)';
 show(drip,k>=1?1:.0);drip.style.transform='translateY('+(k===1?(1-clamp(t*2))*-50:0)+'px)';
 show(mug,k>=1?1:0);
 var kh=k===2?clamp(t*2):(k===3?1:0);kettle.style.opacity=kh;kettle.style.transform='rotate('+(-kh*28)+'deg)';
 stream.style.opacity=(k>=2&&kh>.6)?1:0;stream.style.strokeDashoffset=-(scrollY/4)%13;
 var lvl=k===2?t*.25:(k===3?.25+t*.75:0);
 fill.setAttribute('y',String(490-lvl*118));
}
addEventListener('scroll',f,{passive:true});addEventListener('resize',f);f();
})();
