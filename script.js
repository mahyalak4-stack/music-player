 // آرایه آهنگ ها و خواننده ها
const songs = [
    { name: "back to friends", artist: "sombr", file: "music/song1.mp3" },
    { name: "EMPTY", artist: "chase atlantic", file: "music/song2.mp3" },
    { name: "PHASES", artist: "chase atlantic", file: "music/song3.mp3" },
    { name: "Girl", artist: "SYML", file: "music/song4.mp3" },
    { name: "good 4 u", artist: "Olivia Rodrigo", file: "music/song5.mp3" },
    { name: "i wanna be your girlfriend", artist: "Olivia Rodrigo", file: "music/song6.mp3" },
    { name: "Into it", artist: "chase atlantic", file: "music/song7.mp3" },
    { name: "we never dated", artist: "sombr", file: "music/song8.mp3" },
    { name: "Nervous", artist: "The Neighberhood", file: "music/song9.mp3" },
    { name: "jealousy jealousy", artist: "Olivia Rodrigo", file: "music/song10.mp3" },
    { name: "love is not easy", artist: "chase atlantic", file: "music/song11.mp3" },
    { name: "HOPE", artist: "NF", file: "music/song12.mp3" },
    { name: "Scary love", artist: "The Neighberhood", file: "music/song13.mp3" },
    { name: "swim", artist: "chase atlantic", file: "music/song14.mp3" },
    { name: "Pretty boy", artist: "The Neighberhood", file: "music/song15.mp3" },
    { name: "Triggred", artist: "chase atlantic", file: "music/song18.mp3" },
    { name: "say yes to heaven", artist: "lana delrey", file: "music/song66.mp3" },
    { name: "Friends", artist: "chase atlantic", file: "music/song20.mp3" }
];

// دکمه ورود
const enterBtn = document.getElementById("enterBtn");
const home = document.getElementById("home");
const playlist = document.getElementById("playlist");
const songsGrid = document.getElementById("songsGrid");
const audioPlayer = document.getElementById("audioPlayer");

// رفتن به صفحه پلی لیست
enterBtn.addEventListener("click", () => {
    home.classList.add("hidden");
    playlist.classList.remove("hidden");
    displaySongs();
});

// ساخت گرید آهنگ ها
function displaySongs() {
    songsGrid.innerHTML = "";
    songs.forEach((song, index) => {
        const songCard = document.createElement("div");
        songCard.classList.add("song-card");
        songCard.innerHTML = `
            <div class="song-name">${song.name}</div>
            <div class="song-artist">${song.artist}</div>
        `;
        songCard.addEventListener("click", () => {
            playSong(index);
        });
        songsGrid.appendChild(songCard);
    });
}

// پخش آهنگ
function playSong(index) {
    audioPlayer.src = songs[index].file;
    audioPlayer.play();
}
