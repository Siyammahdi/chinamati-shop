import express from "express";
import fs from "fs";
import path from "path";
import { createServer as createViteServer } from "vite";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DB_FILE = path.join(__dirname, "database.json");

// Default seeded products
const DEFAULT_PRODUCTS = [
  {
    id: "prod-1",
    name: "Self-Stirring Magnetic Mug",
    description: "Automatic self-stirring coffee mug with stainless steel interior and rechargeable battery. Perfect for mixing coffee, milk, protein powder, or warm honey tea on the go with the single press of a quiet tactile lid-trigger, requiring no external utensils.",
    price: 15.99,
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=600&auto=format&fit=crop",
    rating: 4.8,
    reviewsCount: 142,
    category: "Gadgets",
    specifications: [
      "Material: Food-grade Stainless Steel & PC",
      "Capacity: 400ml / 13.5 oz",
      "Battery Capacity: 400mAh (USB Rechargeable)",
      "Speed: 6400 rpm dynamic magnetic blending"
    ],
    keyFeatures: [
      "Magnetic rotor-less capsule that is easily removable for sanitizing",
      "IPX6 Waterproof sealing - easily rinse clean without circuit damage",
      "Double-walled thermal insulation preserves hot & cold liquids",
      "Extremely quiet, robust magnetic stirring motor with 1-push trigger"
    ],
    details: "Meet your desk's new best friend. The Self-Stirring Magnetic Mug represents the ultimate peak in desktop utility. Designed with a clean, ergonomic, double-walled stainless structure, it uses magnetic induction to spin a medical-grade pill-shaped stirrer at 6400 RPM to instantly dissolve sediment, creamer, sugar, and granular protein powders. Unclip the magnetic pellet easily whenever you want to convert it to a regular premium insulated mug.",
    inStock: true
  },
  {
    id: "prod-2",
    name: "Mini Multi-Bag Sealer & Cutter",
    description: "2-in-1 cordless pouch sealing device that instantly heat-seals snack bags while offering a built-in slicing utility blade. Fits comfortably in one hand and includes a magnetic base to display conveniently on refrigerator surfaces.",
    price: 8.49,
    image: "https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?q=80&w=600&auto=format&fit=crop",
    rating: 4.5,
    reviewsCount: 96,
    category: "Kitchen & Home",
    specifications: [
      "Material: Durable High-Impact ABS & Metallic heating wire",
      "Power Source: 2x AA Batteries (Not included)",
      "Heating Time: Direct micro-contact heating within 3 sec",
      "Weight: Outrageously lightweight at 80g"
    ],
    keyFeatures: [
      "Dual Purpose: Left turns to deep heat-sealer; Right deploys precision safety-foil cutter",
      "Rear magnet easily grips your fridge for instant, visible storage access",
      "Safety clip guards heating coil from accidental active presses in drawers",
      "Eco-Friendly: Stops waste by sealing chips, cereal, cookies, snack boxes airtight"
    ],
    details: "Throw away bulky and wasteful bag clips! The Mini Pouch Sealer enables you to seal bags airtight in seconds using micro-focused heat-wire integration. Just squeeze the tongs together and slowly swipe across any opened snack wrap to re-activate original factory packaging-level vacuum freshness. Keep pests, moisture, and staleness completely out forever.",
    inStock: true
  },
  {
    id: "prod-3",
    name: "Multi-Functional 12-in-1 Vegetable Chopper",
    description: "Multi-blade vegetable dicer, mandoline slicer, and spiralizer bundle that cuts cooking times in half. Engineered with Japanese stainless steel blades and a heavy-duty container base with a secure non-slip rubber pad.",
    price: 19.99,
    image: "https://images.unsplash.com/photo-1506368249639-73a05d6f6488?q=80&w=600&auto=format&fit=crop",
    rating: 4.7,
    reviewsCount: 312,
    category: "Kitchen & Home",
    specifications: [
      "Material: Heavy Duty BPA-Free ABS Plastic",
      "Blades: 8 Inter-changeable rustproof hardened 420 Stainless Sheets",
      "Container capacity: 1.2 Liters catch tray",
      "Dishwasher Safe: Yes (Top-rack recommendation)"
    ],
    keyFeatures: [
      "Includes dicing grids, fine slicers, julienne grates, and citrus squeezer inserts",
      "Integrated clear container catches all prep, eliminating messy kitchen counters",
      "Heavy-duty leverage lid lets you split onions, peppers, and potatoes with comfort",
      "Finger guard and cleaning scrub fork included to maximize physical safety"
    ],
    details: "Accelerate your meal prep to lightspeed! Chop, dice, slice, grate and julienne like a professional Michelin-star chef with this 12-in-1 premium tool. The interchange-capable blades are constructed from razor-sharp, food-grade rustproof stainless steel, allowing swift slices through the toughest vegetables - including raw sweet potatoes, solid garlic, carrots, and carrots in one seamless motion.",
    inStock: true
  },
  {
    id: "prod-4",
    name: "Desktop Mug Warmer with Gravity Sensor",
    description: "Sleek temperature-controlled heating pad with intelligent gravity sensor technology and auto shut-off. Perfect for keeping hot drinks at the ideal drinking temperature on office or nightstand desks.",
    price: 12.99,
    image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?q=80&w=600&auto=format&fit=crop",
    rating: 4.6,
    reviewsCount: 88,
    category: "Gadgets",
    specifications: [
      "Material: Tempered glass surface & ABS heat-retardant shell",
      "Temperature Levels: Dual Setting (131°F / 55°C and 149°F / 65°C)",
      "Cable Length: 1.5 Meter braided heavy line",
      "Safety: 4-Hour automatic safety timeout shut-off cycle"
    ],
    keyFeatures: [
      "Smart Gravity Sensor: Turns ON when a mug is placed, shuts OFF when mug's removed",
      "Beautiful sleek-profile black tempered glass surface is highly impact resistant & splash proof",
      "Extremely low energy consumption with safe silent thermal emission",
      "Accommodates ceramic, glass, metallic, paper, or stainless mugs perfectly"
    ],
    details: "No more cold coffee! The Desktop Mug Warmer maintains your beverage at the optimal constant temperature. Its innovative pressure gravity trigger means it only generates heat when a weighted beverage is seated on the platter, saving power during busy shifts. The gorgeous premium glossy black aesthetic adds standard modern elegance to any desk layout.",
    inStock: true
  },
  {
    id: "prod-5",
    name: "Rechargeable Power Fabric Lint Shaver",
    description: "Handheld premium fabric shaver and pilling lint remover. Equipped with a triple-blade cyclonic cutter, stainless foliage guard hood, and ergonomic design. Restores old cardigans, sweaters, socks and couches to a pristine state.",
    price: 9.99,
    image: "https://images.unsplash.com/photo-1520627977056-c307aeb9a625?q=80&w=600&auto=format&fit=crop",
    rating: 4.4,
    reviewsCount: 54,
    category: "Gadgets",
    specifications: [
      "Material: Impact ABS & Premium metal shroud honeycomb cap",
      "Battery Life: 60 minutes run-time per full USB command",
      "Charging: Standard Type-C USB charging socket (built-in LED)",
      "Motor: 8500 RPM precision spinning assembly"
    ],
    keyFeatures: [
      "Floating 6-leaf stainless blades conform to textiles without pulling threads",
      "Grid protector shield catches pills of all sizes while keeping luxury materials safe",
      "Transparent detritus holder slides out safely for direct, mess-free emptying",
      "Ergonomic handle supports long vertical or horizontal cleaning gestures"
    ],
    details: "Breathe new life into aging fabrics. The Power Fabric Lint Shaver features a hyper-efficient 8500 RPM motor to painlessly trim away awkward pill clumps, lint fluffs, fuzz, and loose threads. Suitable for all types of clothing, coats, cushions, woolen sheets, upholstery and furniture fabrics.",
    inStock: true
  },
  {
    id: "prod-6",
    name: "Rechargeable Motion-Sensor Wardrobe Lights",
    description: "3-Pack ultra-slim magnetic LED bar lights with passive infrared motion detectors. Features versatile multi-mode settings, clean low-profile aesthetics, and simple stick-on installation for kitchen shelves, stairs, or clothes closets.",
    price: 14.99,
    image: "https://images.unsplash.com/photo-1565538810844-1e1194ac5e87?q=80&w=600&auto=format&fit=crop",
    rating: 4.8,
    reviewsCount: 215,
    category: "Kitchen & Home",
    specifications: [
      "Material: Clean brushed anodized Aluminum & Diffused Frost Poly",
      "LED Count: 10 LEDs per light bar (Warm White luxury tint)",
      "Detection Range: 10ft angular field at 120-degree radius",
      "Battery: 500mAh Lithium USB cell (Included toggle cords)"
    ],
    keyFeatures: [
      "Fast Magnetic Mounting: Built-on rear magnets attach directly to iron, or use sticky metal pads",
      "Tri-Mode Toggle: Always ON / Always OFF / Motion Detection (PIR Auto-trigger)",
      "Motion Mode boots automatically on detecting dark field entry, shuts down inside 20 seconds",
      "Recharges via standard USB cords - no expensive ongoing AA cells to buy"
    ],
    details: "Light up the dark areas of your home stylishly! Designed in beautiful thin aircraft-grade aluminum, these motion-activated illumination strips fit flush underneath wall units, behind wardrobes, into drawers, or at ankle-height along staircases. Protect your shins at midnight with these glowing soft warm halos.",
    inStock: true
  }
];

