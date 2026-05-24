let meme = document.getElementById("meme");

let title = document.getElementById("title");

let btn = document.getElementById("btn");

let subreddits = [

    "IndianDankMemes",
    "dankinindia",
    "SaimanSays",
    "memes",
    "dankmemes",
    "funny",
    "ProgrammerHumor",
    "wholesomememes",
    "cursedcomments",
    "meirl"
];

let usedMemes = [];

async function getMeme(){

    btn.innerText = "Loading...";

    try{

        let found = false;

        while(!found){

            let randomSubreddit =
            subreddits[Math.floor(Math.random() * subreddits.length)];

            let response = await fetch(
            `https://meme-api.com/gimme/${randomSubreddit}`
            );

            let data = await response.json();

            // skip invalid memes

            if(
                !data.url ||
                data.url.endsWith(".mp4") ||
                data.url.endsWith(".gif")
            ){
                continue;
            }

            // skip duplicates

            if(usedMemes.includes(data.url)){
                continue;
            }

            usedMemes.push(data.url);

            // reset memory

            if(usedMemes.length > 100){
                usedMemes = [];
            }

            meme.src = data.url;

            title.innerText = data.title;

            found = true;
        }

        btn.innerText = "Next Meme";

    }

    catch(error){

        title.innerText = "Failed To Load Meme 😢";

        btn.innerText = "Try Again";
    }
}

btn.addEventListener("click", getMeme);

getMeme();