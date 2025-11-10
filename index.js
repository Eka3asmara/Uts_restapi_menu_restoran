const express = require("express");
const cors = require("cors");
const sequelize = require("./config/database");
const Menu = require("./models/MenuModel");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  console.log(`\n[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

app.get("/api/menus", async (req, res) => {
  try {
    const menus = await Menu.findAll();
    res.json({ status: "success", data: menus });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.post("/api/menus", async (req, res) => {
  try {
    const { nama, kategori, harga } = req.body;
    const newMenu = await Menu.create({ nama, kategori, harga });
    res.status(201).json({
      message: "Menu baru berhasil ditambahkan",
      data: newMenu,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.get("/api/menus/:id", async (req, res) => {
  try {
    const menu = await Menu.findByPk(req.params.id);
    if (!menu) return res.status(404).json({ message: "Menu tidak ditemukan" });
    res.json({ message: "Data menu berhasil diambil", data: menu });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.put("/api/menus/:id", async (req, res) => {
  try {
    const menu = await Menu.findByPk(req.params.id);
    if (!menu) return res.status(404).json({ message: "Menu tidak ditemukan" });
    await menu.update(req.body);
    res.json({ message: "Menu berhasil diperbarui", data: menu });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.delete("/api/menus/:id", async (req, res) => {
  try {
    const menu = await Menu.findByPk(req.params.id);
    if (!menu) return res.status(404).json({ message: "Menu tidak ditemukan" });
    await menu.destroy();
    res.json({ message: "Menu berhasil dihapus" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.get("/", (req, res) => {
  res.send("API Restoran siap digunakan");
});

async function startServer() {
  try {
    await sequelize.authenticate();
    console.log("Koneksi Database (MySQL) berhasil.");
    await sequelize.sync();
    console.log("Model Menu telah disinkronkan.");
    app.listen(PORT, () => {
      console.log(`Server berjalan di http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Tidak dapat terhubung ke database:", error);
  }
}

startServer();
