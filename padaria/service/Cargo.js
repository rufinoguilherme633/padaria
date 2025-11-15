const Cargo = require("../models/Cargo")
const {Op} = require("sequelize")

const criar_cargo = async (cargo) =>{
    for(const chave in cargo){
        if(!cargo[chave] || typeof cargo[chave] === undefined || cargo[chave] === ""){
            return { sucesso: false, status_code: 404,message: chave + " não pode ser vazio" };
        }
    }
    const nomeExiste = await Cargo.findOne({where:{nome: cargo.nome}})

    if(nomeExiste){
         return { sucesso: false, status_code: 404,message:   "nome ja cadastrado no nosso sistema" };
    }

    try {
        const new_cargo = await  Cargo.create(cargo);
        return { sucesso: true, status_code:200,data: "criado com sucesso" };
    } catch (error) {
        return { sucesso: false,status_code:500, message: error.message };
    }
}




const atualiza_cargo =async  (id_cargo,cargo) =>{
    const cargo_exist = await Cargo.findOne({wheree:{id:id_cargo}});
    if(!cargo_exist){
        return { sucesso: false, status_code: 404,message: "nenhum cargo encontrada para atualizar" };
    }

     if(cargo_exist.id = 1){
        return { sucesso: false, status_code: 401,message: "esse cargo não pode ser atualizado solicite ao administrador do sistema" };
    }

    for(const chave in cargo){
        if(!cargo[chave] || typeof cargo[chave] === undefined || cargo[chave] === ""){
            return { sucesso: false, status_code: 404,message: chave + " não pode ser vazio" };
        }
    }

    const nomeExiste = await Cargo.findOne({where:{nome: cargo.nome}})
    if(nomeExiste && nomeExiste.id != id_cargo){
         return { sucesso: false, status_code: 404,message:  + "nome ja cadastrado no nosso sistema" };
    }
    
    try {
        const update_cargo = await  Cargo.update({
             nome:cargo.nome,
             descricao:cargo.descricao
        },
            {where:{id:id_cargo}
        }
    );
        return { sucesso: true, status_code:200,data: "atualizado com sucesso" };
    } catch (error) {
        return { sucesso: false,status_code:500, message: error.message };
    }
}




const lista_cargos = async () =>{

    try {
        //const cargos = await Cargo.findAll({where:{id:{[Op.ne]:1}},attributes:["id","nome"]});
                const cargos = await Cargo.findAll({attributes:["id","nome"]});

        return{ sucesso: true,status_code:200, data: cargos };
    } catch (error) {
        return { sucesso: false,status_code:500, message: error.message };
    }

}






module.exports = {
  criar_cargo,
  atualiza_cargo,
  lista_cargos
}