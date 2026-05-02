// import mongoose, { Schema } from "mongoose";

// const loginScheema =new Schema({

//     username:{
//         type:String,
//         required:true
//     },
//     password:{
//         type:String,
//         required:true
//     },
//     role:{
//         type:String,
//     },
//     verify: {
//         type: Boolean, // Specify the type as Boolean
//         default: false // Default value set to false
//     }
// })
// const loginData = mongoose.model("Login",loginScheema) 
// export default loginData

import mongoose, { Schema } from "mongoose";

const loginScheema = new Schema({
    workerId: {
    type: String,
    required: function() { return this.role === 'worker'; } 
},
    username: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
    },
    verify: {
        type: Boolean, 
        default: false 
    }
}, { timestamps: true });

const loginData = mongoose.model("Login", loginScheema);
export default loginData;
