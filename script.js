async function cards() {
    let respons = await fetch('data.json');
    let data = await respons.json();
    // console.log(data);
    let cardes = data;
    // console.log(cardsTable);
    let container = document.getElementById('cardes');
    //console.log(container);
    container.innerHTML += remplirCard(cardes);
    //let apprenants = [cardes];
    // console.log(apprenants);



}

cards();

function remplirCard(cardes) {
    return `<div class="card">
                <!-- image -->
                ${cardImage(cardes)}
                <!-- nom -->
                ${cardNom(cardes)}
                <!-- email -->
                ${cardEmail(cardes)}
                <!-- age -->
                ${cardAge(cardes)}
            </div>`
}
function cardImage(cardes) {
    //console.log(cardes);
    return `<img class="prfile-image " src="${cardes.image}" alt="">`
}
function cardNom(cardes) {
    return `<div>
                    <span>Nome :</span>
                    <span>${cardes.nom}</span>
            </div>`
}
function cardEmail(cardes) {
    return `<div>
                    <span>Email :</span>
                    <span>${cardes.email}</span>
            </div>`
}

function cardAge(cardes) {
    return `<div>
                    <span>Age :</span>
                    <span>${cardes.age}</span>
            </div>`
}

let submit = document.getElementById('btn-ajout');


submit.addEventListener('click', (e) => {
    let regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    let email = document.getElementById('email');
    let emailError = document.getElementById('email-error');

    e.preventDefault();
    if (regex.test(email)) {
        emailError.textContent = "Valid email address";
    } else {
        emailError.innerText = "Invalid email address";
    }
})