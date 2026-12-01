import express from "express";
import { Challenge, Like, Save, Comment } from "./models.js";

const router = express.Router();

// 1. CREATE CHALLENGE
router.post("/challenges", async (req, res) => {
  try {
    const challenge = await Challenge.create(req.body);
    res.status(201).json(challenge);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// 2. TOGGLE LIKE / UNLIKE
router.post("/challenges/:id/like", async (req, res) => {
  try {
    const { userId } = req.body;
    const challengeId = req.params.id;

    const existingLike = await Like.findOne({ userId, challengeId });

    if (existingLike) {
      await Like.deleteOne({ _id: existingLike._id });
      await Challenge.findByIdAndUpdate(challengeId, { $inc: { likesCount: -1 } });
      return res.json({ liked: false });
    }

    await Like.create({ userId, challengeId });
    await Challenge.findByIdAndUpdate(challengeId, { $inc: { likesCount: 1 } });
    res.json({ liked: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3. TOGGLE SAVE / UNSAVE (BOOKMARK)
router.post("/challenges/:id/save", async (req, res) => {
  try {
    const { userId } = req.body;
    const challengeId = req.params.id;

    const existingSave = await Save.findOne({ userId, challengeId });

    if (existingSave) {
      await Save.deleteOne({ _id: existingSave._id });
      await Challenge.findByIdAndUpdate(challengeId, { $inc: { savesCount: -1 } });
      return res.json({ saved: false });
    }

    await Save.create({ userId, challengeId });
    await Challenge.findByIdAndUpdate(challengeId, { $inc: { savesCount: 1 } });
    res.json({ saved: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 4. ADD COMMENT
router.post("/challenges/:id/comments", async (req, res) => {
  try {
    const { userId, text } = req.body;
    const comment = await Comment.create({ userId, challengeId: req.params.id, text });
    await Challenge.findByIdAndUpdate(req.params.id, { $inc: { commentsCount: 1 } });
    res.status(201).json(comment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 5. GET FEED (Includes `isLiked` and `isSaved` status for a user)
router.get("/challenges", async (req, res) => {
  try {
    const { userId } = req.query;
    const challenges = await Challenge.find().sort({ createdAt: -1 }).lean();

    if (!userId) return res.json(challenges);

    const likes = await Like.find({ userId });
    const saves = await Save.find({ userId });

    const likedIds = new Set(likes.map((l) => l.challengeId.toString()));
    const savedIds = new Set(saves.map((s) => s.challengeId.toString()));

    const feed = challenges.map((item) => ({
      ...item,
      isLiked: likedIds.has(item._id.toString()),
      isSaved: savedIds.has(item._id.toString())
    }));

    res.json(feed);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;