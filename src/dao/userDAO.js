const User=require('../models/User');
class UserDAO{
getByEmail=email=>User.findOne({email});
create=data=>User.create(data);
getById=id=>User.findById(id);
update=(id,data)=>User.findByIdAndUpdate(id,data);
}
module.exports=new UserDAO();
