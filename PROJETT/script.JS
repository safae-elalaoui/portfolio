
const properties = {
    1: {
        title: "Villa Moderne à Marrakech",
        type: "house",
        price: "12 000 DH/mois",
        address: "Palmeraie, Marrakech, Maroc",
        description: "Magnifique villa moderne de 180m² située dans le quartier résidentiel de la Palmeraie à Marrakech. La propriété comprend 3 chambres spacieuses, 2 salles de bain, un salon lumineux, une cuisine équipée et un jardin privé avec piscine. Parfaitement meublée et équipée, cette villa offre tout le confort moderne dans un environnement calme et sécurisé. Proche des commodités, des écoles internationales et à 15 minutes du centre-ville.",
        size: "180 m²",
        bedrooms: "3",
        bathrooms: "2",
        floor: "RDC + 1",
        furnished: "Oui",
        ac: "Oui",
        parking: "2 places",
        year: "2020",
        mainImage: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    2: {
        title: "Appartement de Luxe à Casablanca",
        type: "apartment",
        price: "8 500 DH/mois",
        address: "Centre Ville, Casablanca, Maroc",
        description: "Appartement moderne de 120m² avec vue mer, situé au cœur de Casablanca. Comprend 2 chambres, 2 salles de bain, un salon séjour spacieux et une cuisine américaine entièrement équipée. L'immeuble dispose d'une piscine, d'une salle de sport et d'un parking sécurisé. Proche des centres commerciaux, restaurants et transports en commun.",
        size: "120 m²",
        bedrooms: "2",
        bathrooms: "2",
        floor: "5ème étage",
        furnished: "Oui",
        ac: "Oui",
        parking: "1 place",
        year: "2019",
        mainImage: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    3: {
        title: "Chambre Cozy au Centre de Rabat",
        type: "room",
        price: "3 500 DH/mois",
        address: "Agdal, Rabat, Maroc",
        description: "Chambre privée meublée dans un appartement partagé de 4 chambres. Idéale pour étudiants ou jeunes professionnels. La chambre comprend un lit double, un bureau, une armoire et un accès à une cuisine équipée partagée, un salon et deux salles de bain. WiFi haute vitesse inclus. Proche de l'université Mohammed V et des transports en commun.",
        size: "35 m²",
        bedrooms: "1",
        bathrooms: "Partagée",
        floor: "3ème étage",
        furnished: "Oui",
        ac: "Non",
        parking: "Non",
        year: "2018",
        mainImage: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
};


function showPropertyDetail(propertyId) {
    const property = properties[propertyId];
    if (!property) return;
    
    
    localStorage.setItem('selectedProperty', JSON.stringify(property));
    localStorage.setItem('propertyId', propertyId);
    
    
    window.location.href = 'property-details.html';
}


function changeMainImage(src) {
    document.getElementById('main-property-image').src = src;
    
    
    document.querySelectorAll('.thumbnail').forEach(thumb => {
        thumb.classList.remove('active');
    });
    event.target.classList.add('active');
}


document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const phone = document.getElementById('phone').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('propertyInterest').value;
            const message = document.getElementById('message').value;
            
            alert(`Merci ${name} ! Votre message a bien été envoyé.\n\nNous vous contacterons au ${phone} ou à ${email} concernant : ${subject}`);
            
            this.reset();
        });
    }
});