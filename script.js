import { db } from "./firebase.js";

import {
    collection,
    addDoc,
    getDocs
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";


// ======================================
// RÉCUPÉRATION DES ÉLÉMENTS HTML
// ======================================

const formulaire = document.getElementById("inscriptionForm");

const message = document.getElementById("message");

const listeInscriptions =
    document.getElementById("listeInscriptions");


// ======================================
// ENREGISTRER UNE INSCRIPTION
// ======================================

formulaire.addEventListener("submit", async function(event) {

    // Empêche le rechargement de la page

    event.preventDefault();


    // Récupération des valeurs

    const nom =
        document.getElementById("nom").value;

    const email =
        document.getElementById("email").value;

    const age =
        document.getElementById("age").value;

    const formation =
        document.getElementById("formation").value;


    try {

        // Ajouter les données dans Firestore

        await addDoc(
            collection(db, "inscriptions"),
            {
                nom: nom,
                email: email,
                age: Number(age),
                formation: formation,
                date: new Date()
            }
        );


        // Message de succès

        message.textContent =
            "Inscription enregistrée avec succès !";

        message.style.color = "green";


        // Réinitialiser le formulaire

        formulaire.reset();


        // Actualiser la liste

        afficherInscriptions();


    } catch (error) {

        console.error(
            "Erreur : ",
            error
        );

        message.textContent =
            "Une erreur est survenue.";

        message.style.color = "red";

    }

});


// ======================================
// AFFICHER LES INSCRIPTIONS
// ======================================

async function afficherInscriptions() {

    try {

        const querySnapshot =
            await getDocs(
                collection(db, "inscriptions")
            );


        // Vider la liste

        listeInscriptions.innerHTML = "";


        // Parcourir les documents

        querySnapshot.forEach((document) => {

            const inscription =
                document.data();


            const div =
                document.createElement("div");

            div.classList.add("inscription");


            div.innerHTML = `

                <h3>${inscription.nom}</h3>

                <p>
                    <strong>Email :</strong>
                    ${inscription.email}
                </p>

                <p>
                    <strong>Âge :</strong>
                    ${inscription.age}
                </p>

                <p>
                    <strong>Formation :</strong>
                    ${inscription.formation}
                </p>

            `;


            listeInscriptions.appendChild(div);

        });


    } catch (error) {

        console.error(
            "Erreur lors de la récupération : ",
            error
        );

        listeInscriptions.innerHTML =
            "Impossible de charger les inscriptions.";

    }

}


// ======================================
// CHARGER LES DONNÉES AU DÉMARRAGE
// ======================================

afficherInscriptions();