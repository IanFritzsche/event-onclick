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


document.querySelectorAll('.like-button').forEach(button => {
    button.addEventListener('click', function(){
        alert('me gusta')
    })
})

document.querySelectorAll(".like-button").forEach(button => {
    button.addEventListener('click', function(){
        const like_count=this.querySelector('.like-count')
        const current_count = parseInt(like_count.textContent)
        like_count.textContent++
    }
)
})