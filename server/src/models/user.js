const mongoose = require('mongoose');
const bcryptjs = require('bcrypt');
const  userSchema = mongoose.Schema({
    name:{type:String,required:true,trim:true},
    email:{type:String,required:true,unique:true,trim:true},
    password:{type:String,required:true,select:false},
    role:{type:String,required:true,default:'customer',enum:['customer','admin']},
    refreshToken:{type:String,required:false,default:null,select:false}


},{timestamps:true})

userSchema.pre('save', async function(){
    if(this.isModified('password')){
        this.password = await bcryptjs.hash(this.password,15);
    }
})

userSchema.methods.comparePassword = async function(candidatePassword){
    return await bcryptjs.compare(candidatePassword,this.password);
    
}
const userModel = mongoose.model("user",userSchema);

module.exports = userModel;