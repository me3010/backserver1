const mongoose= require ( 'mongoose')
  const bcryptjs=require('bcryptjs')
const validator= require( 'validator')
const jwt= require('jsonwebtoken')
 
const schema= new mongoose.Schema({
    username:{
        type:String,
        required:true,
        trim:true
    },
   password:{
        type:String,
        required:true,
        trim:true,
        minlength:8,
         validate:{
            validator: 
             function(v){
                return    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).+$/.test(v)
             },
message: "Password must contain uppercase, lowercase, number, and special character" 
            
          }
    },
    email:{
        type:String,
        required:true,
        trim:true,
                unique:true,
lowercase:true,
         
         validate:{
            validator :
             function(v){
                return    validator.isEmail(v)
             },
message: " Email is invalid" 
             
          }
    },
      age:{
        type:Number,
           default:18,
         validate:{
            validator: 
             function(v){
                return    v>0
             },
message: "  age is invalid" 
            
          }
    },
    city:{
        type:String,
        trim:true
    }, 
    tokens:{
        type:[{ token: String } ],
        default:[]
         
    },
})

schema.pre("save", async function(next){
    const user= this
    if(user.isModified("password"))
    {
        user.password= await bcryptjs.hash(user.password,8)
    }
  next()
})

schema.statics.findByCredentials= async function(email, pass)
{
    const user=  await this.findOne({email})
    if(!user)
    {
        throw new Error("unable to log email")
    }

    const  match= await   bcryptjs.compare(pass, user.password)
     if(!match)
    {
        throw new Error("unable to log password")
    }
    return user
}

 schema.methods.generatetokens= async function  (  ) {
     const user = this
      const token=   jwt.sign({_id:user._id.toString()},"menna30102003")
       user.tokens=    user.tokens.concat(token)
       await user.save()
       return token

 }

 schema.methods.toJSON=   function  ( ) {
     const user = this
     const objectuser= user.toObject() 
     delete objectuser.password
          delete objectuser.tokens
          return objectuser


 }

  












const User= mongoose.model("user",schema)

module.exports= User