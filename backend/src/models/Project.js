import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    clientNames: { type: String, required: true },
    category: {
      type: String,
      enum: ["Weddings", "Pre Wedding", "Cinematic Films"],
      required: true,
    },
    location: { type: String, required: true },
    coverImage: { type: String, required: true },
    highlights: [{ type: String }],
    weddingTeaserUrl: { type: String, default: null },
    weddingFilmUrl: { type: String, default: null },
    hasWeddingFilm: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model("Project", projectSchema);
