const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", async (e) => {

e.preventDefault();

const email = document.getElementById("email").value;
const password = document.getElementById("password").value;

const response = await fetch("http://localhost:5000/api/auth/login", {

method: "POST",

headers: {
"Content-Type": "application/json"
},

body: JSON.stringify({
email,
password
})

});

const data = await response.json();

if(data.token){

localStorage.setItem("token", data.token);

alert("Login successful");

window.location.href="dashboard.html";

}
else{

alert("Login failed");

}

});

const signupForm = document.getElementById("signupForm");

if(signupForm){

signupForm.addEventListener("submit", async (e)=>{

e.preventDefault();

const name=document.getElementById("name").value;
const email=document.getElementById("email").value;
const password=document.getElementById("password").value;

const res=await fetch("http://localhost:5000/api/auth/signup",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
name,
email,
password
})

});

const data=await res.json();

alert("Account created");

window.location.href="login.html";

});

}