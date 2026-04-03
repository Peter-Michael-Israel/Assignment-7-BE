const { User } = require("../../db/models")

const userExist= async(condition)=>{
    const user=await User.findOne({where:condition});
    if (user) {
        return true
    }
    return false;
}

const creatUser=async(data)=>{
    const user= await User.create(data);
    if(user)return user;
    return false;
}

const UpdateUser= async (newdata,condetion)=>{
    const [affect]=await User.update(newdata,{where:condetion});
    return affect;
}

const GetUserByemail=async (condetion)=>{
    const user= await User.findOne({where:condetion});
    return user;
}
const GetUserById=async (id)=>{
    const user= await User.findByPk(id,{attributes:{exclude:["role"]}});
    return user;
}

module.exports={creatUser,userExist,UpdateUser,GetUserByemail,GetUserById};