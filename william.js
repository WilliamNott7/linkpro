let navbar = document.querySelector('.header .navbar');

document.querySelector('#menu_btn').onclick = () =>{
    navbar.classList.toggle('ativo');
    loginForm.classList.remove('ativo')
}