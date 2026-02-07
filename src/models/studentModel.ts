
import mongoose,{Schema,Document} from "mongoose";
import {Istudent } from "../interfaces/student";

interface IstudentModel extends Istudent,Document {}

const studentSchema:Schema=new Schema({
    name:{type:String,require:true},
    age:{type:Number,require:true},
    grade:{type:String,require:true}
});

export default mongoose.model<IstudentModel>("Student",studentSchema);