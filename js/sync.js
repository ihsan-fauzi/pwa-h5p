/* sync.js */

const SHEET_ENDPOINT = "https://script.google.com/macros/s/AKfycbxKlcHK6Ypme25jlpqvLmSxRRHPWE7WGv8k9qnoJv5H9fcq803ikj-aBPyd4XoJSRoOCw/exec";

async function syncToSheet() {
  if (!navigator.onLine) {
    updateSyncStatusUI("OFFLINE");
    return;
  }

  const pending = getPendingRecords();
  if (pending.length === 0) {
    updateSyncStatusUI("SYNCED");
    return;
  }

  updateSyncStatusUI("SYNCING");

  for (const record of pending) {
    try {
      const response = await fetch(SHEET_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record)
      });

      const result = await response.json();

      if (result.status === "success" || result.status === "duplicate") {
        markAsSynced(record.attempt_id);
      } else {
        markAsFailed(record.attempt_id);
      }

    } catch (err) {
      console.warn("[sync] Failed:", err);
      markAsFailed(record.attempt_id);
    }
  }
}

/* Auto sync */
window.addEventListener("online", syncToSheet);
document.addEventListener("DOMContentLoaded", syncToSheet);
