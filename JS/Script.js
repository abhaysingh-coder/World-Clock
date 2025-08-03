// alert('linked')
let dropdown=document.getElementById('dropdown')
let hours=document.getElementById('hours')
let minute=document.getElementById('minute')
let second=document.getElementById('second')
let zone=document.getElementById('zone')
let date=document.getElementById('date')
dropdown.addEventListener('change',clock)
function clock(){
     let value=dropdown.value;
     let now=new Date()
     let time = now.toLocaleString("en-US", { 
          timeZone: value,
     });
     let [datea,timezone]=time.split(',')
     let [h,m,sz]=timezone.split(':')
     let[s,z]=sz.split(' ')
     hours.innerHTML=h
     minute.innerHTML=m
     second.innerHTML=s
     zone.innerHTML=z
     date.innerHTML=datea
}
setInterval((clock),1000)