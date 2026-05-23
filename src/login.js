// Exercício:

import { log } from "node:console";

// Preciso de uma função capaz de receber duas entradas: Login e Senha. 
// Ela deverá navegar em um lista pre-existente, com 3 usuários e então retornar o texto “Logado com sucesso.” 
// caso exista um usuário com login e senha iguais aos informados. Caso não exista um usuário com login e senha informados, u
// ma mensagem dizendo “Usuário não encontrado.” deverá ser exibida. 

const usuarios = [
  {
    nome: 'Rafaela',
    idade: 32,
    salario: 7500,
    login: 'rafaela.ptds',
    senha: '123456'
  },
  
  {
    nome: 'Luís Felipe Crispim',
    idade: 30,
    salario: 4500,
    login: 'lfc',
    senha: '123456'
  }, 
  
  {
    nome: 'Enzo Gabriel',
    idade: 9,
    salario: 0,
    login: 'enzobiel',
    senha: '123456'
  }
  ];


//  Resolvendo com forEach

// let resultado = 'Usuário não encontrado.'

// export function realizarLogin(login, senha){
//   usuarios.forEach(usuario => {
//     if (usuario.login == login && usuario.senha == senha) {
//       return resultado = 'Logado com sucesso.';
//       ;
//     } 
// });
// return resultado;
// }

// Resolvendo com for of

export function realizarLogin(login, senha){

  for (let usuario of usuarios){
    if (usuario.login == login && usuario.senha == senha) {
      return 'Logado com sucesso.';
    } 
};

return 'Usuário não encontrado.';
};



  

  