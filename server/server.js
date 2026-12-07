import app from "./src/index.js";
import { connectToDatabase } from "./src/lib/prisma.js";

const startServer = () => {
  let port = process.env.PORT || 5000;
  connectToDatabase();
  app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });
};

startServer();
