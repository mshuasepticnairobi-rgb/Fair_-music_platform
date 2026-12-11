
document.addEventListener("DOMContentLoaded", async function () {
  const main = document.querySelector("main");
  if (!main) return;

  const SITE_URL =
    "https://mshuasepticnairobi-rgb.github.io/Fair_-music_platform/";

  // =====================================
  // FAIR MUSIC ACCOUNT SECTION
  // =====================================

  const authSection = document.createElement("section");
  authSection.className = "card";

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
  // FAIR MUSIC AUDIO SECTION
  // =====================================

  const section = document.createElement("section");
  section.className = "card";

  section.innerHTML = `
    <h2>🎵 FAIR MUSIC PLAYER</h2>
    <p>Upload and share your music with the world.</p>

    <input type="file" id="musicUpload" accept="audio/*">
    <input type="text" id="songTitle" placeholder="Song title">
    <input type="text" id="songGenre" placeholder="Music genre">

    <button id="uploadSong">Upload Song</button>
    <p id="musicStatus">Connecting to FAIR MUSIC...</p>

    <h3>🎧 Available Songs</h3>
    <div id="songList"></div>
  `;

  main.appendChild(section);

  const upload = document.getElementById("musicUpload");
  const title = document.getElementById("songTitle");
  const genre = document.getElementById("songGenre");
  const uploadBtn = document.getElementById("uploadSong");
  const status = document.getElementById("musicStatus");
  const songList = document.getElementById("songList");

  const fullName = document.getElementById("fullName");
  const authEmail = document.getElementById("authEmail");
  const authPassword = document.getElementById("authPassword");
  const signUpBtn = document.getElementById("signUpBtn");
  const loginBtn = document.getElementById("loginBtn");
  const forgotBtn = document.getElementById("forgotBtn");
  const logoutBtn = document.getElementById("logoutBtn");
  const authStatus = document.getElementById("authStatus");

  const resetSection = document.getElementById("resetSection");
  const newPassword = document.getElementById("newPassword");
  const updatePasswordBtn =
    document.getElementById("updatePasswordBtn");

  let supabase;

  try {
    // =====================================
    // CONNECT TO SUPABASE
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
    // AUTHENTICATION EVENTS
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

    // =====================================
    // CREATE ACCOUNT
    // =====================================

    signUpBtn.addEventListener("click", async function () {
      try {
        const name = fullName.value.trim();
        const email = authEmail.value.trim();
        const password = authPassword.value;

        if (!name || !email || !password) {
          authStatus.textContent = "Please fill in all fields.";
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

    // =====================================
    // LOGIN
    // =====================================

    loginBtn.addEventListener("click", async function () {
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

    // =====================================
    // FORGOT PASSWORD
    // =====================================

    forgotBtn.addEventListener("click", async function () {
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

    // =====================================
    // UPDATE PASSWORD
    // =====================================

    updatePasswordBtn.addEventListener("click", async function () {
      try {
        const password = newPassword.value;

        if (password.length < 6) {
          authStatus.textContent =
            "New password must have at least 6 characters.";
          return;
        }

        updatePasswordBtn.disabled = true;
        authStatus.textContent = "Updating your password...";

        const { error } = await supabase.auth.updateUser({
          password: password
        });

        if (error) throw error;

        authStatus.textContent =
          "Password updated successfully! You can now login.";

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

    // =====================================
    // LOGOUT
    // =====================================

    logoutBtn.addEventListener("click", async function () {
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

    // =====================================
    // CHECK CURRENT LOGIN
    // =====================================

    const { data: sessionData, error: sessionError } =
      await supabase.auth.getSession();

    if (sessionError) throw sessionError;

    if (sessionData.session) {
      authStatus.textContent =
        "Logged in as " + sessionData.session.user.email;
    }

    // =====================================
    // LOAD AVAILABLE SONGS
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
        card.className = "card";

        const heading = document.createElement("h3");
        heading.textContent = song.title;

        const category = document.createElement("p");
        category.textContent = song.genre || "Music";

        const audio = document.createElement("audio");
        audio.controls = true;
        audio.src = song.audio_url;
        audio.style.width = "100%";

        const downloadBtn = document.createElement("a");
        downloadBtn.href = song.audio_url;
        downloadBtn.download = song.title + ".mp3";
        downloadBtn.textContent = "⬇️ Download Song";
        downloadBtn.style.display = "block";
        downloadBtn.style.marginTop = "10px";

        card.append(heading, category, audio, downloadBtn);
        songList.appendChild(card);
      });
    }

    // =====================================
    // UPLOAD SONG
    // =====================================

    uploadBtn.addEventListener("click", async function () {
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

        const user = authData.user;
        const safeName =
          file.name.replace(/[^a-zA-Z0-9._-]/g, "_");

        const filePath =
          `${user.id}/${Date.now()}-${safeName}`;

        uploadBtn.disabled = true;
        status.textContent = "Uploading your song...";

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

        const { error: databaseError } = await supabase
          .from("songs")
          .insert({
            artist_id: user.id,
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
    shortsSection.className = "card";

    const shortsTitle = document.createElement("h2");
    shortsTitle.textContent = "🎬 FAIR MUSIC SHORTS";

    const shortsCaption = document.createElement("input");
    shortsCaption.type = "text";
    shortsCaption.placeholder = "Write a video caption";

    const shortsFile = document.createElement("input");
    shortsFile.type = "file";
    shortsFile.accept = "video/*";

    const shortsUpload = document.createElement("button");
    shortsUpload.textContent = "Upload Short Video";

    const shortsStatus = document.createElement("p");
    shortsStatus.textContent = "Ready for video uploads.";

    const shortsList = document.createElement("div");

    shortsSection.append(
      shortsTitle,
      shortsCaption,
      shortsFile,
      shortsUpload,
      shortsStatus,
      shortsList
    );

    main.appendChild(shortsSection);

    // =====================================
    // LOAD SHORTS LIKES
    // =====================================

    async function loadLikes(shortId, likesCount, likeButton) {
      const { data: likes, error } = await supabase
        .from("short_likes")
        .select("user_id")
        .eq("short_id", shortId);

      if (error) {
        likesCount.textContent = "Likes unavailable";
        return false;
      }

      const { data: userData } = await supabase.auth.getUser();
      const currentUser = userData.user;

      const totalLikes = likes ? likes.length : 0;

      const alreadyLiked = currentUser && likes
        ? likes.some(item => item.user_id === currentUser.id)
        : false;

      likesCount.textContent =
        "❤️ " + totalLikes + " Likes";

      likeButton.textContent = alreadyLiked
        ? "❤️ Unlike"
        : "🤍 Like";

      likeButton.dataset.liked = alreadyLiked ? "true" : "false";

      return true;
    }

    // =====================================
    // LOAD SHORT VIDEOS AND COMMENTS
    // =====================================

    async function loadShortVideos() {
      shortsList.innerHTML = "";
      shortsStatus.textContent = "Loading FAIR MUSIC Shorts...";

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

      shortsStatus.textContent = "FAIR MUSIC Shorts videos";

      // =====================================
      // LOAD COMMENTS FOR EACH VIDEO
      // =====================================

      async function loadComments(shortId, commentsList) {
        commentsList.textContent = "Loading comments...";

        const { data: comments, error: commentsError } =
          await supabase
            .from("short_comments")
            .select("id,comment,created_at")
            .eq("short_id", shortId)
            .order("created_at", { ascending: true });

        if (commentsError) {
          commentsList.textContent = commentsError.message;
          return;
        }

        commentsList.innerHTML = "";

        if (!comments || comments.length === 0) {
          commentsList.textContent = "No comments yet.";
          return;
        }

        comments.forEach(item => {
          const commentText = document.createElement("p");
          commentText.textContent = "💬 " + item.comment;
          commentsList.appendChild(commentText);
        });
      }

      // =====================================
      // CREATE EACH SHORT VIDEO CARD
      // =====================================

      data.forEach(video => {
        const card = document.createElement("div");
        card.className = "card";

        const caption = document.createElement("p");
        caption.textContent =
          video.caption || "FAIR MUSIC SHORT";

        const player = document.createElement("video");
        player.src = video.video_url;
        player.controls = true;
        player.playsInline = true;
        player.preload = "metadata";
        player.style.width = "100%";
        player.style.maxHeight = "450px";

        // =====================================
        // LIKE BUTTON AND COUNT
        // =====================================

        const likeArea = document.createElement("div");
        likeArea.style.display = "flex";
        likeArea.style.alignItems = "center";
        likeArea.style.gap = "12px";
        likeArea.style.flexWrap = "wrap";
        likeArea.style.marginTop = "12px";

        const likeButton = document.createElement("button");
        likeButton.textContent = "🤍 Like";

        const likesCount = document.createElement("span");
        likesCount.textContent = "Loading likes...";

        const likeStatus = document.createElement("p");

        likeButton.addEventListener("click", async function () {
          try {
            likeButton.disabled = true;
            likeStatus.textContent = "Updating like...";

            const { data: userData, error: userError } =
              await supabase.auth.getUser();

            if (userError) throw userError;

            if (!userData.user) {
              throw new Error("Please login to like this video.");
            }

            const userId = userData.user.id;
            const isLiked = likeButton.dataset.liked === "true";

            if (isLiked) {
              const { error: deleteError } = await supabase
                .from("short_likes")
                .delete()
                .eq("short_id", video.id)
                .eq("user_id", userId);

              if (deleteError) throw deleteError;

              likeStatus.textContent = "Like removed.";
            } else {
              const { error: insertError } = await supabase
                .from("short_likes")
                .insert({
                  short_id: video.id,
                  user_id: userId
                });

              if (insertError) throw insertError;

              likeStatus.textContent = "You liked this video! ❤️";
            }

            await loadLikes(video.id, likesCount, likeButton);

          } catch (error) {
            likeStatus.textContent =
              "Like error: " + error.message;
          } finally {
            likeButton.disabled = false;
          }
        });

        // =====================================
        // SHARE BUTTON
        // =====================================

        const shareButton = document.createElement("button");
        shareButton.textContent = "🔗 Share";

        const shareStatus = document.createElement("p");

        shareButton.addEventListener("click", async function () {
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

              shareStatus.textContent = "Share menu opened.";
            } else if (navigator.clipboard &&
                       navigator.clipboard.writeText) {
              await navigator.clipboard.writeText(shareText);

              shareStatus.textContent =
                "Share link copied. You can paste it into WhatsApp.";
            } else {
              window.prompt("Copy this FAIR MUSIC share link:", shareText);
              shareStatus.textContent =
                "Copy the link and share it.";
            }

          } catch (error) {
            if (error.name === "AbortError") {
              shareStatus.textContent = "Sharing cancelled.";
            } else {
              shareStatus.textContent =
                "Share error: " + error.message;
            }
          }
        });

        likeArea.append(likeButton, likesCount, shareButton);

        // =====================================
        // COMMENTS AREA
        // =====================================

        const commentsTitle = document.createElement("h3");
        commentsTitle.textContent = "💬 Comments";

        const commentsList = document.createElement("div");

        const commentInput = document.createElement("textarea");
        commentInput.placeholder = "Write your comment...";
        commentInput.maxLength = 1000;
        commentInput.style.width = "100%";

        const commentButton = document.createElement("button");
        commentButton.textContent = "Send Comment";

        const commentStatus = document.createElement("p");

        // =====================================
        // SEND COMMENT
        // =====================================

        commentButton.addEventListener("click", async function () {
          const comment = commentInput.value.trim();

          if (!comment) {
            commentStatus.textContent =
              "Please write a comment first.";
            return;
          }

          try {
            commentButton.disabled = true;
            commentStatus.textContent = "Sending comment...";

            const { data: userData, error: userError } =
              await supabase.auth.getUser();

            if (userError) throw userError;

            if (!userData.user) {
              throw new Error("Please login to leave a comment.");
            }

            const { error: saveError } = await supabase
              .from("short_comments")
              .insert({
                short_id: video.id,
                user_id: userData.user.id,
                comment: comment
              });

            if (saveError) throw saveError;

            commentInput.value = "";
            commentStatus.textContent =
              "Comment sent successfully!";

            await loadComments(video.id, commentsList);

          } catch (error) {
            commentStatus.textContent =
              "Comment error: " + error.message;
          } finally {
            commentButton.disabled = false;
          }
        });

        // =====================================
        // ADD ALL SHORTS ELEMENTS
        // =====================================

        card.append(
          caption,
          player,
          likeArea,
          likeStatus,
          shareStatus,
          commentsTitle,
          commentsList,
          commentInput,
          commentButton,
          commentStatus
        );

        shortsList.appendChild(card);

        loadLikes(video.id, likesCount, likeButton);
        loadComments(video.id, commentsList);
      });
    }

    // =====================================
    // UPLOAD SHORT VIDEO
    // =====================================

    shortsUpload.addEventListener("click", async function () {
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

      shortsUpload.disabled = true;
      shortsStatus.textContent = "Uploading video...";

      try {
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
    // LOAD SHORTS AND SONGS
    // =====================================

    await loadShortVideos();
    await loadSongs();

  } catch (error) {
    status.textContent = error.message;
    authStatus.textContent = error.message;
  }
});
