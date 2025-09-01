// filesystem.js
const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "details.text");

fs.readFile(filePath, "utf8", (err, data) => {
  if (err) {
    console.error("❌ Error:", err.message);
    return;
  }
  console.log("📄 File content:\n", data);
});



