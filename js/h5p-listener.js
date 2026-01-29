(function () {
  if (typeof H5P === "undefined") {
    console.error("❌ H5P not found");
    return;
  }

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

