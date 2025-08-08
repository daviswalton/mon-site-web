// Script pour la galerie d'images
const imagesGalerie = document.querySelectorAll('#galerie-famille img');

// Ajouter un écouteur d'événement pour chaque image de la galerie
imagesGalerie.forEach(image => {
    image.addEventListener('click', function() {
        alert('Vous avez cliqué sur l\'image de la galerie : ' + this.alt);
    });
});

// Script pour la vidéo de souvenir
const videoFamille = document.querySelector('#video-famille video');
const boutonPause = document.createElement('button');
boutonPause.textContent = 'Pause Vidéo';
boutonPause.style.marginTop = '20px';
document.getElementById('video-famille').appendChild(boutonPause);

// Écouter l'événement de pause sur le bouton
boutonPause.addEventListener('click', function() {
    if (videoFamille.paused) {
        videoFamille.play();
        boutonPause.textContent = 'Pause Vidéo';
    } else {
        videoFamille.pause();
        boutonPause.textContent = 'Reprendre Vidéo';
    }
});

// Sélection des boutons "Lire l'article"
const boutonsLire = document.querySelectorAll('.voir-plus');

// Écouter les clics sur les boutons
boutonsLire.forEach(bouton => {
    bouton.addEventListener('click', function() {
        const articleId = this.dataset.article;

        if (articleId == "1") {
            alert("Vous avez cliqué sur l'article : Nouvelle tendance dans le développement web en 2025");
        } else if (articleId == "2") {
            alert("Vous avez cliqué sur l'article : L'importance de la cybersécurité dans le monde numérique");
        } else if (articleId == "3") {
            alert("Vous avez cliqué sur l'article : L'IA et son impact sur l'avenir du travail");
        }
    });
});

document.querySelectorAll('.voir-plus').forEach(button => {
    button.addEventListener('click', (e) => {
        const articleId = e.target.getAttribute('data-article');
        alert(`Affichage de l'article ${articleId}`);
        // Tu peux remplacer l'alerte par un système pour afficher le contenu complet de l'article
    });
});

function afficherFormulaire(type) {
    document.getElementById('overlay').style.display = 'block';
    if (type === 'inscription') {
        document.getElementById('formulaire-inscription').style.display = 'block';
    } else if (type === 'connexion') {
        document.getElementById('formulaire-connexion').style.display = 'block';
    }
}

function cacherFormulaires() {
    document.getElementById('overlay').style.display = 'none';
    document.getElementById('formulaire-inscription').style.display = 'none';
    document.getElementById('formulaire-connexion').style.display = 'none';
}
