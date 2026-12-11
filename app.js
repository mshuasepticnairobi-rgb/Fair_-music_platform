
document.addEventListener("DOMContentLoaded", async () => {
  if (window.__FAIR_MUSIC_STARTED) return;
  const main = document.querySelector("main");
  if (!main) return;
  window.__FAIR_MUSIC_STARTED = true;

  const $ = id => document.getElementById(id);
  const SITE_URL = "https://mshuasepticnairobi-rgb.github.io/Fair_-music_platform/";

  const style = document.createElement("style");
  style.textContent = `
    .fair-section{padding:16px;margin:15px auto;max-width:850px;background:#171717;color:white;border-radius:14px}
    .fair-section input,.fair-section textarea{box-sizing:border-box;width:100%;padding:12px;margin:6px 0;background:#292929;color:white;border:1px solid #555;border-radius:8px}
    .fair-section button{padding:10px 14px;margin:5px;background:#d8b34a;color:#111;border:0;border-radius:8px;font-weight:bold}
    .fair-status{color:#e4c15b;font-size:13px}
    .fair-song,.fair-short-card{background:#242424;padding:12px;margin:12px 0;border-radius:12px}
    .fair-song audio{width:100%;margin-top:8px}
    .fair-short-stage{position:relative;height:620px;max-height:80vh;background:#080808;border-radius:14px;overflow:hidden}
    .fair-short-stage video{width:100%;height:100%;object-fit:contain;background:#080808}
    .fair-short-caption{position:absolute;bottom:12px;left:12px;right:80px;color:white;text-shadow:0 2px 5px black;z-index:2}
    .fair-short-actions{position:absolute;right:8px;bottom:55px;display:flex;flex-direction:column;align-items:center;z-index:3}
    .fair-short-actions button{background:#222;color:white;border:1px solid #777;border-radius:50%;width:44px;height:44px;padding:4px}
    .fair-short-comments{display:none;position:absolute;bottom:0;left:0;right:0;max-height:65%;overflow:auto;background:#171717;padding:14px;z-index:5;border-radius:15px 15px 0 0}
    .fair-short-comments input{width:75%}
    .fair-comment-list p{border-bottom:1px solid #444;padding:7px}
  `;
  document.head.appendChild(style);

  function section(id, html) {
    const el = document.createElement("section");
    el.id = id;
    el.className = "fair-section";
    el.innerHTML = html;
    main.appendChild(el);
    return el;
  }

  section("fairAccount", `
    <h2>👤 FAIR MUSIC ACCOUNT</h2>
    <input id="fairName" placeholder="Full name">
    <input id="fairEmail" type="email" placeholder="Email">
    <input id="fairPassword" type="password" placeholder="Password">
    <button id="fairSignup">Create Account</button>
    <button id="fairLogin">Login</button>
    <button id="fairForgot">Forgot Password?</button>
    <button id="fairLogout">Logout</button>
    <div id="fairReset" style="display:none">
      <input id="fairNewPassword" type="password" placeholder="New password">
      <button id="fairUpdatePassword">Save Password</button>
    </div>
    <p id="fairAuthStatus" class="fair-status">Login or create an account.</p>
  `);

  section("fairAudio", `
    <h2>🎵 FAIR MUSIC AUDIO</h2>
    <input id="fairSongTitle" placeholder="Song title">
    <input id="fairSongGenre" placeholder="Genre">
    <input id="fairSongFile" type="file" accept="audio/*">
    <button id="fairUploadSong">Upload Song</button>
    <p id="fairMusicStatus" class="fair-status"></p>
    <h3>Available Songs</h3>
    <div id="fairSongList"></div>
  `);

  section("fairShorts", `
    <h2>🎬 FAIR MUSIC SHORTS</h2>
    <input id="fairShortCaption" placeholder="Write a caption">
    <input id="fairShortFile" type="file" accept="video/*">
    <button id="fairUploadShort">Upload Video</button>
    <p id="fairShortStatus" class="fair-status"></p>
    <div>
      <button id="fairForYou">For You</button>
      <button id="fairFollowing">Following</button>
      <button id="fairSearchButton">Search</button>
    </div>
    <input id="fairShortSearch" placeholder="Search videos..." style="display:none">
    <div id="fairShortList"></div>
  `);

  const authStatus = $("fairAuthStatus");
  const musicStatus = $("fairMusicStatus");
  const shortStatus = $("fairShortStatus");
  const songList = $("fairSongList");
  const shortList = $("fairShortList");

  let supabase;
  let currentUser = null;
  let allShortVideos = [];
  let followedUsers = new Set();
  let activeShortTab = "for-you";

  try {
    for (let i = 0; i < 40 && !window.fairSupabase; i++) {
      await new Promise(resolve => setTimeout(resolve, 250));
    }
    supabase = window.fairSupabase;
    if (!supabase) throw new Error("Supabase haijaunganishwa. Angalia index.html.");

    async function refreshUser() {
      const { data, error } = await supabase.auth.getUser();
      if (error) throw error;
      currentUser = data.user || null;
      authStatus.textContent = currentUser
        ? "Umeingia: " + currentUser.email
        : "Hujaingia kwenye akaunti.";
      await loadFollowedUsers();
    }

    async function loadFollowedUsers() {
      followedUsers = new Set();
      if (!currentUser) return;
      const { data, error } = await supabase
        .from("user_follows")
        .select("following_id")
        .eq("follower_id", currentUser.id);
      if (!error) (data || []).forEach(row => followedUsers.add(row.following_id));
    }

    $("fairSignup").onclick = async () => {
      const email = $("fairEmail").value.trim();
      const password = $("fairPassword").value;
      if (!email || !password) {
        authStatus.textContent = "Weka email na password.";
        return;
      }
      const { error } = await supabase.auth.signUp({
        email, password,
        options: { data: { full_name: $("fairName").value.trim() } }
      });
      authStatus.textContent = error ? error.message : "Angalia email yako kuthibitisha akaunti.";
    };

    $("fairLogin").onclick = async () => {
      const { error } = await supabase.auth.signInWithPassword({
        email: $("fairEmail").value.trim(),
        password: $("fairPassword").value
      });
      authStatus.textContent = error ? error.message : "Login imefanikiwa.";
      if (!error) await refreshUser();
    };

    $("fairForgot").onclick = async () => {
      const email = $("fairEmail").value.trim();
      if (!email) {
        authStatus.textContent = "Weka email kwanza.";
        return;
      }
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: SITE_URL
      });
      authStatus.textContent = error ? error.message : "Tumekutumia link ya kubadilisha password.";
    };

    $("fairUpdatePassword").onclick = async () => {
      const password = $("fairNewPassword").value;
      if (password.length < 6) {
        authStatus.textContent = "Password iwe na herufi angalau 6.";
        return;
      }
      const { error } = await supabase.auth.updateUser({ password });
      authStatus.textContent = error ? error.message : "Password imebadilishwa.";
    };

    $("fairLogout").onclick = async () => {
      const { error } = await supabase.auth.signOut();
      authStatus.textContent = error ? error.message : "Umetoka kwenye akaunti.";
      if (!error) {
        currentUser = null;
        await loadFollowedUsers();
      }
    };

    supabase.auth.onAuthStateChange(async () => {
      await refreshUser();
      await loadShortVideos();
    });

    async function loadSongs() {
      songList.innerHTML = "<p>Inapakia nyimbo...</p>";
      const { data, error } = await supabase
        .from("songs")
        .select("id,title,genre,audio_url,plays")
        .order("created_at", { ascending: false });

      if (error) {
        songList.textContent = error.message;
        return;
      }
      songList.innerHTML = "";
      if (!data || !data.length) {
        songList.innerHTML = "<p>Bado hakuna nyimbo.</p>";
        return;
      }

      data.forEach(song => {
        const card = document.createElement("div");
        card.className = "fair-song";
        const heading = document.createElement("h3");
        heading.textContent = song.title || "Untitled song";
        const category = document.createElement("p");
        category.textContent = (song.genre || "Music") + " • Plays: " + (song.plays || 0);
        const audio = document.createElement("audio");
        audio.controls = true;
        audio.src = song.audio_url;
        const download = document.createElement("a");
        download.href = song.audio_url;
        download.download = "";
        download.textContent = "Download Song";
        download.style.display = "block";
        download.style.marginTop = "10px";
        card.append(heading, category, audio, download);
        songList.appendChild(card);
      });
    }

    $("fairUploadSong").onclick = async () => {
      if (!currentUser) {
        musicStatus.textContent = "Login first to upload a song.";
        return;
      } kwanza kupakia wimbo.";
        return;
      }
      const file = $("fairSongFile").files[0];
      const songTitle = $("fairSongTitle").value.trim();
      if (!file || !songTitle) {
        musicStatus.textContent = "Weka jina la wimbo na chagua audio.";
        return;
      }
      musicStatus.textContent = "Inapakia wimbo...";
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
      const path = currentUser.id + "/" + Date.now() + "_" + safeName;
      const { error: uploadError } = await supabase.storage
        .from("Fair_Music_audio")
        .upload(path, file, { upsert: false });

      if (uploadError) {
        musicStatus.textContent = uploadError.message;
        return;
      }
      const { data: urlData } = supabase.storage
        .from("Fair_Music_audio")
        .getPublicUrl(path);

      const { error } = await supabase.from("songs").insert({
        artist_id: currentUser.id,
        title: songTitle,
        genre: $("fairSongGenre").value.trim(),
        audio_url: urlData.publicUrl,
        plays: 0
      });

      if (error) {
        musicStatus.textContent = error.message;
        return;
      }
      musicStatus.textContent = "Wimbo umepakiwa!";
      $("fairSongTitle").value = "";
      $("fairSongGenre").value = "";
      $("fairSongFile").value = "";
      await loadSongs();
    };

    async function loadLikes(shortId) {
      const { data } = await supabase.from("short_likes")
        .select("user_id").eq("short_id", shortId);
      const rows = data || [];
      return {
        count: rows.length,
        liked: !!currentUser && rows.some(row => row.user_id === currentUser.id)
      };
    }

    async function loadSaves(shortId) {
      const { data } = await supabase.from("short_saves")
        .select("user_id").eq("short_id", shortId);
      const rows = data || [];
      return {
        count: rows.length,
        saved: !!currentUser && rows.some(row => row.user_id === currentUser.id)
      };
    }

    async function loadComments(shortId, list) {
      list.innerHTML = "<p>Inapakia maoni...</p>";
      const { data, error } = await supabase.from("short_comments")
        .select("id,user_id,comment,created_at")
        .eq("short_id", shortId)
        .order("created_at", { ascending: true });

      if (error) {
        list.textContent = error.message;
        return;
      }
      list.innerHTML = "";
      (data || []).forEach(item => {
        const p = document.createElement("p");
        p.textContent = item.comment || "";
        list.appendChild(p);
      });
      if (!data || !data.length) list.textContent = "Bado hakuna maoni.";
    }

    async function toggleFollow(userId, button) {
      if (!currentUser) {
        alert("Login kwanza.");
        return;
      }
      if (userId === currentUser.id) return;
      if (followedUsers.has(userId)) {
        const { error } = await supabase.from("user_follows")
          .delete().eq("follower_id", currentUser.id)
          .eq("following_id", userId);
        if (error) return alert(error.message);
        followedUsers.delete(userId);
        button.textContent = "Follow";
      } else {
        const { error } = await supabase.from("user_follows").insert({
          follower_id: currentUser.id,
          following_id: userId
        });
        if (error) return alert(error.message);
        followedUsers.add(userId);
        button.textContent = "Following";
      }
    }

    function getVisibleShorts() {
      let videos = [...allShortVideos];
      if (activeShortTab === "following") {
        videos = videos.filter(v => followedUsers.has(v.user_id));
      }
      const search = $("fairShortSearch").value.trim().toLowerCase();
      if (search) {
        videos = videos.filter(v => (v.caption || "").toLowerCase().includes(search));
      }
      return videos;
    }

    async function renderShortVideos() {
      shortList.innerHTML = "";
      const videos = getVisibleShorts();
      if (!videos.length) {
        shortList.innerHTML = '<p class="fair-song">Hakuna video za kuonyesha kwa sasa.</p>';
        return;
      }
      for (const video of videos) {
        await createShortCard(video);
      }
    }

    async function createShortCard(video) {
      const card = document.createElement("div");
      card.className = "fair-short-card";

      const stage = document.createElement("div");
      stage.className = "fair-short-stage";

      const player = document.createElement("video");
      player.src = video.video_url;
      player.controls = true;
      player.playsInline = true;
      player.preload = "metadata";

      const caption = document.createElement("div");
      caption.className = "fair-short-caption";
      caption.textContent = video.caption || "";

      const actions = document.createElement("div");
      actions.className = "fair-short-actions";

      const likeInfo = await loadLikes(video.id);
      const saveInfo = await loadSaves(video.id);

      const likeButton = document.createElement("button");
      likeButton.textContent = likeInfo.liked ? "❤️" : "🤍";
      const likeCount = document.createElement("span");
      likeCount.textContent = likeInfo.count;

      likeButton.onclick = async () => {
        if (!currentUser) return alert("Login kwanza.");
        const query = supabase.from("short_likes");
        const result = likeInfo.liked
          ? await query.delete().eq("short_id", video.id).eq("user_id", currentUser.id)
          : await query.insert({ short_id: video.id, user_id: currentUser.id });
        if (result.error) return alert(result.error.message);
        likeInfo.liked = !likeInfo.liked;
        likeInfo.count += likeInfo.liked ? 1 : -1;
        likeButton.textContent = likeInfo.liked ? "❤️" : "🤍";
        likeCount.textContent = likeInfo.count;
      };

      const commentButton = document.createElement("button");
      commentButton.textContent = "💬";
      const commentCount = document.createElement("span");
      commentCount.textContent = "Comment";

      const saveButton = document.createElement("button");
      saveButton.textContent = saveInfo.saved ? "🔖" : "☆";
      const saveCount = document.createElement("span");
      saveCount.textContent = saveInfo.count;

      saveButton.onclick = async () => {
        if (!currentUser) return alert("Login kwanza.");
        const result = saveInfo.saved
          ? await supabase.from("short_saves").delete()
              .eq("short_id", video.id).eq("user_id", currentUser.id)
          : await supabase.from("short_saves").insert({
              short_id: video.id, user_id: currentUser.id
            });
        if (result.error) return alert(result.error.message);
        saveInfo.saved = !saveInfo.saved;
        saveInfo.count += saveInfo.saved ? 1 : -1;
        saveButton.textContent = saveInfo.saved ? "🔖" : "☆";
        saveCount.textContent = saveInfo.count;
      };

      const shareButton = document.createElement("button");
      shareButton.textContent = "↗";
      const shareCount = document.createElement("span");
      shareCount.textContent = "Share";

      shareButton.onclick = async () => {
        const shareUrl = video.video_url;
        try {
          if (navigator.share) {
            await navigator.share({ title: "FAIR MUSIC Short", url: shareUrl });
          } else {
            await navigator.clipboard.writeText(shareUrl);
            alert("Video link copied.");
          }
          if (currentUser) {
            await supabase.from("short_shares").insert({
              short_id: video.id, user_id: currentUser.id
            });
          }
        } catch (err) {
          if (err.name !== "AbortError") alert("Imeshindikana kushare video.");
        }
      };

      const followButton = document.createElement("button");
      followButton.className = "fair-short-follow";
      followButton.textContent = followedUsers.has(video.user_id) ? "Following" : "Follow";
      followButton.onclick = () => toggleFollow(video.user_id, followButton);

      const commentsPanel = document.createElement("div");
      commentsPanel.className = "fair-short-comments";
      const closeComments = document.createElement("button");
      closeComments.textContent = "Close";
      closeComments.onclick = () => commentsPanel.style.display = "none";
      const commentList = document.createElement("div");
      commentList.className = "fair-comment-list";
      const commentInput = document.createElement("input");
      commentInput.placeholder = "Write a comment...";
      const sendComment = document.createElement("button");
      sendComment.textContent = "Send";

      sendComment.onclick = async () => {
        if (!currentUser) return alert("Login kwanza.");
        const comment = commentInput.value.trim();
        if (!comment) return;
        const { error } = await supabase.from("short_comments").insert({
          short_id: video.id,
          user_id: currentUser.id,
          comment
        });
        if (error) return alert(error.message);
        commentInput.value = "";
        await loadComments(video.id, commentList);
      };

      commentButton.onclick = async () => {
        commentsPanel.style.display = "block";
        await loadComments(video.id, commentList);
      };

      commentsPanel.append(closeComments, commentList, commentInput, sendComment);

      actions.append(
        likeButton, likeCount,
        commentButton, commentCount,
        saveButton, saveCount,
        shareButton, shareCount,
        followButton
      );

      stage.append(player, caption, actions, commentsPanel);
      card.appendChild(stage);
      shortList.appendChild(card);
    }

    async function loadShortVideos() {
      shortStatus.textContent = "Inapakia Shorts...";
      const { data, error } = await supabase.from("short_videos")
        .select("id,user_id,caption,video_url,created_at")
        .order("created_at", { ascending: false });

      if (error) {
        shortStatus.textContent = error.message;
        return;
      }
      allShortVideos = data || [];
      shortStatus.textContent = allShortVideos.length + " videos";
      await renderShortVideos();
    }

    $("fairUploadShort").onclick = async () => {
      if (!currentUser) {
        shortStatus.textContent = "Login kwanza kupakia video.";
        return;
      }
      const file = $("fairShortFile").files[0];
      if (!file) {
        shortStatus.textContent = "Chagua video kwanza.";
        return;
      }
      if (!file.type.startsWith("video/")) {
        shortStatus.textContent = "Chagua faili la video.";
        return;
      }

      shortStatus.textContent = "Video inapakiwa...";
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
      const path = currentUser.id + "/" + Date.now() + "_" + safeName;

      const { error: uploadError } = await supabase.storage
        .from("Fair_Music_video")
        .upload(path, file, { upsert: false });

      if (uploadError) {
        shortStatus.textContent = uploadError.message;
        return;
      }

      const { data: urlData } = supabase.storage
        .from("Fair_Music_video")
        .getPublicUrl(path);

      const { error } = await supabase.from("short_videos").insert({
        user_id: currentUser.id,
        caption: $("fairShortCaption").value.trim(),
        video_url: urlData.publicUrl
      });

      if (error) {
        shortStatus.textContent = error.message;
        return;
      }

      $("fairShortCaption").value = "";
      $("fairShortFile").value = "";
      shortStatus.textContent = "Video imepakiwa!";
      await loadShortVideos();
    };

    $("fairForYou").onclick = async () => {
      activeShortTab = "for-you";
      await renderShortVideos();
    };

    $("fairFollowing").onclick = async () => {
      if (!currentUser) return alert("Login kwanza kuona Following.");
      activeShortTab = "following";
      await loadFollowedUsers();
      await renderShortVideos();
    };

    $("fairSearchButton").onclick = () => {
      const input = $("fairShortSearch");
      input.style.display = input.style.display === "none" ? "block" : "none";
      input.focus();
    };

    $("fairShortSearch").addEventListener("input", renderShortVideos);

    await refreshUser();
    await loadSongs();
    await loadShortVideos();

    console.log("FAIR MUSIC initialized successfully.");
  } catch (error) {
    console.error("FAIR MUSIC error:", error);
    authStatus.textContent = error.message || "FAIR MUSIC connection error.";
    musicStatus.textContent = error.message || "Connection error.";
    shortStatus.textContent = error.message || "Connection error.";
  }
});
