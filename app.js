const containerCards = document.querySelector('.containerCards')
const contador = document.querySelector("#contador");
const modal = document.getElementById("modal");
const closeBtn = document.getElementById("closeBtn");

let url = 'https://rickandmortyapi.com/api/character'
let personajes = []
let arrMatch = []
let matches = 0
let intentos = 0


function showModal() {
    modal.style.display = "block";

}
function hideModal() {
    modal.style.display = "none";
}
closeBtn.addEventListener("click", () => {
    hideModal()
    obtenerPersonajes()
    contador.textContent = 0
});




const obtenerPersonajes = () => {
    fetch(url)
        .then((response) => {
            return response.json()

        })
        .then((data) => {
            const detalles = data.results.slice(0, 12)
            personajes = detalles.map((perfil) => ({
                img: perfil.image,
                id: perfil.id

            }))

            containerCards.innerHTML = ''
            let personajes2 = [...personajes]
            personajes = personajes.concat(personajes2)
            personajes.sort(() => Math.random() - 0.5)
            personajes.forEach(perfil => {
                containerCards.appendChild(crearCard(perfil))
            })
        })

        .catch((error) => {
            console.log('Hubo un Error', error)
        })

}

const crearCard = (char) => {
    hideModal()
    const divRow = document.createElement('div')
    const card = document.createElement("div");
    card.classList.add("card", "col-6", "col-md-4", "col-lg-3", "px-0")
    const img = document.createElement("img");
    img.classList.add("img")
    img.setAttribute('src', 'assets/rick-and-morty-portal_u-l-f93fps0.jpg')

    card.appendChild(img)
    card.isFlipped = false



    card.addEventListener('click', () => {


        if (!card.isFlipped && arrMatch.length < 2) {
            img.classList.add('flip-out');
            setTimeout(() => {
                img.setAttribute('src', `${char.img}`);
                img.classList.remove('flip-out');
                img.classList.add('flip-in');
            }, 150);
            setTimeout(() => {
                img.classList.remove('flip-in');
            }, 400);
            //
            
            card.isFlipped = true
            arrMatch.push({
                id: char.id,
                img: img,
                card: card,
            })

            if (arrMatch.length === 2) {
                console.log(arrMatch.length === 2)
                intentos += 1
                contador.textContent = intentos
                if (arrMatch[0].id == arrMatch[1].id) {
                    arrMatch.forEach(c => {
                        c.card.style.pointerEvents = "none"
                    })
                    matches += 1
                    arrMatch = []


                    if (matches === personajes.length / 2) {
                        showModal()
                        confetti({
                            particleCount: 150,
                            spread: 70,
                            origin: { y: 0.6 }
                        });
                    }
                } else {

                    setTimeout(() => {
                        arrMatch.forEach(c => {
                            c.img.classList.add('flip-out');
                            setTimeout(() => {
                                c.img.setAttribute('src', 'assets/rick-and-morty-portal_u-l-f93fps0.jpg');
                                c.img.classList.remove('flip-out');
                                c.img.classList.add('flip-in');
                            }, 150);
                            setTimeout(() => {
                                c.img.classList.remove('flip-in');
                            }, 400);

                            c.card.isFlipped = false
                        })

                        arrMatch = []

                    }, 1000)
                    arrMatch.forEach(c => {
                        c.card.style.pointerEvents = "auto"
                    })


                }
            }


        }
    })

    return card


}

obtenerPersonajes()

