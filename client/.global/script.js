let toggleBtn = document.getElementById('toggle-btn');
let body = document.body;
let darkMode = localStorage.getItem('dark-mode');

const enableDarkMode = () =>{
   toggleBtn.classList.replace('fa-sun', 'fa-moon');
   body.classList.add('dark');
   localStorage.setItem('dark-mode', 'enabled');
}

const disableDarkMode = () =>{
   toggleBtn.classList.replace('fa-moon', 'fa-sun');
   body.classList.remove('dark');
   localStorage.setItem('dark-mode', 'disabled');
}

if(darkMode === 'enabled'){
   enableDarkMode();
}

toggleBtn.onclick = (e) =>{
   darkMode = localStorage.getItem('dark-mode');
   if(darkMode === 'disabled'){
      enableDarkMode();
   }else{
      disableDarkMode();
   }
}

let profile = document.querySelector('.header .flex .profile');

document.querySelector('#user-btn').onclick = () =>{
   profile.classList.toggle('active');
   search.classList.remove('active');
}

let search = document.querySelector('.header .flex .search-form');

document.querySelector('#search-btn').onclick = () =>{
   search.classList.toggle('active');
   profile.classList.remove('active');
}

let sideBar = document.querySelector('.side-bar');

document.querySelector('#menu-btn').onclick = () =>{
   sideBar.classList.toggle('active');
   body.classList.toggle('active');
}

document.querySelector('#close-btn').onclick = () =>{
   sideBar.classList.remove('active');
   body.classList.remove('active');
}

window.onscroll = () =>{
   profile.classList.remove('active');
   search.classList.remove('active');

   if(window.innerWidth < 1200){
      sideBar.classList.remove('active');
      body.classList.remove('active');
   }
}

// start: Coversation
document.querySelectorAll('.conversation-item-dropdown-toggle').forEach(function(item) {
   item.addEventListener('click', function(e) {
       e.preventDefault()
       if(this.parentElement.classList.contains('active')) {
           this.parentElement.classList.remove('active')
       } else {
           document.querySelectorAll('.conversation-item-dropdown').forEach(function(i) {
               i.classList.remove('active')
           })
           this.parentElement.classList.add('active')
       }
   })
})

document.addEventListener('click', function(e) {
   if(!e.target.matches('.conversation-item-dropdown, .conversation-item-dropdown *')) {
       document.querySelectorAll('.conversation-item-dropdown').forEach(function(i) {
           i.classList.remove('active')
       })
   }
})

document.querySelectorAll('.conversation-form-input').forEach(function(item) {
   item.addEventListener('input', function() {
       this.rows = this.value.split('\n').length
   })
})

document.querySelectorAll('[data-conversation]').forEach(function(item) {
   item.addEventListener('click', function(e) {
       e.preventDefault()
       document.querySelectorAll('.conversation').forEach(function(i) {
           i.classList.remove('active')
       })
       document.querySelector(this.dataset.conversation).classList.add('active')
   })
})

document.querySelectorAll('.conversation-back').forEach(function(item) {
   item.addEventListener('click', function(e) {
       e.preventDefault()
       this.closest('.conversation').classList.remove('active')
       document.querySelector('.conversation-default').classList.add('active')
   })
})
// end: Coversation