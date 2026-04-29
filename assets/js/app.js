

const selectCol =document.getElementById('selectColor') ;
const sidebarOpen=document.getElementById('sidebarOpen'); 
const sidebarClose= document.getElementById('sidebarClose');
const ovverlay= document.getElementById('overlay')

// filter- color change;
function onChange(eve){ 
 let targetId = eve.target.value; 

  let allDivs=[...document.querySelectorAll('.all')];
  allDivs.forEach(div=>div.classList.add('d-none'));

 let selectDiv = [...document.querySelectorAll('.' + targetId)];
      selectDiv.forEach(d=>d.classList.remove('d-none'));

}



//for sidebar functionality 
function onToggle(){ 
        sidebar.classList.toggle('active')
    ovverlay.classList.toggle('active');
}






//function for sidebar functionality


sidebarOpen.addEventListener('click', onToggle);    
sidebarClose.addEventListener('click', onToggle);
ovverlay.addEventListener('click',onToggle)

selectCol.addEventListener('change',onChange)