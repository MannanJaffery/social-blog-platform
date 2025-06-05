import mongoose from "mongoose";
const {Schema}=mongoose

const postSchema = new Schema(
    {
      title: { type: String, required: true },
      img: { type: String},
      content: { type: String, required: true },
      description: { type: String, required: true },
      username:{type:String},
    },
    { timestamps: true, collection: "posts" }
  );
  
  const Post = mongoose.models.Post || mongoose.model("Post", postSchema);
  export default Post;

