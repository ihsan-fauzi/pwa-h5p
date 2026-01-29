(function waitForH5P() {
  if (window.H5P && H5P.externalDispatcher) {
    console.log("✅ H5P found, listener attached");

    H5P.externalDispatcher.on("xAPI", function (event) {
      console.log("📦 xAPI event:", event);
    });

    return;
  }

  setTimeout(waitForH5P, 300);
})();

(function () {

  if (window.H5P && H5P.externalDispatcher) {
        console.log("✅ H5P Ready");
    } else {
        console.error("❌ H5P belum siap");
    }

  H5P.externalDispatcher.on("xAPI", function (event) {
    console.log("📦 RAW xAPI EVENT:", event);

    const statement = event.data.statement;
    if (!statement) return;

    console.log("👉 xAPI Statement:", statement);

    const verb = statement.verb.display["en-US"];
    const score = statement.result?.score?.scaled;
    const completed = statement.result?.completion;
    const success = statement.result?.success;

    console.log("📊 Parsed Data:", {
      verb,
      score,
      completed,
      success
    });
  });
})();


