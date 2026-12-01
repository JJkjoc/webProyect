const MAX_PLAYLIST = 3;
const STORAGE_KEY = "sonora_playlist_3";

const initialCatalog = [
  { id: 1, title: "Midnight Pulse", artist: "Nova Echo", duration: "3:24" },
  { id: 2, title: "Velvet Horizon", artist: "Kairo", duration: "2:58" },
  { id: 3, title: "Glass Rain", artist: "Soraia", duration: "4:05" },
  { id: 4, title: "Neon Drift", artist: "Taro & Co", duration: "3:12" }
];

const state = {
  catalog: [...initialCatalog],
  playlist: loadPlaylist(),
  search: ""
};

function loadPlaylist() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved.slice(0, MAX_PLAYLIST) : [];
  } catch {
    return [];
  }
}

function savePlaylist() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.playlist));
}