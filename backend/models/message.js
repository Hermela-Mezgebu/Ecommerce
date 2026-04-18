import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
  chatId: String,
  sender: String,
  content: String,
  image: String,
}, { timestamps: true });

export default mongoose.model("Message", messageSchema);