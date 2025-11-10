"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContentModel = exports.UserModel = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
mongoose_1.default.connect("mongodb+srv://admin:lvWnPQmZnSXjgo9k@cluster0.a4knhti.mongodb.net/second-brain");
console.log("Connnected to Mongo");
const Schema = mongoose_1.default.Schema;
const ObjectId = Schema.ObjectId;
const UserSchema = new Schema({
    username: { type: String, unique: true },
    // email:{type:String,unique:true},
    password: String
});
exports.UserModel = mongoose_1.default.model('User', UserSchema);
const ContentSchema = new Schema({
    title: String,
    link: String,
    tags: [{ type: mongoose_1.default.Types.ObjectId, ref: 'Tag' }],
    userId: { type: mongoose_1.default.Types.ObjectId, ref: 'User', unique: true },
    author: { type: mongoose_1.default.Types.ObjectId, ref: 'User', unique: true }
});
exports.ContentModel = mongoose_1.default.model('Content', ContentSchema);
//# sourceMappingURL=db.js.map