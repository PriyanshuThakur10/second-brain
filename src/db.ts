import mongoose from "mongoose";

mongoose.connect("mongodb+srv://admin:lvWnPQmZnSXjgo9k@cluster0.a4knhti.mongodb.net/second-brain")
console.log("Connnected to Mongo")
const Schema = mongoose.Schema;
const ObjectId = Schema.ObjectId;
const UserSchema = new Schema({
    username:{type:String,unique:true},
    // email:{type:String,unique:true},
    password:String
})

export const UserModel = mongoose.model('User',UserSchema);

const ContentSchema = new Schema ({
    title:String,
    link : String,
    tags :[{type:mongoose.Types.ObjectId,ref:'Tag'}],
    userId : {type:mongoose.Types.ObjectId,ref:'User',unique:true},
    author : {type:mongoose.Types.ObjectId,ref:'User',unique:true}

})


export const ContentModel = mongoose.model('Content',ContentSchema);

