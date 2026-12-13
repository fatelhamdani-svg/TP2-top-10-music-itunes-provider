const url = "https://itunes.apple.com/ca/rss/topsongs/limit=10/json";

fetch(url)
    // 1. Convertir la réponse en JSON
    .then(response => {
        if (!response.ok) {
            throw new Error("Erreur lors de la récupération");
        }
        return response.json();
    })
    // 2. Récupérer les données
    .then(data => {

        const songs = data.feed.entry;

        const container = document.getElementById("songs");

        container.innerHTML = "";

        // 3. Parcourir les 10 chansons
        songs.forEach((song, index) => {

            const title = song["im:name"].label;
            const artist = song["im:artist"].label;
            const image = song["im:image"].at(-1).label;

            // 4. Créer un élément HTML
            const div = document.createElement("div");

            div.className = "song";

            div.innerHTML = `
                <h3>${index + 1}. ${title}</h3>
                <img src="${image}" alt="Album cover">
                <p>Artiste : ${artist}</p>
            `;

            // 5. Ajouter la chanson à la page
            container.appendChild(div);
        });

    })

    // 6. Gérer les erreurs
    .catch(error => {
        console.error(error);
        document.getElementById("songs").textContent =
            "Impossible de charger les chansons.";
    });