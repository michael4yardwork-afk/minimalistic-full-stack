import express from "express";

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (_request, response) => {
  response.json({ message: "Backend server is running" });
});

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});
