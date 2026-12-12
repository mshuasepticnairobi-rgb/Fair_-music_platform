document.addEventListener("DOMContentLoaded", async function () {
  if (window.__FAIR_MUSIC_APP_STARTED) return;

  const main = document.querySelector("main");
  if (!main) return;

  window.__FAIR_MUSIC_APP_STARTED = true;

  const SITE_URL =
    "https://mshuasepticnairobi-rgb.github.io/Fair_-music_platform/";

  const $ = id => document.getElementById(id);

  // ==============================
  // FAIR MUSIC DESIGN
  // ==============================

  const style = document.createElement("style");

  style.textContent = `
    .fair-section {
      background:#101010;
      color:#fff;
      border:1px solid #292929;
      border-radius:16px;
      padding:16px;
      margin:18px 0;
    }

    .fair-section h2,
    .fair-section h3 {
      color:#d8b34a;
    }

    .fair-section input,
    .fair-section textarea {
      display:block;
      width:100%;
      box-sizing:border-box;
      padding:12px;
      margin:10px 0;
      border:1px solid #444;
      border-radius:9px;
      background:#202020;
      color:white;
    }

    .fair-section button {
      background:#d8b34a;
      color:#111;
      border:0;
      border-radius:9px;
      padding:11px 15px;
      margin:5px 4px 5px 0;
      font-weight:bold;
      cursor:pointer;
    }

    .fair-section button:disabled {
      opacity:.5;
      cursor:not-allowed;
    }

    .fair-song-card {
      background:#1b1b1b;
      border-radius:12px;
      padding:13px;
      margin:12px 0;
    }

    .fair-song-card audio {
      width:100%;
    }

    .fair-shorts-feed {
      display:flex;
      flex-direction:column;
      gap:22px;
    }

    .fair-short-card {
      background:#080808;
      color:white;
      border:1px solid #292929;
      border-radius:15px;
      overflow:hidden;
      margin:12px 0;
    }

    .fair-short-stage {
      position:relative;
      width:100%;
      max-width:470px;
      height:min(78vh,720px);
      min-height:430px;
      margin:auto;
      background:#000;
      overflow:hidden;
    }

    .fair-short-video {
      width:100%;
      height:100%;
      object-fit:contain;
      background:#000;
    }

    .fair-short-topbar {
      position:absolute;
      top:10px;
      left:9px;
      right:9px;
      z-index:5;
      display:flex;
      align-items:center;
      gap:4px;
      padding:8px;
      border:1px solid rgba(255,255,255,.25);
      border-radius:18px;
      background:rgba(20,20,20,.65);
      backdrop-filter:blur(14px);
    }

    .fair-short-topbar button {
      background:transparent;
      color:white;
      border:0;
      padding:8px 5px;
      margin:0;
      flex:1;
      font-size:12px;
      white-space:nowrap;
    }

    .fair-short-topbar button.active {
      color:#e4c15b;
      border-bottom:2px solid #e4c15b;
    }

    .fair-short-caption {
      position:absolute;
      left:12px;
      right:85px;
      bottom:15px;
      z-index:2;
      color:white;
      font-weight:bold;
      text-shadow:0 2px 5px #000;
      overflow-wrap:anywhere;
    }

    .fair-short-follow {
      background:rgba(216,179,74,.95)!important;
      color:#111!important;
      padding:5px 10px!important;
      font-size:12px;
      margin-left:7px!important;
    }

    .fair-short-actions {
      position:absolute;
      right:9px;
      bottom:65px;
      z-index:4;
      display:flex;
      flex-direction:column;
      align-items:center;
      gap:8px;
    }

    .fair-short-actions button {
      width:48px;
      height:46px;
      border-radius:50%;
      padding:5px;
      margin:0;
      background:rgba(35,35,35,.85);
      color:white;
      border:1px solid #777;
      font-size:19px;
    }

    .fair-short-actions span {
      color:white;
      font-size:11px;
      text-shadow:0 1px 4px black;
    }

    .fair-short-comments {
      display:none;
      position:absolute;
      z-index:8;
      left:0;
      right:0;
      bottom:0;
      max-height:68%;
      overflow-y:auto;
      background:rgba(15,15,15,.97);
      border-radius:20px 20px 0 0;
      padding:15px;
      box-sizing:border-box;
      border-top:1px solid #555;
    }

    .fair-short-comments h3 {
      color:#d8b34a;
    }

    .fair-comments-close {
      float:right;
      background:#333!important;
      color:white!important;
    }

    .fair-comment-list {
      max-height:180px;
      overflow-y:auto;
    }

    .fair-comment-list p {
      border-bottom:1px solid #333;
      padding:9px 0;
      overflow-wrap:anywhere;
    }

    .fair-status {
      color:#d8b34a;
      font-size:13px;
    }

    .fair-empty {
      text-align:center;
      padding:25px;
      color:#ccc;
    }

    @media(max-width:600px) {
      .fair-short-stage {
        height:75vh;
        min-height:430px;
      }
    }
  `;

  document.head.appendChild(style);

  // ==============================
  // ACCOUNT SECTION
  // ==============================

  const authSection = document.createElement("section");
  authSection.className = "fair-section";

  authSection.innerHTML = `
    <h2>👤 FAIR MUSIC ACCOUNT</h2>

    <input id="fullName" placeholder="Full name">

    <input
      id="authEmail"
      type="email"
      placeholder="Email address"
    >

    <input
      id="authPassword"
      type="password"
      placeholder="Password"
    >

    <button id="signUpBtn">Create Account</button>
    <button id="loginBtn">Login</button>
    <button id="forgotBtn">Forgot Password?</button>
    <button id="logoutBtn">Logout</button>

    <div id="resetSection" style="display:none">
      <h3>Reset Password</h3>
      <input
        id="newPassword"
        type="password"
        placeholder="New password"
      >
      <button id="updatePasswordBtn">Save New Password</button>
    </div>

    <p id="authStatus">Create an account or login.</p>
  `;

  main.appendChild(authSection);

  // ==============================
  // AUDIO SECTION
  // ==============================

  const audioSection = document.createElement("section");
  audioSection.className = "fair-section";

  audioSection.innerHTML = `
    <h2>🎵 FAIR MUSIC PLAYER</h2>

    <p>Upload and share your music with the world.</p>

    <input
      type="file"
      id="musicUpload"
      accept="audio/*"
    >

    <input
      id="songTitle"
      placeholder="Song title"
    >

    <input
      id="songGenre"
      placeholder="Music genre"
    >

    <button id="uploadSong">Upload Song</button>

    <p id="musicStatus" class="fair-status">
      Connecting...
    </p>

    <h3>🎧 Available Songs</h3>

    <div id="songList"></div>
  `;

  main.appendChild(audioSection);

  // ==============================
  // SHORTS SECTION
  // ==============================

  const shortsSection = document.createElement("section");
  shortsSection.className = "fair-section";

  shortsSection.innerHTML = `
    <h2>🎬 FAIR MUSIC SHORTS</h2>

    <p>Share your funny moments, music and videos.</p>

    <input
      id="shortsCaption"
      placeholder="Write a video caption"
    >

    <input
      type="file"
      id="shortsFile"
      accept="video/*"
    >

    <button id="shortsUpload">Upload Short Video</button>

    <p id="shortsStatus" class="fair-status">
      Ready for video uploads.
    </p>

    <div id="shortsList" class="fair-shorts-feed"></div>
  `;

  main.appendChild(shortsSection);

  // ==============================
  // ELEMENTS
  // ==============================

  const upload = $("musicUpload");
  const title = $("songTitle");
  const genre = $("songGenre");
  const uploadBtn = $("uploadSong");
  const status = $("musicStatus");
  const songList = $("songList");

  const fullName = $("fullName");
  const authEmail = $("authEmail");
  const authPassword = $("authPassword");
  const authStatus = $("authStatus");
  const resetSection = $("resetSection");
  const newPassword = $("newPassword");

  const shortsCaption = $("shortsCaption");
  const shortsFile = $("shortsFile");
  const shortsUpload = $("shortsUpload");
  const shortsStatus = $("shortsStatus");
  const shortsList = $("shortsList");

  let supabase = null;
  let currentUser = null;
  let allShortVideos = [];
  let followedUsers = new Set();
  let activeShortTab = "for-you";
  let shortSearchText = "";

  try {
    // ==============================
    // SUPABASE CONNECTION
    // ==============================

    for (let i = 0; i < 40; i++) {
      if (window.fairSupabase) {
        supabase = window.fairSupabase;
        break;
      }

      await new Promise(resolve => setTimeout(resolve, 250));
    }

    if (!supabase) {
      throw new Error(
        "Supabase connection not found. Check index.html."
      );
    }

    status.textContent = "FAIR MUSIC connected.";

    // ==============================
    // USER AND FOLLOWING
    // ==============================

    async function loadFollowedUsers() {
      followedUsers = new Set();

      if (!currentUser) return;

      const { data, error } = await supabase
        .from("user_follows")
        .select("following_id")
        .eq("follower_id", currentUser.id);

      if (error) {
        console.error("Following load error:", error);
        return;
      }

      (data || []).forEach(row => {
        followedUsers.add(row.following_id);
      });
    }

    async function refreshUser() {
      const { data, error } = await supabase.auth.getUser();

      if (error) throw error;

      currentUser = data.user || null;

      await loadFollowedUsers();
    }

    // ==============================
    // AUTH STATE CHANGES
    // ==============================

    supabase.auth.onAuthStateChange((event, session) => {
      currentUser = session?.user || null;

      if (event === "PASSWORD_RECOVERY") {
        resetSection.style.display = "block";
        authStatus.textContent =
          "Enter your new password below.";
      }

      if (event === "SIGNED_IN" && session) {
        authStatus.textContent =
          "Welcome to FAIR MUSIC: " + session.user.email;

        setTimeout(async () => {
          await loadFollowedUsers();
          renderShortVideos();
        }, 0);
      }

      if (event === "SIGNED_OUT") {
        followedUsers.clear();

        authStatus.textContent =
          "You have logged out successfully.";

        renderShortVideos();
      }
    });

    // ==============================
    // SIGN UP
    // ==============================

    $("signUpBtn").addEventListener("click", async () => {
      try {
        const name = fullName.value.trim();
        const email = authEmail.value.trim();
        const password = authPassword.value;

        if (!name || !email || !password) {
          authStatus.textContent =
            "Please fill in all fields.";
          return;
        }

        if (password.length < 6) {
          authStatus.textContent =
            "Password must have at least 6 characters.";
          return;
        }

        $("signUpBtn").disabled = true;
        authStatus.textContent = "Creating your account...";

        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: name },
            emailRedirectTo: SITE_URL
          }
        });

        if (error) throw error;

        authStatus.textContent = data.session
          ? "Account created successfully! Welcome to FAIR MUSIC."
          : "Account created. Please check your email to confirm your account.";

      } catch (error) {
        authStatus.textContent =
          "Sign up error: " + error.message;
      } finally {
        $("signUpBtn").disabled = false;
      }
    });

    // ==============================
    // LOGIN
    // ==============================

    $("loginBtn").addEventListener("click", async () => {
      try {
        const email = authEmail.value.trim();
        const password = authPassword.value;

        if (!email || !password) {
          authStatus.textContent =
            "Enter your email and password.";
          return;
        }

        $("loginBtn").disabled = true;
        authStatus.textContent = "Logging in...";

        const { data, error } =
          await supabase.auth.signInWithPassword({
            email,
            password
          });

        if (error) throw error;

        currentUser = data.user;

        await loadFollowedUsers();

        authStatus.textContent =
          "Welcome back, " + data.user.email + "!";

        renderShortVideos();

      } catch (error) {
        authStatus.textContent =
          "Login error: " + error.message;
      } finally {
        $("loginBtn").disabled = false;
      }
    });

    // ==============================
    // FORGOT PASSWORD
    // ==============================

    $("forgotBtn").addEventListener("click", async () => {
      try {
        const email = authEmail.value.trim();

        if (!email) {
          authStatus.textContent =
            "Enter your email address first.";
          return;
        }

        $("forgotBtn").disabled = true;

        const { error } =
          await supabase.auth.resetPasswordForEmail(email, {
            redirectTo: SITE_URL
          });

        if (error) throw error;

        authStatus.textContent =
          "Recovery email sent. Check your inbox.";

      } catch (error) {
        authStatus.textContent =
          "Recovery error: " + error.message;
      } finally {
        $("forgotBtn").disabled = false;
      }
    });

    // ==============================
    // UPDATE PASSWORD
    // ==============================

    $("updatePasswordBtn").addEventListener("click", async () => {
      try {
        const password = newPassword.value;

        if (password.length < 6) {
          authStatus.textContent =
            "New password must have at least 6 characters.";
          return;
        }

        $("updatePasswordBtn").disabled = true;

        const { error } =
          await supabase.auth.updateUser({ password });

        if (error) throw error;

        authStatus.textContent =
          "Password updated successfully!";

        resetSection.style.display = "none";
        newPassword.value = "";
        authPassword.value = "";

        await supabase.auth.signOut();

      } catch (error) {
        authStatus.textContent =
          "Password update error: " + error.message;
      } finally {
        $("updatePasswordBtn").disabled = false;
      }
    });

    // ==============================
    // LOGOUT
    // ==============================

    $("logoutBtn").addEventListener("click", async () => {
      try {
        const { error } = await supabase.auth.signOut();

        if (error) throw error;

        currentUser = null;
        followedUsers.clear();

        authStatus.textContent =
          "You have logged out successfully.";

        renderShortVideos();

      } catch (error) {
        authStatus.textContent =
          "Logout error: " + error.message;
      }
    });

    // ==============================
    // RESTORE EXISTING SESSION
    // ==============================

    const { data: sessionData, error: sessionError } =
      await supabase.auth.getSession();

    if (sessionError) throw sessionError;

    currentUser = sessionData.session?.user || null;

    await loadFollowedUsers();

    // ==============================
    // AUDIO: LOAD SONGS
    // ==============================

    async function loadSongs() {
      songList.textContent = "Loading songs...";

      const { data, error } = await supabase
        .from("songs")
        .select("id,title,genre,audio_url,plays")
        .order("created_at", { ascending: false });

      if (error) {
        songList.textContent = error.message;
        return;
      }

      songList.innerHTML = "";

      if (!data || data.length === 0) {
        songList.textContent = "No songs uploaded yet.";
        return;
      }

      data.forEach(song => {
        const card = document.createElement("div");
        card.className = "fair-song-card";

        const heading = document.createElement("h3");
        heading.textContent = song.title || "Untitled Song";

        const category = document.createElement("p");
        category.textContent = song.genre || "Music";

        const audio = document.createElement("audio");
        audio.controls = true;
        audio.preload = "none";
        audio.src = song.audio_url;

        const download = document.createElement("a");
        download.href = song.audio_url;
        download.download = (song.title || "FAIR-MUSIC") + ".mp3";
        download.textContent = "⬇️ Download Song";
        download.style.display = "block";
        download.style.marginTop = "10px";
        download.style.color = "#d8b34a";

        card.append(
          heading,
          category,
          audio,
          download
        );

        songList.appendChild(card);
      });
    }

    // ==============================
    // AUDIO: UPLOAD SONG
    // ==============================

    uploadBtn.addEventListener("click", async () => {
      try {
        await refreshUser();

        if (!currentUser) {
          throw new Error("Please login before uploading.");
        }

        const file = upload.files[0];
        const songName = title.value.trim();

        if (!file || !songName) {
          throw new Error(
            "Choose a song and enter its title."
          );
        }

        if (!file.type.startsWith("audio/")) {
          throw new Error(
            "Please select an audio file."
          );
        }

        uploadBtn.disabled = true;
        status.textContent = "Uploading your song...";

        const safeName = file.name.replace(
          /[^a-zA-Z0-9._-]/g,
          "_"
        );

        const filePath =
          currentUser.id + "/" + Date.now() + "-" + safeName;

        const { error: storageError } = await supabase.storage
          .from("Fair_Music_audio")
          .upload(filePath, file, {
            contentType: file.type,
            upsert: false
          });

        if (storageError) throw storageError;

        const { data: urlData } = supabase.storage
          .from("Fair_Music_audio")
          .getPublicUrl(filePath);

        const { error: databaseError } =
          await supabase.from("songs").insert({
            artist_id: currentUser.id,
            title: songName,
            genre: genre.value.trim(),
            audio_url: urlData.publicUrl,
            plays: 0
          });

        if (databaseError) throw databaseError;

        status.textContent =
          "Song uploaded successfully!";

        upload.value = "";
        title.value = "";
        genre.value = "";

        await loadSongs();

      } catch (error) {
        status.textContent =
          "Upload error: " + error.message;
      } finally {
        uploadBtn.disabled = false;
      }
    });

    // ==============================
    // SHORTS: SEARCH AND TABS
    // ==============================

    const shortsToolbar = document.createElement("div");
    shortsToolbar.style.cssText = "margin:12px 0";

    shortsToolbar.innerHTML = `
      <div style="display:flex;gap:6px;align-items:center">
        <button type="button" id="shortForYou">
          For You
        </button>

        <button type="button" id="shortFollowing">
          Following
        </button>

        <button type="button" id="shortSearchToggle">
          🔍 Search
        </button>
      </div>

      <input
        id="shortSearchInput"
        placeholder="Search Shorts captions..."
        style="display:none"
      >
    `;

    shortsSection.insertBefore(shortsToolbar, shortsList);

    const forYouButton = $("shortForYou");
    const followingButton = $("shortFollowing");
    const searchToggle = $("shortSearchToggle");
    const searchInput = $("shortSearchInput");

    function updateTabStyle() {
      forYouButton.classList.toggle(
        "active",
        activeShortTab === "for-you"
      );

      followingButton.classList.toggle(
        "active",
        activeShortTab === "following"
      );

      searchToggle.classList.toggle(
        "active",
        activeShortTab === "search"
      );
    }

    forYouButton.addEventListener("click", () => {
      activeShortTab = "for-you";
      searchInput.style.display = "none";
      shortSearchText = "";
      searchInput.value = "";
      updateTabStyle();
      renderShortVideos();
    });

    followingButton.addEventListener("click", async () => {
      await refreshUser();

      activeShortTab = "following";
      searchInput.style.display = "none";
      shortSearchText = "";
      searchInput.value = "";

      updateTabStyle();
      renderShortVideos();
    });

    searchToggle.addEventListener("click", () => {
      activeShortTab = "search";
      searchInput.style.display = "block";
      searchInput.focus();

      updateTabStyle();
      renderShortVideos();
    });

    searchInput.addEventListener("input", () => {
      shortSearchText =
        searchInput.value.trim().toLowerCase();

      renderShortVideos();
    });

    // ==============================
    // SHORTS: LOAD LIKES
    // ==============================

    async function loadLikes(shortId, countElement, button) {
      const { data, error } = await supabase
        .from("short_likes")
        .select("user_id")
        .eq("short_id", shortId);

      if (error) {
        countElement.textContent = "Likes unavailable";
        return;
      }

      const liked = currentUser && (data || []).some(
        item => item.user_id === currentUser.id
      );

      countElement.textContent =
        (data || []).length + " Likes";

      button.textContent = liked ? "❤️" : "🤍";

      button.dataset.liked =
        liked ? "true" : "false";
    }

    // ==============================
    // SHORTS: LOAD COMMENTS
    // ==============================

    async function loadComments(
      shortId,
      list,
      heading
    ) {
      list.textContent = "Loading comments...";

      const { data, error } = await supabase
        .from("short_comments")
        .select("id,comment,created_at")
        .eq("short_id", shortId)
        .order("created_at", { ascending: true });

      if (error) {
        list.textContent = error.message;
        return;
      }

      list.innerHTML = "";

      heading.textContent =
        "💬 Comments (" + (data || []).length + ")";

      if (!data || !data.length) {
        list.textContent = "No comments yet.";
        return;
      }

      data.forEach(item => {
        const p = document.createElement("p");
        p.textContent = "💬 " + item.comment;
        list.appendChild(p);
      });
    }

    // ==============================
    // SHORTS: LOAD SAVES
    // Direct table query; no RPC required
    // ==============================

    async function loadSaves(
      shortId,
      button,
      countElement
    ) {
      try {
        const { data, error } = await supabase
          .from("short_saves")
          .select("user_id")
          .eq("short_id", shortId);

        if (error) throw error;

        countElement.textContent =
          (data || []).length + " Saves";

        const saved = currentUser && (data || []).some(
          item => item.user_id === currentUser.id
        );

        button.dataset.saved =
          saved ? "true" : "false";

        button.textContent = saved ? "🔖" : "＋";

      } catch (error) {
        countElement.textContent = "Saves unavailable";
        console.error("Save error:", error);
      }
    }

    // ==============================
    // SHORTS: FOLLOW CREATOR
    // ==============================

    async function toggleFollow(
      creatorId,
      button,
      message
    ) {
      try {
        await refreshUser();

        if (!currentUser) {
          throw new Error(
            "Please login to follow creators."
          );
        }

        if (creatorId === currentUser.id) return;

        button.disabled = true;

        if (followedUsers.has(creatorId)) {
          const { error } = await supabase
            .from("user_follows")
            .delete()
            .eq("follower_id", currentUser.id)
            .eq("following_id", creatorId);

          if (error) throw error;

          followedUsers.delete(creatorId);

          button.textContent = "＋ Follow";
          message.textContent =
            "You unfollowed this creator.";

        } else {
          const { error } = await supabase
            .from("user_follows")
            .insert({
              follower_id: currentUser.id,
              following_id: creatorId
            });

          if (error) throw error;

          followedUsers.add(creatorId);

          button.textContent = "✓ Following";
          message.textContent =
            "You are now following this creator.";
        }

      } catch (error) {
        message.textContent =
          "Follow error: " + error.message;
      } finally {
        button.disabled = false;
      }
    }

    // ==============================
    // SHORTS: FILTER VIDEOS
    // ==============================

    function getVisibleShorts() {
      let videos = [...allShortVideos];

      if (activeShortTab === "following") {
        if (!currentUser) return [];

        videos = videos.filter(video =>
          followedUsers.has(video.user_id)
        );
      }

      if (
        activeShortTab === "search" &&
        shortSearchText
      ) {
        videos = videos.filter(video =>
          (video.caption || "")
            .toLowerCase()
            .includes(shortSearchText)
        );
      }

      return videos;
    }

    // ==============================
    // SHORTS: DISPLAY VIDEOS
    // ==============================

    function renderShortVideos() {
      shortsList.innerHTML = "";

      updateTabStyle();

      const videos = getVisibleShorts();

      if (
        activeShortTab === "following" &&
        !currentUser
      ) {
        shortsList.textContent =
          "Please login to see videos from creators you follow.";
        return;
      }

      if (!videos.length) {
        const empty = document.createElement("p");
        empty.className = "fair-empty";

        empty.textContent =
          activeShortTab === "following"
            ? "No videos from followed creators yet. Follow creators from For You."
            : activeShortTab === "search"
              ? "No Shorts found. Try another search."
              : "No Shorts videos yet. Upload the first video!";

        shortsList.appendChild(empty);
        return;
      }

      videos.forEach(video => {
        createShortCard(video);
      });
    }

    // ==============================
    // SHORTS: CREATE VIDEO CARD
    // ==============================

    function createShortCard(video) {
      const card = document.createElement("article");
      card.className = "fair-short-card";

      const stage = document.createElement("div");
      stage.className = "fair-short-stage";

      const player = document.createElement("video");
      player.className = "fair-short-video";
      player.src = video.video_url;
      player.controls = true;
      player.playsInline = true;
      player.preload = "metadata";

      // TOP TOOLBAR

      const toolbar = document.createElement("div");
      toolbar.className = "fair-short-topbar";

      const searchGlass = document.createElement("button");
      searchGlass.className = "fair-search-icon";
      searchGlass.textContent = "🔍";
      searchGlass.title = "Search Shorts";

      searchGlass.addEventListener("click", () => {
        activeShortTab = "search";
        searchInput.style.display = "block";
        searchInput.focus();

        updateTabStyle();
        renderShortVideos();
      });

      const topFollowing = document.createElement("button");
      topFollowing.textContent = "Following";

      topFollowing.addEventListener("click", async () => {
        await refreshUser();

        activeShortTab = "following";
        searchInput.style.display = "none";

        updateTabStyle();
        renderShortVideos();
      });

      const topForYou = document.createElement("button");
      topForYou.textContent = "For You";

      topForYou.addEventListener("click", () => {
        activeShortTab = "for-you";
        searchInput.style.display = "none";

        updateTabStyle();
        renderShortVideos();
      });

      toolbar.append(
        searchGlass,
        topFollowing,
        topForYou
      );

      // CAPTION AND FOLLOW

      const followMessage = document.createElement("p");
      followMessage.className = "fair-status";

      const caption = document.createElement("div");
      caption.className = "fair-short-caption";

      caption.textContent =
        "🎬 " + (video.caption || "FAIR MUSIC SHORT");

      const followButton = document.createElement("button");
      followButton.className = "fair-short-follow";

      followButton.textContent =
        followedUsers.has(video.user_id)
          ? "✓ Following"
          : "＋ Follow";

      if (
        currentUser &&
        currentUser.id === video.user_id
      ) {
        followButton.style.display = "none";
      }

      followButton.addEventListener("click", () => {
        toggleFollow(
          video.user_id,
          followButton,
          followMessage
        );
      });

      caption.appendChild(followButton);

      // VIDEO ACTION BUTTONS

      const actions = document.createElement("div");
      actions.className = "fair-short-actions";

      const likeButton = document.createElement("button");
      likeButton.textContent = "🤍";

      const likesCount = document.createElement("span");
      likesCount.textContent = "Loading...";

      const commentOpenButton =
        document.createElement("button");

      commentOpenButton.textContent = "💬";

      const commentsCount = document.createElement("span");
      commentsCount.textContent = "Comments";

      const shareButton = document.createElement("button");
      shareButton.textContent = "↗";

      const shareLabel = document.createElement("span");
      shareLabel.textContent = "Share";

      const saveButton = document.createElement("button");
      saveButton.textContent = "＋";

      const savesCount = document.createElement("span");
      savesCount.textContent = "Loading...";

      actions.append(
        likeButton,
        likesCount,
        commentOpenButton,
        commentsCount,
        shareButton,
        shareLabel,
        saveButton,
        savesCount
      );

      // COMMENTS PANEL

      const commentsArea = document.createElement("div");
      commentsArea.className = "fair-short-comments";

      const closeComments = document.createElement("button");
      closeComments.className = "fair-comments-close";
      closeComments.textContent = "✕ Close";

      const commentsTitle = document.createElement("h3");
      commentsTitle.textContent = "💬 Comments";

      const commentsList = document.createElement("div");
      commentsList.className = "fair-comment-list";

      const commentInput = document.createElement("textarea");
      commentInput.placeholder = "Write your comment...";
      commentInput.maxLength = 1000;

      const commentButton = document.createElement("button");
      commentButton.textContent = "Send Comment";

      const commentStatus = document.createElement("p");
      commentStatus.className = "fair-status";

      commentsArea.append(
        closeComments,
        commentsTitle,
        commentsList,
        commentInput,
        commentButton,
        commentStatus
      );

      commentOpenButton.addEventListener("click", () => {
        commentsArea.style.display = "block";

        loadComments(
          video.id,
          commentsList,
          commentsTitle
        );
      });

      closeComments.addEventListener("click", () => {
        commentsArea.style.display = "none";
      });

      // SEND COMMENT

      commentButton.addEventListener("click", async () => {
        try {
          const comment = commentInput.value.trim();

          if (!comment) {
            throw new Error(
              "Please write a comment first."
            );
          }

          await refreshUser();

          if (!currentUser) {
            throw new Error(
              "Please login to leave a comment."
            );
          }

          commentButton.disabled = true;
          commentStatus.textContent = "Sending comment...";

          const { error } = await supabase
            .from("short_comments")
            .insert({
              short_id: video.id,
              user_id: currentUser.id,
              comment
            });

          if (error) throw error;

          commentInput.value = "";

          commentStatus.textContent =
            "Comment sent successfully!";

          await loadComments(
            video.id,
            commentsList,
            commentsTitle
          );

        } catch (error) {
          commentStatus.textContent =
            "Comment error: " + error.message;
        } finally {
          commentButton.disabled = false;
        }
      });

      // STATUS MESSAGES

      const likeStatus = document.createElement("p");
      likeStatus.className = "fair-status";

      const shareStatus = document.createElement("p");
      shareStatus.className = "fair-status";

      const saveStatus = document.createElement("p");
      saveStatus.className = "fair-status";

      // LIKE VIDEO

      likeButton.addEventListener("click", async () => {
        try {
          await refreshUser();

          if (!currentUser) {
            throw new Error(
              "Please login to like this video."
            );
          }

          likeButton.disabled = true;

          const isLiked =
            likeButton.dataset.liked === "true";

          if (isLiked) {
            const { error } = await supabase
              .from("short_likes")
              .delete()
              .eq("short_id", video.id)
              .eq("user_id", currentUser.id);

            if (error) throw error;

            likeStatus.textContent = "Like removed.";

          } else {
            const { error } = await supabase
              .from("short_likes")
              .insert({
                short_id: video.id,
                user_id: currentUser.id
              });

            if (error) throw error;

            likeStatus.textContent =
              "You liked this video! ❤️";
          }

          await loadLikes(
            video.id,
            likesCount,
            likeButton
          );

        } catch (error) {
          likeStatus.textContent =
            "Like error: " + error.message;
        } finally {
          likeButton.disabled = false;
        }
      });

      // SHARE VIDEO

      shareButton.addEventListener("click", async () => {
        try {
          const shareText =
            (video.caption || "Watch this FAIR MUSIC Short!") +
            "\n\nWatch on FAIR MUSIC: " + SITE_URL +
            "\n\nVideo: " + video.video_url;

          if (navigator.share) {
            await navigator.share({
              title: "FAIR MUSIC SHORTS",
              text: shareText,
              url: SITE_URL
            });

            shareStatus.textContent =
              "Share menu opened.";

          } else if (navigator.clipboard?.writeText) {
            await navigator.clipboard.writeText(shareText);

            shareStatus.textContent =
              "Share link copied.";

          } else {
            window.prompt(
              "Copy this FAIR MUSIC share link:",
              shareText
            );
          }

          if (currentUser) {
            const { error } = await supabase
              .from("short_shares")
              .insert({
                short_id: video.id,
                user_id: currentUser.id
              });

            if (error) {
              console.warn(
                "Share record error:",
                error.message
              );
            }
          }

        } catch (error) {
          shareStatus.textContent =
            error.name === "AbortError"
              ? "Sharing cancelled."
              : "Share error: " + error.message;
        }
      });

      // SAVE VIDEO

      saveButton.addEventListener("click", async () => {
        try {
          await refreshUser();

          if (!currentUser) {
            throw new Error(
              "Please login to save this video."
            );
          }

          saveButton.disabled = true;

          const alreadySaved =
            saveButton.dataset.saved === "true";

          if (alreadySaved) {
            const { error } = await supabase
              .from("short_saves")
              .delete()
              .eq("short_id", video.id)
              .eq("user_id", currentUser.id);

            if (error) throw error;

            saveStatus.textContent =
              "Video removed from Saved.";

          } else {
            const { error } = await supabase
              .from("short_saves")
              .insert({
                short_id: video.id,
                user_id: currentUser.id
              });

            if (error) throw error;

            saveStatus.textContent =
              "Video saved successfully!";
          }

          await loadSaves(
            video.id,
            saveButton,
            savesCount
          );

        } catch (error) {
          saveStatus.textContent =
            "Save error: " + error.message;
        } finally {
          saveButton.disabled = false;
        }
      });

      // PUT EVERYTHING INTO THE SHORT CARD

      stage.append(
        player,
        toolbar,
        caption,
        actions,
        commentsArea
      );

      card.append(
        stage,
        followMessage,
        likeStatus,
        shareStatus,
        saveStatus
      );

      shortsList.appendChild(card);

      // LOAD COUNTS AND COMMENTS

      loadLikes(video.id, likesCount, likeButton);

      loadComments(
        video.id,
        commentsList,
        commentsTitle
      );

      loadSaves(
        video.id,
        saveButton,
        savesCount
      );
    }

    // ==============================
    // SHORTS: LOAD VIDEOS
    // ==============================

    async function loadShortVideos() {
      shortsList.innerHTML = "";

      shortsStatus.textContent =
        "Loading FAIR MUSIC Shorts...";

      const { data, error } = await supabase
        .from("short_videos")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        shortsStatus.textContent = error.message;
        return;
      }

      allShortVideos = data || [];

      shortsStatus.textContent =
        "Enjoy FAIR MUSIC Shorts!";

      renderShortVideos();
    }

    // ==============================
    // SHORTS: UPLOAD VIDEO
    // ==============================

    shortsUpload.addEventListener("click", async () => {
      try {
        await refreshUser();

        if (!currentUser) {
          throw new Error("Please login first.");
        }

        const file = shortsFile.files[0];

        if (!file) {
          throw new Error(
            "Please select a video first."
          );
        }

        if (!file.type.startsWith("video/")) {
          throw new Error(
            "Please select a valid video file."
          );
        }

        shortsUpload.disabled = true;
        shortsStatus.textContent = "Uploading video...";

        const safeName = file.name.replace(
          /[^a-zA-Z0-9._-]/g,
          "_"
        );

        const filePath =
          currentUser.id + "/" + Date.now() + "-" + safeName;

        const { error: uploadError } = await supabase.storage
          .from("Fair_Music_video")
          .upload(filePath, file, {
            contentType: file.type,
            upsert: false
          });

        if (uploadError) throw uploadError;

        const { data: urlData } = supabase.storage
          .from("Fair_Music_video")
          .getPublicUrl(filePath);

        const { error: saveError } = await supabase
          .from("short_videos")
          .insert({
            user_id: currentUser.id,
            caption: shortsCaption.value.trim(),
            video_url: urlData.publicUrl
          });

        if (saveError) throw saveError;

        shortsStatus.textContent =
          "Video uploaded successfully!";

        shortsCaption.value = "";
        shortsFile.value = "";

        await loadShortVideos();

      } catch (error) {
        shortsStatus.textContent =
          "Upload error: " + error.message;
      } finally {
        shortsUpload.disabled = false;
      }
    });

   
    // ==========================================
    // FAIR MUSIC CAMERA + STORIES (24 HOURS)
    // ==========================================

    const cameraBox = document.createElement("section");
    cameraBox.className = "fair-section";

    cameraBox.innerHTML = `
      <h2>📸 FAIR MUSIC CAMERA</h2>
      <video id="fairCameraPreview"
        autoplay muted playsinline
        style="width:100%;max-height:420px;background:#000;border-radius:12px">
      </video>

      <p id="fairCameraStatus" class="fair-status">
        Camera haijawashwa.
      </p>

      <button type="button" id="fairStartCamera">Open Camera</button>
      <button type="button" id="fairSwitchCamera">Switch Camera</button>
      <button type="button" id="fairRecordVideo">Start Recording</button>
      <button type="button" id="fairStopCamera">Stop Camera</button>

      <h3>🎨 Camera Effects</h3>
      <select id="fairCameraFilter"
        style="width:100%;padding:12px;background:#202020;color:white">
        <option value="none">Normal</option>
        <option value="grayscale(1)">Black & White</option>
        <option value="sepia(1)">Sepia</option>
        <option value="contrast(1.4)">High Contrast</option>
        <option value="saturate(1.8)">Color Boost</option>
      </select>

      <h3>📤 Upload from Gallery</h3>
      <input type="file" id="fairGalleryVideo" accept="video/*">

      <h3>🌟 Upload a Story (24 Hours)</h3>
      <input type="file" id="fairStoryFile" accept="video/*">
      <input id="fairStoryCaption" placeholder="Story caption">
      <button type="button" id="fairUploadStory">Share Story</button>

      <p id="fairStoryStatus" class="fair-status"></p>
      <div id="fairStoryList"></div>
    `;

    shortsSection.appendChild(cameraBox);

    const cameraPreview = $("fairCameraPreview");
    const cameraStatus = $("fairCameraStatus");
    const cameraFilter = $("fairCameraFilter");

    let fairCameraStream = null;
    let fairRecorder = null;
    let fairRecordedParts = [];
    let fairFacingMode = "user";

    cameraFilter.addEventListener("change", () => {
      cameraPreview.style.filter = cameraFilter.value;
    });

    async function openFairCamera() {
      try {
        if (!navigator.mediaDevices?.getUserMedia) {
          throw new Error("Camera haipatikani kwenye browser hii.");
        }

        if (fairCameraStream) {
          fairCameraStream.getTracks().forEach(track => track.stop());
        }

        fairCameraStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: fairFacingMode },
          audio: true
        });

        cameraPreview.srcObject = fairCameraStream;
        cameraStatus.textContent = "Camera imefunguliwa.";

      } catch (error) {
        cameraStatus.textContent = "Camera error: " + error.message;
      }
    }

    $("fairStartCamera").addEventListener("click", openFairCamera);

    $("fairSwitchCamera").addEventListener("click", async () => {
      fairFacingMode =
        fairFacingMode === "user" ? "environment" : "user";
      await openFairCamera();
    });

    $("fairStopCamera").addEventListener("click", () => {
      if (fairRecorder && fairRecorder.state === "recording") {
        fairRecorder.stop();
      }

      if (fairCameraStream) {
        fairCameraStream.getTracks().forEach(track => track.stop());
        fairCameraStream = null;
      }

      cameraPreview.srcObject = null;
      cameraStatus.textContent = "Camera imesimamishwa.";
    });

    $("fairRecordVideo").addEventListener("click", async () => {
      try {
        if (!currentUser) {
          throw new Error("Login kwanza kurekodi video.");
        }

        if (!fairCameraStream) {
          await openFairCamera();
        }

        if (!fairCameraStream) return;

        if (!window.MediaRecorder) {
          throw new Error("Recording haijaungwa mkono na browser hii.");
        }

        if (fairRecorder?.state === "recording") {
          fairRecorder.stop();
          $("fairRecordVideo").textContent = "Start Recording";
          return;
        }

        fairRecordedParts = [];

        const mimeType = MediaRecorder.isTypeSupported("video/webm")
          ? "video/webm"
          : "";

        fairRecorder = new MediaRecorder(
          fairCameraStream,
          mimeType ? { mimeType } : undefined
        );

        fairRecorder.ondataavailable = event => {
          if (event.data.size > 0) {
            fairRecordedParts.push(event.data);
          }
        };

        fairRecorder.onstop = async () => {
          try {
            cameraStatus.textContent = "Uploading recorded video...";

            const blob = new Blob(fairRecordedParts, {
              type: fairRecorder.mimeType || "video/webm"
            });

            const file = new File(
              [blob],
              "fair-short-" + Date.now() + ".webm",
              { type: blob.type }
            );

            await uploadFairVideo(file, "short", "");

            cameraStatus.textContent = "Video imewekwa kwenye Shorts.";
            await loadShortVideos();

          } catch (error) {
            cameraStatus.textContent = "Recording upload error: " + error.message;
          }
        };

        fairRecorder.start();
        $("fairRecordVideo").textContent = "Stop Recording";
        cameraStatus.textContent = "Inarekodi video...";

      } catch (error) {
        cameraStatus.textContent = error.message;
      }
    });

    async function uploadFairVideo(file, type, captionText) {
      await refreshUser();

      if (!currentUser) {
        throw new Error("Login kwanza.");
      }

      if (!file || !file.type.startsWith("video/")) {
        throw new Error("Chagua video sahihi.");
      }

      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
      const filePath =
        currentUser.id + "/" + Date.now() + "-" + safeName;

      const { error: uploadError } = await supabase.storage
        .from("Fair_Music_video")
        .upload(filePath, file, {
          contentType: file.type,
          upsert: false
        });

      if (uploadError) throw uploadError;

      const { data: urlData } = supabase.storage
        .from("Fair_Music_video")
        .getPublicUrl(filePath);

      const record = {
        user_id: currentUser.id,
        caption: captionText || "",
        video_url: urlData.publicUrl,
        video_type: type
      };

      if (type === "story") {
        record.expires_at =
          new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
      }

      const { error: saveError } = await supabase
        .from("short_videos")
        .insert(record);

      if (saveError) throw saveError;
    }

    $("fairGalleryVideo").addEventListener("change", async event => {
      const file = event.target.files[0];
      if (!file) return;

      try {
        cameraStatus.textContent = "Uploading gallery video...";
        await uploadFairVideo(file, "short", shortsCaption.value.trim());
        cameraStatus.textContent = "Gallery video uploaded!";
        event.target.value = "";
        await loadShortVideos();
      } catch (error) {
        cameraStatus.textContent = "Upload error: " + error.message;
      }
    });

    $("fairUploadStory").addEventListener("click", async () => {
      const file = $("fairStoryFile").files[0];
      const captionText = $("fairStoryCaption").value.trim();

      try {
        $("fairUploadStory").disabled = true;
        $("fairStoryStatus").textContent = "Uploading Story...";

        await uploadFairVideo(file, "story", captionText);

        $("fairStoryStatus").textContent =
          "Story imewekwa na itaisha baada ya saa 24.";

        $("fairStoryFile").value = "";
        $("fairStoryCaption").value = "";

        await loadFairStories();

      } catch (error) {
        $("fairStoryStatus").textContent =
          "Story error: " + error.message;
      } finally {
        $("fairUploadStory").disabled = false;
      }
    });

    async function loadFairStories() {
      const list = $("fairStoryList");
      list.textContent = "Loading Stories...";

      const { data, error } = await supabase
        .from("short_videos")
        .select("id,caption,video_url,created_at,expires_at")
        .eq("video_type", "story")
        .gt("expires_at", new Date().toISOString())
        .order("created_at", { ascending: false });

      if (error) {
        list.textContent = "Stories error: " + error.message;
        return;
      }

      list.innerHTML = "<h3>✨ Recent Stories</h3>";

      if (!data || !data.length) {
        list.textContent = "Hakuna Stories kwa sasa.";
        return;
      }

      data.forEach(story => {
        const item = document.createElement("div");
        item.className = "fair-song-card";

        const caption = document.createElement("p");
        caption.textContent = story.caption || "FAIR MUSIC Story";

        const video = document.createElement("video");
        video.src = story.video_url;
        video.controls = true;
        video.playsInline = true;
        video.style.width = "100%";

        item.append(caption, video);
        list.appendChild(item);
      });
    }
 // ==============================
    // INITIAL LOAD
    // ==============================

    await loadSongs();
    await loadShortVideos();

    console.log("FAIR MUSIC app initialized.");

  } catch (error) {
    status.textContent = error.message;
    authStatus.textContent = error.message;

    console.error("FAIR MUSIC error:", error);
  }
});