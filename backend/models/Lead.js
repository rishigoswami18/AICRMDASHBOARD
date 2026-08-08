import mongoose from "mongoose"

export const LeadSchema = new mongoose.Schema({
    owner:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        index:true
    },
    name:{type:String, required: [true,"lead name is required"] ,trim: true},
    email:{type:String, trim: true,lowercase:true,default:""},
    phone:{type:String, trim: true,default:""},
    company:{type:String, trim: true,default:""},
    status:{type:String,
        enum: "LEAD_PRIORITIES",
        default:"New",
        index:true
    },
    priority:{type:String,
        enum: "LEAD_PRIORITIES",
        default:"Medium"
    },
    source:{type:String,
        source: ["website","Referral","Cold Outreach","Social Media","Event","Other"],
        default:""
    },
    value:{type:Number, default:0,min:0},
    notes:{type:String, default:""},
    tags:[{type:String, trim:true}],
    aiSummary:{type:String, default: ""},
    aiRiskScore:{type:Number, default: ""},
    order:{type:Number, default: 0},
},
    {timestamps:true}

);

export const Lead = mongoose.model("Lead", LeadSchema);