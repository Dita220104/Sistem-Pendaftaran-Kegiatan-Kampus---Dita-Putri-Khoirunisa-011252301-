import app from "./app";
import pool from "./config/database";

const PORT = process.env.PORT || 3000;

async function startServer() {
  try {
    const connection = await pool.getConnection();

    console.log("✅ Database berhasil terkoneksi");

    connection.release();

    app.listen(PORT, () => {
      console.log(`🚀 Server berjalan di http://localhost:${PORT}`);
    });

  } catch (error) {
    console.error("❌ Gagal koneksi database");
    console.error(error);
  }
}

startServer();