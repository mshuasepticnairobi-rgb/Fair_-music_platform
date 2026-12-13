
      comments.textContent = "";

      const commentList = document.createElement("div");
      comments.appendChild(commentList);

      card.append(player, caption, actions, comments);
      actions.append(like, comment, share, follow);

      feed.appendChild(card);
    });
  }

  /* ==========================================
     SHORTS UPLOAD
  ========================================== */

  async function uploadShort(file, caption = "") {
    const db = getClient();
    if (!db || !file) return;

    const user = await getUser();
    if (!user) return notify("Ingia kwanza.");

    const path = `${user.id}/${makeFileName(file)}`;

    const uploaded = await db.storage
      .from(BUCKET.video)
      .upload(path, file);

    if (uploaded.error) {
      return notify(uploaded.error.message);
    }

    const url = db.storage
      .from(BUCKET.video)
      .getPublicUrl(path).data.publicUrl;

    const result = await db.from("short_videos").insert({
      user_id: user.id,
      video_url: url,
      caption
    });

    if (result.error) {
      return notify(result.error.message);
    }

    notify("Video imepakiwa FAIR SHORTS!");

    await loadShorts();
  }

  /* ==========================================
     LIKE SYSTEM
  ========================================== */

  async function likeVideo(videoId) {
    const db = getClient();
    if (!db) return;

    const user = await getUser();
    if (!user) return notify("Ingia kwanza.");

    const existing = await db
      .from("short_likes")
      .select("short_id")
      .eq("short_id", videoId)
      .eq("user_id", user.id)
      .maybeSingle();

    if (existing.error) {
      return notify(existing.error.message);
    }

    if (existing.data) {
      const removed = await db
        .from("short_likes")
        .delete()
        .eq("short_id", videoId)
        .eq("user_id", user.id);

      if (removed.error) return notify(removed.error.message);
      return;
    }

    const result = await db.from("short_likes").insert({
      short_id: videoId,
      user_id: user.id
    });

    if (result.error) {
      return notify(result.error.message);
    }
  }

  /* ==========================================
     COMMENT SYSTEM
  ========================================== */

  async function commentVideo(videoId, card) {
    const db = getClient();
    if (!db) return;

    const user = await getUser();
    if (!user) return notify("Ingia kwanza.");

    const comment = prompt("Andika comment yako:");

    if (!comment || !comment.trim()) return;

    const result = await db.from("short_comments").insert({
      short_id: videoId,
      user_id: user.id,
      comment: comment.trim()
    });

    if (result.error) {
      return notify(result.error.message);
    }

    const comments = await db
      .from("short_comments")
      .select("comment")
      .eq("short_id", videoId)
      .order("created_at", { ascending:true });

    const area = card.querySelector(".fm-comment-list");
    area.innerHTML = "";

    (comments.data || []).forEach(item => {
      const p = document.createElement("p");
      p.textContent = "💬 " + item.comment;
      area.appendChild(p);
    });

    notify("Comment imetumwa!");
  }

  /* ==========================================
     FOLLOW SYSTEM
  ========================================== */

  async function followArtist(artistId) {
    const db = getClient();
    if (!db || !artistId) return;

    const user = await getUser();
    if (!user) return notify("Ingia kwanza.");

    if (artistId === user.id) {
      return notify("Huwezi kujifuata mwenyewe.");
    }

    const existing = await db
      .from("follows")
      .select("follower_id")
      .eq("follower_id", user.id)
      .eq("following_id", artistId)
      .maybeSingle();

    if (existing.error) {
      return notify(existing.error.message);
    }

    if (existing.data) {
      return notify("Tayari unamfuata msanii huyu.");
    }

    const result = await db.from("follows").insert({
      follower_id: user.id,
      following_id: artistId
    });

    if (result.error) {
      return notify(result.error.message);
    }

    notify("Umemfuata msanii!");
  }

  /* ==========================================
     SHARE SYSTEM
  ========================================== */

  async function shareVideo(url) {
    if (!url) return;

    try {
      if (navigator.share) {
        await navigator.share({
          title: "FAIR MUSIC",
          text: "Tazama video hii kwenye FAIR MUSIC",
          url
        });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(url);
        notify("Link imenakiliwa!");
      } else {
        prompt("Nakili link hii:", url);
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        notify("Imeshindikana kushare video.");
      }
    }
  }

  /* ==========================================
     HOME / FOR YOU FEED
  ========================================== */

  async function loadHomeFeed() {
    const db = getClient();
    if (!db) return;

    const feed = $("#fm-home-feed");
    if (!feed) return;

    feed.innerHTML = "<p>Inapakia For You...</p>";

    const { data, error } = await db
      .from("short_videos")
      .select("*")
      .order("created_at", { ascending:false })
      .limit(20);

    if (error) {
      feed.textContent = error.message;
      return;
    }

    feed.innerHTML = "";

    if (!data || !data.length) {
      feed.innerHTML =
        '<div class="fm-empty">Karibu FAIR MUSIC. Video mpya zitaonekana hapa.</div>';
      return;
    }

    data.forEach(video => {
      const card = document.createElement("div");
      card.className = "fm-card";

      const player = document.createElement("video");
      player.src = video.video_url;
      player.controls = true;
      player.playsInline = true;
      player.preload = "metadata";

      const caption = document.createElement("p");
      caption.textContent = video.caption || "";

      const open = document.createElement("button");
      open.textContent = "Tazama kwenye Shorts";

      open.onclick = () => navigate("shorts");

      card.append(player, caption, open);
      feed.appendChild(card);
    });
  }

  /* ==========================================
     CAMERA SYSTEM
  ========================================== */

  async function stopCamera() {
    if (state.stream) {
      state.stream.getTracks().forEach(track => track.stop());
      state.stream = null;
    }
  }

  async function openCamera() {
    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        return notify("Camera inahitaji browser yenye HTTPS.");
      }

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
      preview.style.filter = state.currentFilter;

      await preview.play();

    } catch (error) {
      notify("Camera haijafunguka: " + error.message);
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
    if (!state.stream) {
      return notify("Fungua camera kwanza.");
    }

    const track = state.stream.getVideoTracks()[0];

    if (!track || !track.getCapabilities) {
      return notify("Flash haipatikani.");
    }

    const capabilities = track.getCapabilities();

    if (!capabilities.torch) {
      return notify("Simu hii haikubali flash kupitia browser.");
    }

    try {
      const settings = track.getSettings();

      await track.applyConstraints({
        advanced: [{
          torch: !settings.torch
        }]
      });
    } catch (error) {
      notify("Flash imeshindikana: " + error.message);
    }
  }

  /* ==========================================
     PHOTO CAPTURE
  ========================================== */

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

    image.src = canvas.toDataURL("image/jpeg", 0.92);
    image.style.width = "100%";

    const download = document.createElement("a");

    download.href = image.src;
    download.download = `fair-music-photo-${Date.now()}.jpg`;
    download.textContent = "Download Photo";

    const result = $("#fm-camera-result");
    result.replaceChildren(image, download);
  }

  /* ==========================================
     VIDEO RECORDING
  ========================================== */

  async function startRecording() {
    if (!state.stream) {
      return notify("Fungua camera kwanza.");
    }

    if (state.recording) return;

    if (!window.MediaRecorder) {
      return notify("Simu hii haikubali video recording kwenye browser.");
    }

    try {
      const types = [
        "video/webm;codecs=vp9,opus",
        "video/webm;codecs=vp8,opus",
        "video/webm"
      ];

      const mimeType = types.find(type =>
        MediaRecorder.isTypeSupported(type)
      );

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

        const extension = blob.type.includes("mp4")
          ? "mp4"
          : "webm";

        const file = new File(
          [blob],
          `fair-music-${Date.now()}.${extension}`,
          { type: blob.type }
        );

        const url = URL.createObjectURL(blob);

        const preview = document.createElement("video");
        preview.src = url;
        preview.controls = true;
        preview.playsInline = true;

        const upload = document.createElement("button");
        upload.textContent = "Upload to FAIR SHORTS";

        upload.onclick = async () => {
          const caption = $("#fm-video-caption").value.trim();
          await uploadShort(file, caption);
        };

        $("#fm-camera-result").replaceChildren(
          preview,
          upload
        );

        state.recording = false;
      };

      state.recorder.start();
      state.recording = true;

      const duration = Number(
        $("#fm-record-duration").value
      );

      state.recordingTimer = setTimeout(() => {
        stopRecording();
      }, duration * 1000);

    } catch (error) {
      state.recording = false;
      notify("Recording imeshindikana: " + error.message);
    }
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
      const caption = $("#fm-video-caption").value.trim();
      await uploadShort(file, caption);
      return;
    }

    if (file.type.startsWith("image/")) {
      const image = document.createElement("img");

      image.src = URL.createObjectURL(file);
      image.style.width = "100%";

      const result = $("#fm-camera-result");
      result.replaceChildren(image);

      return;
    }

    notify("Chagua picha au video.");
  }

  /* ==========================================
     EVENT LISTENERS
  ========================================== */

  createInterface();

  document.querySelectorAll(
    "#fairMusicApp [data-page]"
  ).forEach(button => {
    button.addEventListener("click", () => {
      navigate(button.dataset.page);
    });
  });

  $("#fm-upload-song").addEventListener(
    "click", uploadSong
  );

  $("#fm-start-camera").addEventListener(
    "click", openCamera
  );

  $("#fm-camera-switch").addEventListener(
    "click", switchCamera
  );

  $("#fm-camera-flash").addEventListener(
    "click", toggleFlash
  );

  $("#fm-camera-filter").addEventListener(
    "change", event => {
      applyFilter(event.target.value);
    }
  );

  $("#fm-take-photo").addEventListener(
    "click", takePhoto
  );

  const recordButton = $("#fm-start-record");

  recordButton.addEventListener(
    "pointerdown",
    event => {
      event.preventDefault();
      startRecording();
    }
  );

  recordButton.addEventListener(
    "pointerup",
    stopRecording
  );

  recordButton.addEventListener(
    "pointercancel",
    stopRecording
  );

  recordButton.addEventListener(
    "contextmenu",
    event => event.preventDefault()
  );

  $("#fm-stop-record").addEventListener(
    "click", stopRecording
  );

  $("#fm-gallery").addEventListener(
    "change",
    event => galleryUpload(event.target.files[0])
  );

  await loadSongs();
  await loadHomeFeed();

  log("FAIR MUSIC imeanzishwa.");

});
