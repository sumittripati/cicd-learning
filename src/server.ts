import express, { Request, Response } from "express";

const app = express();

const PORT = Number(process.env.PORT || 5000);

app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    message: "CI/CD Learning Backend",
    version: "1.0.0"
  });
});

app.get("/health", (req: Request, res: Response) => {
  res.status(200).json({
    status: "healthy",
    uptime: process.uptime()
  });
});

if (process.env.NODE_ENV !== "test") {
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

export default app;