// Helper to initial load / save database
function loadDatabase() {
  try {
    if (fs.existsSync(DB_FILE)) {
      const raw = fs.readFileSync(DB_FILE, "utf-8");
      return JSON.parse(raw);
    }
  } catch (err) {
    console.error("Database read error, restoring defaults...", err);
  }

  // Prepopulate seed data
  const initialData = {
    products: DEFAULT_PRODUCTS,
    orders: [
      {
        id: "ORD-9284",
        userEmail: "muntasir@example.com",
        userName: "Muntasir Ahmed",
        userPhone: "+8801711223344",
        address: "Sector 4, Uttara, Dhaka, Bangladesh",
        items: [
          {
            productId: "prod-1",
            name: "Self-Stirring Magnetic Mug",
            price: 15.99,
            image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=600&auto=format&fit=crop",
            quantity: 1
          },
          {
            productId: "prod-4",
            name: "Desktop Mug Warmer with Gravity Sensor",
            price: 12.99,
            image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?q=80&w=600&auto=format&fit=crop",
            quantity: 1
          }
        ],
        subtotal: 28.98,
        shippingFee: 5.00,
        total: 33.98,
        paymentMethod: "sslcommerz",
        paymentStatus: "paid",
        orderStatus: "shipped",
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        id: "ORD-1049",
        userEmail: "saima@example.com",
        userName: "Saima Rahman",
        userPhone: "+8801811556677",
        address: "Banani Road 11, Dhaka, Bangladesh",
        items: [
          {
            productId: "prod-3",
            name: "Multi-Functional 12-in-1 Vegetable Chopper",
            price: 19.99,
            image: "https://images.unsplash.com/photo-1506368249639-73a05d6f6488?q=80&w=600&auto=format&fit=crop",
            quantity: 1
          }
        ],
        subtotal: 19.99,
        shippingFee: 5.00,
        total: 24.99,
        paymentMethod: "cod",
        paymentStatus: "pending",
        orderStatus: "pending",
        createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString()
      }
    ],
    users: [
      {
        id: "usr-admin",
        name: "Main Admin",
        email: "admin@example.com",
        phone: "+1234567890",
        address: "Main HQ, Silicon Valley",
        isAdmin: true,
        passwordSet: true,
        isVerified: true,
        password: "admin123"
      },
      {
        id: "usr-muntasir",
        name: "Muntasir Ahmed",
        email: "muntasir@example.com",
        phone: "+8801711223344",
        address: "Sector 4, Uttara, Dhaka, Bangladesh",
        isAdmin: false,
        passwordSet: true,
        isVerified: true,
        password: "user123"
      },
      {
        id: "usr-saima",
        name: "Saima Rahman",
        email: "saima@example.com",
        phone: "+8801811556677",
        address: "Banani Road 11, Dhaka, Bangladesh",
        isAdmin: false,
        passwordSet: false,
        isVerified: false,
        password: ""
      }
    ]
  };

  saveDatabase(initialData);
  return initialData;
}

