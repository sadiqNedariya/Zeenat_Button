const express = require("express");
const cors = require("cors");
const mysql2 = require("mysql2");
const multer = require("multer");
const path = require("path");

const app = express();
const PORT = 9999;

app.use(cors());
app.use(express.json());

const con = mysql2.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "zeenat_button",
});

con.connect((err) => {
  if (err) {
    console.error("DB connect error:", err);
  } else {
    console.log("Database connected");
  }
});

app.use("/Uploads", express.static(path.join(__dirname, "Uploads")));


const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "Uploads"),
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + path.extname(file.originalname);
    cb(null, uniqueName);
  },
});
const upload = multer({ storage });

// Category API...//

app.get("/category", (req, res) => {
  con.query("SELECT * FROM category ", (err, result) => {
    if (err) {
      console.error("SQL Error:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.json(result);
  });
});

app.get("/client/category", (req, res) => {
  con.query("SELECT * FROM category WHERE status = 1 ", (err, result) => {
    if (err) {
      console.error("SQL Error:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.json(result);
  });
});


app.get("/categorybyid/:id", (req, res) => {
  const { id } = req.params;
  const sql = "SELECT * FROM category WHERE id = ?";
  con.query(sql, [id], (err, result) => {
    if (err) {
      console.error("SQL Error:", err);
      return res.status(500).json({ error: "Database error" });
    }
    if (result.length === 0) {
      return res.status(404).json({ error: "Category not found" });
    }
    res.json(result[0]);
  });
});


app.post("/admin/category-add", upload.single("Image"), (req, res) => {
  const { Title, Description } = req.body;
  const Image = req.file ? req.file.filename : null;

  const sql = "INSERT INTO category (Title, Description, Image) VALUES (?, ?, ?)";
  con.query(sql, [Title, Description, Image], (err, result) => {
    if (err) {
      console.error("SQL Error:", err);
      return res.status(500).json({ error: "Database insert failed" });
    }
    res.json({ Status: "Success", Id: result.insertId });
  });
});


app.delete("/category/:id", (req, res) => {
  const { id } = req.params;
  con.query("DELETE FROM category WHERE id = ?", [id], (err, result) => {
    if (err) {
      return res.status(500).json({ error: "Delete failed" });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Not found" });
    }
    res.json({ Status: "Deleted" });
  });
});


app.put("/updatecategory/:id", upload.single("Image"), (req, res) => {
  const id = req.params.id;
  const Title = req.body.Title;
  const Description = req.body.Description;
  const Image = req.file ? req.file.filename : req.body.ExistingImage || null;

  const sql = "UPDATE category SET Title=?, Description=?, Image=? WHERE id=?";
  con.query(sql, [Title, Description, Image, id], (err) => {
    if (err) {
      console.log("Database Error:", err);
      return res.json({ message: "Database error" });
    }
    res.json({ message: "Item updated successfully" });
  });
});

// Products API...//

app.get("/products", (req, res) => {
  const sql = `
  SELECT 
  p.id,
  c.title,
  p.image,
  p.createdate
  FROM product AS p
  INNER JOIN category AS c ON p.cate_id = c.id
  `;
  con.query(sql, (err, results) => {
    if (err) {
      console.error("SQL Error:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.json(results);
    
  });
});

app.get("/updateproducts/:id", (req, res) => {
  const sql = "SELECT * FROM product WHERE id=?";
  con.query(sql, [req.params.id], (err, data) => {
    if (err) return res.json({ error: "DB Error" });
    res.json(data[0]);
  });
});


app.get("/veiwproduct/:id",(req,res)=>{
  const {id}=req.params;
  con.query("SELECT * FROM category WHERE id = ?",[id],(err,result)=>{
    if (err) {
      return res.status(200)
    } else {
      return res.json(result[0])
    }
  })
})

app.get("/admin/products/:id", (req, res) => {
  const { id } = req.params;
  const sql = `
    SELECT p.id, p.cate_id, p.image,p.createdate, c.title AS category_title
    FROM product p
    LEFT JOIN category c ON p.cate_id = c.id
    WHERE p.id = ?
  `;
  con.query(sql, [id], (err, results) => {
    if (err) {
      console.error("SQL Error (get product):", err);
      return res.status(500).json({ error: "Database error" });
    }
    if (!results || results.length === 0) return res.status(404).json({ error: "Product not found" });

    const prod = results[0];
    const host = `http://localhost:${PORT}`;
    prod.image = prod.image ? `${host}/uploads/${prod.image}` : null;
    res.json(prod);
  });
});

app.post("/admin/products-add", upload.single("Image"), (req, res) => {
  const cate_id = req.body.Cate_id;
  const image = req.file?.filename;

  const sql = "INSERT INTO product (cate_id, image, createdate) VALUES (?, ?, NOW())";
  con.query(sql, [cate_id, image], (err, result) => {
    if (err) return res.json({ message: "DB Error" });
    res.json({ Status: "Success", id: result.insertId });
  });
});


app.delete("/products/:id", (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM product WHERE id = ?";
  con.query(sql, [id], (err, result) => {
    if (err) {
      console.error("SQL Error:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.json({ message: "Deleted", affectedRows: result.affectedRows });
  });
});

app.put("/updateproducts/:id", upload.single("image"), (req, res) => {
  const id = req.params.id;
  const cate_id = req.body.category;
  const image = req.file ? req.file.filename : req.body.oldImage;

  const sql = "UPDATE product SET cate_id=?, image=?, createdate=NOW() WHERE id=?";
  con.query(sql, [cate_id, image, id], (err) => {
    if (err) return res.json({ message: "Database error" });
    res.json({ message: "Product updated successfully" });
  });
});

app.put("/categorystatus/:id", (req, res) => {
 const id = req.params.id;
  const { status } = req.body;

  const newStatus = status === 1 ? 0 : 1;

  const sql = "UPDATE category SET status = ? WHERE id = ?";
  con.query(sql, [status, id], (err, result) => {
    if (err) {
      console.error("Error updating status:", err);
      return res.status(500).json({ error: "Database update failed" });
    }
    res.status(200).json({ message: "Status updated successfully" }, result);
  });
});

app.post("/adminlogin", (req, res) => {

  const { username, password } = req.body;
  console.log("Received:", username, password);

  const sql = "SELECT * FROM user WHERE username=? AND password=?";

  con.query(sql, [username, password], (err, result) => {
    if (err) {
      console.error("Database Error:", err);
      return res.json({ success: false, message: "Database error" });
    }

    if (result.length > 0) {
      res.json({ success: true, message: "Login successful!" });
    }
    else {
      res.json({ success: false, message: "Invalid username or password" });
    }
  });
});

app.listen(PORT, () => {
  console.log(`Server running at: http://localhost:${PORT}`);
});
