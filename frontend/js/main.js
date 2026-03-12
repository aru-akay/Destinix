const container = document.getElementById("destinationCards");

async function loadDestinations(){

try{

const response = await fetch("http://localhost:5000/api/destinations");

const data = await response.json();

container.innerHTML="";

data.forEach(dest => {

const card=document.createElement("div");

card.classList.add("card");

card.innerHTML=`

<img src="http://localhost:5000/uploads/${dest.image}" />

<div class="card-body">

<h3>${dest.name}</h3>

<p>${dest.country}</p>

<p>${dest.description}</p>

</div>

`;

container.appendChild(card);

});

}

catch(err){

container.innerHTML="<p>Failed to load destinations</p>";

}

}

loadDestinations();