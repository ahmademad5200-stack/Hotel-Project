let lastScrollTop = 0;
const header = document.getElementById("main-header");

window.addEventListener("scroll", function () {
  let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

  if (scrollTop > lastScrollTop) {
    header.style.top = "-90px";
  } else {
    header.style.top = "0";
  }

  lastScrollTop = scrollTop;
});

document.addEventListener("DOMContentLoaded", function () {
const header = document.getElementById("mainb-header");
const cookieBanner = document.querySelector(".allow-cookies");
const allowBtn = document.getElementById("allow");
const closeBtn = document.getElementById("close");

setTimeout(function () {
header.classList.add("show");
}, 3000); 
    allowBtn.addEventListener("click", function () {
    cookieBanner.style.display = "none";
        });
    closeBtn.addEventListener("click", function () {
    cookieBanner.style.display = "none";
        });
});

const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@%^&*]).{8,}$/;

const username = document.getElementById("username");
const password = document.getElementById("password");
const myForm = document.getElementById("myForm");

const validation = (event) => {
    var usernameValue = username.value.trim();
    var passwordValue = password.value.trim();

    if(usernameValue.length < 3){
        //ايقاف التنفيذ
        event.preventDefault();
        window.alert("username is too short!");
        username.focus();
        username.style.border = "2px solid red";
        return false;
    }

    username.style.border = "2px solid green";

    if(!passwordRegex.test(passwordValue)){
        event.preventDefault();
        window.alert("password is wrong!");
        password.focus();
        password.style.border = "2px solid red"
        return false;
    }
    password.style.border = "2px solid green";
}
myForm.addEventListener("submit", validation);



function showTab(tabId) {
  const tabs = document.querySelectorAll('.tab');
  const contents = document.querySelectorAll('.tab-content');

  tabs.forEach(tab => tab.classList.remove('active'));
  contents.forEach(content => content.classList.remove('active'));

  document.querySelector(`.tab[onclick="showTab('${tabId}')"]`).classList.add('active');
  document.getElementById(tabId).classList.add('active');
}

window.addEventListener("scroll", () => {
    document.querySelector(".fa-arrow-up").classList.toggle("show", window.scrollY > 50);
});

document.querySelector(".fa-arrow-up").onclick = () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    })
}

setInterval(() =>  {
    var images = [
        "../images/room05.webp",
        "../images/Restaurants1.avif",
        "../images/Clubs1.avif",
        "../images/Buildings and facilities1.webp"
    ];
    var random = images[ Math.floor(Math.random() * images.length)];

    document.getElementById("containerBg").style.backgroundImage = "url(" + random + ")";
}, 2000);















const btnSider = document.getElementById("btn-sider")
const searchBox = document.getElementById("LoginPage")

btnSider.onclick = () =>{
    searchBox.classList.toggle("show");

    if(btnSider.classList.contains("fa-user")){
        btnSider.classList.replace("fa-user","fa-sign-in-alt")
    } else {
        btnSider.classList.replace("fa-sign-in-alt","fa-user")
    }
}


const sound = document.getElementById("sound");
const btn = document.querySelector(".btnsound");

btn.onclick = () => {
    sound.play();
}