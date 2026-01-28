/* h5p-listener.js */

(function () {

  function getUserId() {
    // GANTI sesuai kebutuhan (input siswa, kode kelas, dsb)
    return localStorage.getItem("user_id") || "anonymous";
  }

  function waitForH5P() {
    if (!window.H5P || !H5P.externalDispatcher) {
      setTimeout(waitForH5P, 500);
      return;
    }

    console.log("[H5P] xAPI listener ready");

    H5P.externalDispatcher.on("xAPI", function (event) {
      if (!event || !event.data || !event.data.statement) return;

      const stmt = event.data.statement;
      const verb = stmt.verb && stmt.verb.id ? stmt.verb.id : "";

      // Ambil hanya saat selesai
      if (verb.includes("completed")) {
        const score = stmt.result?.score?.raw ?? 0;
        const maxScore = stmt.result?.score?.max ?? 0;

        saveOffline({
          user_id: getUserId(),
          activity:
            stmt.object?.definition?.name?.["en-US"] ||
            "H5P Activity",
          score: score,
          max_score: maxScore
        });

        console.log("[H5P] Score captured:", score, "/", maxScore);
      }
    });
  }

  document.addEventListener("DOMContentLoaded", waitForH5P);
})();
