import app from "./src/index.js";

const startServer = () => {
  let port = process.env.PORT || 5000;
  app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });
};

startServer();
