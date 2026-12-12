document.addEventListener("DOMContentLoaded", async function () {
  if (window.__FAIR_MUSIC_APP_STARTED) return;

  const main = document.querySelector("main");
  if (!main) return;
  window.__FAIR_MUSIC_APP_STARTED = true;

  const SITE_URL = "https://mshuasepticnairobi-rgb.github.io/Fair_-music_platform/";
  const VIDEO_BUCKET = "Fair_Music_video";
  const AUDIO_BUCKET = "Fair_Music_audio";

  const $ = id => document.getElementById(id);

  const style = document.createElement("style");
  style.textContent = `
    .fair-section{background:#101010;color:#fff;border:1px solid #292929;border-radius:16px;padding:16px;margin:18px 0}
    .fair-section h2,.fair-section h3{color:#d8b34a}
    .fair-section input,.fair-section textarea,.fair-section select{display:block;width:100%;box-sizing:border-box;padding:12px;margin:10px 0;border:1px solid #444;border-radius:9px;background:#202020;color:white}
    .fair-section button{background:#d8b34a;color:#111;border:0;border-radius:9px;padding:11px 15px;margin:5px 4px 5px 0;font-weight:bold;cursor:pointer}
    .fair-section button:disabled{opacity:.5;cursor:not-allowed}
    .fair-status{color:#d8b34a;font-size:13px;overflow-wrap:anywhere}
    .fair-song-card{background:#1b1b1b;border-radius:12px;padding:13px;margin:12px 0}
    .fair-song-card audio{width:100%}
    .fair-shorts-feed{display:flex;flex-direction:column;gap:22px}
    .fair-short-card{background:#080808;color:white;border:1px solid #292929;border-radius:15px;overflow:hidden;margin:12px 0}
    .fair-short-stage{position:relative;width:100%;max-width:470px;height:min(78vh,720px);min-height:430px;margin:auto;background:#000;overflow:hidden}
    .fair-short-video{width:100%;height:100%;object-fit:contain;background:#000}
    .fair-short-topbar{position:absolute;top:10px;left:9px;right:9px;z-index:5;display:flex;gap:4px;padding:8px;border:1px solid #ffffff40;border-radius:18px;background:#141414a6}
    .fair-short-topbar button{background:transparent;color:white;padding:8px 5px;margin:0;flex:1;font-size:12px}
    .fair-short-caption{position:absolute;left:12px;right:80px;bottom:15px;z-index:2;color:white;font-weight:bold;text-shadow:0 2px 5px #000;overflow-wrap:anywhere}
    .fair-short-follow{background:#d8b34a!important;color:#111!important;padding:5px 9px!important;font-size:12px}
    .fair-short-actions{position:absolute;right:9px;bottom:65px;z-index:4;display:flex;flex-direction:column;align-items:center;gap:7px}
    .fair-short-actions button{width:46px;height:44px;border-radius:50%;padding:4px;margin:0;background:#222d;color:white;border:1px solid #777;font-size:19px}
    .fair-short-actions span{color:white;font-size:11px;text-shadow:0 1px 4px black}
    .fair-short-comments{display:none;position:absolute;z-index:8;left:0;right:0;bottom:0;max-height:68%;overflow-y:auto;background:rgba(15,15,15,.97);border-top:1px solid #555;border-radius:20px 20px 0 0;padding:15px;box-sizing:border-box}
    .fair-comment-list{max-height:180px;overflow-y:auto}
    .fair-comment-list p{border-bottom:1px solid #333;padding:9px 0;overflow-wrap:anywhere}
    .fair-empty{text-align:center;padding:25px;color:#ccc}
    .fair-camera{background:#080808;border:1px solid #444;border-radius:15px;padding:12px;margin-top:18px}
    .fair-camera video{width:100%;max-height:65vh;min-height:260px;object-fit:contain;background:#000;border-radius:12px}
    .fair-camera-controls{display:flex;flex-wrap:wrap;gap:5px}
    .fair-camera-controls button{flex:1;min-width:95px}
    .fair-mode-active{outline:2px solid white}
    .fair-recording{background:#b00020!important;color:white!important}
    #fairCameraFrontLight{display:none;position:absolute;inset:0;background:#fff;opacity:.65;pointer-events:none}
    .fair-camera-preview-wrap{position:relative}
    #fairRecordButton{width:100%;padding:17px;margin-top:12px;touch-action:none;user-select:none}
    @media(max-width:600px){.fair-short-stage{height:75vh;min-height:430px}}
  `;
  document.head.appendChild(style);

  const authSection = document.createElement("section");
  authSection.className = "fair-section";
  authSection.innerHTML = `
    <h2>👤 FAIR MUSIC ACCOUNT</h2>
    <input id="fullName" placeholder="Full name">
    <input id="authEmail" type="email" placeholder="Email address">
    <input id="authPassword" type="password" placeholder="Password">
    <button id="signUpBtn">Create Account</button>
    <button id="loginBtn">Login</button>
    <button id="forgotBtn">Forgot Password?</button>
    <button id="logoutBtn">Logout</button>
    <div id="resetSection" style="display:none">
      <h3>Reset Password</h3>
      <input id="newPassword" type="password" placeholder="New password">
      <button id="updatePasswordBtn">Save New Password</button>
    </div>
    <p id="authStatus" class="fair-status">Create an account or login.</p>
  `;
  main.appendChild(authSection);

  const audioSection = document.createElement("section");
  audioSection.className = "fair-section";
  audioSection.innerHTML = `
    <h2>🎵 FAIR MUSIC AUDIO</h2>
    <p>Upload and share your music.</p>
    <input type="file" id="musicUpload" accept="audio/*">
    <input id="songTitle" placeholder="Song title">
    <input id="songGenre" placeholder="Music genre">
    <button id="uploadSong">Upload Song</button>
    <p id="musicStatus" class="fair-status">Connecting...</p>
    <h3>🎧 Available Songs</h3>
    <div id="songList"></div>
  `;
  main.appendChild(audioSection);

  const shortsSection = document.createElement("section");
  shortsSection.className = "fair-section";
  shortsSection.innerHTML = `
    <h2>🎬 FAIR MUSIC SHORTS</h2>
    <p>Share your funny moments, music and videos.</p>
    <input id="shortsCaption" placeholder="Write a video caption">
    <input type="file" id="shortsFile" accept="video/*">
    <button id="shortsUpload">Upload Short Video</button>
    <p id="shortsStatus" class="fair-status">Ready for video uploads.</p>
    <div id="shortsList" class="fair-shorts-feed"></div>
  `;
  main.appendChild(shortsSection);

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
    for (let i = 0; i < 40; i++) {
      if (window.fairSupabase) {
        supabase = window.fairSupabase;
        break;
      }
      await new Promise(resolve => setTimeout(resolve, 250));
    }

    if (!supabase) {
      throw new Error("Supabase connection not found. Check index.html.");
    }

    status.textContent = "FAIR MUSIC connected.";

    async function refreshUser() {
      const { data, error } = await supabase.auth.getUser();
      if (error) throw error;
      currentUser = data.user || null;
      await loadFollowedUsers();
    }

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
      (data || []).forEach(row => followedUsers.add(row.following_id));
    }

    $("signUpBtn").addEventListener("click", async () => {
      try {
        const name = fullName.value.trim();
        const email = authEmail.value.trim();
        const password = authPassword.value;
        if (!name || !email || !password) throw new Error("Please fill in all fields.");
        if (password.length < 6) throw new Error("Password must have at least 6 characters.");
        $("signUpBtn").disabled = true;
        authStatus.textContent = "Creating your account...";
        const { data, error } = await supabase.auth.signUp({
          email, password,
          options: { data: { full_name: name }, emailRedirectTo: SITE_URL }
        });
        if (error) throw error;
        authStatus.textContent = data.session ? "Account created successfully! Welcome to FAIR MUSIC." : "Account created. Please check your email to confirm your account.";
      } catch (error) {
        authStatus.textContent = "Sign up error: " + error.message;
      } finally { $("signUpBtn").disabled = false; }
    });

    $("loginBtn").addEventListener("click", async () => {
      try {
        const email = authEmail.value.trim();
        const password = authPassword.value;
        if (!email || !password) throw new Error("Enter your email and password.");
        $("loginBtn").disabled = true;
        authStatus.textContent = "Logging in...";
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        currentUser = data.user;
        await loadFollowedUsers();
        authStatus.textContent = "Welcome back, " + data.user.email + "!";
        await loadShortVideos();
      } catch (error) {
        authStatus.textContent = "Login error: " + error.message;
      } finally { $("loginBtn").disabled = false; }
    });

    $("forgotBtn").addEventListener("click", async () => {
      try {
        const email = authEmail.value.trim();
        if (!email) throw new Error("Enter your email address first.");
        $("forgotBtn").disabled = true;
        const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: SITE_URL });
        if (error) throw error;
        authStatus.textContent = "Recovery email sent. Check your inbox.";
      } catch (error) {
        authStatus.textContent = "Recovery error: " + error.message;
      } finally { $("forgotBtn").disabled = false; }
    });

    $("updatePasswordBtn").addEventListener("click", async () => {
      try {
        const password = newPassword.value;
        if (password.length < 6) throw new Error("New password must have at least 6 characters.");
        $("updatePasswordBtn").disabled = true;
        const { error } = await supabase.auth.updateUser({ password });
        if (error) throw error;
        authStatus.textContent = "Password updated successfully!";
        resetSection.style.display = "none";
        newPassword.value = "";
        authPassword.value = "";
        await supabase.auth.signOut();
      } catch (error) {
        authStatus.textContent = "Password update error: " + error.message;
      } finally { $("updatePasswordBtn").disabled = false; }
    });

    $("logoutBtn").addEventListener("click", async () => {
      try {
        const { error } = await supabase.auth.signOut();
        if (error) throw error;
        currentUser = null;
        followedUsers.clear();
        authStatus.textContent = "You have logged out successfully.";
        renderShortVideos();
      } catch (error) {
        authStatus.textContent = "Logout error: " + error.message;
      }
    });

    supabase.auth.onAuthStateChange((event, session) => {
      currentUser = session?.user || null;
      if (event === "PASSWORD_RECOVERY") {
        resetSection.style.display = "block";
        authStatus.textContent = "Enter your new password below.";
      }
      if (event === "SIGNED_IN" && session) {
        authStatus.textContent = "Welcome to FAIR MUSIC: " + session.user.email;
        setTimeout(async () => { await loadFollowedUsers(); renderShortVideos(); }, 0);
      }
      if (event === "SIGNED_OUT") {
        followedUsers.clear();
        authStatus.textContent = "You have logged out successfully.";
        renderShortVideos();
      }
    });

    const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
    if (sessionError) throw sessionError;
    currentUser = sessionData.session?.user || null;
    await loadFollowedUsers();

    async function loadSongs() {
      songList.textContent = "Loading songs...";
      const { data, error } = await supabase.from("songs").select("id,title,genre,audio_url,plays").order("created_at", { ascending: false });
      if (error) { songList.textContent = error.message; return; }
      songList.innerHTML = "";
      if (!data?.length) { songList.textContent = "No songs uploaded yet."; return; }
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
        card.append(heading, category, audio, download);
        songList.appendChild(card);
      });
    }

    uploadBtn.addEventListener("click", async () => {
      try {
        await refreshUser();
        if (!currentUser) throw new Error("Please login before uploading.");
        const file = upload.files[0];
        const songName = title.value.trim();
        if (!file || !songName) throw new Error("Choose a song and enter its title.");
        if (!file.type.startsWith("audio/")) throw new Error("Please select an audio file.");
        uploadBtn.disabled = true;
        status.textContent = "Uploading your song...";
        const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
        const filePath = currentUser.id + "/" + Date.now() + "-" + safeName;
        const { error: storageError } = await supabase.storage.from(AUDIO_BUCKET).upload(filePath, file, { contentType: file.type, upsert: false });
        if (storageError) throw storageError;
        const { data: urlData } = supabase.storage.from(AUDIO_BUCKET).getPublicUrl(filePath);
        const { error: databaseError } = await supabase.from("songs").insert({ artist_id: currentUser.id, title: songName, genre: genre.value.trim(), audio_url: urlData.publicUrl, plays: 0 });
        if (databaseError) throw databaseError;
        status.textContent = "Song uploaded successfully!";
        upload.value = ""; title.value = ""; genre.value = "";
        await loadSongs();
      } catch (error) {
        status.textContent = "Upload error: " + error.message;
      } finally { uploadBtn.disabled = false; }
    });

    // SHORTS: UPLOAD VIDEO
    async function uploadFairVideo(file, caption = "") {
      await refreshUser();
      if (!currentUser) throw new Error("Login kwanza ili kupakia video.");
      if (!file || !file.type.startsWith("video/")) throw new Error("Chagua video sahihi.");
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
      const filePath = currentUser.id + "/" + Date.now() + "-" + safeName;
      const { error: storageError } = await supabase.storage.from(VIDEO_BUCKET).upload(filePath, file, { contentType: file.type, upsert: false });
      if (storageError) throw storageError;
      const { data: urlData } = supabase.storage.from(VIDEO_BUCKET).getPublicUrl(filePath);
      const { error: insertError } = await supabase.from("short_videos").insert({ user_id: currentUser.id, video_url: urlData.publicUrl, caption: caption });
      if (insertError) throw insertError;
      return urlData.publicUrl;
    }

    shortsUpload.addEventListener("click", async () => {
      try {
        const file = shortsFile.files[0];
        if (!file) throw new Error("Chagua video kwanza.");
        shortsUpload.disabled = true;
        shortsStatus.textContent = "Video inapakiwa...";
        await uploadFairVideo(file, shortsCaption.value.trim());
        shortsStatus.textContent = "Video imepakiwa vizuri!";
        shortsFile.value = ""; shortsCaption.value = "";
        await loadShortVideos();
      } catch (error) {
        shortsStatus.textContent = "Hitilafu: " + error.message;
      } finally { shortsUpload.disabled = false; }
    });

    async function loadShortVideos() {
      shortsList.textContent = "Loading Shorts...";
      const { data, error } = await supabase.from("short_videos").select("*").order("created_at", { ascending: false });
      if (error) { shortsList.textContent = "Shorts error: " + error.message; return; }
      allShortVideos = data || [];
      renderShortVideos();
    }

    function makeShortButton(label, titleText, callback) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = label;
      button.title = titleText;
      button.addEventListener("click", callback);
      return button;
    }
    function shortOwnerId(video) { return video.user_id || video.artist_id || video.owner_id || ""; }
    function shortCaption(video) { return video.caption || video.description || ""; }
    function shortVideoUrl(video) { return video.video_url || video.url || ""; }
    function shortDisplayName(video) { return video.profiles?.username || video.profiles?.full_name || video.username || "FAIR MUSIC user"; }

    // ===== SEHEMU ULIYONIAMBIA NIIFUTE NA NIIWEKE MPYA - IMEUNGANISHWA HAPA =====
    async function toggleShortLike(video, likeButton, countLabel) {
      try {
        await refreshUser();
        if (!currentUser) throw new Error("Login kwanza ili kuweka Like.");
        const { data: existing, error: findError } = await supabase
          .from("short_likes")
          .select("id")
          .eq("short_id", video.id)
          .eq("user_id", currentUser.id)
          .maybeSingle();
        if (findError) throw findError;
        if (existing) {
          const { error } = await supabase.from("short_likes").delete().eq("id", existing.id);
          if (error) throw error;
          likeButton.textContent = "♡";
        } else {
          const { error } = await supabase.from("short_likes").insert({ short_id: video.id, user_id: currentUser.id });
          if (error) throw error;
          likeButton.textContent = "♥";
        }
        const { count, error: countError } = await supabase.from("short_likes").select("*", { count: "exact", head: true }).eq("short_id", video.id);
        if (countError) throw countError;
        countLabel.textContent = count || 0;
      } catch (error) {
        shortsStatus.textContent = "Like error: " + error.message;
      }
    }

    async function showShortComments(video, panel, list) {
      panel.style.display = "block";
      list.textContent = "Loading comments...";
      const { data, error } = await supabase.from("short_comments").select("*").eq("short_id", video.id).order("created_at", { ascending: true });
      list.innerHTML = "";
      if (error) { list.textContent = "Comment error: " + error.message; return; }
      if (!data?.length) { list.textContent = "Hakuna maoni bado."; return; }
      data.forEach(comment => {
        const paragraph = document.createElement("p");
        paragraph.textContent = (comment.user_id === currentUser?.id ? "You: " : "User: ") + comment.comment;
        list.appendChild(paragraph);
      });
    }

    async function addShortComment(video, input, list, panel) {
      try {
        await refreshUser();
        if (!currentUser) throw new Error("Login kwanza ili kutoa maoni.");
        const comment = input.value.trim();
        if (!comment) throw new Error("Andika maoni kwanza.");
        const { error } = await supabase.from("short_comments").insert({ short_id: video.id, user_id: currentUser.id, comment: comment });
        if (error) throw error;
        input.value = "";
        await showShortComments(video, panel, list);
      } catch (error) {
        shortsStatus.textContent = "Comment error: " + error.message;
      }
    }
    // ===== MWISHO WA SEHEMU MPYA =====

    // SHORTS: SAVE VIDEO - SIKUGUSA KAMA ULVYONIAMBIA
    async function saveShort(video, button) {
      try {
        if (!currentUser) throw new Error("Login kwanza ili kuhifadhi video.");
        const { data: existing, error: findError } = await supabase.from("short_saves").select("id").eq("video_id", video.id).eq("user_id", currentUser.id).maybeSingle();
        if (findError) throw findError;
        if (existing) {
          const { error } = await supabase.from("short_saves").delete().eq("id", existing.id);
          if (error) throw error;
          button.textContent = "🔖";
        } else {
          const { error } = await supabase.from("short_saves").insert({ video_id: video.id, user_id: currentUser.id });
          if (error) throw error;
          button.textContent = "✅";
        }
      } catch (error) {
        shortsStatus.textContent = "Save: " + error.message;
      }
    }

    // SHORTS: SHARE VIDEO - SIKUGUSA KAMA ULVYONIAMBIA
    async function shareShort(video) {
      const shareUrl = SITE_URL + "?short=" + encodeURIComponent(video.id);
      const shareData = { title: "FAIR MUSIC Shorts", text: shortCaption(video) || "Watch this video on FAIR MUSIC", url: shareUrl };
      try {
        if (navigator.share) {
          await navigator.share(shareData);
        } else if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(shareUrl);
          shortsStatus.textContent = "Link imenakiliwa. Unaweza kuituma kwa rafiki.";
        } else {
          window.prompt("Copy this video link:", shareUrl);
        }
        if (currentUser) {
          const { error } = await supabase.from("short_shares").insert({ video_id: video.id, user_id: currentUser.id });
          if (error) console.error("Share record error:", error);
        }
      } catch (error) {
        if (error.name !== "AbortError") shortsStatus.textContent = "Share: " + error.message;
      }
    }

    async function toggleFollow(video, button) {
      try {
        if (!currentUser) throw new Error("Login kwanza ili kumfuata mtumiaji.");
        const ownerId = shortOwnerId(video);
        if (!ownerId) throw new Error("Mmiliki wa video hajapatikana.");
        if (ownerId === currentUser.id) throw new Error("Huwezi kujifuata mwenyewe.");
        if (followedUsers.has(ownerId)) {
          const { error } = await supabase.from("user_follows").delete().eq("follower_id", currentUser.id).eq("following_id