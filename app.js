
document.addEventListener("DOMContentLoaded", async function () {
  if (window.__FAIR_MUSIC_NEW_APP__) return;
  window.__FAIR_MUSIC_NEW_APP__ = true;

  const supabase = window.fairSupabase;
  const main = document.querySelector("main");

  if (!main || !supabase) {
    console.error("FAIR MUSIC: Supabase au main haijapatikana.");
    return;
  }

  const AUDIO_BUCKET = "Fair_Music_audio";
  const VIDEO_BUCKET = "Fair_Music_video";

  let currentUser = null;
  let cameraStream = null;
  let mediaRecorder = null;
  let recordedChunks = [];
  let selectedDuration = 15;
  let currentCamera = "user";

  const style = document.createElement("style");
  style.textContent = `
    .fm-wrap{background:#101010;color:white;padding:16px;border-radius:16px;margin:12px 0}
    .fm-title{color:#e7bd55}
    .fm-card{background:#202020;padding:14px;border-radius:12px;margin:12px 0}
    .fm-btn{background:#d8ad42;color:#111;border:0;padding:11px 15px;border-radius:9px;margin:4px;font-weight:bold}
    .fm-btn2{background:#333;color:white;border:1px solid #555;padding:10px;border-radius:9px;margin:4px}
    .fm-input{width:100%;box-sizing:border-box;padding:12px;background:#292929;color:white;border:1px solid #555;border-radius:8px;margin:7px 0}
    .fm-video{width:100%;max-height:500px;background:#000;border-radius:12px}
    .fm-audio{width:100%;margin-top:10px}
    .fm-status{color:#e7bd55}
  `;
  document.head.appendChild(style);

  const app = document.createElement("section");
  app.className = "fm-wrap";

  app.innerHTML = `
    <h2 class="fm-title">FAIR MUSIC</h2>

    <div>
      <button class="fm-btn" id="fmAudioTab">Audio</button>
      <button class="fm-btn2" id="fmShortsTab">Shorts</button>
      <button class="fm-btn2" id="fmCameraTab">Camera</button>
    </div>

    <section id="fmAudioSection">
      <h3 class="fm-title">🎵 Audio</h3>
      <div class="fm-card">
        <input class="fm-input" id="fmSongTitle" placeholder="Jina la wimbo">
        <input class="fm-input" id="fmSongGenre" placeholder="Aina ya muziki">
        <input class="fm-input" id="fmSongFile" type="file" accept="audio/*">
        <button class="fm-btn" id="fmUploadSong">Pakia Wimbo</button>
        <p class="fm-status" id="fmAudioStatus"></p>
      </div>
      <div id="fmSongsList"></div>
    </section>

    <section id="fmShortsSection" hidden>
      <h3 class="fm-title">🎬 Shorts</h3>
      <div class="fm-card">
        <input class="fm-input" id="fmVideoCaption" placeholder="Maelezo ya video">
        <input class="fm-input" id="fmVideoFile" type="file" accept="video/*">
        <button class="fm-btn" id="fmUploadVideo">Pakia Video</button>
        <p class="fm-status" id="fmShortStatus"></p>
      </div>
      <div id="fmShortsList"></div>
    </section>

    <section id="fmCameraSection" hidden>
      <h3 class="fm-title">📷 Camera</h3>
      <video id="fmCameraPreview" class="fm-video" autoplay playsinline muted></video>
      <p class="fm-status" id="fmCameraStatus">Fungua kamera.</p>
      <button class="fm-btn" id="fmOpenCamera">Fungua Kamera</button>
      <button class="fm-btn2" id="fmSwitchCamera">Badili Kamera</button>
      <button class="fm-btn2" id="fmFlash">Flash</button>
      <p>Muda wa kurekodi:</p>
      <button class="fm-btn2 fm-duration" data-seconds="15">15 sec</button>
      <button class="fm-btn2 fm-duration" data-seconds="60">60 sec</button>
      <button class="fm-btn2 fm-duration" data-seconds="600">10 min</button>
      <p>
        <button class="fm-btn" id="fmStartRecording">Anza Kurekodi</button>
        <button class="fm-btn2" id="fmStopRecording">Simamisha</button>
        <button class="fm-btn2" id="fmTakePhoto">Piga Picha</button>
      </p>
      <canvas id="fmPhotoCanvas" style="display:none;width:100%"></canvas>
      <div id="fmCameraResult"></div>
    </section>
  `;

  main.appendChild(app);

  const $ = id => document.getElementById(id);

  function status(id, message) {
    $(id).textContent = message;
  }

  async function refreshUser() {
    const { data, error } = await supabase.auth.getUser();
    if (error) throw error;
    currentUser = data.user;
    return currentUser;
  }

  async function requireLogin(id) {
    await refreshUser();
    if (!currentUser) {
      status(id, "Ingia kwenye akaunti kwanza.");
      return false;
    }
    return true;
  }

  function showSection(name) {
    $("fmAudioSection").hidden = name !== "audio";
    $("fmShortsSection").hidden = name !== "shorts";
    $("fmCameraSection").hidden = name !== "camera";
  }

  $("fmAudioTab").onclick = () => showSection("audio");
  $("fmShortsTab").onclick = () => showSection("shorts");
  $("fmCameraTab").onclick = () => showSection("camera");
