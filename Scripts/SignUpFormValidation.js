// defining variables I'll use while I work on this project
const User = {
    name: '',
    gen: '',
    date: Date,
    prof: '',
    phoneNum: 0,
    email: '',
    password: '',
    pic: ''
}

const Username = document.getElementById('Username')
const Usergen = document.getElementById('')
const Userdate = document.getElementById('Userdate')
const Userphonenum = document.getElementById('Usertel')
const Usermail = document.getElementById('Usermail')
const Userpassword = document.getElementById('Userpassword')
const Userprofession = document.getElementById('Userprof')
const Userpicture = document.getElementById('Userpic')
const form = document.querySelector('form')

// Creating functions
function setUserInfo(){
    User.name = Username.value
    User.gen = Usergen.value
    User.date = Userdate.value
    User.phoneNum = Userphonenum.value
    User.email = Usermail.value
    User.prof = Userprofession.value
    User.pic = Userpicture.value
}

function getUserInfo(e){
    e.preventDefault()
    console.log(User.nam + " do genero " + User.gen + ", nascido(a) em " + User.date + ", portador do Nª Tel " + User.phoneNum + " e email " + User.email + ", trabalha como " + User.prof + " foi cadastrado com a senha " + User.pic)
}

function mostrarSenha(){
    const input = document.getElementById('Userpassword')
    const span = document.querySelector('.toggle-senha')
    const icone = document.getElementById('eyes-icon')
    if (input.type === 'password') {
        input.type = "text"
        icone.src = "Pictures/visibility_off_32dp_000000_FILL0_wght400_GRAD0_opsz40.png"
        icone.alt = "visibility off icon"
    } else{
        input.type = "password"
        icone.alt = "visibility on icon"
        icone.src = "Pictures/visibility_32dp_000000_FILL0_wght400_GRAD0_opsz40.png"
    }
}