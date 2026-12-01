const catalogList = document.getElementById("catalogList");
const playlistItems = document.getElementById("playlistItems");
const playlistCount = document.getElementById("playlistCount");
const statusMsg = document.getElementById("statusMsg");
const searchInput = document.getElementById("searchInput");
const addSongForm = document.getElementById("addSongForm");
const clearBtn = document.getElementById("clearBtn");
const volverBtn = document.getElementById("volverBtn");

function actualizarBotonVolver() {
  if (!volverBtn) return;
  volverBtn.disabled = state.playlist.length < MAX_PLAYLIST;
}

function completarPlaylist(nombrePlaylist = "Mi playlist") {
  if (state.playlist.length < MAX_PLAYLIST) return;

  const resultadoMusica = {
    musicaHecha: true,
    nombre: nombrePlaylist,
    canciones: state.playlist.length
  };

  try {
    localStorage.setItem("mision_musica_hecha", JSON.stringify(resultadoMusica));
  } catch (err) {}

  location.href = "text.html#" + encodeURIComponent(JSON.stringify(resultadoMusica));
}

function renderCatalog() {
  const query = state.search.trim().toLowerCase();
  const filtered = state.catalog.filter(
    (s) => s.title.toLowerCase().includes(query) || s.artist.toLowerCase().includes(query)
  );

  catalogList.innerHTML = filtered
    .map((song) => {
      const inPlaylist = state.playlist.some((item) => item.id === song.id);
      const isFull = state.playlist.length >= MAX_PLAYLIST;
      return `
        <div class="song-card">
          <div class="song-meta">
            <strong>${song.title}</strong><br>
            <small>${song.artist} · ${song.duration}</small>
          </div>
          <button
            type="button"
            class="btn-primary"
            data-add-id="${song.id}"
            ${inPlaylist || isFull ? "disabled" : ""}
          >
            ${inPlaylist ? "En playlist" : "+ Playlist"}
          </button>
        </div>
      `;
    })
    .join("") || "<p class='status-msg'>No se encontraron canciones.</p>";
}

function renderPlaylist() {
  playlistCount.textContent = state.playlist.length;
  playlistItems.innerHTML = state.playlist
    .map(
      (song, idx) => `
        <li class="playlist-item">
          <span>${idx + 1}. <strong>${song.title}</strong> <small>(${song.artist})</small></span>
          <button type="button" class="btn-danger" data-remove-idx="${idx}">Quitar</button>
        </li>
      `
    )
    .join("");

  const completed = state.playlist.length >= MAX_PLAYLIST;
  statusMsg.classList.toggle("complete", completed);

  if (completed) {
    statusMsg.textContent = "Playlist completa (3/3). Ya puedes pulsar Volver.";
  } else {
    statusMsg.textContent = `Te faltan ${MAX_PLAYLIST - state.playlist.length} canción(es) para completar la playlist.`;
  }

  actualizarBotonVolver();
}

function addToPlaylist(song) {
  if (state.playlist.length >= MAX_PLAYLIST) return;
  if (state.playlist.some((item) => item.id === song.id)) return;
  state.playlist.push(song);
  savePlaylist();
  renderAll();
}

function renderAll() {
  renderCatalog();
  renderPlaylist();
}

addSongForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const titleInput = document.getElementById("songTitle");
  const artistInput = document.getElementById("songArtist");
  const durationInput = document.getElementById("songDuration");

  const title = titleInput.value.trim();
  const artist = artistInput.value.trim();
  const duration = durationInput.value.trim() || "3:00";
  if (!title || !artist) return;

  const newSong = { id: Date.now(), title, artist, duration };
  state.catalog.unshift(newSong);
  addToPlaylist(newSong);
  addSongForm.reset();
  durationInput.value = "3:00";
});

catalogList.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-add-id]");
  if (!btn) return;
  const song = state.catalog.find((s) => s.id === Number(btn.dataset.addId));
  if (song) addToPlaylist(song);
});

playlistItems.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-remove-idx]");
  if (!btn) return;
  state.playlist.splice(Number(btn.dataset.removeIdx), 1);
  savePlaylist();
  renderAll();
});

clearBtn.addEventListener("click", () => {
  state.playlist = [];
  savePlaylist();
  renderAll();
});

searchInput.addEventListener("input", (e) => {
  state.search = e.target.value;
  renderCatalog();
});

if (volverBtn) {
  volverBtn.addEventListener("click", () => {
    completarPlaylist("Mi playlist");
  });
}

renderAll();