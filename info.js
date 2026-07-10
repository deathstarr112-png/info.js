// Artist Info Menu
// Press F7 to open

(function () {
    let menuOpen = false;

    function createMenu() {
        if (menuOpen) return;

        menuOpen = true;

        const box = document.createElement("div");
        box.id = "artist-info-menu";

        box.style = `
            position: fixed;
            top: 50px;
            right: 50px;
            width: 400px;
            background: #111;
            color: white;
            padding: 20px;
            border-radius: 12px;
            font-family: Arial;
            z-index: 999999;
            box-shadow: 0 0 20px black;
        `;

        box.innerHTML = `
            <h2>🎵 Artist Search</h2>
            <input id="artistInput" placeholder="Artist name"
            style="width:100%;padding:8px">

            <button id="searchArtist"
            style="margin-top:10px;padding:8px">
            Search
            </button>

            <button id="closeArtist"
            style="float:right;padding:8px">
            X
            </button>

            <div id="artistResult"
            style="margin-top:15px;max-height:300px;overflow:auto">
            </div>
        `;

        document.body.appendChild(box);


        document.getElementById("closeArtist").onclick = () => {
            box.remove();
            menuOpen = false;
        };


        document.getElementById("searchArtist").onclick = async () => {

            let artist =
                document.getElementById("artistInput").value;

            if (!artist) return;


            let result =
                document.getElementById("artistResult");

            result.innerHTML = "Searching...";


            try {

                // Search MusicBrainz
                let mb =
                await fetch(
                `https://musicbrainz.org/ws/2/artist/?query=${encodeURIComponent(artist)}&fmt=json`
                );

                let data = await mb.json();


                if (!data.artists.length) {
                    result.innerHTML =
                    "Artist not found.";
                    return;
                }


                let a = data.artists[0];


                let wiki = "";

                try {
                    let w =
                    await fetch(
                    `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(a.name)}`
                    );

                    let wd = await w.json();

                    wiki = wd.extract || "";

                } catch {}


                result.innerHTML = `
                <h3>${a.name}</h3>

                <b>Original name:</b>
                ${a["sort-name"] || "Unknown"}

                <br><br>

                <b>Country:</b>
                ${a.country || "Unknown"}

                <br><br>

                <b>Started:</b>
                ${a["life-span"]?.begin || "Unknown"}

                <br><br>

                <b>Type:</b>
                ${a.type || "Unknown"}

                <br><br>

                <b>Biography:</b>
                <p>${wiki || "No biography found."}</p>
                `;


            } catch (e) {

                result.innerHTML =
                "Error loading artist data.";

            }
        };
    }


    document.addEventListener(
        "keydown",
        function(e) {

            if (e.key === "F7") {
                createMenu();
            }

        }
    );

})();
