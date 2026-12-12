// ========================================
// FAIR MUSIC - HOME VIDEO SECTION
// ========================================

document.addEventListener("DOMContentLoaded", async function () {
  const supabase = window.fairSupabase;
  const home = document.querySelector("#fair-home");

  if (!supabase || !home) {
    console.error("FAIR MUSIC: Home au Supabase haijapatikana.");
    return;
  }

  if (document.getElementById("fairHomeVideos")) return;

  const section = document.createElement("section");
  section.id = "fairHomeVideos";

  section.innerHTML = `
    <div style="padding:15px;">
      <h2 style="color:#d6ad48;">Videos za FAIR MUSIC</h2>
      <p style="color:#aaa;">Tazama video mpya kutoka kwa watumiaji.</p>
      <div id="fairHomeVideoList">
        <p>Inapakia video...</p>
      </div>
    </div>
  `;

  home.appendChild(section);

  function escapeVideoText(value) {
    return String(value || "").replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[char]);
  }

  async function loadHomeVideos() {
    const list = document.getElementById("fairHomeVideoList");

    const { data, error } = await supabase
      .from("short_videos")
      .select("id, caption, video_url, created_at")
      .order("created_at", { ascending: false })
      .limit(10);

    if (error) {
      list.textContent = "Imeshindikana kupakia video: " + error.message;
      return;
    }

    if (!data || data.length === 0) {
      list.innerHTML = "<p>Hakuna video zilizowekwa bado.</p>";
      return;
    }

    list.innerHTML = data.map(video => `
      <article style="
        background:#191919;
        padding:12px;
        margin-bottom:18px;
        border-radius:12px;
      ">
        <video
          controls
          playsinline
          preload="metadata"
          style="width:100%;max-height:480px;background:#000;border-radius:10px;"
          src="${escapeVideoText(video.video_url)}">
        </video>

        <p style="color:white;">
          ${escapeVideoText(video.caption)}
        </p>

        <small style="color:#aaa;">
          ${video.created_at
            ? new Date(video.created_at).toLocaleDateString()
            : ""}
        </small>
      </article>
    `).join("");
  }

  await loadHomeVideos();
});