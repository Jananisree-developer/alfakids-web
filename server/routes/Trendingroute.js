

const express = require("express");
const router = express.Router();
const mongoose =require("mongoose")
// Exact, clean import:
const Challenge = require("../models/newChallenge");
const commonfunctions =require("../commonfunctions")
function encodeCursor(score, id) {
  return Buffer.from(JSON.stringify({ v: score, id })).toString("base64");
}

function decodeCursor(cursor) {
  try {
    return JSON.parse(Buffer.from(cursor, "base64").toString("utf-8"));
  } catch {
    return null;
  }
}


// router.get("/get-trending-challenges", async (req, res) => {
//   try {
//     const LikeModel = mongoose.models.likes || mongoose.model("likes");
//     // 1. Get the saves model
//     const SaveModel = mongoose.models.savedlists || mongoose.model("savedlists");

//     const { limit = 10, cursor, userId } = req.query;
//     const pageLimit = Math.min(Number(limit) || 10, 50);

//     const sort = { likesCount: -1, viewsCount: -1, _id: -1 };
//     let query = {};

//     let results = await Challenge.find(query)
//       .sort(sort)
//       .limit(pageLimit + 1)
//       .lean();

//     const hasMore = results.length > pageLimit;
//     if (hasMore) results = results.slice(0, pageLimit);

//     if (userId && results.length > 0) {
//       const challengeIds = results.map((item) => item._id);

//       // Fetch user's likes & saves in parallel
//       const [userLikes, userSaves] = await Promise.all([
//         LikeModel.find({
//           userId: new mongoose.Types.ObjectId(userId),
//           postId: { $in: challengeIds },
//         }),
//         SaveModel.find({
//           userId: new mongoose.Types.ObjectId(userId),
//           postId: { $in: challengeIds },
//         }),
//       ]);

//       const likedIds = new Set(userLikes.map((l) => l.postId.toString()));
//       const savedIds = new Set(userSaves.map((s) => s.postId.toString()));

//       results = results.map((item) => ({
//         ...item,
//         isLiked: likedIds.has(item._id.toString()),
//         isSaved: savedIds.has(item._id.toString()), // 👈 NOW RETURNS isSaved: true/false
//       }));
//     } else {
//       results = results.map((item) => ({
//         ...item,
//         isLiked: false,
//         isSaved: false,
//       }));
//     }

//     return res.status(200).json({
//       success: true,
//       data: results,
//       hasMore,
//     });
//   } catch (error) {
//     console.error("TRENDING FEED ERROR:", error);
//     return res.status(500).json({ success: false, message: error.message });
//   }
// });


// router.get("/get-trending-challenges", async (req, res) => {
//   try {
//     const LikeModel = mongoose.models.likes || mongoose.model("likes");
//     const SaveModel = mongoose.models.savedlists || mongoose.model("savedlists");

//     const { limit = 10, cursor, userId } = req.query;
//     const pageLimit = Math.min(Number(limit) || 10, 50);

//     const sort = { likesCount: -1, viewsCount: -1, _id: -1 };
//     let query = {};

//     // 1. Added .populate() to get name and avatar
//     let results = await Challenge.find(query)
//       .populate({
//         path: "userId",
//         select: "name avatar profilepicture username",
//       })
//       .sort(sort)
//       .limit(pageLimit + 1)
//       .lean();

//     const hasMore = results.length > pageLimit;
//     if (hasMore) results = results.slice(0, pageLimit);

//     if (userId && results.length > 0) {
//       const challengeIds = results.map((item) => item._id);

//       const [userLikes, userSaves] = await Promise.all([
//         LikeModel.find({
//           userId: new mongoose.Types.ObjectId(userId),
//           postId: { $in: challengeIds },
//         }),
//         SaveModel.find({
//           userId: new mongoose.Types.ObjectId(userId),
//           postId: { $in: challengeIds },
//         }),
//       ]);

//       const likedIds = new Set(userLikes.map((l) => l.postId.toString()));
//       const savedIds = new Set(userSaves.map((s) => s.postId.toString()));

//       results = results.map((item) => ({
//         ...item,
//         isLiked: likedIds.has(item._id.toString()),
//         isSaved: savedIds.has(item._id.toString()),
//       }));
//     } else {
//       results = results.map((item) => ({
//         ...item,
//         isLiked: false,
//         isSaved: false,
//       }));
//     }

//     return res.status(200).json({
//       success: true,
//       data: results,
//       hasMore,
//     });
//   } catch (error) {
//     console.error("TRENDING FEED ERROR:", error);
//     return res.status(500).json({ success: false, message: error.message });
//   }
// });

router.get("/get-trending-challenges", async (req, res) => {
  try {
    const LikeModel = mongoose.models.likes || mongoose.model("likes");
    const SaveModel = mongoose.models.savedlists || mongoose.model("savedlists");
    // Get your clientCollection (user model)
    const clientCollection =
      mongoose.models.clients || mongoose.model("clients");

    const { limit = 10, cursor, userId } = req.query;
    const pageLimit = Math.min(Number(limit) || 10, 50);

    const sort = { likesCount: -1, viewsCount: -1, _id: -1 };
    let query = {};

    // 1. Populate userId from clientCollection
    let results = await Challenge.find(query)
      .populate({
        path: "userId",
        model: clientCollection,
        select: "name lastname username profilepicture",
      })
      .sort(sort)
      .limit(pageLimit + 1)
      .lean();

    const hasMore = results.length > pageLimit;
    if (hasMore) results = results.slice(0, pageLimit);

    // 2. Fetch likes & saves for current logged-in user
    let likedIds = new Set();
    let savedIds = new Set();

    if (userId && results.length > 0) {
      const challengeIds = results.map((item) => item._id);

      const [userLikes, userSaves] = await Promise.all([
        LikeModel.find({
          userId: new mongoose.Types.ObjectId(userId),
          postId: { $in: challengeIds },
        }),
        SaveModel.find({
          userId: new mongoose.Types.ObjectId(userId),
          postId: { $in: challengeIds },
        }),
      ]);

      likedIds = new Set(userLikes.map((l) => l.postId.toString()));
      savedIds = new Set(userSaves.map((s) => s.postId.toString()));
    }

    // 3. Resolve Profile Picture & Full Name using your commonfunctions
    results = await Promise.all(
      results.map(async (item) => {
        const user = item.userId;
        let avatarUrl = "";
        let fullName = "AlfaKidz Member";

        if (user && typeof user === "object") {
          // Format Name
          fullName =
            `${user.name || ""} ${user.lastname || ""}`.trim() ||
            user.username ||
            "AlfaKidz Member";

          // Resolve Image using your function
          avatarUrl = await commonfunctions.getImageExistsOrnot(
            "user",
            user.profilepicture
          );
        }

        return {
          ...item,
          isLiked: likedIds.has(item._id.toString()),
          isSaved: savedIds.has(item._id.toString()),
          userId: {
            _id: user?._id || user,
            name: fullName,
            avatar: avatarUrl,
            username: user?.username || "",
          },
        };
      })
    );

    return res.status(200).json({
      success: true,
      data: results,
      hasMore,
    });
  } catch (error) {
    console.error("TRENDING FEED ERROR:", error);
    return res.status(500).json({ success: false, message: error.message });
  }
});


module.exports = router;