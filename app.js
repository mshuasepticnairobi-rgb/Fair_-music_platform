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
  let flashEnabled = false;

  const style = document.createElement("style");
  style.textContent = `
    .fm-wrap{background:#101010;color:white;padding:16px;border-radius:16px;margin:12px 0}
    .fm-title{color:#e7bd55}
    .fm-card{background:#202020;padding:14px;border-radius:12px;margin:12px 0}
    .fm-btn{background:#d8ad42;color:#111;border:0;padding:11px 15px;border-radius:9px;margin:4px;font-weight:bold}
    .fm-btn2{background:#333;color:white;border:1px solid #555;padding:10px;border-radius:9px;margin:4px}
    .fm-input{width:100%;box-sizing:border-box;padding:12px;background:#292929;color:white;border:1px solid #555;border-radius:8px;margin:7px 0}
    .fm-video{width:100%;max-height:500px;background:#000;border-radius:12px}
    .fm-status{color:#e7bd55}
  `;
  document.head.appendChild(style);

  const app = document.createElement("section");
  app.className = "fm-wrap";

  app.innerHTML = `
    <h2 class="fm-title">FAIR MUSIC</h2>

    <button class="fm-btn" id="fmAudioTab">Audio</button>
    <button class="fm-btn2" id="fmShortsTab">Shorts</button>
    <button class="fm-btn2" id="fmCameraTab">Camera</button>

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

  function setStatus(id, message) {
    $(id).textContent = message;
  }

  async function refreshUser() {
    const { data, error } = await supabase.auth.getUser();
    if (error) throw error;
    currentUser = data.user;
    return currentUser;
  }

  async function requireLogin(statusId) {
    try {
      await refreshUser();
      if (!currentUser) {
        setStatus(statusId, "Ingia kwenye akaunti kwanza.");
        return false;
      }
      return true;
    } catch (error) {
      setStatus(statusId, error.message);
      return false;
    }
  }

  function showSection(name) {
    $("fmAudioSection").hidden = name !== "audio";
    $("fmShortsSection").hidden = name !== "shorts";
    $("fmCameraSection").hidden = name !== "camera";
  }

  $("fmAudioTab").onclick = () => showSection("audio");
  $("fmShortsTab").onclick = () => showSection("shorts");
  $("fmCameraTab").onclick = () => showSection("camera");  // =================================
  // FAIR MUSIC AUDIO SYSTEM
  // =================================

  async function loadSongs() {
    const list = $("fmSongsList");
    list.innerHTML = "<p>Inapakia nyimbo...</p>";

    const { data, error } = await supabase
      .from("songs")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      list.textContent = "Imeshindwa kupakia nyimbo: " + error.message;
      return;
    }

    list.innerHTML = "";

    if (!data || data.length === 0) {
      list.textContent = "Bado hakuna nyimbo zilizopakiwa.";
      return;
    }

    data.forEach(song => {
      const card = document.createElement("div");
      card.className = "fm-card";

      const title = document.createElement("h3");
      title.textContent = song.title || "Wimbo bila jina";

      const genre = document.createElement("p");
      genre.textContent = song.genre || "";

      const player = document.createElement("audio");
      player.className = "fm-audio";
      player.controls = true;
      player.preload = "none";
      player.src = song.audio_url;

      card.append(title, genre, player);
      list.appendChild(card);
    });
  }

  async function uploadSong() {
    if (!await requireLogin("fmAudioStatus")) return;

    const title = $("fmSongTitle").value.trim();
    const genre = $("fmSongGenre").value.trim();
    const file = $("fmSongFile").files[0];

    if (!title || !file) {
      setStatus("fmAudioStatus", "Weka jina la wimbo na chagua audio.");
      return;
    }

    if (!file.type.startsWith("audio/")) {
      setStatus("fmAudioStatus", "Chagua faili la audio.");
      return;
    }

    setStatus("fmAudioStatus", "Inapakia wimbo...");

    const extension = file.name.split(".").pop();
    const path = `${currentUser.id}/${Date.now()}.${extension}`;

    const { error: uploadError } = await supabase.storage
      .from(AUDIO_BUCKET)
      .upload(path, file);

    if (uploadError) {
      setStatus("fmAudioStatus", uploadError.message);
      return;
    }

    const { data: urlData } = supabase.storage
      .from(AUDIO_BUCKET)
      .getPublicUrl(path);

    const { error: saveError } = await supabase
      .from("songs")
      .insert({
        artist_id: currentUser.id,
        title,
        genre,
        audio_url: urlData.publicUrl,
        plays: 0
      });

    if (saveError) {
      setStatus("fmAudioStatus", "Imeshindwa kuhifadhi wimbo: " + saveError.message);
      return;
    }

    $("fmSongTitle").value = "";
    $("fmSongGenre").value = "";
    $("fmSongFile").value = "";

    setStatus("fmAudioStatus", "Wimbo umepakiwa kikamilifu!");
    await loadSongs();
  }

  $("fmUploadSong").addEventListener("click", uploadSong);

  await loadSongs();
  // =================================
  // FAIR MUSIC SHORTS SYSTEM
  // =================================

  async function loadShorts() {
    const list = $("fmShortsList");
    list.innerHTML = "<p>Inapakia Shorts...</p>";

    const { data, error } = await supabase
      .from("short_videos")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      list.textContent = "Imeshindwa kupakia Shorts: " + error.message;
      return;
    }

    list.innerHTML = "";

    if (!data || data.length === 0) {
      list.textContent = "Bado hakuna video za Shorts.";
      return;
    }

    data.forEach(short => {
      const card = document.createElement("div");
      card.className = "fm-card";

      const caption = document.createElement("p");
      caption.textContent = short.caption || "FAIR MUSIC SHORTS";

      const video = document.createElement("video");
      video.className = "fm-video";
      video.src = short.video_url;
      video.controls = true;
      video.playsInline = true;
      video.preload = "metadata";

      card.append(caption, video);
      list.appendChild(card);
    });
  }

  async function uploadShort() {
    if (!await requireLogin("fmShortStatus")) return;

    const caption = $("fmVideoCaption").value.trim();
    const file = $("fmVideoFile").files[0];

    if (!file) {
      setStatus("fmShortStatus", "Chagua video kwanza.");
      return;
    }

    if (!file.type.startsWith("video/")) {
      setStatus("fmShortStatus", "Tafadhali chagua faili la video.");
      return;
    }

    setStatus("fmShortStatus", "Inapakia video...");

    const extension = file.name.split(".").pop();
    const path = `${currentUser.id}/${Date.now()}.${extension}`;

    const { error: uploadError } = await supabase.storage
      .from(VIDEO_BUCKET)
      .upload(path, file);

    if (uploadError) {
      setStatus("fmShortStatus", "Imeshindwa kupakia video: " + uploadError.message);
      return;
    }

    const { data: urlData } = supabase.storage
      .from(VIDEO_BUCKET)
      .getPublicUrl(path);

    const { error: saveError } = await supabase
      .from("short_videos")
      .insert({
        user_id: currentUser.id,
        caption: caption,
        video_url: urlData.publicUrl,
        video_type: "video"
      });

    if (saveError) {
      setStatus(
        "fmShortStatus",
        "Video imepakiwa Storage lakini haijahifadhiwa kwenye Shorts: " + saveError.message
      );
      return;
    }

    $("fmVideoCaption").value = "";
    $("fmVideoFile").value = "";

    setStatus("fmShortStatus", "Video imeongezwa kwenye FAIR MUSIC Shorts!");
    await loadShorts();
  }

  $("fmUploadVideo").addEventListener("click", uploadShort);

  await loadShorts();
  // =================================
  // FAIR MUSIC CAMERA SYSTEM
  // =================================

  let cameraTimer = null;
  let recordedVideoBlob = null;

  async function openCamera() {
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setStatus("fmCameraStatus", "Kamera haiwezi kufunguka kwenye browser hii.");
        return;
      }

      if (cameraStream) {
        cameraStream.getTracks().forEach(track => track.stop());
      }

      cameraStream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: currentCamera,
          width: { ideal: 1080 },
          height: { ideal: 1920 }
        },
        audio: true
      });

      const preview = $("fmCameraPreview");
      preview.srcObject = cameraStream;
      preview.muted = true;
      preview.playsInline = true;
      await preview.play();

      setStatus("fmCameraStatus", "Kamera iko tayari!");
    } catch (error) {
      setStatus("fmCameraStatus", "Imeshindwa kufungua kamera: " + error.message);
    }
  }

  function closeCamera() {
    if (cameraTimer) {
      clearTimeout(cameraTimer);
      cameraTimer = null;
    }

    if (cameraStream) {
      cameraStream.getTracks().forEach(track => track.stop());
      cameraStream = null;
    }

    $("fmCameraPreview").srcObject = null;
    setStatus("fmCameraStatus", "Kamera imefungwa.");
  }

  async function switchCamera() {
    currentCamera = currentCamera === "user" ? "environment" : "user";
    await openCamera();
  }

  async function toggleFlash() {
    if (!cameraStream) {
      setStatus("fmCameraStatus", "Fungua kamera kwanza.");
      return;
    }

    const track = cameraStream.getVideoTracks()[0];
    const capabilities = track.getCapabilities
      ? track.getCapabilities()
      : {};

    if (!capabilities.torch) {
      setStatus("fmCameraStatus", "Flash haijaungwa mkono na kamera hii.");
      return;
    }

    try {
      flashEnabled = !flashEnabled;

      await track.applyConstraints({
        advanced: [{ torch: flashEnabled }]
      });

      setStatus(
        "fmCameraStatus",
        flashEnabled ? "Flash imewashwa." : "Flash imezimwa."
      );
    } catch (error) {
      flashEnabled = false;
      setStatus("fmCameraStatus", "Flash haikuweza kuwashwa.");
    }
  }

  function chooseRecordingDuration(seconds) {
    selectedDuration = Number(seconds);

    document.querySelectorAll("[data-seconds]").forEach(button => {
      button.classList.toggle(
        "active",
        Number(button.dataset.seconds) === selectedDuration
      );
    });

    setStatus(
      "fmCameraStatus",
      "Muda wa kurekodi: " + selectedDuration + " sekunde."
    );
  }

  function startRecording() {
    if (!cameraStream) {
      setStatus("fmCameraStatus", "Fungua kamera kwanza.");
      return;
    }

    if (!window.MediaRecorder) {
      setStatus("fmCameraStatus", "Simu au browser hii haiungi mkono kurekodi.");
      return;
    }

    recordedChunks = [];
    recordedVideoBlob = null;

    let mimeType = "";

    const formats = [
      "video/webm;codecs=vp9,opus",
      "video/webm;codecs=vp8,opus",
      "video/webm"
    ];

    for (const format of formats) {
      if (MediaRecorder.isTypeSupported(format)) {
        mimeType = format;
        break;
      }
    }

    try {
      mediaRecorder = new MediaRecorder(
        cameraStream,
        mimeType ? { mimeType } : undefined
      );

      mediaRecorder.ondataavailable = event => {
        if (event.data && event.data.size > 0) {
          recordedChunks.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        recordedVideoBlob = new Blob(recordedChunks, {
          type: mediaRecorder.mimeType || "video/webm"
        });

        showRecordedVideo(recordedVideoBlob);
      };

      mediaRecorder.start();

      $("fmStartRecording").disabled = true;
      $("fmStopRecording").disabled = false;

      setStatus("fmCameraStatus", "Inarekodi...");

      cameraTimer = setTimeout(() => {
        stopRecording();
      }, selectedDuration * 1000);

    } catch (error) {
      setStatus("fmCameraStatus", "Imeshindwa kuanza kurekodi: " + error.message);
    }
  }

  function stopRecording() {
    if (cameraTimer) {
      clearTimeout(cameraTimer);
      cameraTimer = null;
    }

    if (mediaRecorder && mediaRecorder.state !== "inactive") {
      mediaRecorder.stop();
    }

    $("fmStartRecording").disabled = false;
    $("fmStopRecording").disabled = true;
    setStatus("fmCameraStatus", "Kurekodi kumekamilika.");
  }

  function showRecordedVideo(blob) {
    const result = $("fmCameraResult");
    result.innerHTML = "";

    const heading = document.createElement("h3");
    heading.textContent = "Video yako";

    const video = document.createElement("video");
    video.controls = true;
    video.playsInline = true;
    video.className = "fm-video";
    video.src = URL.createObjectURL(blob);

    const uploadButton = document.createElement("button");
    uploadButton.textContent = "Pakia video kwenye Shorts";
    uploadButton.type = "button";

    uploadButton.addEventListener("click", uploadRecordedVideo);

    result.append(heading, video, uploadButton);
  }

  async function uploadRecordedVideo() {
    if (!await requireLogin("fmCameraStatus")) return;

    if (!recordedVideoBlob) {
      setStatus("fmCameraStatus", "Hakuna video ya kupakia.");
      return;
    }

    setStatus("fmCameraStatus", "Inapakia video kwenye Shorts...");

    const file = new File(
      [recordedVideoBlob],
      "fair-music-" + Date.now() + ".webm",
      { type: recordedVideoBlob.type || "video/webm" }
    );

    const path = `${currentUser.id}/${Date.now()}.webm`;

    const { error: uploadError } = await supabase.storage
      .from(VIDEO_BUCKET)
      .upload(path, file);

    if (uploadError) {
      setStatus("fmCameraStatus", "Imeshindwa kupakia: " + uploadError.message);
      return;
    }

    const { data: urlData } = supabase.storage
      .from(VIDEO_BUCKET)
      .getPublicUrl(path);

    const { error: saveError } = await supabase
      .from("short_videos")
      .insert({
        user_id: currentUser.id,
        caption: "Video kutoka FAIR MUSIC Camera",
        video_url: urlData.publicUrl,
        video_type: "video"
      });

    if (saveError) {
      setStatus("fmCameraStatus", "Video imepakiwa Storage lakini haijahifadhiwa kwenye Shorts: " + saveError.message);
      return;
    }

    recordedVideoBlob = null;
    setStatus("fmCameraStatus", "Video imeongezwa kwenye Shorts!");
    await loadShorts();
  }

  function takePhoto() {
    if (!cameraStream) {
      setStatus("fmCameraStatus", "Fungua kamera kwanza.");
      return;
    }

    const preview = $("fmCameraPreview");
    const canvas = $("fmPhotoCanvas");

    canvas.width = preview.videoWidth;
    canvas.height = preview.videoHeight;

    if (!canvas.width || !canvas.height) {
      setStatus("fmCameraStatus", "Subiri kamera ianze vizuri.");
      return;
    }

    const context = canvas.getContext("2d");
    context.drawImage(preview, 0, 0, canvas.width, canvas.height);

    const photoUrl = canvas.toDataURL("image/jpeg", 0.92);
    const result = $("fmCameraResult");

    result.innerHTML = "";

    const image = document.createElement("img");
    image.src = photoUrl;
    image.style.width = "100%";

    const download = document.createElement("a");
    download.href = photoUrl;
    download.download = "fair-music-photo.jpg";
    download.textContent = "Pakua picha";

    result.append(image, download);

    setStatus("fmCameraStatus", "Picha imepigwa!");
  }

  $("fmOpenCamera").addEventListener("click", openCamera);
  $("fmSwitchCamera").addEventListener("click", switchCamera);
  $("fmFlash").addEventListener("click", toggleFlash);
  $("fmStartRecording").addEventListener("click", startRecording);
  $("fmStopRecording").addEventListener("click", stopRecording);
  $("fmTakePhoto").addEventListener("click", takePhoto);

  document.querySelectorAll("[data-seconds]").forEach(button => {
    button.addEventListener("click", () => {
      chooseRecordingDuration(button.dataset.seconds);
    });
  });

  chooseRecordingDuration(15);

  // =================================
  // END FAIR MUSIC CAMERA SYSTEM
  // =================================

  // =================================
  // FAIR MUSIC CAMERA FILTERS
  // =================================

  let selectedCameraFilter = "none";
  let beautyLevel = 0;

  const cameraFilters = {
    none: "none",
    warm: "sepia(0.18) saturate(1.25) contrast(1.04)",
    dark: "brightness(0.72) contrast(1.25) saturate(0.85)",
    golden: "sepia(0.32) saturate(1.45) brightness(1.08)",
    bright: "brightness(1.18) contrast(1.05) saturate(1.12)"
  };

  function applyCameraAppearance() {
    const preview = $("fmCameraPreview");

    const beauty = beautyLevel > 0
      ? `brightness(${1 + beautyLevel * 0.0015}) contrast(${1 - beautyLevel * 0.001}) saturate(${1 + beautyLevel * 0.002})`
      : "";

    const filter = cameraFilters[selectedCameraFilter] || "none";

    preview.style.filter = [filter, beauty].filter(Boolean).join(" ");
  }

  function createCameraFilterControls() {
    const preview = $("fmCameraPreview");

    if (!preview || $("fmCameraFilters")) return;

    const panel = document.createElement("div");
    panel.id = "fmCameraFilters";
    panel.className = "fm-card";

    const heading = document.createElement("h3");
    heading.textContent = "Camera Filters";

    const filterNames = [
      ["none", "Original"],
      ["warm", "Warm"],
      ["dark", "Dark"],
      ["golden", "Golden"],
      ["bright", "Bright"]
    ];

    const filterButtons = document.createElement("div");
    filterButtons.style.display = "flex";
    filterButtons.style.flexWrap = "wrap";
    filterButtons.style.gap = "8px";

    filterNames.forEach(([value, label]) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = label;

      button.addEventListener("click", () => {
        selectedCameraFilter = value;
        applyCameraAppearance();

        filterButtons.querySelectorAll("button").forEach(item => {
          item.classList.toggle("active", item === button);
        });
      });

      filterButtons.appendChild(button);
    });

    const beautyLabel = document.createElement("label");
    beautyLabel.textContent = "Beauty Effect";

    const beautySlider = document.createElement("input");
    beautySlider.type = "range";
    beautySlider.min = "0";
    beautySlider.max = "100";
    beautySlider.value = "0";
    beautySlider.style.width = "100%";

    beautySlider.addEventListener("input", () => {
      beautyLevel = Number(beautySlider.value);
      applyCameraAppearance();
    });

    panel.append(heading, filterButtons, beautyLabel, beautySlider);

    preview.insertAdjacentElement("afterend", panel);
  }

  function captureFilteredPhoto() {
    const preview = $("fmCameraPreview");
    const canvas = $("fmPhotoCanvas");

    if (!preview.videoWidth || !preview.videoHeight) {
      setStatus("fmCameraStatus", "Subiri kamera ianze vizuri.");
      return;
    }

    canvas.width = preview.videoWidth;
    canvas.height = preview.videoHeight;

    const context = canvas.getContext("2d");

    const beauty = beautyLevel > 0
      ? `brightness(${1 + beautyLevel * 0.0015}) contrast(${1 - beautyLevel * 0.001}) saturate(${1 + beautyLevel * 0.002})`
      : "";

    context.filter = [
      cameraFilters[selectedCameraFilter] || "none",
      beauty
    ].filter(Boolean).join(" ");

    context.drawImage(preview, 0, 0, canvas.width, canvas.height);
    context.filter = "none";

    const photoUrl = canvas.toDataURL("image/jpeg", 0.92);
    const result = $("fmCameraResult");

    result.innerHTML = "";

    const image = document.createElement("img");
    image.src = photoUrl;
    image.style.width = "100%";

    const download = document.createElement("a");
    download.href = photoUrl;
    download.download = "fair-music-filtered-photo.jpg";
    download.textContent = "Pakua picha";

    result.append(image, download);

    setStatus("fmCameraStatus", "Picha yenye filter imepigwa!");
  }

  createCameraFilterControls();

  $("fmTakePhoto").removeEventListener("click", takePhoto);
  $("fmTakePhoto").addEventListener("click", captureFilteredPhoto);

  // =================================
  // END CAMERA FILTERS
  // =================================

  // =================================
  // FAIR MUSIC SHORTS INTERACTIONS
  // =================================

  async function toggleShortLike(shortId, button, countLabel) {
    if (!await requireLogin("fmShortStatus")) return;

    const { data: existing, error: checkError } = await supabase
      .from("short_likes")
      .select("id")
      .eq("short_id", shortId)
      .eq("user_id", currentUser.id)
      .maybeSingle();

    if (checkError) {
      setStatus("fmShortStatus", checkError.message);
      return;
    }

    if (existing) {
      const { error } = await supabase
        .from("short_likes")
        .delete()
        .eq("id", existing.id);

      if (error) {
        setStatus("fmShortStatus", error.message);
        return;
      }

      button.textContent = "♡ Like";
    } else {
      const { error } = await supabase
        .from("short_likes")
        .insert({
          short_id: shortId,
          user_id: currentUser.id
        });

      if (error) {
        setStatus("fmShortStatus", error.message);
        return;
      }

      button.textContent = "♥ Liked";
    }

    const { count } = await supabase
      .from("short_likes")
      .select("*", { count: "exact", head: true })
      .eq("short_id", shortId);

    countLabel.textContent = (count || 0) + " Likes";
  }

  async function addShortComment(shortId, input, commentList) {
    if (!await requireLogin("fmShortStatus")) return;

    const comment = input.value.trim();

    if (!comment) {
      setStatus("fmShortStatus", "Andika comment kwanza.");
      return;
    }

    const { error } = await supabase
      .from("short_comments")
      .insert({
        short_id: shortId,
        user_id: currentUser.id,
        comment: comment
      });

    if (error) {
      setStatus("fmShortStatus", "Comment haijatumwa: " + error.message);
      return;
    }

    input.value = "";
    await loadShortComments(shortId, commentList);
    setStatus("fmShortStatus", "Comment imetumwa!");
  }

  async function loadShortComments(shortId, commentList) {
    commentList.innerHTML = "<p>Inapakia comments...</p>";

    const { data, error } = await supabase
      .from("short_comments")
      .select("comment, created_at")
      .eq("short_id", shortId)
      .order("created_at", { ascending: false });

    if (error) {
      commentList.textContent = "Imeshindwa kupakia comments.";
      return;
    }

    commentList.innerHTML = "";

    if (!data || data.length === 0) {
      commentList.textContent = "Bado hakuna comments.";
      return;
    }

    data.forEach(item => {
      const paragraph = document.createElement("p");
      paragraph.textContent = item.comment;
      commentList.appendChild(paragraph);
    });
  }

  async function shareShort(short) {
    const shareData = {
      title: "FAIR MUSIC SHORTS",
      text: short.caption || "Tazama video hii kwenye FAIR MUSIC",
      url: short.video_url
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(short.video_url);
        setStatus("fmShortStatus", "Link ya video imenakiliwa!");
      } else {
        setStatus("fmShortStatus", "Simu hii haiungi mkono kushare moja kwa moja.");
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        setStatus("fmShortStatus", "Imeshindwa kushare video.");
      }
    }
  }

  async function loadShorts() {
    const list = $("fmShortsList");
    list.innerHTML = "<p>Inapakia Shorts...</p>";

    const { data, error } = await supabase
      .from("short_videos")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      list.textContent = "Imeshindwa kupakia Shorts: " + error.message;
      return;
    }

    list.innerHTML = "";

    if (!data || data.length === 0) {
      list.textContent = "Bado hakuna video za Shorts.";
      return;
    }

    for (const short of data) {
      const card = document.createElement("div");
      card.className = "fm-card";

      const caption = document.createElement("p");
      caption.textContent = short.caption || "FAIR MUSIC SHORTS";

      const video = document.createElement("video");
      video.className = "fm-video";
      video.src = short.video_url;
      video.controls = true;
      video.playsInline = true;
      video.preload = "metadata";

      const likeButton = document.createElement("button");
      likeButton.type = "button";
      likeButton.textContent = "♡ Like";

      const likeCount = document.createElement("span");
      likeCount.textContent = "Inapakia Likes...";

      const commentInput = document.createElement("input");
      commentInput.type = "text";
      commentInput.placeholder = "Andika comment...";

      const commentButton = document.createElement("button");
      commentButton.type = "button";
      commentButton.textContent = "Tuma Comment";

      const comments = document.createElement("div");

      const shareButton = document.createElement("button");
      shareButton.type = "button";
      shareButton.textContent = "Share";

      likeButton.addEventListener("click", () => {
        toggleShortLike(short.id, likeButton, likeCount);
      });

      commentButton.addEventListener("click", () => {
        addShortComment(short.id, commentInput, comments);
      });

      shareButton.addEventListener("click", () => {
        shareShort(short);
      });

      const { count } = await supabase
        .from("short_likes")
        .select("*", { count: "exact", head: true })
        .eq("short_id", short.id);

      likeCount.textContent = (count || 0) + " Likes";

      if (currentUser) {
        const { data: liked } = await supabase
          .from("short_likes")
          .select("id")
          .eq("short_id", short.id)
          .eq("user_id", currentUser.id)
          .maybeSingle();

        if (liked) likeButton.textContent = "♥ Liked";
      }

      card.append(
        caption,
        video,
        likeButton,
        likeCount,
        commentInput,
        commentButton,
        comments,
        shareButton
      );

      list.appendChild(card);

      await loadShortComments(short.id, comments);
    }
  }

  // =================================
  // END SHORTS INTERACTIONS
  // =================================

  // =================================
  // FAIR MUSIC FOLLOW SYSTEM
  // =================================

  async function toggleFollow(targetUserId, button) {
    if (!await requireLogin("fmShortStatus")) return;

    if (targetUserId === currentUser.id) {
      setStatus("fmShortStatus", "Huwezi kujifuata mwenyewe.");
      return;
    }

    const { data: existing, error: checkError } = await supabase
      .from("user_follows")
      .select("*")
      .eq("follower_id", currentUser.id)
      .eq("following_id", targetUserId)
      .maybeSingle();

    if (checkError) {
      setStatus("fmShortStatus", checkError.message);
      return;
    }

    if (existing) {
      const { error } = await supabase
        .from("user_follows")
        .delete()
        .eq("follower_id", currentUser.id)
        .eq("following_id", targetUserId);

      if (error) {
        setStatus("fmShortStatus", error.message);
        return;
      }

      button.textContent = "+ Follow";
    } else {
      const { error } = await supabase
        .from("user_follows")
        .insert({
          follower_id: currentUser.id,
          following_id: targetUserId
        });

      if (error) {
        setStatus("fmShortStatus", error.message);
        return;
      }

      button.textContent = "✓ Following";
    }
  }

  async function loadFollowButton(targetUserId, button) {
    if (!currentUser || targetUserId === currentUser.id) {
      button.style.display = "none";
      return;
    }

    const { data, error } = await supabase
      .from("user_follows")
      .select("*")
      .eq("follower_id", currentUser.id)
      .eq("following_id", targetUserId)
      .maybeSingle();

    if (error) {
      button.textContent = "+ Follow";
      return;
    }

    button.textContent = data ? "✓ Following" : "+ Follow";
  }

  // =================================
  // END FOLLOW SYSTEM
  // =================================


  // =================================
  // FAIR MUSIC SHORTS - FOLLOW INTEGRATION
  // =================================

  async function loadShorts() {
    const list = $("fmShortsList");
    list.innerHTML = "<p>Inapakia Shorts...</p>";

    const { data, error } = await supabase
      .from("short_videos")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      list.textContent = "Imeshindwa kupakia Shorts: " + error.message;
      return;
    }

    list.innerHTML = "";

    if (!data || data.length === 0) {
      list.textContent = "Bado hakuna video za Shorts.";
      return;
    }

    for (const short of data) {
      const card = document.createElement("div");
      card.className = "fm-card";

      const caption = document.createElement("p");
      caption.textContent = short.caption || "FAIR MUSIC SHORTS";

      const video = document.createElement("video");
      video.className = "fm-video";
      video.src = short.video_url;
      video.controls = true;
      video.playsInline = true;
      video.preload = "metadata";

      const followButton = document.createElement("button");
      followButton.type = "button";
      followButton.textContent = "+ Follow";

      followButton.addEventListener("click", async () => {
        await toggleFollow(short.user_id, followButton);
      });

      await loadFollowButton(short.user_id, followButton);

      const likeButton = document.createElement("button");
      likeButton.type = "button";
      likeButton.textContent = "♡ Like";

      const likeCount = document.createElement("span");
      likeCount.textContent = "Inapakia Likes...";

      const commentInput = document.createElement("input");
      commentInput.placeholder = "Andika comment...";

      const commentButton = document.createElement("button");
      commentButton.type = "button";
      commentButton.textContent = "Tuma Comment";

      const comments = document.createElement("div");

      const shareButton = document.createElement("button");
      shareButton.type = "button";
      shareButton.textContent = "Share";

      likeButton.addEventListener("click", () => {
        toggleShortLike(short.id, likeButton, likeCount);
      });

      commentButton.addEventListener("click", () => {
        addShortComment(short.id, commentInput, comments);
      });

      shareButton.addEventListener("click", () => {
        shareShort(short);
      });

      const { count } = await supabase
        .from("short_likes")
        .select("*", { count: "exact", head: true })
        .eq("short_id", short.id);

      likeCount.textContent = (count || 0) + " Likes";

      if (currentUser) {
        const { data: liked } = await supabase
          .from("short_likes")
          .select("id")
          .eq("short_id", short.id)
          .eq("user_id", currentUser.id)
          .maybeSingle();

        if (liked) {
          likeButton.textContent = "♥ Liked";
        }
      }

      card.append(
        caption,
        video,
        followButton,
        likeButton,
        likeCount,
        commentInput,
        commentButton,
        comments,
        shareButton
      );

      list.appendChild(card);

      await loadShortComments(short.id, comments);
    }
  }

  // =================================
  // END SHORTS FOLLOW INTEGRATION
  // =================================

});

// =================================
// END FAIR MUSIC APP
// =================================