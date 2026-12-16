import express from 'express';
import jwt from 'jsonwebtoken';
import { ContentModel, LinkModel, UserModel } from './db.js';
import { userMiddleware } from './middleware.js';
import { random } from './utils.js';
import cors from 'cors';
const JWT_SECRET = 'kldfkh238efsfTWER323@#SD%3se';
const app = express();
app.use(express.json());
app.use(cors());
// Signup Endpoint
app.post("/api/v1/signup", async (req, res) => {
    // zod validation
    const username = req.body.username;
    const password = req.body.password;
    const userExist = await UserModel.findOne({
        username,
        password
    });
    if (!userExist) {
        await UserModel.create({
            username: username,
            password: password,
        });
        res.json({
            msg: "User Signed up!"
        });
    }
    else {
        res.json({
            msg: "User already exits, try signing in!",
        });
    }
});
// Signin Endpoint
app.post("/api/v1/signin", async (req, res) => {
    const username = req.body.username;
    const password = req.body.password;
    const userExist = await UserModel.findOne({
        username,
        password
    });
    if (userExist) {
        const token = jwt.sign({
            id: userExist._id
        }, JWT_SECRET);
        res.status(200).json({
            msg: "You are signed in",
            token: token
        });
    }
    else {
        res.status(403).json({
            msg: "Invalid Credentials"
        });
    }
});
app.post("/api/v1/content", userMiddleware, async (req, res) => {
    const link = req.body.link;
    const title = req.body.title;
    const type = req.body.type;
    await ContentModel.create({
        link,
        title,
        // type,
        // @ts-ignore
        userId: req.userId,
        tags: []
    });
    res.json({
        msg: 'Content Added'
    });
});
app.get("/api/v1/content", userMiddleware, async (req, res) => {
    // @ts-ignore
    const userId = req.userId;
    const content = await ContentModel.find({
        userId: userId
    }).populate("userId", "username");
    res.json({
        content
    });
});
app.delete("/api/v1/content", (req, res) => {
});
app.post("/api/v1/brain/share", userMiddleware, async (req, res) => {
    const share = req.body.share;
    // @ts-ignore
    const userId = req.userId;
    if (share) {
        const link = await LinkModel.create({
            userId: userId,
            hash: random(10),
        });
        res.json({
            msg: "Updated sharable link!",
            hash: link.hash
        });
    }
    else {
        await LinkModel.deleteOne({
            userId: userId
        });
        res.json({
            msg: "Removed sharable link!"
        });
    }
});
app.get("/api/v1/brain/:shareLink", async (req, res) => {
    const hash = req.params.shareLink;
    const link = await LinkModel.findOne({
        hash
    });
    if (!link) {
        res.status(411).json({
            msg: "sorry incorrect input"
        });
        return;
    }
    // userId
    const content = await ContentModel.find({
        userId: link.userId
    });
    const user = await UserModel.findOne({
        userId: link.userId
    });
    res.json({
        username: user?.username,
        content: content
    });
});
app.listen(3000);
//# sourceMappingURL=index.js.map