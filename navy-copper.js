/* Al-Sayed product search — client-side, existing pages only */
(function(){
var base=(document.currentScript&&document.currentScript.dataset.base)||'';
var items=[
['Bricks Supplier in Islamabad','bricks.html','4G 5G Peshawar PR1 Local R.M 33 Awwal eent brick price'],
['4G Peshawar Bricks','bricks.html','4g bricks eent'],
['5G Peshawar Bricks','bricks.html','5g bricks eent'],
['PR1 Bricks','bricks.html','pr1 bricks'],
['Cement Supplier in Islamabad','cement.html','Lucky Bestway Kohat Maple Leaf Fuji cement prices'],
['Lucky Cement','cement.html','lucky cement supplier'],
['Bestway Cement','cement.html','bestway cement supplier'],
['Kohat Cement','cement.html','kohat cement'],
['Maple Leaf Cement','cement.html','maple leaf cement'],
['Fuji Cement','cement.html','fuji cement'],
['Sand Supplier in Islamabad','sand.html','Chenab Lawrencepur Ghazi Chakri ret sand'],
['Chenab Sand','sand.html','chenab ret'],
['Lawrencepur Sand','sand.html','lawrencepur ret'],
['Crush Supplier in Islamabad','crush.html','3/4 crush 20mm 1/2 crush bajri Margalla'],
['3/4 Crush (20mm)','crush.html','3/4 bajri crush'],
['1/2 Crush','crush.html','1/2 bajri crush'],
['Steel / Saria','steel.html','steel saria'],
['Marble','marble.html','marble'],
['Gerha / General Supply','generalsupply.html','gerha general supply'],
['Projects & Areas We Supply','projects.html','projects areas delivery'],
['Gulberg Greens Delivery','gulberg-greens.html','gulberg green k-block delivery'],
['DHA Islamabad Delivery','dha-islamabad.html','dha delivery'],
['Bahria Town Delivery','bahria-town.html','bahria delivery'],
['Park View City Delivery','park-view-city.html','park view delivery'],
['Brick Rate Guide','blog/brick-rates-islamabad-rawalpindi/','eent ka rate brick price'],
['Cement Rate Guide','blog/cement-rates-islamabad-rawalpindi/','cement rate today price'],
['Sand Rate Guide','blog/sand-rates-islamabad-rawalpindi/','ret ka rate sand price'],
['Get a Building Material Quote','contactus.html','quote contact enquiry']
];
document.querySelectorAll('.nc-search').forEach(function(box){
 var input=box.querySelector('input'),out=box.querySelector('.nc-results');
 function render(q){
  q=q.trim().toLowerCase(); if(!q){out.style.display='none';out.innerHTML='';return;}
  var hits=items.filter(function(i){return (i[0]+' '+i[2]).toLowerCase().indexOf(q)>-1;}).slice(0,7);
  out.innerHTML=hits.length?hits.map(function(i){return '<a href="'+base+i[1]+'">'+i[0]+'<small>Tap to open — today\u2019s rate on WhatsApp</small></a>';}).join(''):'<a href="https://wa.me/923109871812?text=Assalamualaikum%20Al-Sayed%2C%20I%20need%20building%20materials.">Ask on WhatsApp<small>0310 9871812</small></a>';
  out.style.display='block';
 }
 input.addEventListener('input',function(){render(input.value);});
 input.addEventListener('focus',function(){render(input.value);});
 document.addEventListener('click',function(e){if(!box.contains(e.target))out.style.display='none';});
 box.addEventListener('submit',function(e){e.preventDefault();var a=out.querySelector('a');if(a)location.href=a.href;});
});
})();
