const mongoose = require("mongoose");

const userStatsSchema = new mongoose.Schema(
    {
       userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "clients",
    required: true,
    unique: true
},
        // Gamification
        level: {
            type: Number,
            default: 1
        },

        xp: {
            type: Number,
            default: 0
        },

        points: {
            type: Number,
            default: 0
        },

        // Activity
        viewsCount: {
            type: Number,
            default: 0
        },

        currentStreak: {
            type: Number,
            default: 0
        },

        longestStreak: {
            type: Number,
            default: 0
        },

        // Challenges
        challengesParticipated: {
            type: Number,
            default: 0
        },

        challengesWon: {
            type: Number,
            default: 0
        },

        // Achievements
        badgesCount: {
            type: Number,
            default: 0
        },

        rewardsCount: {
            type: Number,
            default: 0
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("user_stats", userStatsSchema);