const express = require("express");
const app = express();
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
const multer = require("multer");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const FoodModel = require("./models/Food");
const ReviewModel = require("./models/Review");
const UserModel = require("./models/User");
const SECRET_KEY = "szupertitkoskulcsos!!4!";  

app.use(cors());
app.use(express.json());

app.use("/uploads", express.static(path.join(__dirname, "uploads")));


const diskCfg = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },
    filename: (req, file, cb) => {
        const finalName = Date.now() + "_" + file.originalname;
        cb(null, finalName);
    },
});

const picUpload = multer({ storage: diskCfg });



mongoose.connect("mongodb://127.0.0.1:27017/food_review_app")
    .then(() => console.log("Szevasz MongoDB!"))
    .catch((err) => console.log("Mongo hiba:", err));

app.post("/api/register", async (req, res) => {
    const { username, password } = req.body;

    try {
        let existing = await UserModel.findOne({ username });
        if (existing) {
            return res.status(400).json({ error: "Ez a név már foglalt." });
        }

        const s = await bcrypt.genSalt(10);
        const hashedPw = await bcrypt.hash(password, s);

        const newbie = new UserModel({
            username: username,
            password: hashedPw,
        });

        await newbie.save();

        res.status(201).json({ message: "Sikeres a regisztráció!" });

    } catch (oops) {
        console.log("Reg error:", oops);
        res.status(500).json({ error: "Sikertelen regisztráció!" });
    }
});

app.post("/api/login", async (req, res) => {
    const { username, password } = req.body;

    try {
        const foundUser = await UserModel.findOne({ username });

        if (!foundUser) {
            return res.status(400).json({ error: "Rossz adatok" });
        }

        const pwValid = await bcrypt.compare(password, foundUser.password);
        if (!pwValid) {
            return res.status(400).json({ error: "Rossz adatok" });
        }

        const tokenData = {
            id: foundUser._id,
            name: foundUser.username,
        };

        const theToken = jwt.sign(tokenData, SECRET_KEY, { expiresIn: "2h" });

        res.json({ token: theToken, username: foundUser.username });

    } catch (e) {
        res.status(500).json({ error: "Login hiba" });
    }
});

app.post("/api/foods", picUpload.single("image"), async (req, res) => {
    if (!req.file) {
        return res.status(400).json({ error: "Képet kötelező feltölteni!" });
    }

    try {
        const tmpFood = new FoodModel({
            name: req.body.name,
            description: req.body.description,
            price: req.body.price,  
            category: req.body.category,
            imageUrl: "/uploads/" + req.file.filename,
        });

        const savedFood = await tmpFood.save();

        res.status(201).json(savedFood);

    } catch (e) {
        res.status(500).json({ error: "Sikertelen mentés!" });
    }
});

app.get("/api/foods", async (req, res) => {
    try {
        let list = await FoodModel.find().sort({ createdAt: -1 });
        res.json(list);
    } catch (err) {
        res.status(500).json({ error: "Lekérdezési hiba" });
    }
});

app.get("/api/foods/:id", async (req, res) => {
    try {
        const foodId = req.params.id;

        const oneFood = await FoodModel.findById(foodId);
        const reviewPack = await ReviewModel.find({ foodId }).sort({ createdAt: -1 });

        res.json({ food: oneFood, reviews: reviewPack });

    } catch (err) {
        res.status(500).json({ error: "Hiba az ID alapján keresésnél" });
    }
});

app.post("/api/foods/:id/reviews", async (req, res) => {
    const { reviewerName, rating, comment } = req.body;
    const id = req.params.id;

    try {
        const newRev = new ReviewModel({
            foodId: id,
            reviewerName,
            rating,
            comment,
        });

        await newRev.save();

        const revs = await ReviewModel.find({ foodId: id });
        let sum = 0;
        for (let rr of revs) {
            sum += rr.rating;
        }

        const avgRating = sum / revs.length;

        await FoodModel.findByIdAndUpdate(id, { averageRating: avgRating });

        res.status(201).json({ message: "Review elmentve" });

    } catch (err) {
        console.log("Review err:", err);
        res.status(500).json({ error: "Nem sikerült értékelni" });
    }
});


app.delete("/api/foods/:id", async (req, res) => {
    try {
        await FoodModel.findByIdAndDelete(req.params.id);
        await ReviewModel.deleteMany({ foodId: req.params.id });

        res.json({ message: "Törölve" });

    } catch (err) {
        res.status(500).json({ error: "Törlési hiba" });
    }
});

app.delete("/api/reviews/:id", async (req, res) => {
    try {
        const revId = req.params.id;
        const deletedRev = await ReviewModel.findByIdAndDelete(revId);

        if (deletedRev) {
            const foodId = deletedRev.foodId;
            const allRevs = await ReviewModel.find({ foodId });
            
            let sum = 0;
            if (allRevs.length > 0) {
                for (let r of allRevs) {
                    sum += r.rating;
                }
                const avg = sum / allRevs.length;
                await FoodModel.findByIdAndUpdate(foodId, { averageRating: avg });
            } else {
                await FoodModel.findByIdAndUpdate(foodId, { averageRating: 0 });
            }
        }

        res.json({ message: "Komment törölve" });

    } catch (err) {
        console.log(err);
        res.status(500).json({ error: "Hiba törléskor" });
    }
});

app.listen(5000, () => {
    console.log("Szerver elindult!");
});
