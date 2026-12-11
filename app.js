
document.addEventListener("DOMContentLoaded", async function () {
  const main = document.querySelector("main");
  if (!main) return;

  const SITE_URL =
    "https://mshuasepticnairobi-rgb.github.io/Fair_-music_platform/";

  // =====================================
  // FAIR MUSIC DESIGN
  // =====================================

  const style = document.createElement("style");
  style.textContent = `
    .fair-section {
      background: #101010;
      color: #fff;
      border: 1px solid #292929;
      border-radius: 16px;
      padding: 16px;
      margin: 18px 0;
    }

    .fair-section h2,
    .fair-short-comments h3 {
      color: #d8b34a;
    }

    .fair-section input,
    .fair-section textarea {
      display: block;
      width: 100%;
      box-sizing: border-box;
      padding: 12px;
      margin: 10px 0;
      border: 1px solid #444;
      border-radius: 9px;
      background: #202020;
      color: white;
    }

    .fair-section button {
      background: #d8b34a;
      color: #111;
      border: 0;
      border-radius: 9px;
      padding: 11px 15px;
      margin: 5px 4px 5px 0;
      font-weight: bold;
      cursor: pointer;
    }

    .fair-section button:disabled {
      opacity: .5;
    }

    .fair-song-card {
      background: #1b1b1b;
      border-radius: 12px;
      padding: 13px;
      margin: 12px 0;
    }

    .fair-song-card audio {
      width: 100%;
    }

    .fair-shorts-feed {
      display: flex;
      flex-direction: column;
      gap: 22px;
    }

    .fair-short-card {
      background: #080808;
      color: white;
      border: 1px solid #292929;
      border-radius: 15px;
      overflow: hidden;
      margin: 12px 0;
    }

    .fair-short-stage {
      position: relative;
      width: 100%;
      max-width: 470px;
      height: min(75vh, 680px);
      min-height: 430px;
      margin: auto;
      background: #000;
      overflow: hidden;
    }

    .fair-short-video {
      width: 100%;
      height: 100%;
      object-fit: contain;
      background: #000;
    }

    .fair-short-caption {
      position: absolute;
      left: 12px;
      right: 85px;
      bottom: 15px;
      z-index: 2;
      color: white;
      font-weight: bold;
      text-shadow: 0 2px 5px #000;
      overflow-wrap: anywhere;
    }

    .fair-short-actions {
      position: absolute;
      right: 10px;
      bottom: 65px;
      z-index: 3;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12px;
    }

    .fair-short-actions button {
      width: 53px;
      min-height: 48px;
      border-radius: 50%;
      padding: 7px;
      margin: 0;
      background: rgba(35,35,35,.85);
      color: white;
      border: 1px solid #777;
      font-size: 19px;
    }

    .fair-short-actions span {
      color: white;
      font-size: 12px;
      text-shadow: 0 1px 4px black;
    }

    .fair-short-comments {
      padding: 13px;
      background: #151515;
    }

    .fair-comment-list {
      max-height: 220px;
      overflow-y: auto;
    }

    .fair-comment-list p {
      border-bottom: 1px solid #333;
      padding: 9px 0;
      overflow-wrap: anywhere;
    }

    .fair-status {
      color: #d8b34a;
      font-size: 14px;
    }

    @media (max-width: 600px) {
      .fair-short-stage {
        height: 70vh;
        min-height: 400px;
      }
    }
  `;

  document.head.appendChild(style);

  // =====================================
  // ACCOUNT SECTION
  // =====================================

  const authSection = document.createElement("section");
  authSection.className = "fair-section";

  authSection.innerHTML = `
    <h2>👤 FAIR MUSIC ACCOUNT</h2>
    <input type="text" id="fullName" placeholder="Full name">
    <input type="email" id="authEmail" placeholder="Email address">
    <input type="password" id="authPassword" placeholder="Password">

    <button id="signUpBtn">Create Account</button>
    <button id="loginBtn">Login</button>
    <button id="forgotBtn">Forgot Password?</button>
    <button id="logoutBtn">Logout</button>

    <div id="resetSection" style="display:none;">
      <h3>🔐 Reset Your Password</h3>
      <input type="password" id="newPassword"
        placeholder="New password (minimum 6 characters)">
      <button id="updatePasswordBtn">Save New Password</button>
    </div>

    <p id="authStatus">Create an account or login.</p>
  `;

  main.appendChild(authSection);

  // =====================================
  // AUDIO SECTION
  // =====================================

  const audioSection = document.createElement("section");
  audioSection.className = "fair-section";

  audioSection.innerHTML = `
    <h2>🎵 FAIR MUSIC PLAYER</h2>
    <p>Upload and share your music with the world.</p>

    <input type="file" id="musicUpload" accept="audio/*">
    <input type="text" id="songTitle" placeholder="Song title">
    <input type="text" id="songGenre" placeholder="Music genre">

    <button id="uploadSong">Upload Song</button>

    <p id="musicStatus" class="fair-status">Connecting...</p>

    <h3>🎧 Available Songs</h3>
    <div id="songList"></div>
  `;

  main.appendChild(audioSection);

  const $ = id => document.getElementById(id);

  const upload = $("musicUpload");
  const title = $("songTitle");
  const genre = $("songGenre");
  const uploadBtn = $("uploadSong");
  const status = $("musicStatus");
  const songList = $("songList");

  const fullName = $("fullName");
  const authEmail = $("authEmail");
  const authPassword = $("authPassword");
  const signUpBtn = $("signUpBtn");
  const loginBtn = $("loginBtn");
  const forgotBtn = $("forgotBtn");
  const logoutBtn = $("logoutBtn");
  const authStatus = $("authStatus");
  const resetSection = $("resetSection");
  const newPassword = $("newPassword");
  const updatePasswordBtn = $("updatePasswordBtn");

  let supabase;

  try {
    // =====================================
    // SUPABASE CONNECTION
    // =====================================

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

    // =====================================
    // AUTHENTICATION
    // =====================================

    supabase.auth.onAuthStateChange((event, session) => {
      if (event === "PASSWORD_RECOVERY") {
        resetSection.style.display = "block";
        authStatus.textContent =
          "Enter your new password below.";
      }

      if (event === "SIGNED_IN" && session) {
        authStatus.textContent =
          "Welcome to FAIR MUSIC: " + session.user.email;
      }

      if (event === "SIGNED_OUT") {
        authStatus.textContent =
          "You have logged out successfully.";
      }
    });

    signUpBtn.addEventListener("click", async () => {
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

        signUpBtn.disabled = true;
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
        signUpBtn.disabled = false;
      }
    });

    loginBtn.addEventListener("click", async () => {
      try {
        const email = authEmail.value.trim();
        const password = authPassword.value;

        if (!email || !password) {
          authStatus.textContent =
            "Enter your email and password.";
          return;
        }

        loginBtn.disabled = true;
        authStatus.textContent = "Logging in...";

        const { data, error } =
          await supabase.auth.signInWithPassword({
            email,
            password
          });

        if (error) throw error;

        authStatus.textContent =
          "Welcome back, " + data.user.email + "!";

      } catch (error) {
        authStatus.textContent =
          "Login error: " + error.message;
      } finally {
        loginBtn.disabled = false;
      }
    });

    forgotBtn.addEventListener("click", async () => {
      try {
        const email = authEmail.value.trim();

        if (!email) {
          authStatus.textContent =
            "Enter your email address first.";
          return;
        }

        forgotBtn.disabled = true;
        authStatus.textContent =
          "Sending password recovery email...";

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
        forgotBtn.disabled = false;
      }
    });

    updatePasswordBtn.addEventListener("click", async () => {
      try {
        const password = newPassword.value;

        if (password.length < 6) {
          authStatus.textContent =
            "New password must have at least 6 characters.";
          return;
        }

        updatePasswordBtn.disabled = true;
        authStatus.textContent = "Updating your password...";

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
        updatePasswordBtn.disabled = false;
      }
    });

    logoutBtn.addEventListener("click", async () => {
      try {
        const { error } = await supabase.auth.signOut();

        if (error) throw error;

        authStatus.textContent =
          "You have logged out successfully.";

      } catch (error) {
        authStatus.textContent =
          "Logout error: " + error.message;
      }
    });

    const { data: sessionData, error: sessionError } =
      await supabase.auth.getSession();

    if (sessionError) throw sessionError;

    if (sessionData.session) {
      authStatus.textContent =
        "Logged in as " + sessionData.session.user.email;
    }

    // =====================================
    // LOAD SONGS
    // =====================================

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
        heading.textContent = song.title;

        const category = document.createElement("p");
        category.textContent = song.genre || "Music";

        const audio = document.createElement("audio");
        audio.controls = true;
        audio.src = song.audio_url;

        const downloadBtn = document.createElement("a");
        downloadBtn.href = song.audio_url;
        downloadBtn.download = song.title + ".mp3";
        downloadBtn.textContent = "⬇️ Download Song";
        downloadBtn.style.display = "block";
        downloadBtn.style.marginTop = "10px";

        card.append(
          heading,
          category,
          audio,
          downloadBtn
        );

        songList.appendChild(card);
      });
    }

    // =====================================
    // UPLOAD SONG
    // =====================================

    uploadBtn.addEventListener("click", async () => {
      try {
        const { data: authData, error: authError } =
          await supabase.auth.getUser();

        if (authError || !authData.user) {
          status.textContent =
            "Please login before uploading.";
          return;
        }

        const file = upload.files[0];
        const songName = title.value.trim();

        if (!file || !songName) {
          status.textContent =
            "Choose a song and enter its title.";
          return;
        }

        if (!file.type.startsWith("audio/")) {
          status.textContent =
            "Please select an audio file.";
          return;
        }

        const safeName =
          file.name.replace(/[^a-zA-Z0-9._-]/g, "_");

        const filePath =
          `${authData.user.id}/${Date.now()}-${safeName}`;

        uploadBtn.disabled = true;
        status.textContent = "Uploading your song...";

        const { error: storageError } =
          await supabase.storage
            .from("Fair_Music_audio")
            .upload(filePath, file, {
              contentType: file.type,
              upsert: false
            });

        if (storageError) throw storageError;

        const { data: urlData } =
          supabase.storage
            .from("Fair_Music_audio")
            .getPublicUrl(filePath);

        const { error: databaseError } =
          await supabase.from("songs").insert({
            artist_id: authData.user.id,
            title: songName,
            genre: genre.value.trim(),
            audio_url: urlData.publicUrl,
            plays: 0
          });

        if (databaseError) throw databaseError;

        status.textContent =
          "Song uploaded successfully! 🎉";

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

    // =====================================
    // FAIR MUSIC SHORTS SECTION
    // =====================================

    const shortsSection = document.createElement("section");
    shortsSection.className = "fair-section";

    shortsSection.innerHTML = `
      <h2>🎬 FAIR MUSIC SHORTS</h2>
      <p>Share your funny moments, music and videos.</p>

      <input type="text" id="shortsCaption"
        placeholder="Write a video caption">

      <input type="file" id="shortsFile" accept="video/*">

      <button id="shortsUpload">Upload Short Video</button>

      <p id="shortsStatus" class="fair-status">
        Ready for video uploads.
      </p>

      <div id="shortsList" class="fair-shorts-feed"></div>
    `;

    main.appendChild(shortsSection);

    const shortsCaption = $("shortsCaption");
    const shortsFile = $("shortsFile");
    const shortsUpload = $("shortsUpload");
    const shortsStatus = $("shortsStatus");
    const shortsList = $("shortsList");

    // =====================================
    // LOAD LIKES
    // =====================================

    async function loadLikes(shortId, likesCount, likeButton) {
      const { data: likes, error } = await supabase
        .from("short_likes")
        .select("user_id")
        .eq("short_id", shortId);

      if (error) {
        likesCount.textContent = "Likes unavailable";
        return;
      }

      const { data: userData } =
        await supabase.auth.getUser();

      const currentUser = userData.user;
      const totalLikes = likes ? likes.length : 0;

      const alreadyLiked = currentUser && likes
        ? likes.some(item =>
            item.user_id === currentUser.id
          )
        : false;

      likesCount.textContent = totalLikes + " Likes";

      likeButton.textContent =
        alreadyLiked ? "❤️" : "🤍";

      likeButton.dataset.liked =
        alreadyLiked ? "true" : "false";
    }

    // =====================================
    // LOAD COMMENTS
    // =====================================

    async function loadComments(
      shortId,
      commentsList,
      commentsTitle
    ) {
      commentsList.textContent = "Loading comments...";

      const { data, error } = await supabase
        .from("short_comments")
        .select("id,comment,created_at")
        .eq("short_id", shortId)
        .order("created_at", { ascending: true });

      if (error) {
        commentsList.textContent = error.message;
        return;
      }

      commentsList.innerHTML = "";

      const total = data ? data.length : 0;

      commentsTitle.textContent =
        "💬 Comments (" + total + ")";

      if (!data || data.length === 0) {
        commentsList.textContent = "No comments yet.";
        return;
      }

      data.forEach(item => {
        const comment = document.createElement("p");
        comment.textContent = "💬 " + item.comment;
        commentsList.appendChild(comment);
      });
    }

    // =====================================
    // LOAD SAVES
    // =====================================

    async function loadSaves(
      shortId,
      saveButton,
      savesCount
    ) {
      savesCount.textContent = "Loading...";

      try {
        const { data: count, error: countError } =
          await supabase.rpc("get_short_save_count", {
            p_short_id: shortId
          });

        if (countError) throw countError;

        savesCount.textContent =
          Number(count || 0) + " Saves";

        const { data: userData, error: userError } =
          await supabase.auth.getUser();

        if (userError) throw userError;

        if (!userData.user) {
          saveButton.textContent = "🔖";
          saveButton.dataset.saved = "false";
          return;
        }

        const { data, error } = await supabase
          .from("short_saves")
          .select("id")
          .eq("short_id", shortId)
          .eq("user_id", userData.user.id)
          .maybeSingle();

        if (error) throw error;

        const saved = !!data;

        saveButton.dataset.saved =
          saved ? "true" : "false";

        saveButton.textContent =
          saved ? "🔖" : "＋";

      } catch (error) {
        savesCount.textContent = "Saves unavailable";
        console.error("FAIR MUSIC Save error:", error);
      }
    }

    // =====================================
    // LOAD SHORT VIDEOS
    // =====================================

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

      if (!data || data.length === 0) {
        shortsStatus.textContent =
          "No Shorts videos yet. Upload the first video!";
        return;
      }

      shortsStatus.textContent =
        "Enjoy FAIR MUSIC Shorts!";

      data.forEach(video => {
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

        const caption = document.createElement("div");
        caption.className = "fair-short-caption";
        caption.textContent =
          "🎬 " + (video.caption || "FAIR MUSIC SHORT");

        const actions = document.createElement("div");
        actions.className = "fair-short-actions";

        // LIKE BUTTON

        const likeButton = document.createElement("button");
        likeButton.textContent = "🤍";
        likeButton.setAttribute("aria-label", "Like video");

        const likesCount = document.createElement("span");
        likesCount.textContent = "Loading...";

        // SHARE BUTTON

        const shareButton = document.createElement("button");
        shareButton.textContent = "↗";
        shareButton.setAttribute("aria-label", "Share video");

        const shareLabel = document.createElement("span");
        shareLabel.textContent = "Share";

        // SAVE BUTTON

        const saveButton = document.createElement("button");
        saveButton.textContent = "＋";
        saveButton.setAttribute("aria-label", "Save video");

        const savesCount = document.createElement("span");
        savesCount.textContent = "Loading...";

        const likeStatus = document.createElement("p");
        likeStatus.className = "fair-status";

        const shareStatus = document.createElement("p");
        shareStatus.className = "fair-status";

        const saveStatus = document.createElement("p");
        saveStatus.className = "fair-status";

        actions.append(
          likeButton,
          likesCount,
          shareButton,
          shareLabel,
          saveButton,
          savesCount
        );

        stage.append(player, caption, actions);

        // =====================================
        // LIKE / UNLIKE
        // =====================================

        likeButton.addEventListener("click", async () => {
          try {
            likeButton.disabled = true;

            const { data: userData, error: userError } =
              await supabase.auth.getUser();

            if (userError) throw userError;

            if (!userData.user) {
              throw new Error(
                "Please login to like this video."
              );
            }

            const userId = userData.user.id;
            const isLiked =
              likeButton.dataset.liked === "true";

            if (isLiked) {
              const { error } = await supabase
                .from("short_likes")
                .delete()
                .eq("short_id", video.id)
                .eq("user_id", userId);

              if (error) throw error;

              likeStatus.textContent = "Like removed.";

            } else {
              const { error } = await supabase
                .from("short_likes")
                .insert({
                  short_id: video.id,
                  user_id: userId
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

        // =====================================
        // SHARE
        // =====================================

        shareButton.addEventListener("click", async () => {
          try {
            const shareText =
              (video.caption ||
                "Watch this FAIR MUSIC Short!") +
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

            } else if (
              navigator.clipboard &&
              navigator.clipboard.writeText
            ) {
              await navigator.clipboard.writeText(shareText);

              shareStatus.textContent =
                "Share link copied.";

            } else {
              window.prompt(
                "Copy this FAIR MUSIC share link:",
                shareText
              );
            }

          } catch (error) {
            if (error.name === "AbortError") {
              shareStatus.textContent =
                "Sharing cancelled.";
            } else {
              shareStatus.textContent =
                "Share error: " + error.message;
            }
          }
        });

        // =====================================
        // SAVE / UNSAVE
        // =====================================

        saveButton.addEventListener("click", async () => {
          try {
            saveButton.disabled = true;

            const { data: userData, error: userError } =
              await supabase.auth.getUser();

            if (userError) throw userError;

            if (!userData.user) {
              throw new Error(
                "Please login to save this video."
              );
            }

            const userId = userData.user.id;
            const alreadySaved =
              saveButton.dataset.saved === "true";

            if (alreadySaved) {
              const { error } = await supabase
                .from("short_saves")
                .delete()
                .eq("short_id", video.id)
                .eq("user_id", userId);

              if (error) throw error;

              saveStatus.textContent =
                "Video removed from Saved.";

            } else {
              const { error } = await supabase
                .from("short_saves")
                .insert({
                  short_id: video.id,
                  user_id: userId
                });

              if (error) throw error;

              saveStatus.textContent =
                "Video saved successfully! 🔖";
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

        // =====================================
        // COMMENTS AREA
        // =====================================

        const commentsArea = document.createElement("div");
        commentsArea.className = "fair-short-comments";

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

        // SEND COMMENT

        commentButton.addEventListener("click", async () => {
          const comment = commentInput.value.trim();

          if (!comment) {
            commentStatus.textContent =
              "Please write a comment first.";
            return;
          }

          try {
            commentButton.disabled = true;
            commentStatus.textContent =
              "Sending comment...";

            const { data: userData, error: userError } =
              await supabase.auth.getUser();

            if (userError) throw userError;

            if (!userData.user) {
              throw new Error(
                "Please login to leave a comment."
              );
            }

            const { error } = await supabase
              .from("short_comments")
              .insert({
                short_id: video.id,
                user_id: userData.user.id,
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

        commentsArea.append(
          commentsTitle,
          commentsList,
          commentInput,
          commentButton,
          commentStatus,
          saveStatus
        );

        card.append(
          stage,
          likeStatus,
          shareStatus,
          commentsArea
        );

        shortsList.appendChild(card);

        // LOAD ALL SHORT DATA

        loadLikes(
          video.id,
          likesCount,
          likeButton
        );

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
      });
    }

    // =====================================
    // UPLOAD SHORT VIDEO
    // =====================================

    shortsUpload.addEventListener("click", async () => {
      const file = shortsFile.files[0];

      if (!file) {
        shortsStatus.textContent =
          "Please select a video first.";
        return;
      }

      if (!file.type.startsWith("video/")) {
        shortsStatus.textContent =
          "Please select a valid video file.";
        return;
      }

      try {
        shortsUpload.disabled = true;
        shortsStatus.textContent = "Uploading video...";

        const { data: userData, error: userError } =
          await supabase.auth.getUser();

        if (userError) throw userError;

        if (!userData.user) {
          throw new Error("Please login first.");
        }

        const safeName =
          file.name.replace(/[^a-zA-Z0-9._-]/g, "_");

        const filePath =
          userData.user.id + "/" +
          Date.now() + "-" + safeName;

        const { error: uploadError } =
          await supabase.storage
            .from("Fair_Music_video")
            .upload(filePath, file, {
              contentType: file.type,
              upsert: false
            });

        if (uploadError) throw uploadError;

        const { data: urlData } =
          supabase.storage
            .from("Fair_Music_video")
            .getPublicUrl(filePath);

        const { error: saveError } =
          await supabase.from("short_videos").insert({
            user_id: userData.user.id,
            caption: shortsCaption.value.trim(),
            video_url: urlData.publicUrl
          });

        if (saveError) throw saveError;

        shortsStatus.textContent =
          "Video uploaded successfully! 🎉";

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

    // =====================================
    // INITIAL LOAD
    // =====================================

    await loadShortVideos();
    await loadSongs();

  } catch (error) {
    status.textContent = error.message;
    authStatus.textContent = error.message;
    console.error("FAIR MUSIC error:", error);
  }
});
