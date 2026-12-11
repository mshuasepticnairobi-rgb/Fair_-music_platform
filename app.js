
document.addEventListener("DOMContentLoaded", async function () {
  const main = document.querySelector("main");
  if (!main) return;

  // ACCOUNT SECTION
  const authSection = document.createElement("section");
  authSection.className = "card";

  authSection.innerHTML = `
    <h2>👤 FAIR MUSIC ACCOUNT</h2>

    <input type="text" id="fullName" placeholder="Full name">
    <input type="email" id="authEmail" placeholder="Email address">
    <input type="password" id="authPassword" placeholder="Password">

    <button id="signUpBtn">Create Account</button>
    <button id="loginBtn">Login</button>
    <button id="logoutBtn">Logout</button>

    <p id="authStatus">Create an account or login.</p>
  `;

  main.appendChild(authSection);

  // MUSIC SECTION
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
  const button = document.getElementById("uploadSong");
  const status = document.getElementById("musicStatus");
  const songList = document.getElementById("songList");

  const fullName = document.getElementById("fullName");
  const authEmail = document.getElementById("authEmail");
  const authPassword = document.getElementById("authPassword");
  const signUpBtn = document.getElementById("signUpBtn");
  const loginBtn = document.getElementById("loginBtn");
  const logoutBtn = document.getElementById("logoutBtn");
  const authStatus = document.getElementById("authStatus");

  let supabase;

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

    // SIGN UP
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
          authStatus.textContent = "Password must have at least 6 characters.";
          return;
        }

        signUpBtn.disabled = true;
        authStatus.textContent = "Creating your account...";

        const { data, error } = await supabase.auth.signUp({
          email: email,
          password: password,
          options: {
            data: {
              full_name: name
            }
          }
        });

        if (error) throw error;

        if (data.session) {
          authStatus.textContent = "Account created successfully! Welcome to FAIR MUSIC.";
        } else {
          authStatus.textContent = "Account created. Please check your email to confirm your account.";
        }

      } catch (error) {
        authStatus.textContent = "Sign up error: " + error.message;
      } finally {
        signUpBtn.disabled = false;
      }
    });

    // LOGIN
    loginBtn.addEventListener("click", async function () {
      try {
        const email = authEmail.value.trim();
        const password = authPassword.value;

        if (!email || !password) {
          authStatus.textContent = "Enter your email and password.";
          return;
        }

        loginBtn.disabled = true;
        authStatus.textContent = "Logging in...";

        const { data, error } = await supabase.auth.signInWithPassword({
          email: email,
          password: password
        });

        if (error) throw error;

        authStatus.textContent =
          "Welcome back, " + (data.user.email || "FAIR MUSIC user") + "!";

      } catch (error) {
        authStatus.textContent = "Login error: " + error.message;
      } finally {
        loginBtn.disabled = false;
      }
    });

    // LOGOUT
    logoutBtn.addEventListener("click", async function () {
      try {
        const { error } = await supabase.auth.signOut();

        if (error) throw error;

        authStatus.textContent = "You have logged out successfully.";
      } catch (error) {
        authStatus.textContent = "Logout error: " + error.message;
      }
    });

    // CHECK CURRENT LOGIN
    const { data: sessionData } = await supabase.auth.getSession();

    if (sessionData.session) {
      authStatus.textContent =
        "Logged in as " + sessionData.session.user.email;
    }

    // LOAD SONGS
    async function loadSongs() {
      songList.innerHTML = "Loading songs...";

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

        card.append(heading, category, audio);
        songList.appendChild(card);
      });
    }

    // UPLOAD SONG
    button.addEventListener("click", async function () {
      try {
        const { data: authData, error: authError } =
          await supabase.auth.getUser();

        if (authError || !authData.user) {
          status.textContent = "Please login before uploading.";
          return;
        }

        const file = upload.files[0];
        const songName = title.value.trim();

        if (!file || !songName) {
          status.textContent = "Choose a song and enter its title.";
          return;
        }

        if (!file.type.startsWith("audio/")) {
          status.textContent = "Please select an audio file.";
          return;
        }

        const user = authData.user;
        const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
        const filePath = `${user.id}/${Date.now()}-${safeName}`;

        button.disabled = true;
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

        status.textContent = "Song uploaded successfully! 🎉";

        upload.value = "";
        title.value = "";
        genre.value = "";

        await loadSongs();

      } catch (error) {
        status.textContent = "Upload error: " + error.message;
      } finally {
        button.disabled = false;
      }
    });

    await loadSongs();

  } catch (error) {
    status.textContent = error.message;
  }
});
