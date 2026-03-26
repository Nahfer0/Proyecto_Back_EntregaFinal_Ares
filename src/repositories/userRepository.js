const userDAO=require('../dao/userDAO');
class UserRepository{
getUserByEmail(email){return userDAO.getByEmail(email);}
createUser(data){return userDAO.create(data);}
getUserById(id){return userDAO.getById(id);}
updateUser(id,data){return userDAO.update(id,data);}
}
module.exports=new UserRepository();