function saveDatabase(data: any) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), "utf-8");
  } catch (err) {
    console.error("Database save error: ", err);
  }
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize DB
  let db_state = loadDatabase();

  // Helper sync logic
  const syncDB = () => saveDatabase(db_state);

  // GET /api/products
  app.get("/api/products", (req, res) => {
    res.json(db_state.products);
  });

  // GET /api/products/:id
  app.get("/api/products/:id", (req, res) => {
    const product = db_state.products.find((p: any) => p.id === req.params.id);
    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }
    res.json(product);
  });

  // POST /api/products (Create Product - Admin)
  app.post("/api/products", (req, res) => {
    const { name, description, price, image, rating, reviewsCount, category, specifications, keyFeatures, details, inStock } = req.body;
    if (!name || !price) {
      return res.status(400).json({ error: "Name and Price are required" });
    }
    const newProduct = {
      id: "prod-" + Date.now(),
      name,
      description: description || "Premium home gadget designed for daily convenience.",
      price: Number(price),
      image: image || "https://images.unsplash.com/photo-1544787219-7f47ccb76574?q=80&w=600&auto=format&fit=crop",
      rating: Number(rating) || 4.5,
      reviewsCount: Number(reviewsCount) || 12,
      category: category || "Gadgets",
      specifications: specifications || ["Standard build details"],
      keyFeatures: keyFeatures || ["Convenient design"],
      details: details || description || "",
      inStock: inStock !== undefined ? inStock : true
    };
    db_state.products.push(newProduct);
    syncDB();
    res.status(201).json(newProduct);
  });

  // PUT /api/products/:id (Update Product - Admin)
  app.put("/api/products/:id", (req, res) => {
    const idx = db_state.products.findIndex((p: any) => p.id === req.params.id);
    if (idx === -1) {
      return res.status(404).json({ error: "Product not found" });
    }
    const existing = db_state.products[idx];
    const updated = {
      ...existing,
      ...req.body,
      price: req.body.price !== undefined ? Number(req.body.price) : existing.price,
      rating: req.body.rating !== undefined ? Number(req.body.rating) : existing.rating,
      reviewsCount: req.body.reviewsCount !== undefined ? Number(req.body.reviewsCount) : existing.reviewsCount
    };
    db_state.products[idx] = updated;
    syncDB();
    res.json(updated);
  });

  // DELETE /api/products/:id (Delete Product - Admin)
  app.delete("/api/products/:id", (req, res) => {
    const initialLen = db_state.products.length;
    db_state.products = db_state.products.filter((p: any) => p.id !== req.params.id);
    if (db_state.products.length === initialLen) {
      return res.status(404).json({ error: "Product not found" });
    }
    syncDB();
    res.json({ message: "Product deleted successfully" });
  });

  // GET /api/orders (List all orders - Admin)
  app.get("/api/orders", (req, res) => {
    res.json(db_state.orders);
  });

  // GET /api/orders/user/:email (List orders of a user)
  app.get("/api/orders/user/:email", (req, res) => {
    const email = req.params.email.toLowerCase().trim();
    const userOrders = db_state.orders.filter((o: any) => o.userEmail.toLowerCase().trim() === email);
    res.json(userOrders);
  });

  // POST /api/orders (Saves order, auto-registers user if not existing, logs them in)
  app.post("/api/orders", (req, res) => {
    const { name, email, phone, address, items, paymentMethod, paymentStatus } = req.body;
    if (!name || !email || !phone || !address || !items || items.length === 0) {
      return res.status(400).json({ error: "Incomplete order detailed fields" });
    }

    const cleanedEmail = email.toLowerCase().trim();

    // Calculate totals
    let subtotal = 0;
    const validatedItems = items.map((item: any) => {
      const originalProd = db_state.products.find((p: any) => p.id === item.productId);
      const price = originalProd ? originalProd.price : item.price;
      subtotal += price * (item.quantity || 1);
      return {
        productId: item.productId,
        name: originalProd ? originalProd.name : item.name,
        price: price,
        image: originalProd ? originalProd.image : item.image,
        quantity: item.quantity || 1
      };
    });

    const shippingFee = 5.00;
    const total = Number((subtotal + shippingFee).toFixed(2));

    const newOrder = {
      id: "ORD-" + Math.floor(1000 + Math.random() * 9000),
      userEmail: cleanedEmail,
      userName: name,
      userPhone: phone,
      address,
      items: validatedItems,
      subtotal: Number(subtotal.toFixed(2)),
      shippingFee,
      total,
      paymentMethod: paymentMethod || "cod",
      paymentStatus: paymentStatus || "pending",
      orderStatus: "pending",
      createdAt: new Date().toISOString()
    };

    db_state.orders.push(newOrder);

    // Auto-create account in the background if they don't have one
    let targetUser = db_state.users.find((u: any) => u.email.toLowerCase().trim() === cleanedEmail);
    let isNewAccount = false;

    if (!targetUser) {
      targetUser = {
        id: "usr-" + Date.now(),
        name,
        email: cleanedEmail,
        phone,
        address,
        isAdmin: false,
        passwordSet: false,
        isVerified: false,
        password: "" // Empty password initially
      };
      db_state.users.push(targetUser);
      isNewAccount = true;
    } else {
      // Sync address and phone if empty or updated
      if (!targetUser.phone) targetUser.phone = phone;
      if (!targetUser.address) targetUser.address = address;
    }

    syncDB();

    res.status(201).json({
      success: true,
      order: newOrder,
      user: {
        id: targetUser.id,
        name: targetUser.name,
        email: targetUser.email,
        phone: targetUser.phone,
        address: targetUser.address,
        isAdmin: targetUser.isAdmin,
        passwordSet: targetUser.passwordSet,
        isVerified: targetUser.isVerified
      },
      isNewAccount
    });
  });

  // PUT /api/orders/:id/status (Admin - Update status & paymentStatus)
  app.put("/api/orders/:id/status", (req, res) => {
    const { orderStatus, paymentStatus } = req.body;
    const order = db_state.orders.find((o: any) => o.id === req.params.id);
    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }
    if (orderStatus) order.orderStatus = orderStatus;
    if (paymentStatus) order.paymentStatus = paymentStatus;
    syncDB();
    res.json(order);
  });

  // GET /api/customers (Admin - users showing statistics)
  app.get("/api/customers", (req, res) => {
    // Get all non-admin users
    const customers = db_state.users.filter((u: any) => !u.isAdmin);
    // Map with calculated details
    const output = customers.map((c: any) => {
      const userOrders = db_state.orders.filter((o: any) => o.userEmail.toLowerCase().trim() === c.email.toLowerCase().trim());
      const totalSpent = userOrders.reduce((sum: number, o: any) => sum + o.total, 0);
      return {
        id: c.id,
        name: c.name,
        email: c.email,
        phone: c.phone || "Not specified",
        address: c.address || "Not specified",
        createdAt: c.createdAt || new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
        orderCount: userOrders.length,
        totalSpent: Number(totalSpent.toFixed(2))
      };
    });
    res.json(output);
  });

  // DELETE /api/customers/:id (Admin - Delete customer & their orders)
  app.delete("/api/customers/:id", (req, res) => {
    const customerId = req.params.id;
    const target = db_state.users.find((u: any) => u.id === customerId);
    if (!target) {
      return res.status(404).json({ error: "Customer not found" });
    }
    const targetEmail = target.email.toLowerCase().trim();
    // Remove user
    db_state.users = db_state.users.filter((u: any) => u.id !== customerId);
    // Remove their orders
    db_state.orders = db_state.orders.filter((o: any) => o.userEmail.toLowerCase().trim() !== targetEmail);
    syncDB();
    res.json({ message: "Customer and matching orders successfully deleted." });
  });

  // POST /api/auth/login
  app.post("/api/auth/login", (req, res) => {
    const { email, password } = req.body;
    if (!email) {
      return res.status(400).json({ error: "Email is required" });
    }
    const cleanedEmail = email.toLowerCase().trim();
    const user = db_state.users.find((u: any) => u.email.toLowerCase().trim() === cleanedEmail);

    if (!user) {
      return res.status(404).json({ error: "Account with this email does not exist." });
    }

    // Check password if set or if they are admin
    if (user.isAdmin || user.passwordSet) {
      if (!password) {
        return res.status(400).json({ error: "Password is required for this account." });
      }
      if (user.password !== password) {
        return res.status(401).json({ error: "Incorrect password." });
      }
    } else {
      // Background auto account that hasn't set custom password yet
      // They are allowed to directly log in without password for the first setup
      // or we can allow login and ask them to set password.
      // To prevent safety concerns let's allow them to set password instantly.
    }

    res.json({
      success: true,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        address: user.address,
        isAdmin: user.isAdmin,
        passwordSet: user.passwordSet,
        isVerified: user.isVerified
      }
    });
  });

  // POST /api/auth/password-setup (Sets first-time password for auto user)
  app.post("/api/auth/password-setup", (req, res) => {
    const { userId, password } = req.body;
    if (!userId || !password) {
      return res.status(400).json({ error: "UserId and password required" });
    }
    const user = db_state.users.find((u: any) => u.id === userId);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    if (user.passwordSet) {
      return res.status(400).json({ error: "Password has already been initialized." });
    }

    user.password = password;
    user.passwordSet = true;
    user.isVerified = true;
    syncDB();

    res.json({
      success: true,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        address: user.address,
        isAdmin: user.isAdmin,
        passwordSet: user.passwordSet,
        isVerified: user.isVerified
      }
    });
  });

  // POST /api/auth/password-reset (Profile reset password with old password, or simulation)
  app.post("/api/auth/password-reset", (req, res) => {
    const { userId, oldPassword, newPassword } = req.body;
    if (!userId || !newPassword) {
      return res.status(400).json({ error: "Missing fields" });
    }
    const user = db_state.users.find((u: any) => u.id === userId);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    // Verify current password if set
    if (user.passwordSet && user.password !== oldPassword) {
      return res.status(400).json({ error: "Incorrect current password." });
    }

    user.password = newPassword;
    user.passwordSet = true;
    syncDB();

    res.json({ success: true, message: "Password updated successfully" });
  });

  // PUT /api/admin/profile (Updates logged-in Admin's details, password)
  app.put("/api/admin/profile", (req, res) => {
    const { name, email, password } = req.body;
    const admin = db_state.users.find((u: any) => u.isAdmin);
    if (!admin) {
      return res.status(500).json({ error: "Admin profile issue" });
    }

    if (name) admin.name = name;
    if (email) admin.email = email.toLowerCase().trim();
    if (password) admin.password = password;
    syncDB();

    res.json({
      success: true,
      admin: {
        id: admin.id,
        name: admin.name,
        email: admin.email,
        phone: admin.phone,
        address: admin.address,
        isAdmin: true,
        passwordSet: true,
        isVerified: true
      }
    });
  });

  // POST /api/db-reset
  app.post("/api/db-reset", (req, res) => {
    fs.unlinkSync(DB_FILE);
    db_state = loadDatabase();
    res.json({ success: true, message: "Database has been reset to seeded mock values." });
  });

  // Serve static UI assets in production, otherwise hook Vite HMR Core Dev Middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server starting on http://localhost:${PORT}`);
  });
}

startServer();
