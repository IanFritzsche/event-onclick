const close_session = document.getElementById('session-button')

close_session.addEventListener("click", change)

function change() {
    close_session.textContent = 'Log Out';
}

const dissapear = document.getElementById('definition-button')

dissapear.addEventListener('click', pop)

function pop(){
    dissapear.style.display = 'none';
}

const like_button1 = document.getElementById('like-button1')
const conts1 = document.getElementById('cont1')
let cont_like1 = 22

like_button1.addEventListener('click', subir1)
like_button1.addEventListener('click', like1)

function like1(){
    alert('me gusta')
}

function subir1(){
    cont_like1++
    conts1.innerText = cont_like1
}

const like_button2 = document.getElementById('like-button2')
const conts2 = document.getElementById('cont2')
let cont_like2 = 45

like_button2.addEventListener('click', subir2)
like_button2.addEventListener('click', like2)

function like2(){
    alert('me gusta')
}

function subir2(){
    cont_like2++
    conts2.innerText = cont_like2
}