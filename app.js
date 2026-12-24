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
  const blogs = [
    {
      title: "mario",
      snippet:
        "Contrary to popular belief, Lorem Ipsum is not simply random text....",
    },
    { title: "mario", snippet: "justice is king..." },
    { title: "mario", snippet: "justice is king..." },
  ];
  res.render("index", { title: "Home", blogs: blogs });
});

app.get("/about", (req, res) => {
  res.render("about", { title: "About" });
});

app.get("/blogs/create", (req, res) => {
  res.render("create", { title: "Create Blog" });
});

//404 Page. Must come in last
app.use((req, res) => {
  res.status(404).render("404", { title: "404" });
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
