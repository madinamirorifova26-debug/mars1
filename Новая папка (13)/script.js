let header = document.querySelector('.header')
let h1 = document.querySelector('.nav h1')
let h2 = document.querySelector('.text h2')
let p = document.querySelector('.text p')
let btn1 = document.querySelector('.btn1')
let btn2 = document.querySelector('.btn2')

let home = document.querySelectorAll('li')[0]
let about = document.querySelectorAll('li')[1]
let portfolio = document.querySelectorAll('li')[2]

function darkMode() {
    header.style.backgroundColor = 'black'

    h1.style.color = 'white'
    h2.style.color = 'white'
    p.style.color = 'white'

    home.style.color = 'white'
    about.style.color = 'white'
    portfolio.style.color = 'white'

    btn1.style.backgroundColor = '#C4B5A5'
    btn2.style.backgroundColor = '#FB982F'
}

function lightMode() {
    header.style.backgroundColor = '#C4B5A5'

    h1.style.color = 'black'
    h2.style.color = 'black'
    p.style.color = 'black'

    home.style.color = 'black'
    about.style.color = 'black'
    portfolio.style.color = 'black'

    btn1.style.backgroundColor = '#FB982F'
    btn2.style.backgroundColor='black'
}