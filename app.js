/* ==========================================
   FAIR MUSIC - MAIN APPLICATION
   Audio | Shorts | Camera | Social Features
========================================== */

document.addEventListener("DOMContentLoaded", async () => {
  "use strict";

  const $ = (selector) => document.querySelector(selector);

  const app = document.querySelector("#app") || document.body;

  const supabaseClient =
    window.supabaseClient ||
    window.supabaseClientInstance ||
    window.sb ||
    window.supabase?.client;

  const state = {
    stream: null,
    camera: "user",
    recorder: null,
    chunks: [],
    recording: false,
    facing: "user",
    currentFilter: "none",
    currentVideo: null
  };

  function log(message) {
    console.log("FAIR MUSIC:", message);
  }

  function notify(message) {
    alert(message);
  }

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[char]);
  }

  function getClient() {
    if (!supabaseClient) {
      notify("Supabase haijaunganishwa. Angalia connection yako.");
      return null;
    }
    return supabaseClient;
  }

  /* ==========================================
     MAIN FAIR MUSIC INTERFACE
  ========================================== */

  function createInterface() {
    if ($("#fairMusicApp")) return;

    const container = document.createElement("main");
    container.id = "fairMusicApp";

    container.innerHTML = `
      <style>
        #fairMusicApp {
          background:#080808;
          color:white;
          min-height:100vh;
          padding:12px;
          font-family:Arial,sans-serif;
        }

        #fairMusicApp button,
        #fairMusicApp select,
        #fairMusicApp input {
          padding:11px;
          border-radius:9px;
          border:0;
          margin:4px;
        }

        #fairMusicApp button {
          background:#d5ad48;
          color:#111;
          font-weight:bold;
        }

        #fairMusicApp .fm-section {
          display:none;
          padding:12px 0;
        }

        #fairMusicApp .fm-section.active {
          display:block;
        }

        #fairMusicApp .fm-nav {
          display:flex;
          justify-content:space-around;
          flex-wrap:wrap;
          gap:5px;
          position:sticky;
          top:0;
          background:#111;
          padding:10px 0;
          z-index:10;
        }

        #fairMusicApp .fm-card {
          background:#191919;
          padding:12px;
          border-radius:12px;
          margin:12px 0;
        }

        #fairMusicApp video {
          width:100%;
          max-height:75vh;
          background:black;
          border-radius:12px;
        }

        #fairMusicApp .fm-actions {
          display:flex;
          flex-wrap:wrap;
          gap:5px;
        }

        #fairMusicApp input,
        #fairMusicApp select {
          background:#292929;
          color:white;
          max-width:100%;
        }

        #fairMusicApp .gold {
          color:#e5bd55;
        }
      </style>

      <header>
        <h2 class="gold">🎵 FAIR MUSIC</h2>
        <p>Your Music, Your Value!</p>
      </header>

      <nav class="fm-nav">
        <button data-page="home">Home</button>
        <button data-page="audio">Audio</button>
        <button data-page="shorts">Shorts</button>
        <button data-page="camera">Camera</button>
      </nav>

      <section id="fm-home" class="fm-section active">
        <h2>Welcome to FAIR MUSIC</h2>
        <p>Discover Music. Support Artists. Earn Fairly.</p>
        <h3>For You</h3>
        <div id="fm-home-feed"></div>
      </section>

      <section id="fm-audio" class="fm-section">
        <h2>🎵 Audio</h2>

        <div class="fm-card">
          <h3>Upload Your Song</h3>
          <input id="fm-song-title" placeholder="Song title">
          <input id="fm-song-genre" placeholder="Genre">
          <input id="fm-song-cover" type="file" accept="image/*">
          <input id="fm-song-file" type="file" accept="audio/*">
          <button id="fm-upload-song">Upload Song</button>
        </div>

        <h3>Discover Music</h3>
        <div id="fm-songs"></div>
      </section>

      <section id="fm-shorts" class="fm-section">
        <h2>🎬 FAIR SHORTS</h2>
        <p>For You | Discover Videos</p>
        <div id="fm-shorts-feed"></div>
      </section>

      <section id="fm-camera" class="fm-section">
        <h2>📸 FAIR CAMERA</h2>

        <video id="fm-camera-preview"
          autoplay playsinline muted></video>

        <div class="fm-card">
          <button id="fm-camera-switch">🔄 Front / Back</button>
          <button id="fm-camera-flash">⚡ Flash</button>

          <select id="fm-camera-filter">
            <option value="none">Normal</option>
            <option value="brightness(1.2) saturate(1.2)">Bright</option>
            <option value="sepia(.35) saturate(1.3)">Warm</option>
            <option value="brightness(.7) contrast(1.2)">Dark</option>
            <option value="contrast(1.2) saturate(1.5)">Arabic</option>
            <option value="brightness(1.15) contrast(1.1)">Beauty</option>
          </select>

          <select id="fm-record-duration">
            <option value="15">15 Seconds</option>
            <option value="60">60 Seconds</option>
            <option value="600">10 Minutes</option>
          </select>

          <div class="fm-actions">
            <button id="fm-start-camera">Open Camera</button>
            <button id="fm-take-photo">📷 Photo</button>
            <button id="fm-start-record">🔴 Hold to Record</button>
            <button id="fm-stop-record">Stop</button>
          </div>

          <h3>Upload from Gallery</h3>
          <input id="fm-gallery" type="file"
            accept="video/*,image/*">
        </div>

        <div id="fm-camera-result"></div>
      </section>
    `;

    app.prepend(container);
  }

  /* ==========================================
     NAVIGATION
  ========================================== */

  function navigate(page) {
    document.querySelectorAll("#fairMusicApp .fm-section")
      .forEach(section => section.classList.remove("active"));

    const target = $("#fm-" + page);

    if (target) target.classList.add("active");

    if (page === "audio") loadSongs();
    if (page === "shorts") loadShorts();
  }

  /* ==========================================
     AUDIO SYSTEM
  ========================================== */

  async function uploadSong() {
    const client = getClient();
    if (!client) return;

    const title = $("#fm-song-title").value.trim();
    const genre = $("#fm-song-genre").value.trim();
    const audio = $("#fm-song-file").files[0];
    const cover = $("#fm-song-cover").files[0];

    if (!title || !audio) {
      return notify("Weka jina la wimbo na audio.");
    }

    const { data: auth } = await client.auth.getUser();

    if (!auth.user) return notify("Tafadhali ingia kwenye akaunti.");

    const userId = auth.user.id;
    const audioPath = `${userId}/${Date.now()}_${audio.name}`;

    const uploadedAudio = await client.storage
      .from("Fair_Music_audio")
      .upload(audioPath, audio);

    if (uploadedAudio.error) {
      return notify(uploadedAudio.error.message);
    }

    const audioURL = client.storage
      .from("Fair_Music_audio")
      .getPublicUrl(audioPath).data.publicUrl;

    let coverURL = null;

    if (cover) {
      const coverPath = `${userId}/${Date.now()}_${cover.name}`;

      const uploadedCover = await client.storage
        .from("Fair_Music_cover")
        .upload(coverPath, cover);

      if (!uploadedCover.error) {
        coverURL = client.storage
          .from("Fair_Music_cover")
          .getPublicUrl(coverPath).data.publicUrl;
      }
    }

    const result = await client.from("songs").insert({
      artist_id: userId,
      title,
      genre,
      audio_url: audioURL,
      cover_url: coverURL
    });

    if (result.error) return notify(result.error.message);

    notify("Wimbo umepakiwa!");
    await loadSongs();
  }

  async function loadSongs() {
    const client = getClient();
    if (!client) return;

    const { data, error } = await client
      .from("songs")
      .select("*")
      .order("created_at", { ascending:false });

    if (error) {
      console.error(error);
      return;
    }

    const container = $("#fm-songs");
    container.innerHTML = "";

    (data || []).forEach(song => {
      const card = document.createElement("div");
      card.className = "fm-card";

      card.innerHTML = `
        <h3>${escapeHTML(song.title)}</h3>
        <p>${escapeHTML(song.genre || "Music")}</p>
        <audio controls style="width:100%"
          src="${escapeHTML(song.audio_url)}"></audio>
        <p>▶ ${Number(song.plays || 0)} Plays</p>
      `;

      container.appendChild(card);
    });
  }

  /* ==========================================
     SHORTS SYSTEM
  ========================================== */

  async function loadShorts() {
    const client = getClient();
    if (!client) return;

    const { data, error } = await client
      .from("short_videos")
      .select("*")
      .order("created_at", { ascending:false });

    if (error) {
      console.error("Shorts:", error.message);
      return;
    }

    const feed = $("#fm-shorts-feed");
    feed.innerHTML = "";

    (data || []).forEach(video => {
      const card = document.createElement("article");
      card.className = "fm-card";

      const url = video.video_url || video.url || "";

      card.innerHTML = `
        <video src="${escapeHTML(url)}"
          controls playsinline preload="metadata"></video>

        <p>${escapeHTML(video.caption || "")}</p>

        <div class="fm-actions">
          <button class="fm-like">❤️ Like</button>
          <button class="fm-comment">💬 Comment</button>
          <button class="fm-share">↗ Share</button>
          <button class="fm-follow">＋ Follow</button>
        </div>

        <div class="fm-comments"></div>
      `;

      card.querySelector(".fm-like").onclick =
        () => likeVideo(video.id);

      card.querySelector(".fm-comment").onclick =
        () => commentVideo(video.id, card);

      card.querySelector(".fm-share").onclick =
        () => shareVideo(url);

      card.querySelector(".fm-follow").onclick =
        () => followArtist(video.user_id || video.artist_id);

      feed.appendChild(card);
    });
  }

  async function uploadShort(file, caption = "") {
    const client = getClient();
    if (!client) return;

    const { data: auth } = await client.auth.getUser();

    if (!auth.user) return notify("Ingia kwanza.");

    const userId = auth.user.id;
    const path = `${userId}/${Date.now()}_${file.name}`;

    const uploaded = await client.storage
      .from("Fair_Music_video")
      .upload(path, file);

    if (uploaded.error) return notify(uploaded.error.message);

    const url = client.storage
      .from("Fair_Music_video")
      .getPublicUrl(path).data.publicUrl;

    const result = await client.from("short_videos").insert({
      user_id: userId,
      video_url: url,
      caption
    });

    if (result.error) return notify(result.error.message);

    notify("Video imepakiwa kwenye FAIR SHORTS!");
    loadShorts();
  }

  async function likeVideo(videoId) {
    const client = getClient();
    if (!client) return;

    const { data: auth } = await client.auth.getUser();
    if (!auth.user) return notify("Ingia kwanza.");

    const result = await client.from("short_likes").insert({
      video_id: videoId,
      user_id: auth.user.id
    });

    if (result.error) return notify(result.error.message);

    notify("Ume-like video!");
  }

  async function commentVideo(videoId, card) {
    const client = getClient();
    if (!client) return;

    const comment = prompt("Andika comment yako:");
    if (!comment || !comment.trim()) return;

    const { data: auth } = await client.auth.getUser();
    if (!auth.user) return notify("Ingia kwanza.");

    const result = await client.from("short_comments").insert({
      video_id: videoId,
      user_id: auth.user.id,
      comment: comment.trim()
    });

    if (result.error) return notify(result.error.message);

    card.querySelector(".fm-comments").textContent =
      "💬 " + comment;

  }

  async function followArtist(artistId) {
    if (!artistId) return;

    const client = getClient();
    if (!client) return;

    const { data: auth } = await client.auth.getUser();
    if (!auth.user) return notify("Ingia kwanza.");

    const result = await client.from("follows").insert({
      follower_id: auth.user.id,
      following_id: artistId
    });

    if (result.error) return notify(result.error.message);

    notify("Umemfuata msanii!");
  }

  async function shareVideo(url) {
    if (!url) return;

    if (navigator.share) {
      await navigator.share({
        title:"FAIR MUSIC",
        url
      });
    } else {
      await navigator.clipboard.writeText(url);
      notify("Link imenakiliwa.");
    }
  }

  /* ==========================================
     CAMERA SYSTEM
  ========================================== */

  async function openCamera() {
    try {
      await stopCamera();

      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: state.facing
        },
        audio: true
      });

      state.stream = stream;

      const preview = $("#fm-camera-preview");
      preview.srcObject = stream;

      notify("Camera imefunguliwa.");

    } catch (error) {
      notify("Camera haijafunguka: " + error.message);
    }
  }

  async function stopCamera() {
    if (state.stream) {
      state.stream.getTracks().forEach(track => track.stop());
      state.stream = null;
    }
  }

  async function switchCamera() {
    state.facing =
      state.facing === "user" ? "environment" : "user";

    await openCamera();
  }

  function applyFilter(filter) {
    state.currentFilter = filter;
    $("#fm-camera-preview").style.filter = filter;
  }

  async function toggleFlash() {
    if (!state.stream) return notify("Fungua camera kwanza.");

    const track = state.stream.getVideoTracks()[0];

    if (!track) return;

    const capabilities = track.getCapabilities();

    if (!capabilities.torch) {
      return notify("Flash haipatikani kwenye camera hii.");
    }

    const settings = track.getSettings();

    await track.applyConstraints({
      advanced: [{ torch: !settings.torch }]
    });
  }

  function takePhoto() {
    const video = $("#fm-camera-preview");

    if (!state.stream || !video.videoWidth) {
      return notify("Fungua camera kwanza.");
    }

    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext("2d");
    ctx.filter = state.currentFilter;
    ctx.drawImage(video, 0, 0);

    const image = document.createElement("img");
    image.src = canvas.toDataURL("image/jpeg");
    image.style.width = "100%";

    $("#fm-camera-result").replaceChildren(image);
  }

  async function startRecording() {
    if (!state.stream) return notify("Fungua camera kwanza.");

    if (state.recording) return;

    const mimeType = MediaRecorder.isTypeSupported("video/webm")
      ? "video/webm"
      : "";

    state.chunks = [];

    state.recorder = new MediaRecorder(
      state.stream,
      mimeType ? { mimeType } : {}
    );

    state.recorder.ondataavailable = event => {
      if (event.data.size > 0) {
        state.chunks.push(event.data);
      }
    };

    state.recorder.onstop = () => {
      const blob = new Blob(state.chunks, {
        type: state.recorder.mimeType
      });

      const file = new File(
        [blob],
        `fair-music-${Date.now()}.webm`,
        { type: blob.type }
      );

      const url = URL.createObjectURL(blob);
      const preview = document.createElement("video");

      preview.src = url;
      preview.controls = true;
      preview.style.width = "100%";

      const upload = document.createElement("button");
      upload.textContent = "Upload to Shorts";

      upload.onclick = () => uploadShort(
        file,
        prompt("Andika caption ya video:") || ""
      );

      $("#fm-camera-result").replaceChildren(preview, upload);

      state.recording = false;
    };

    state.recorder.start();
    state.recording = true;

    const duration = Number($("#fm-record-duration").value);

    state.recordingTimer = setTimeout(() => {
      stopRecording();
    }, duration * 1000);
  }

  function stopRecording() {
    if (!state.recording || !state.recorder) return;

    clearTimeout(state.recordingTimer);

    if (state.recorder.state !== "inactive") {
      state.recorder.stop();
    }
  }

  /* ==========================================
     GALLERY UPLOAD
  ========================================== */

  async function galleryUpload(file) {
    if (!file) return;

    if (file.type.startsWith("video/")) {
      await uploadShort(
        file,
        prompt("Andika caption ya video:") || ""
      );
    } else {
      const preview = document.createElement("img");
      preview.src = URL.createObjectURL(file);
      preview.style.width = "100%";

      $("#fm-camera-result").replaceChildren(preview);
    }
  }

  /* ==========================================
     EVENT LISTENERS
  ========================================== */

  createInterface();

  document.querySelectorAll("[data-page]").forEach(button => {
    button.addEventListener("click", () => {
      navigate(button.dataset.page);
    });
  });

  $("#fm-upload-song").addEventListener("click", uploadSong);

  $("#fm-start-camera").addEventListener("click", openCamera);

  $("#fm-camera-switch").addEventListener("click", switchCamera);

  $("#fm-camera-flash").addEventListener("click", toggleFlash);

  $("#fm-camera-filter").addEventListener("change", event => {
    applyFilter(event.target.value);
  });

  $("#fm-take-photo").addEventListener("click", takePhoto);

  $("#fm-start-record").addEventListener("pointerdown", startRecording);

  $("#fm-stop-record").addEventListener("click", stopRecording);

  $("#fm-gallery").addEventListener("change", event => {
    galleryUpload(event.target.files[0]);
  });

  await loadSongs();

  log("FAIR MUSIC imeanzishwa.");

});