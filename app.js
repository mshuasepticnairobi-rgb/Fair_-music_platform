document.addEventListener("DOMContentLoaded", async function () {
  if if (window.__FAIR_MUSIC_APP_STARTED) return;

  const main = document.querySelector("main");
  if (!main) return;
  window.__FAIR_MUSIC_APP_STARTED = true;

  const SITE_URL = "https://mshuasepticnairobi-rgb.github.io/Fair_-music_platform/";
  const VIDEO_BUCKET = "Fair_Music_video";";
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

    // ACCOUNT REGISTRATION

    $("signUpBtn").addEventListener("click", async () => {
      try {
        const name = fullName.value.trim();
        const email = authEmail.value.trim();
        const password = authPassword.value;

        if (!name || !email || !password) {
          throw new Error("Please fill in all fields.");
        }

        if (password.length < 6) {
          throw new Error("Password must have at least 6 characters.");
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
        authStatus.textContent = "Sign up error: " + error.message;
      } finally {
        $("signUpBtn").disabled = false;
      }
    });

    // LOGIN

    $("loginBtn").addEventListener("click", async () => {
      try {
        const email = authEmail.value.trim();
        const password = authPassword.value;

        if (!email || !password) {
          throw new Error("Enter your email and password.");
        }

        $("loginBtn").disabled = true;
        authStatus.textContent = "Logging in...";

        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password
        });

        if (error) throw error;

        currentUser = data.user;
        await loadFollowedUsers();

        authStatus.textContent = "Welcome back, " + data.user.email + "!";
        await loadShortVideos();

      } catch (error) {
        authStatus.textContent = "Login error: " + error.message;
      } finally {
        $("loginBtn").disabled = false;
      }
    });

    // FORGOT PASSWORD

    $("forgotBtn").addEventListener("click", async () => {
      try {
        const email = authEmail.value.trim();
        if (!email) throw new Error("Enter your email address first.");

        $("forgotBtn").disabled = true;

        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: SITE_URL
        });

        if (error) throw error;

        authStatus.textContent = "Recovery email sent. Check your inbox.";

      } catch (error) {
        authStatus.textContent = "Recovery error: " + error.message;
      } finally {
        $("forgotBtn").disabled = false;
      }
    });

    // UPDATE PASSWORD

    $("updatePasswordBtn").addEventListener("click", async () => {
      try {
        const password = newPassword.value;

        if (password.length < 6) {
          throw new Error("New password must have at least 6 characters.");
        }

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
      } finally {
        $("updatePasswordBtn").disabled = false;
      }
    });

    // LOGOUT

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

        setTimeout(async () => {
          await loadFollowedUsers();
          renderShortVideos();
        }, 0);
      }

      if (event === "SIGNED_OUT") {
        followedUsers.clear();
        authStatus.textContent = "You have logged out successfully.";
        renderShortVideos();
      }
    });

    const { data: sessionData, error: sessionError } =
      await supabase.auth.getSession();

    if (sessionError) throw sessionError;

    currentUser = sessionData.session?.user || null;
    await loadFollowedUsers();

    // AUDIO: LOAD SONGS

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

      if (!data?.length) {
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

        card.append(heading, category, audio, download);
        songList.appendChild(card);
      });
    }

    // AUDIO: UPLOAD SONG

    uploadBtn.addEventListener("click", async () => {
      try {
        await refreshUser();

        if (!currentUser) {
          throw new Error("Please login before uploading.");
        }

        const file = upload.files[0];
        const songName = title.value.trim();

        if (!file || !songName) {
          throw new Error("Choose a song and enter its title.");
        }

        if (!file.type.startsWith("audio/")) {
          throw new Error("Please select an audio file.");
        }

        uploadBtn.disabled = true;
        status.textContent = "Uploading your song...";

        const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
        const filePath =
          currentUser.id + "/" + Date.now() + "-" + safeName;

        const { error: storageError } = await supabase.storage
          .from(AUDIO_BUCKET)
          .upload(filePath, file, {
            contentType: file.type,
            upsert: false
          });

        if (storageError) throw storageError;

        const { data: urlData } = supabase.storage
          .from(AUDIO_BUCKET)
          .getPublicUrl(filePath);

        const { error: databaseError } = await supabase
          .from("songs")
          .insert({
            artist_id: currentUser.id,
            title: songName,
            genre: genre.value.trim(),
            audio_url: urlData.publicUrl,
            plays: 0
          });

        if (databaseError) throw databaseError;

        status.textContent = "Song uploaded successfully!";

        upload.value = "";
        title.value = "";
        genre.value = "";

        await loadSongs();

      } catch (error) {
        status.textContent = "Upload error: " + error.message;
      } finally {
        uploadBtn.disabled = false;
      }
    });

    // SHORTS: UPLOAD VIDEO

    async function uploadFairVideo(file, type = "short", caption = "") {
      await refreshUser();

      if (!currentUser) {
        throw new Error("Login kwanza ili kupakia video.");
      }

      if (!file || !file.type.startsWith("video/")) {
        throw new Error("Chagua video sahihi.");
      }

      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
      const filePath =
        currentUser.id + "/" + Date.now() + "-" + safeName;

      const { error: storageError } = await supabase.storage
        .from(VIDEO_BUCKET)
        .upload(filePath, file, {
          contentType: file.type,
          upsert: false
        });

      if (storageError) throw storageError;

      const { data: urlData } = supabase.storage
        .from(VIDEO_BUCKET)
        .getPublicUrl(filePath);

      const { error: insertError } = await supabase
        .from("short_videos")
        .insert({
          user_id: currentUser.id,
          video_url: urlData.publicUrl,
          caption: caption,
          video_type: type
        });

      if (insertError) throw insertError;

      return urlData.publicUrl;
    }

    shortsUpload.addEventListener("click", async () => {
      try {
        const file = shortsFile.files[0];

        if (!file) throw new Error("Chagua video kwanza.");

        shortsUpload.disabled = true;
        shortsStatus.textContent = "Video inapakiwa...";

        await uploadFairVideo(
          file,
          "short",
          shortsCaption.value.trim()
        );

        shortsStatus.textContent = "Video imepakiwa vizuri!";

        shortsFile.value = "";
        shortsCaption.value = "";

        await loadShortVideos();

      } catch (error) {
        shortsStatus.textContent = "Hitilafu: " + error.message;
      } finally {
        shortsUpload.disabled = false;
      }
    });

    // SHORTS: LOAD VIDEOS

    async function loadShortVideos() {
      shortsList.textContent = "Loading Shorts...";

      const { data, error } = await supabase
        .from("short_videos")
        .select("*")
        .eq("video_type", "short")
        .order("created_at", { ascending: false });

      if (error) {
        shortsList.textContent = "Shorts error: " + error.message;
        return;
      }

      allShortVideos = data || [];
      renderShortVideos();
    }

    // SHORTS: HELPERS

    function makeShortButton(label, titleText, callback) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = label;
      button.title = titleText;
      button.addEventListener("click", callback);
      return button;
    }

    function shortOwnerId(video) {
      return video.user_id || video.artist_id || video.owner_id || "";
    }

    function shortCaption(video) {
      return video.caption || video.description || "";
    }

    function shortVideoUrl(video) {
      return video.video_url || video.url || "";
    }

    function shortDisplayName(video) {
      return video.profiles?.username ||
        video.profiles?.full_name ||
        video.username ||
        "FAIR MUSIC user";
    }

    // SHORTS: LIKE

    async function toggleShortLike(video, likeButton, countLabel) {
      try {
        if (!currentUser) {
          throw new Error("Login kwanza ili kuweka Like.");
        }

        const { data: existing, error: findError } = await supabase
          .from("short_likes")
          .select("id")
          .eq("video_id", video.id)
          .eq("user_id", currentUser.id)
          .maybeSingle();

        if (findError) throw findError;

        if (existing) {
          const { error } = await supabase
            .from("short_likes")
            .delete()
            .eq("id", existing.id);

          if (error) throw error;
          likeButton.textContent = "♡";

        } else {
          const { error } = await supabase
            .from("short_likes")
            .insert({
              video_id: video.id,
              user_id: currentUser.id
            });

          if (error) throw error;
          likeButton.textContent = "♥";
        }

        const { count, error: countError } = await supabase
          .from("short_likes")
          .select("*", { count: "exact", head: true })
          .eq("video_id", video.id);

        if (!countError) countLabel.textContent = count || 0;

      } catch (error) {
        shortsStatus.textContent = "Like: " + error.message;
      }
    }

    // SHORTS: COMMENTS

    async function showShortComments(video, panel, list) {
      panel.style.display = "block";
      list.textContent = "Loading comments...";

      const { data, error } = await supabase
        .from("short_comments")
        .select("*")
        .eq("video_id", video.id)
        .order("created_at", { ascending: true });

      list.innerHTML = "";

      if (error) {
        list.textContent = error.message;
        return;
      }

      if (!data?.length) {
        list.textContent = "Hakuna maoni bado.";
        return;
      }

      data.forEach(comment => {
        const paragraph = document.createElement("p");

        paragraph.textContent =
          (comment.user_id === currentUser?.id ? "You: " : "User: ") +
          (comment.comment || comment.content || "");

        list.appendChild(paragraph);
      });
    }

    async function addShortComment(video, input, list, panel) {
      try {
        if (!currentUser) {
          throw new Error("Login kwanza ili kutoa maoni.");
        }

        const comment = input.value.trim();

        if (!comment) throw new Error("Andika maoni kwanza.");

        const { error } = await supabase
          .from("short_comments")
          .insert({
            video_id: video.id,
            user_id: currentUser.id,
            comment: comment
          });

        if (error) throw error;

        input.value = "";
        await showShortComments(video, panel, list);

      } catch (error) {
        shortsStatus.textContent = "Comment: " + error.message;
      }
    }

    // SHORTS: SAVE VIDEO

    async function saveShort(video, button) {
      try {
        if (!currentUser) {
          throw new Error("Login kwanza ili kuhifadhi video.");
        }

        const { data: existing, error: findError } = await supabase
          .from("short_saves")
          .select("id")
          .eq("video_id", video.id)
          .eq("user_id", currentUser.id)
          .maybeSingle();

        if (findError) throw findError;

        if (existing) {
          const { error } = await supabase
            .from("short_saves")
            .delete()
            .eq("id", existing.id);

          if (error) throw error;
          button.textContent = "🔖";

        } else {
          const { error } = await supabase
            .from("short_saves")
            .insert({
              video_id: video.id,
              user_id: currentUser.id
            });

          if (error) throw error;
          button.textContent = "✅";
        }

      } catch (error) {
        shortsStatus.textContent = "Save: " + error.message;
      }
    }

    // SHORTS: SHARE VIDEO

    async function shareShort(video) {
      const shareUrl =
        SITE_URL + "?short=" + encodeURIComponent(video.id);

      const shareData = {
        title: "FAIR MUSIC Shorts",
        text: shortCaption(video) ||
          "Watch this video on FAIR MUSIC",
        url: shareUrl
      };

      try {
        if (navigator.share) {
          await navigator.share(shareData);

        } else if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(shareUrl);
          shortsStatus.textContent =
            "Link imenakiliwa. Unaweza kuituma kwa rafiki.";

        } else {
          window.prompt("Copy this video link:", shareUrl);
        }

        if (currentUser) {
          const { error } = await supabase
            .from("short_shares")
            .insert({
              video_id: video.id,
              user_id: currentUser.id
            });

          if (error) console.error("Share record error:", error);
        }

      } catch (error) {
        if (error.name !== "AbortError") {
          shortsStatus.textContent = "Share: " + error.message;
        }
      }
    }

    // SHORTS: FOLLOW USER

    async function toggleFollow(video, button) {
      try {
        if (!currentUser) {
          throw new Error("Login kwanza ili kumfuata mtumiaji.");
        }

        const ownerId = shortOwnerId(video);

        if (!ownerId) {
          throw new Error("Mmiliki wa video hajapatikana.");
        }

        if (ownerId === currentUser.id) {
          throw new Error("Huwezi kujifuata mwenyewe.");
        }

        if (followedUsers.has(ownerId)) {
          const { error } = await supabase
            .from("user_follows")
            .delete()
            .eq("follower_id", currentUser.id)
            .eq("following_id", ownerId);

          if (error) throw error;

          followedUsers.delete(ownerId);
          button.textContent = "+ Follow";

        } else {
          const { error } = await supabase
            .from("user_follows")
            .insert({
              follower_id: currentUser.id,
              following_id: ownerId
            });

          if (error) throw error;

          followedUsers.add(ownerId);
          button.textContent = "Following";
        }

      } catch (error) {
        shortsStatus.textContent = "Follow: " + error.message;
      }
    }

    // SHORTS: NAVIGATION AND SEARCH

    function createShortNavigation() {
      const nav = document.createElement("div");
      nav.className = "fair-camera-controls";

      const forYou = makeShortButton(
        "For You",
        "All Shorts",
        () => {
          activeShortTab = "for-you";
          renderShortVideos();
        }
      );

      const following = makeShortButton(
        "Following",
        "Videos from people you follow",
        () => {
          activeShortTab = "following";
          renderShortVideos();
        }
      );

      const search = document.createElement("input");
      search.placeholder = "Search Shorts...";
      search.value = shortSearchText;
      search.className = "fair-short-search";

      search.addEventListener("input", () => {
        shortSearchText = search.value.toLowerCase();
        renderShortVideos();

        const newSearch =
          shortsList.querySelector(".fair-short-search");

        if (newSearch) {
          newSearch.focus();
          newSearch.setSelectionRange(
            newSearch.value.length,
            newSearch.value.length
          );
        }
      });

      nav.append(forYou, following);
      shortsList.appendChild(nav);
      shortsList.appendChild(search);
    }

    // SHORTS: DISPLAY FEED

    function renderShortVideos() {
      if (!shortsList) return;

      shortsList.innerHTML = "";
      createShortNavigation();

      let videos = [...allShortVideos];

      if (activeShortTab === "following") {
        videos = videos.filter(video =>
          followedUsers.has(shortOwnerId(video))
        );
      }

      if (shortSearchText) {
        videos = videos.filter(video =>
          shortCaption(video).toLowerCase().includes(shortSearchText) ||
          shortDisplayName(video).toLowerCase().includes(shortSearchText)
        );
      }

      if (!videos.length) {
        const empty = document.createElement("p");
        empty.className = "fair-empty";

        empty.textContent =
          activeShortTab === "following"
            ? "Bado hakuna video za watu unaowafuata."
            : "Hakuna Shorts zilizopatikana.";

        shortsList.appendChild(empty);
        return;
      }

      videos.forEach(video => {
        const card = document.createElement("article");
        card.className = "fair-short-card";

        const stage = document.createElement("div");
        stage.className = "fair-short-stage";

        const media = document.createElement("video");
        media.className = "fair-short-video";
        media.src = shortVideoUrl(video);
        media.controls = true;
        media.playsInline = true;
        media.preload = "metadata";

        const topbar = document.createElement("div");
        topbar.className = "fair-short-topbar";

        const creator = document.createElement("span");
        creator.textContent = "@" + shortDisplayName(video);
        creator.style.color = "white";
        creator.style.fontSize = "12px";
        creator.style.alignSelf = "center";

        const followButton = makeShortButton(
          followedUsers.has(shortOwnerId(video))
            ? "Following"
            : "+ Follow",
          "Follow creator",
          () => toggleFollow(video, followButton)
        );

        followButton.className = "fair-short-follow";

        topbar.append(creator, followButton);

        const caption = document.createElement("div");
        caption.className = "fair-short-caption";
        caption.textContent = shortCaption(video);

        const actions = document.createElement("div");
        actions.className = "fair-short-actions";

        const likeCount = document.createElement("span");
        likeCount.textContent = "0";

        const likeButton = makeShortButton(
          "♡",
          "Like",
          () => toggleShortLike(video, likeButton, likeCount)
        );

        const commentsPanel = document.createElement("div");
        commentsPanel.className = "fair-short-comments";

        const commentList = document.createElement("div");
        commentList.className = "fair-comment-list";

        const commentButton = makeShortButton(
          "💬",
          "Comments",
          () => {
            commentsPanel.style.display =
              commentsPanel.style.display === "block"
                ? "none"
                : "block";

            if (commentsPanel.style.display === "block") {
              showShortComments(video, commentsPanel, commentList);
            }
          }
        );

        const shareButton = makeShortButton(
          "↗",
          "Share",
          () => shareShort(video)
        );

        const saveButton = makeShortButton(
          "🔖",
          "Save video",
          () => saveShort(video, saveButton)
        );

        actions.append(
          likeButton,
          likeCount,
          commentButton,
          shareButton,
          saveButton
        );

        const commentsTitle = document.createElement("h3");
        commentsTitle.textContent = "Comments";

        const closeComments = makeShortButton(
          "Close",
          "Close comments",
          () => {
            commentsPanel.style.display = "none";
          }
        );

        const commentInput = document.createElement("input");
        commentInput.placeholder = "Write a comment...";

        const sendComment = makeShortButton(
          "Send",
          "Post comment",
          () => addShortComment(
            video,
            commentInput,
            commentList,
            commentsPanel
          )
        );

        commentsPanel.append(
          commentsTitle,
          closeComments,
          commentList,
          commentInput,
          sendComment
        );

        stage.append(
          media,
          topbar,
          caption,
          actions,
          commentsPanel
        );

        card.appendChild(stage);
        shortsList.appendChild(card);

        // LIKE COUNT

        supabase.from("short_likes")
          .select("*", { count: "exact", head: true })
          .eq("video_id", video.id)
          .then(({ count, error }) => {
            if (!error) likeCount.textContent = count || 0;
          });

        // CHECK USER LIKE

        if (currentUser) {
          supabase.from("short_likes")
            .select("id")
            .eq("video_id", video.id)
            .eq("user_id", currentUser.id)
            .maybeSingle()
            .then(({ data }) => {
              if (data) likeButton.textContent = "♥";
            });
        }

        if (shortOwnerId(video) === currentUser?.id) {
          followButton.style.display = "none";
        }
      });
    }

    // =====================================
    // FAIR MUSIC CAMERA
    // =====================================

    const cameraSection = document.createElement("section");
    cameraSection.className = "fair-section";

    cameraSection.innerHTML = `
      <h2>📸 FAIR MUSIC CAMERA</h2>
      <p>Rekodi video au piga picha moja kwa moja.</p>

      <div class="fair-camera">

        <div class="fair-camera-controls">
          <button id="fairStartCamera">Open Camera</button>
          <button id="fairSwitchCamera">🔄 Switch</button>
          <button id="fairFlash">⚡ Flash</button>
        </div>

        <div class="fair-camera-preview-wrap">
          <video id="fairCameraPreview" autoplay muted playsinline></video>
          <div id="fairCameraFrontLight"></div>
        </div>

        <h3>🎨 Filters</h3>

        <div class="fair-camera-controls">
          <button data-filter="none" class="fair-filter">Normal</button>
          <button data-filter="warm" class="fair-filter">Warm</button>
          <button data-filter="dark" class="fair-filter">Dark</button>
          <button data-filter="arabic" class="fair-filter">Arabic</button>
          <button data-filter="bright" class="fair-filter">Bright</button>
          <button data-filter="beauty" class="fair-filter">Beauty</button>
        </div>

        <h3>⏱️ Recording time</h3>

        <div class="fair-camera-controls">
          <button class="fair-mode-button fair-mode-active" data-seconds="15">15 Sec</button>
          <button class="fair-mode-button" data-seconds="60">60 Sec</button>
          <button class="fair-mode-button" data-seconds="600">10 Min</button>
        </div>

        <div class="fair-camera-controls">
          <button id="fairVideoMode" class="fair-mode-active">🎥 Video</button>
          <button id="fairPhotoMode">📷 Photo</button>
        </div>

        <button id="fairRecordButton">
          HOLD TO RECORD
        </button>

        <div class="fair-camera-controls">
          <button id="fairTakePhoto" style="display:none">📸 Take Photo</button>
          <button id="fairStopCamera">Close Camera</button>
        </div>

        <canvas id="fairPhotoCanvas" style="display:none"></canvas>

        <div id="fairPhotoEditor" style="display:none">
          <h3>🖼️ Photo Editor</h3>

          <img id="fairPhotoPreview"
            style="width:100%;max-height:400px;object-fit:contain">

          <div class="fair-camera-controls">
            <button id="fairPhotoWarm">Warm</button>
            <button id="fairPhotoBright">Bright</button>
            <button id="fairPhotoDark">Dark</button>
            <button id="fairPhotoNormal">Normal</button>
          </div>

          <button id="fairDownloadPhoto">Download Photo</button>
        </div>

        <p id="fairCameraStatus" class="fair-status">
          Fungua kamera kuanza.
        </p>

      </div>
    `;

    shortsSection.appendChild(cameraSection);

    const cameraPreview = $("fairCameraPreview");
    const cameraStatus = $("fairCameraStatus");
    const frontLight = $("fairCameraFrontLight");
    const recordButton = $("fairRecordButton");
    const photoCanvas = $("fairPhotoCanvas");
    const photoPreview = $("fairPhotoPreview");
    const photoEditor = $("fairPhotoEditor");

    let cameraStream = null;
    let mediaRecorder = null;
    let recordedChunks = [];
    let cameraFacing = "user";
    let selectedFilter = "none";
    let recordingLimit = 15;
    let cameraMode = "video";
    let recordingTimer = null;
    let recordingStarted = false;
    let torchEnabled = false;
    let photoObjectUrl = null;
    let photoFilter = "none";
    let recordingCanvasStream = null;
    let recordingAnimation = null;

    const filterStyles = {
      none: "none",
      warm: "sepia(0.25) saturate(1.3) brightness(1.05)",
      dark: "brightness(0.65) contrast(1.2)",
      arabic: "sepia(0.18) contrast(1.15) saturate(1.25)",
      bright: "brightness(1.2) saturate(1.2)",
      beauty: "brightness(1.08) contrast(0.92) saturate(1.05)"
    };

    function applyCameraFilter() {
      cameraPreview.style.filter =
        filterStyles[selectedFilter] || "none";
    }

    // OPEN CAMERA

    async function openFairCamera() {
      try {
        if (!navigator.mediaDevices?.getUserMedia) {
          throw new Error(
            "Kamera haiwezi kufunguliwa hapa. Tumia HTTPS browser."
          );
        }

        if (cameraStream) {
          cameraStream.getTracks().forEach(track => track.stop());
          cameraStream = null;
        }

        torchEnabled = false;
        frontLight.style.display = "none";

        cameraStream = await navigator.mediaDevices.getUserMedia({
          audio: true,
          video: {
            facingMode: { ideal: cameraFacing },
            width: { ideal: 1080 },
            height: { ideal: 1920 }
          }
        });

        cameraPreview.srcObject = cameraStream;
        await cameraPreview.play();

        cameraStatus.textContent =
          cameraFacing === "user"
            ? "Front camera is ready."
            : "Back camera is ready.";

        applyCameraFilter();

      } catch (error) {
        cameraStatus.textContent = "Camera error: " + error.message;
      }
    }

    $("fairStartCamera").addEventListener(
      "click",
      openFairCamera
    );

    // SWITCH CAMERA

    $("fairSwitchCamera").addEventListener("click", async () => {
      if (recordingStarted) {
        cameraStatus.textContent =
          "Maliza kurekodi kabla ya kubadilisha kamera.";
        return;
      }

      cameraFacing =
        cameraFacing === "user" ? "environment" : "user";

      await openFairCamera();
    });

    // FLASH

    $("fairFlash").addEventListener("click", async () => {
      if (!cameraStream) {
        cameraStatus.textContent = "Fungua kamera kwanza.";
        return;
      }

      const videoTrack = cameraStream.getVideoTracks()[0];
      if (!videoTrack) return;

      const capabilities =
        videoTrack.getCapabilities?.() || {};

      if (capabilities.torch) {
        try {
          torchEnabled = !torchEnabled;

          await videoTrack.applyConstraints({
            advanced: [{ torch: torchEnabled }]
          });

          cameraStatus.textContent = torchEnabled
            ? "Flash imewashwa."
            : "Flash imezimwa.";

        } catch (error) {
          cameraStatus.textContent =
            "Flash haijaungwa mkono na kifaa hiki.";
        }

      } else if (cameraFacing === "user") {
        frontLight.style.display =
          frontLight.style.display === "block"
            ? "none"
            : "block";

        cameraStatus.textContent =
          "Front screen light imebadilishwa.";

      } else {
        cameraStatus.textContent =
          "Flash ya simu hii haijaungwa mkono na browser.";
      }
    });

    // FILTERS

    document.querySelectorAll(".fair-filter").forEach(button => {
      button.addEventListener("click", () => {
        selectedFilter = button.dataset.filter;
        applyCameraFilter();

        document.querySelectorAll(".fair-filter").forEach(item => {
          item.classList.remove("fair-mode-active");
        });

        button.classList.add("fair-mode-active");
      });
    });

    // RECORDING TIME

    document.querySelectorAll(".fair-mode-button").forEach(button => {
      button.addEventListener("click", () => {
        recordingLimit = Number(button.dataset.seconds);

        document.querySelectorAll(".fair-mode-button").forEach(item => {
          item.classList.remove("fair-mode-active");
        });

        button.classList.add("fair-mode-active");

        cameraStatus.textContent =
          "Recording limit: " + recordingLimit + " seconds.";
      });
    });

    // VIDEO MODE

    $("fairVideoMode").addEventListener("click", () => {
      cameraMode = "video";

      $("fairVideoMode").classList.add("fair-mode-active");
      $("fairPhotoMode").classList.remove("fair-mode-active");

      recordButton.style.display = "block";
      $("fairTakePhoto").style.display = "none";

      cameraStatus.textContent = "Video mode selected.";
    });

    // PHOTO MODE

    $("fairPhotoMode").addEventListener("click", () => {
      cameraMode = "photo";

      $("fairPhotoMode").classList.add("fair-mode-active");
      $("fairVideoMode").classList.remove("fair-mode-active");

      recordButton.style.display = "none";
      $("fairTakePhoto").style.display = "block";

      cameraStatus.textContent = "Photo mode selected.";
    });

    // START RECORDING

    async function startFairRecording() {
      if (recordingStarted) return;

      try {
        if (!cameraStream) {
          await openFairCamera();
        }

        if (!cameraStream) {
          throw new Error("Kamera haijafunguka.");
        }

        if (!window.MediaRecorder) {
          throw new Error(
            "Browser hii haiungi mkono video recording."
          );
        }

        if (!cameraPreview.videoWidth) {
          throw new Error("Subiri kamera ianze vizuri kwanza.");
        }

        recordingStarted = true;
        recordedChunks = [];

        const width = cameraPreview.videoWidth || 720;
        const height = cameraPreview.videoHeight || 1280;

        const recordingCanvas = document.createElement("canvas");
        recordingCanvas.width = width;
        recordingCanvas.height = height;

        const ctx = recordingCanvas.getContext("2d");

        function drawCameraFrame() {
          if (!recordingStarted) return;

          ctx.filter = filterStyles[selectedFilter] || "none";
          ctx.drawImage(cameraPreview, 0, 0, width, height);

          recordingAnimation =
            requestAnimationFrame(drawCameraFrame);
        }

        drawCameraFrame();

        recordingCanvasStream =
          recordingCanvas.captureStream(30);

        cameraStream.getAudioTracks().forEach(track => {
          recordingCanvasStream.addTrack(track);
        });

        const mimeTypes = [
          "video/webm;codecs=vp9,opus",
          "video/webm;codecs=vp8,opus",
          "video/webm"
        ];

        const supportedType = mimeTypes.find(type =>
          MediaRecorder.isTypeSupported(type)
        );

        mediaRecorder = new MediaRecorder(
          recordingCanvasStream,
          supportedType ? { mimeType: supportedType } : undefined
        );

        mediaRecorder.ondataavailable = event => {
          if (event.data && event.data.size > 0) {
            recordedChunks.push(event.data);
          }
        };

        mediaRecorder.onerror = event => {
          cameraStatus.textContent =
            "Recording error: " +
            (event.error?.message || "Unknown error.");
        };

        mediaRecorder.onstop = async () => {
          cancelAnimationFrame(recordingAnimation);

          if (recordingCanvasStream) {
            recordingCanvasStream.getTracks().forEach(track =>
              track.stop()
            );
            recordingCanvasStream = null;
          }

          const blob = new Blob(recordedChunks, {
            type: mediaRecorder.mimeType || "video/webm"
          });

          recordingStarted = false;
          recordButton.classList.remove("fair-recording");
          recordButton.textContent = "HOLD TO RECORD";

          if (!blob.size) {
            cameraStatus.textContent = "Video haikurekodiwa.";
            return;
          }

          const file = new File(
            [blob],
            "fair-music-" + Date.now() + ".webm",
            { type: blob.type }
          );

          try {
            cameraStatus.textContent =
              "Video yako inapakiwa...";

            await uploadFairVideo(
              file,
              "short",
              "Recorded on FAIR MUSIC"
            );

            cameraStatus.textContent =
              "Video imepakiwa kwenye FAIR MUSIC Shorts!";

            await loadShortVideos();

          } catch (error) {
            cameraStatus.textContent =
              "Upload error: " + error.message;
          }
        };

        mediaRecorder.start(1000);

        recordButton.classList.add("fair-recording");
        recordButton.textContent =
          "🔴 RECORDING... RELEASE TO STOP";

        cameraStatus.textContent = "Unaendelea kurekodi...";

        recordingTimer = setTimeout(() => {
          stopFairRecording();
        }, recordingLimit * 1000);

      } catch (error) {
        recordingStarted = false;
        cameraStatus.textContent =
          "Recording error: " + error.message;
      }
    }

    // STOP RECORDING

    function stopFairRecording() {
      if (recordingTimer) {
        clearTimeout(recordingTimer);
        recordingTimer = null;
      }

      if (mediaRecorder && mediaRecorder.state !== "inactive") {
        mediaRecorder.stop();
      }
    }

    // HOLD TO RECORD

    recordButton.addEventListener("pointerdown", event => {
      if (cameraMode !== "video") return;

      event.preventDefault();
      startFairRecording();
    });

    recordButton.addEventListener("pointerup", stopFairRecording);
    recordButton.addEventListener("pointercancel", stopFairRecording);

    // TAKE PHOTO

    $("fairTakePhoto").addEventListener("click", () => {
      try {
        if (!cameraStream || !cameraPreview.videoWidth) {
          throw new Error("Fungua kamera kwanza.");
        }

        photoCanvas.width = cameraPreview.videoWidth;
        photoCanvas.height = cameraPreview.videoHeight;

        const ctx = photoCanvas.getContext("2d");

        ctx.filter = filterStyles[selectedFilter] || "none";

        ctx.drawImage(
          cameraPreview,
          0,
          0,
          photoCanvas.width,
          photoCanvas.height
        );

        photoCanvas.toBlob(blob => {
          if (!blob) {
            cameraStatus.textContent = "Picha haikupatikana.";
            return;
          }

          if (photoObjectUrl) {
            URL.revokeObjectURL(photoObjectUrl);
          }

          photoObjectUrl = URL.createObjectURL(blob);
          photoPreview.src = photoObjectUrl;
          photoFilter = selectedFilter;

          photoEditor.style.display = "block";

          cameraStatus.textContent =
            "Picha imepigwa. Unaweza kuihariri.";

        }, "image/jpeg", 0.92);

      } catch (error) {
        cameraStatus.textContent = error.message;
      }
    });

    // PHOTO EDITOR

    function applyPhotoFilter(filter) {
      photoFilter = filter;
      photoPreview.style.filter =
        filterStyles[filter] || "none";
    }

    $("fairPhotoWarm").addEventListener(
      "click",
      () => applyPhotoFilter("warm")
    );

    $("fairPhotoBright").addEventListener(
      "click",
      () => applyPhotoFilter("bright")
    );

    $("fairPhotoDark").addEventListener(
      "click",
      () => applyPhotoFilter("dark")
    );

    $("fairPhotoNormal").addEventListener(
      "click",
      () => applyPhotoFilter("none")
    );

    // DOWNLOAD PHOTO

    $("fairDownloadPhoto").addEventListener("click", () => {
      if (!photoObjectUrl) return;

      const image = document.createElement("canvas");
      image.width = photoCanvas.width;
      image.height = photoCanvas.height;

      const ctx = image.getContext("2d");

      ctx.filter = filterStyles[photoFilter] || "none";
      ctx.drawImage(photoCanvas, 0, 0);

      image.toBlob(blob => {
        if (!blob) return;

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download =
          "FAIR-MUSIC-PHOTO-" + Date.now() + ".jpg";

        link.click();

        setTimeout(() => URL.revokeObjectURL(url), 3000);

      }, "image/jpeg", 0.92);
    });

    // CLOSE CAMERA

    $("fairStopCamera").addEventListener("click", () => {
      if (recordingStarted) {
        stopFairRecording();
      }

      if (cameraStream) {
        cameraStream.getTracks().forEach(track => track.stop());
        cameraStream = null;
      }

      cameraPreview.srcObject = null;
      frontLight.style.display = "none";
      torchEnabled = false;

      if (photoObjectUrl) {
        URL.revokeObjectURL(photoObjectUrl);
        photoObjectUrl = null;
      }

      cameraStatus.textContent = "Camera closed.";
    });

    // INITIAL LOAD

    await loadSongs();
    await loadShortVideos();

    console.log("FAIR MUSIC app initialized successfully.");

  } catch (error) {
    const statusElement = document.getElementById("musicStatus");
    const authStatusElement = document.getElementById("authStatus");

    if (statusElement) {
      statusElement.textContent = error.message;
    }

    if (authStatusElement) {
      authStatusElement.textContent = error.message;
    }

    console.error("FAIR MUSIC error:", error);
  }
});document.addEventListener("DOMContentLoaded", async function () {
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
          const { error } = await supabase.from("user_follows").delete().eq("follower_id", currentUser.id).eq("following_id", ownerId);
          if (error) throw error;
          followedUsers.delete(ownerId);
          button.textContent = "+ Follow";
        } else {
          const { error } = await supabase.from("user_follows").insert({ follower_id: currentUser.id, following_id: ownerId });
          if (error) throw error;
          followedUsers.add(ownerId);
          button.textContent = "Following";
        }
      } catch (error) {
        shortsStatus.textContent = "Follow: " + error.message;
      }
    }

    function createShortNavigation() {
      const nav = document.createElement("div");
      nav.className = "fair-camera-controls";
      const forYou = makeShortButton("For You", "All Shorts", () => { activeShortTab = "for-you"; renderShortVideos(); });
      const following = makeShortButton("Following", "Videos from people you follow", () => { activeShortTab = "following"; renderShortVideos(); });
      const search = document.createElement("input");
      search.placeholder = "Search Shorts...";
      search.value = shortSearchText;
      search.className = "fair-short-search";
      search.addEventListener("input", () => {
        shortSearchText = search.value.toLowerCase();
        renderShortVideos();
        const newSearch = shortsList.querySelector(".fair-short-search");
        if (newSearch) { newSearch.focus(); newSearch.setSelectionRange(newSearch.value.length, newSearch.value.length); }
      });
      nav.append(forYou, following);
      shortsList.appendChild(nav);
      shortsList.appendChild(search);
    }

    function renderShortVideos() {
      if (!shortsList) return;
      shortsList.innerHTML = "";
      createShortNavigation();
      let videos = [...allShortVideos];
      if (activeShortTab === "following") videos = videos.filter(video => followedUsers.has(shortOwnerId(video)));
      if (shortSearchText) videos = videos.filter(video => shortCaption(video).toLowerCase().includes(shortSearchText) || shortDisplayName(video).toLowerCase().includes(shortSearchText));
      if (!videos.length) {
        const empty = document.createElement("p");
        empty.className = "fair-empty";
        empty.textContent = activeShortTab === "following" ? "Bado hakuna video za watu unaowafuata." : "Hakuna Shorts zilizopatikana.";
        shortsList.appendChild(empty);
        return;
      }
      videos.forEach(video => {
        const card = document.createElement("article");
        card.className = "fair-short-card";
        const stage = document.createElement("div");
        stage.className = "fair-short-stage";
        const media = document.createElement("video");
        media.className = "fair-short-video";
        media.src = shortVideoUrl(video);
        media.controls = true;
        media.playsInline = true;
        media.preload = "metadata";
        const topbar = document.createElement("div");
        topbar.className = "fair-short-topbar";
        const creator = document.createElement("span");
        creator.textContent = "@" + shortDisplayName(video);
        creator.style.color = "white";
        creator.style.fontSize = "12px";
        creator.style.alignSelf = "center";
        const followButton = makeShortButton(followedUsers.has(shortOwnerId(video)) ? "Following" : "+ Follow", "Follow creator", () => toggleFollow(video, followButton));
        followButton.className = "fair-short-follow";
        topbar.append(creator, followButton);
        const caption = document.createElement("div");
        caption.className = "fair-short-caption";
        caption.textContent = shortCaption(video);
        const actions = document.createElement("div");
        actions.className = "fair-short-actions";
        const likeCount = document.createElement("span");
        likeCount.textContent = "0";
        const likeButton = makeShortButton("♡", "Like", () => toggleShortLike(video, likeButton, likeCount));
        const commentsPanel = document.createElement("div");
        commentsPanel.className = "fair-short-comments";
        const commentList = document.createElement("div");
        commentList.className = "fair-comment-list";
        const commentButton = makeShortButton("💬", "Comments", () => {
          commentsPanel.style.display = commentsPanel.style.display === "block" ? "none" : "block";
          if (commentsPanel.style.display === "block") showShortComments(video, commentsPanel, commentList);
        });
        const shareButton = makeShortButton("↗", "Share", () => shareShort(video));
        const saveButton = makeShortButton("🔖", "Save video", () => saveShort(video, saveButton));
        actions.append(likeButton, likeCount, commentButton, shareButton, saveButton);
        const commentsTitle = document.createElement("h3");
        commentsTitle.textContent = "Comments";
        const closeComments = makeShortButton("Close", "Close comments", () => { commentsPanel.style.display = "none"; });
        const commentInput = document.createElement("input");
        commentInput.placeholder = "Write a comment...";
        const sendComment = makeShortButton("Send", "Post comment", () => addShortComment(video, commentInput, commentList, commentsPanel));
        commentsPanel.append(commentsTitle, closeComments, commentList, commentInput, sendComment);
        stage.append(media, topbar, caption, actions, commentsPanel);
        card.appendChild(stage);
        shortsList.appendChild(card);
        // LIKE COUNT - IMESAHIHISHWA video_id -> short_id
        supabase.from("short_likes").select("*", { count: "exact", head: true }).eq("short_id", video.id).then(({ count, error }) => { if (!error) likeCount.textContent = count || 0; });
        // CHECK USER LIKE - IMESAHIHISHWA video_id -> short_id
        if (currentUser) {
          supabase.from("short_likes").select("id").eq("short_id", video.id).eq("user_id", currentUser.id).maybeSingle().then(({ data }) => { if (data) likeButton.textContent = "♥"; });
        }
        if (shortOwnerId(video) === currentUser?.id) followButton.style.display = "none";
      });
    }

    // FAIR MUSIC CAMERA
    const cameraSection = document.createElement("section");
    cameraSection.className = "fair-section";
    cameraSection.innerHTML = `
      <h2>📸 FAIR MUSIC CAMERA</h2>
      <p>Rekodi video au piga picha moja kwa moja.</p>
      <div class="fair-camera">
        <div class="fair-camera-controls">
          <button id="fairStartCamera">Open Camera</button>
          <button id="fairSwitchCamera">🔄 Switch</button>
          <button id="fairFlash">⚡ Flash</button>
        </div>
        <div class="fair-camera-preview-wrap">
          <video id="fairCameraPreview" autoplay muted playsinline></video>
          <div id="fairCameraFrontLight"></div>
        </div>
        <h3>🎨 Filters</h3>
        <div class="fair-camera-controls">
          <button data-filter="none" class="fair-filter">Normal</button>
          <button data-filter="warm" class="fair-filter">Warm</button>
          <button data-filter="dark" class="fair-filter">Dark</button>
          <button data-filter="arabic" class="fair-filter">Arabic</button>
          <button data-filter="bright" class="fair-filter">Bright</button>
          <button data-filter="beauty" class="fair-filter">Beauty</button>
        </div>
        <h3>⏱️ Recording time</h3>
        <div class="fair-camera-controls">
          <button class="fair-mode-button fair-mode-active" data-seconds="15">15 Sec</button>
          <button class="fair-mode-button" data-seconds="60">60 Sec</button>
          <button class="fair-mode-button" data-seconds="600">10 Min</button>
        </div>
        <div class="fair-camera-controls">
          <button id="fairVideoMode" class="fair-mode-active">🎥 Video</button>
          <button id="fairPhotoMode">📷 Photo</button>
        </div>
        <button id="fairRecordButton">HOLD TO RECORD</button>
        <div class="fair-camera-controls">
          <button id="fairTakePhoto" style="display:none">📸 Take Photo</button>
          <button id="fairStopCamera">Close Camera</button>
        </div>
        <canvas id="fairPhotoCanvas" style="display:none"></canvas>
        <div id="fairPhotoEditor" style="display:none">
          <h3>🖼️ Photo Editor</h3>
          <img id="fairPhotoPreview" style="width:100%;max-height:400px;object-fit:contain">
          <div class="fair-camera-controls">
            <button id="fairPhotoWarm">Warm</button>
            <button id="fairPhotoBright">Bright</button>
            <button id="fairPhotoDark">Dark</button>
            <button id="fairPhotoNormal">Normal</button>
          </div>
          <button id="fairDownloadPhoto">Download Photo</button>
        </div>
        <p id="fairCameraStatus" class="fair-status">Fungua kamera kuanza.</p>
      </div>
    `;
    shortsSection.appendChild(cameraSection);

    const cameraPreview = $("fairCameraPreview");
    const cameraStatus = $("fairCameraStatus");
    const frontLight = $("fairCameraFrontLight");
    const recordButton = $("fairRecordButton");
    const photoCanvas = $("fairPhotoCanvas");
    const photoPreview = $("fairPhotoPreview");
    const photoEditor = $("fairPhotoEditor");

    let cameraStream = null;
    let mediaRecorder = null;
    let recordedChunks = [];
    let cameraFacing = "user";
    let selectedFilter = "none";
    let recordingLimit = 15;
    let cameraMode = "video";
    let recordingTimer = null;
    let recordingStarted = false;
    let torchEnabled = false;
    let photoObjectUrl = null;
    let photoFilter = "none";
    let recordingCanvasStream = null;
    let recordingAnimation = null;

    const filterStyles = {
      none: "none",
      warm: "sepia(0.25) saturate(1.3) brightness(1.05)",
      dark: "brightness(0.65) contrast(1.2)",
      arabic: "sepia(0.18) contrast(1.15) saturate(1.25)",
      bright: "brightness(1.2) saturate(1.2)",
      beauty: "brightness(1.08) contrast(0.92) saturate(1.05)"
    };

    function applyCameraFilter() { cameraPreview.style.filter = filterStyles[selectedFilter] || "none"; }

    async function openFairCamera() {
      try {
        if (!navigator.mediaDevices?.getUserMedia) throw new Error("Kamera haiwezi kufunguliwa hapa. Tumia HTTPS browser.");
        if (cameraStream) { cameraStream.getTracks().forEach(track => track.stop()); cameraStream = null; }
        torchEnabled = false;
        frontLight.style.display = "none";
        cameraStream = await navigator.mediaDevices.getUserMedia({ audio: true, video: { facingMode: { ideal: cameraFacing }, width: { ideal: 1080 }, height: { ideal: 1920 } } });
        cameraPreview.srcObject = cameraStream;
        await cameraPreview.play();
        cameraStatus.textContent = cameraFacing === "user" ? "Front camera is ready." : "Back camera is ready.";
        applyCameraFilter();
      } catch (error) {
        cameraStatus.textContent = "Camera error: " + error.message;
      }
    }

    $("fairStartCamera").addEventListener("click", openFairCamera);
    $("fairSwitchCamera").addEventListener("click", async () => {
      if (recordingStarted) { cameraStatus.textContent = "Maliza kurekodi kabla ya kubadilisha kamera."; return; }
      cameraFacing = cameraFacing === "user" ? "environment" : "user";
      await openFairCamera();
    });
    $("fairFlash").addEventListener("click", async () => {
      if (!cameraStream) { cameraStatus.textContent = "Fungua kamera kwanza."; return; }
      const videoTrack = cameraStream.getVideoTracks()[0];
      if (!videoTrack) return;
      const capabilities = videoTrack.getCapabilities?.() || {};
      if (capabilities.torch) {
        try {
          torchEnabled = !torchEnabled;
          await videoTrack.applyConstraints({ advanced: [{ torch: torchEnabled }] });
          cameraStatus.textContent = torchEnabled ? "Flash imewashwa." : "Flash imezimwa.";
        } catch (error) { cameraStatus.textContent = "Flash haijaungwa mkono na kifaa hiki."; }
      } else if (cameraFacing === "user") {
        frontLight.style.display = frontLight.style.display === "block" ? "none" : "block";
        cameraStatus.textContent = "Front screen light imebadilishwa.";
      } else {
        cameraStatus.textContent = "Flash ya simu hii haijaungwa mkono na browser.";
      }
    });

    document.querySelectorAll(".fair-filter").forEach(button => {
      button.addEventListener("click", () => {
        selectedFilter = button.dataset.filter;
        applyCameraFilter();
        document.querySelectorAll(".fair-filter").forEach(item => item.classList.remove("fair-mode-active"));
        button.classList.add("fair-mode-active");
      });
    });

    document.querySelectorAll(".fair-mode-button").forEach(button => {
      button.addEventListener("click", () => {
        recordingLimit = Number(button.dataset.seconds);
        document.querySelectorAll(".fair-mode-button").forEach(item => item.classList.remove("fair-mode-active"));
        button.classList.add("fair-mode-active");
        cameraStatus.textContent = "Recording limit: " + recordingLimit + " seconds.";
      });
    });

    $("fairVideoMode").addEventListener("click", () => {
      cameraMode = "video";
      $("fairVideoMode").classList.add("fair-mode-active");
      $("fairPhotoMode").classList.remove("fair-mode-active");
      recordButton.style.display = "block";
      $("fairTakePhoto").style.display = "none";
      cameraStatus.textContent = "Video mode selected.";
    });

    $("fairPhotoMode").addEventListener("click", () => {
      cameraMode = "photo";
      $("fairPhotoMode").classList.add("fair-mode-active");
      $("fairVideoMode").classList.remove("fair-mode-active");
      recordButton.style.display = "none";
      $("fairTakePhoto").style.display = "block";
      cameraStatus.textContent = "Photo mode selected.";
    });

    async function startFairRecording() {
      if (recordingStarted) return;
      try {
        if (!cameraStream) await openFairCamera();
        if (!cameraStream) throw new Error("Kamera haijafunguka.");
        if (!window.MediaRecorder) throw new Error("Browser hii haiungi mkono video recording.");
        if (!cameraPreview.videoWidth) throw new Error("Subiri kamera ianze vizuri kwanza.");
        recordingStarted = true;
        recordedChunks = [];
        const width = cameraPreview.videoWidth || 720;
        const height = cameraPreview.videoHeight || 1280;
        const recordingCanvas = document.createElement("canvas");
        recordingCanvas.width = width;
        recordingCanvas.height = height;
        const ctx = recordingCanvas.getContext("2d");
        function drawCameraFrame() {
          if (!recordingStarted) return;
          ctx.filter = filterStyles[selectedFilter] || "none";
          ctx.drawImage(cameraPreview, 0, 0, width, height);
          recordingAnimation = requestAnimationFrame(drawCameraFrame);
        }
        drawCameraFrame();
        recordingCanvasStream = recordingCanvas.captureStream(30);
        cameraStream.getAudioTracks().forEach(track => { recordingCanvasStream.addTrack(track); });
        const mimeTypes = ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm"];
        const supportedType = mimeTypes.find(type => MediaRecorder.isTypeSupported(type));
        mediaRecorder = new MediaRecorder(recordingCanvasStream, supportedType ? { mimeType: supportedType } : undefined);
        mediaRecorder.ondataavailable = event => { if (event.data && event.data.size > 0) recordedChunks.push(event.data); };
        mediaRecorder.onerror = event => { cameraStatus.textContent = "Recording error: " + (event.error?.message || "Unknown error."); };
        mediaRecorder.onstop = async () => {
          cancelAnimationFrame(recordingAnimation);
          if (recordingCanvasStream) { recordingCanvasStream.getTracks().forEach(track => track.stop()); recordingCanvasStream = null; }
          const blob = new Blob(recordedChunks, { type: mediaRecorder.mimeType || "video/webm" });
          recordingStarted = false;
          recordButton.classList.remove("fair-recording");
          recordButton.textContent = "HOLD TO RECORD";
          if (!blob.size) { cameraStatus.textContent = "Video haikurekodiwa."; return; }
          const file = new File([blob], "fair-music-" + Date.now() + ".webm", { type: blob.type });
          try {
            cameraStatus.textContent = "Video yako inapakiwa...";
            await uploadFairVideo(file, "Recorded on FAIR MUSIC");
            cameraStatus.textContent = "Video imepakiwa kwenye FAIR MUSIC Shorts!";
            await loadShortVideos();
          } catch (error) {
            cameraStatus.textContent = "Upload error: " + error.message;
          }
        };
        mediaRecorder.start(1000);
        recordButton.classList.add("fair-recording");
        recordButton.textContent = "🔴 RECORDING... RELEASE TO STOP";
        cameraStatus.textContent = "Unaendelea kurekodi...";
        recordingTimer = setTimeout(() => { stopFairRecording(); }, recordingLimit * 1000);
      } catch (error) {
        recordingStarted = false;
        cameraStatus.textContent = "Recording error: " + error.message;
      }
    }

    function stopFairRecording() {
      if (recordingTimer) { clearTimeout(recordingTimer); recordingTimer = null; }
      if (mediaRecorder && mediaRecorder.state !== "inactive") mediaRecorder.stop();
    }

    recordButton.addEventListener("pointerdown", event => {
      if (cameraMode !== "video") return;
      event.preventDefault();
      startFairRecording();
    });
    recordButton.addEventListener("pointerup", stopFairRecording);
    recordButton.addEventListener("pointercancel", stopFairRecording);
    recordButton.addEventListener("pointerleave", stopFairRecording);

    $("fairTakePhoto").addEventListener("click", () => {
      try {
        if (!cameraStream || !cameraPreview.videoWidth) throw new Error("Fungua kamera kwanza.");
        photoCanvas.width = cameraPreview.videoWidth;
        photoCanvas.height = cameraPreview.videoHeight;
        const ctx = photoCanvas.getContext("2d");
        ctx.filter = filterStyles[selectedFilter] || "none";
        ctx.drawImage(cameraPreview, 0, 0, photoCanvas.width, photoCanvas.height);
        photoCanvas.toBlob(blob => {
          if (!blob) { cameraStatus.textContent = "Picha haikupatikana."; return; }
          if (photoObjectUrl) URL.revokeObjectURL(photoObjectUrl);
          photoObjectUrl = URL.createObjectURL(blob);
          photoPreview.src = photoObjectUrl;
          photoFilter = selectedFilter;
          photoEditor.style.display = "block";
          cameraStatus.textContent = "Picha imepigwa. Unaweza kuihariri.";
        }, "image/jpeg", 0.92);
      } catch (error) {
        cameraStatus.textContent = error.message;
      }
    });

    function applyPhotoFilter(filter) { photoFilter = filter; photoPreview.style.filter = filterStyles[filter] || "none"; }
    $("fairPhotoWarm").addEventListener("click", () => applyPhotoFilter("warm"));
    $("fairPhotoBright").addEventListener("click", () => applyPhotoFilter("bright"));
    $("fairPhotoDark").addEventListener("click", () => applyPhotoFilter("dark"));
    $("fairPhotoNormal").addEventListener("click", () => applyPhotoFilter("none"));

    $("fairDownloadPhoto").addEventListener("click", () => {
      if (!photoObjectUrl) return;
      const image = document.createElement("canvas");
      image.width = photoCanvas.width;
      image.height = photoCanvas.height;
      const ctx = image.getContext("2d");
      ctx.filter = filterStyles[photoFilter] || "none";
      ctx.drawImage(photoCanvas, 0, 0);
      image.toBlob(blob => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "FAIR-MUSIC-PHOTO-" + Date.now() + ".jpg";
        link.click();
        setTimeout(() => URL.revokeObjectURL(url), 3000);
      }, "image/jpeg", 0.92);
    });

    $("fairStopCamera").addEventListener("click", () => {
      if (recordingStarted) stopFairRecording();
      if (cameraStream) { cameraStream.getTracks().forEach(track => track.stop()); cameraStream = null; }
      cameraPreview.srcObject = null;
      frontLight.style.display = "none";
      torchEnabled = false;
      if (photoObjectUrl) { URL.revokeObjectURL(photoObjectUrl); photoObjectUrl = null; }
      cameraStatus.textContent = "Camera closed.";
    });

    await loadSongs();
    await loadShortVideos();
    console.log("FAIR MUSIC app initialized successfully.");
  } catch (error) {
    const statusElement = document.getElementById("musicStatus");
    const authStatusElement = document.getElementById("authStatus");
    if (statusElement) statusElement.textContent = error.message;
    if (authStatusElement) authStatusElement.textContent = error.message;
    console.error("FAIR MUSIC error:", error);
  }
});