const bcrypt= require("bcrypt")

const hash = async  (senha) =>{
const salt = await bcrypt.genSalt(12);
  const passwordHash = await bcrypt.hash(senha, salt);
 return passwordHash
}


// (async() =>{
// const hashedPassword = await hash("senha123"); // ✅ usar await
//   console.log(hashedPassword); // imprime o hash real
// })()


module.exports = {
  hash
}