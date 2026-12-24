const express = require("express");

//express app
const app = express();

//register view engine

app.set("view engine", "ejs");

//listen for requests
app.listen(3000, () => {
  console.log("Server listening on port 3000");
});

app.get("/", (req, res) => {
  // res.send('<p>Home</p>');
  //   res.sendFile('./index.html', {root:__dirname})
  res.render(index);
});

app.get("/about", (req, res) => {
  res.sendFile("./about.html", { root: __dirname });
});

//redirect
app.get("/about-us", (req, res) => {
  res.redirect("./about");
});

//404 Page. Must come in last
app.use((req, res) => {
  res.status(404).sendFile("./404.html", { root: __dirname });
});
// app.get("/", (req, res) => {
//   res.send(`
//   <div style="padding: 2px 20px; font-family: system-ui">
//     <h1 style="color: #5C6AC4;">Hello, World!</h1>
//     <p>
//       <a href="/api/hello" style="color: inherit;">API Demo</a>
//     </p>
//   </div>
// `)});

// app.get("/api/hello", (req, res) => {
//   res.json({ message: "Hello, World!" });
// });
