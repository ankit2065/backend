import Post from "../models/postModel.schema.js";
export const toggleReaction=async (req,res)=>{
try {
    const {id}=req.params;
const{type}=req.body;
const userId=req.user.id;

const allowedReactions=[
"like","love","haha","wow","sad","angry"
]
if(!allowedReactions.includes(type)){
return res.status(400).json({
message:"Invalid reaction type"
})
}
const post =await Post.findById(id)
if(!post){
return res.status(404).json({
message:"post not found"
})
}
//returns index:1,2,3 etc if the user has reacted if not reacted returns -1
const existingIndex=post.reactions.findIndex((reaction)=>reaction.user.toString()===userId.toString())

// if the user reacted
if(existingIndex !==-1){
if(post.reactions[existingIndex].type===type){
//same reactions clicked again : remove it
post.reactions.splice(existingIndex,1);
}else{
//change existing reaction
post.reactions[existingIndex].type=type;
}
}else{
//Add a new reaction
post.reactions.push({user:userId,type})
}
await post.save()
await post.populate([
  { path: "userId", select: "firstName lastName image" },
  {
    path: "comments",
    populate: { path: "userId", select: "firstName lastName image" },
  },
])
res.status(200).json({
message:"Reaction updated",
post
})
} catch (error) {
    res.status(500).json({
      message: "Server error"
    });
}
}