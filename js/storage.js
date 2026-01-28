/* storage.js */

const STORAGE_KEY = "h5p_scores";

/* UUID aman */
function generateUUID() {
  if (window.crypto && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return Date.now() + "-" + Math.random().toString(36).substr(2, 9);
}

/* Ambil semua data */
function getAllRecords() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch (e) {
    return [];
  }
}

/* Simpan nilai offline */
function saveOffline(data) {
  const records = getAllRecords();

  const record = {
    attempt_id: generateUUID(),
    user_id: data.user_id,
    activity: data.activity,
    score: data.score,
    max_score: data.max_score,
    timestamp: new Date().toISOString(),
    synced: false,              // status utama
    sync_status: "PENDING"      // PENDING | SYNCED | FAILED
  };

  records.push(record);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));

  updateSyncStatusUI("PENDING");

  console.log("[storage] Saved offline:", record);
}

/* Ambil data belum sync */
function getPendingRecords() {
  return getAllRecords().filter(r => r.synced === false);
}

/* Tandai sukses sync */
function markAsSynced(attempt_id) {
  const records = getAllRecords();

  records.forEach(r => {
    if (r.attempt_id === attempt_id) {
      r.synced = true;
      r.sync_status = "SYNCED";
    }
  });

  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  updateSyncStatusUI("SYNCED");
}

/* Tandai gagal sync */
function markAsFailed(attempt_id) {
  const records = getAllRecords();

  records.forEach(r => {
    if (r.attempt_id === attempt_id) {
      r.sync_status = "FAILED";
    }
  });

  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  updateSyncStatusUI("FAILED");
}

function updateSyncStatusUI(status) {
  const el = document.getElementById("syncStatus");
  if (!el) return;

  const map = {
    OFFLINE: "🔴 Offline – nilai tersimpan di perangkat",
    PENDING: "🟡 Nilai tersimpan – menunggu internet",
    SYNCING: "🔄 Mengirim nilai ke server...",
    SYNCED: "🟢 Nilai berhasil tersinkron",
    FAILED: "⚠️ Gagal sinkron – akan dicoba ulang"
  };

  el.innerText = map[status] || status;
}