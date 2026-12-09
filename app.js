
document.addEventListener("DOMContentLoaded", function () {
  const main = document.querySelector("main");

  if (!main) return;

  const section = document.createElement("section");
  section.className = "card";
  section.innerHTML = `
    <h2>🎵 FAIR MUSIC PLAYER</h2>
    <p>Upload and enjoy your music.</p>

    <input
      type="file"
      id="musicUpload"
      accept="audio/*"
    >

    <h3 id="songName">No song selected</h3>

    <audio
      id="musicPlayer"
      controls
      style="width:100%"
    ></audio>

    <p id="musicStatus">
      Your music journey starts here!
    </p>
  `;

  main.appendChild(section);

  const upload = document.getElementById("musicUpload");
  const player = document.getElementById("musicPlayer");
  const songName = document.getElementById("songName");
  const status = document.getElementById("musicStatus");

  upload.addEventListener("change", function () {
    const file = upload.files[0];

    if (!file) return;

    const songURL = URL.createObjectURL(file);

    player.src = songURL;
    songName.textContent = file.name;
    status.textContent = "Your song is ready to play!";
  });
});
