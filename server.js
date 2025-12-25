const express = require("express");
const app = express();

app.use(express.static("public"));

app.listen(3000, () => {
  console.log("Nigeria Athletics Frontend running at http://localhost:3000");
});
