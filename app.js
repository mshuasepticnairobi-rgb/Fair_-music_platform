
/* ==========================================
   FAIR MUSIC
   Main Application - app.js
   ========================================== */

(function () {
  "use strict";

  if (window.__FAIR_MUSIC_APP__) return;
  window.__FAIR_MUSIC_APP__ = true;

  let db = null;
  let currentUser = null;
  let songs = [];
  let currentAudio = null;

  const AUDIO_BUCKET = "Fair_Music_audio";
  const COVER_BUCKET = "Fair_Music_cover";

  function log(message, error) {
    if (error) {
      console.error("FAIR MUSIC:", message, error);
    } else {
      console.log("FAIR MUSIC:", message);
    }
  }

  function notify(message) {
    alert(message);
  }

  function getElement(selectors) {
    for (const selector of selectors) {
      const element = document.querySelector(selector);
      if (element) return element;
    }
    return null;
  }

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);
  }

  async function initialize() {
    db = window.fairSupabase;

    if (!db) {
      log("Supabase haijapatikana. Angalia index.html.");
      return;
    }

    try {
      const { data, error } = await db.auth.getSession();

      if (error) throw error;

      currentUser = data.session?.user || null;

      db.auth.onAuthStateChange((_event, session) => {
        currentUser = session?.user || null;
        log(currentUser ? "User ameingia." : "User ametoka.");
      });

      await loadSongs();

      log("FAIR MUSIC imeanzishwa.");

    } catch (error) {
      log("Initialization failed.", error);
    }
  }

  /* ==========================================
     AUTHENTICATION
     ========================================== */

  window.fairRegister = async function (
    email,
    password,
    fullName
  ) {
    try {
      if (!db) throw new Error("Supabase haijaunganishwa.");

      const { data, error } = await db.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: fullName }
        }
      });

      if (error) throw error;

      notify(
        data.session
          ? "Usajili umefanikiwa!"
          : "Angalia email yako kuthibitisha akaunti."
      );

      return data;

    } catch (error) {
      notify(error.message);
      return null;
    }
  };

  window.fairLogin = async function (email, password) {
    try {
      if (!db) throw new Error("Supabase haijaunganishwa.");

      const { data, error } =
        await db.auth.signInWithPassword({
          email,
          password
        });

      if (error) throw error;

      currentUser = data.user;
      notify("Umeingia FAIR MUSIC!");

      return data;

    } catch (error) {
      notify(error.message);
      return null;
    }
  };

  window.fairLogout = async function () {
    try {
      const { error } = await db.auth.signOut();
      if (error) throw error;

      currentUser = null;
      notify("Umetoka kwenye akaunti.");

    } catch (error) {
      notify(error.message);
    }
  };

  /* ==========================================
     MUSIC LIBRARY
     ========================================== */

  window.fairLoadSongs = async function () {
    return loadSongs();
  };

  async function loadSongs() {
    if (!db) return [];

    try {
      const { data, error } = await db
        .from("songs")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;

      songs = data || [];
      displaySongs(songs);

      return songs;

    } catch (error) {
      log("Failed to load songs.", error);
      return [];
    }
  }

  function displaySongs(items) {
    const container = getElement([
      "#songList",
      "#songsList",
      "#musicList",
      "#audioList",
      "[data-fair-songs]"
    ]);

    if (!container) {
      log("Song display container haijapatikana.");
      return;
    }

    if (!items.length) {
      container.innerHTML = "<p>Hakuna nyimbo bado. Kuwa wa kwanza kupakia!</p>";
      return;
    }

    container.innerHTML = items.map(song => `
      <article class="fair-song" data-song-id="${escapeHTML(song.id)}">
        <img
          src="${escapeHTML(song.cover_url || "")}"
          alt="Song cover"
          loading="lazy"
          width="70"
        >
        <div>
          <h3>${escapeHTML(song.title)}</h3>
          <p>${escapeHTML(song.genre || "Music")}</p>
          <p>${Number(song.plays || 0)} plays</p>
          <button type="button"
            onclick="fairPlaySong('${escapeHTML(song.id)}')">
            ▶ Play
          </button>
        </div>
      </article>
    `).join("");
  }

  /* ==========================================
     AUDIO PLAYER
     ========================================== */

  window.fairPlaySong = async function (songId) {
    const song = songs.find(item => item.id === songId);

    if (!song || !song.audio_url) {
      notify("Wimbo haujapatikana.");
      return;
    }

    try {
      if (currentAudio) {
        currentAudio.pause();
      }

      currentAudio = new Audio(song.audio_url);

      await currentAudio.play();

      const { error } = await db
        .from("songs")
        .update({ plays: Number(song.plays || 0) + 1 })
        .eq("id", song.id);

      if (!error) {
        song.plays = Number(song.plays || 0) + 1;
        displaySongs(songs);
      }

    } catch (error) {
      log("Audio playback failed.", error);
      notify("Imeshindikana kucheza wimbo huu.");
    }
  };

  window.fairPauseSong = function () {
    if (currentAudio) currentAudio.pause();
  };

  window.fairResumeSong = async function () {
    if (currentAudio) await currentAudio.play();
  };

  /* ==========================================
     ARTIST MUSIC UPLOAD
     ========================================== */

  window.uploadSong = async function () {
    try {
      if (!db) throw new Error("Supabase haijaunganishwa.");

      const { data: authData } = await db.auth.getUser();
      const user = authData.user;

      if (!user) {
        notify("Ingia kwenye akaunti kwanza.");
        return;
      }

      const titleInput = getElement([
        "#songTitle", "#title", '[name="title"]'
      ]);

      const genreInput = getElement([
        "#songGenre", "#genre", '[name="genre"]'
      ]);

      const descriptionInput = getElement([
        "#songDescription", "#description",
        '[name="description"]'
      ]);

      const audioInput = getElement([
        "#songFile", "#audioFile",
        'input[type="file"][accept*="audio"]'
      ]);

      const coverInput = getElement([
        "#coverFile", "#songCover",
        'input[type="file"][accept*="image"]'
      ]);

      if (!titleInput || !audioInput) {
        throw new Error("Sehemu za wimbo hazijapatikana kwenye HTML.");
      }

      const title = titleInput.value.trim();
      const audioFile = audioInput.files[0];

      if (!title || !audioFile) {
        throw new Error("Weka jina la wimbo na chagua audio.");
      }

      const audioPath =
        `${user.id}/${Date.now()}_${audioFile.name}`;

      const audioUpload = await db.storage
        .from(AUDIO_BUCKET)
        .upload(audioPath, audioFile);

      if (audioUpload.error) throw audioUpload.error;

      const audioResult = db.storage
        .from(AUDIO_BUCKET)
        .getPublicUrl(audioPath);

      let coverUrl = null;
      const coverFile = coverInput?.files?.[0];

      if (coverFile) {
        const coverPath =
          `${user.id}/${Date.now()}_${coverFile.name}`;

        const coverUpload = await db.storage
          .from(COVER_BUCKET)
          .upload(coverPath, coverFile);

        if (coverUpload.error) throw coverUpload.error;

        coverUrl = db.storage
          .from(COVER_BUCKET)
          .getPublicUrl(coverPath).data.publicUrl;
      }

      const { error } = await db.from("songs").insert({
        artist_id: user.id,
        title,
        genre: genreInput?.value || null,
        description: descriptionInput?.value || null,
        audio_url: audioResult.data.publicUrl,
        cover_url: coverUrl,
        plays: 0
      });

      if (error) throw error;

      notify("Wimbo umepakiwa kikamilifu!");
      await loadSongs();

    } catch (error) {
      log("Song upload failed.", error);
      notify(error.message);
    }
  };

  /* ==========================================
     SHORTS FOUNDATION
     ========================================== */

  window.fairShortsReady = function () {
    return Boolean(db && currentUser);
  };

  /* ==========================================
     APP START
     ========================================== */

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize);
  } else {
    initialize();
  }

})();
app.js?