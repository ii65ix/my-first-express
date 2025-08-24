import express from "express";

const app = express();
app.use(express.json());
app.get("/", (req, res) => {
  console.log("name : Ali ALammari");
  res.json({
    name: "Your Name",
  });
  res.json(app);
});
app.listen(8000, () => {
  console.log("lissing in port 8000");
});
