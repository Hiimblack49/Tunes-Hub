 // Grab elements
const audio = document.getElementById("audio");

const title = document.querySelector(".title");
const artist = document.querySelector(".artist");
const cover = document.querySelector(".cover");

const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

const progressContainer = document.querySelector(".progress-container");
const progress = document.querySelector(".progress");

// Song list (MAKE SURE THESE PATHS ARE CORRECT)
const songs = [
  {
    title: "The Box",
    artist: "Roddy Ricch",
    src: "The box.mp3",
    cover: "thebox.jpg"
  },
  {
    title: "Not Like Us",
    artist: "Kendrick Lamar",
    src: "Not Like Us.mp3",
    cover: "notlikeus.jpg"
  },
  {
    title: "Fein",
    artist: "Travis Scott",
    src: "Fein.mp3",
    cover: "Fein.jpg"
  }
];

let songIndex = 0;
let isPlaying = false;

// Load song into player
function loadSong(song) {
  title.textContent = song.title;
  artist.textContent = song.artist;
  audio.src = song.src;
  cover.src = song.cover;
}

// Play song
function playSong() {
  isPlaying = true;
  audio.play()
    .then(() => {
      playBtn.textContent = "⏸️";
    })
    .catch(err => {
      console.error("Audio play failed:", err);
    });
}

// Pause song
function pauseSong() {
  isPlaying = false;
  audio.pause();
  playBtn.textContent = "▶️";
}

// Play / Pause toggle
playBtn.addEventListener("click", () => {
  isPlaying ? pauseSong() : playSong();
});

// Next song
function nextSong() {
  songIndex = (songIndex + 1) % songs.length;
  loadSong(songs[songIndex]);
  playSong();
}

// Previous song
function prevSong() {
  songIndex = (songIndex - 1 + songs.length) % songs.length;
  loadSong(songs[songIndex]);
  playSong();
}

nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", prevSong);

// Update progress bar
audio.addEventListener("timeupdate", () => {
  if (!audio.duration) return;
  const progressPercent = (audio.currentTime / audio.duration) * 100;
  progress.style.width = `${progressPercent}%`;
});

// Click progress bar to seek
progressContainer.addEventListener("click", e => {
  if (!audio.duration) return;
  const width = progressContainer.clientWidth;
  audio.currentTime = (e.offsetX / width) * audio.duration;
});

// Auto play next when song ends
audio.addEventListener("ended", nextSong);

// Load first song
loadSong(songs[songIndex]);
