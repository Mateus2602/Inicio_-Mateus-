// Declarando variáveis de teste
const idadeMinima = 18;
const idadeUsuario = 20;
const stringNumero = "18";
const numeroPuro = 18;
// Operadores Relacionais Clássicos
console.log(idadeUsuario > idadeMinima);
// Saída: true (20 é maior que 18)
console.log(idadeUsuario <= 15);
// Saída: false (20 não é menor ou igual a 15)
// Comparação Ampla (Coerção de Tipo ativa)
console.log(stringNumero == numeroPuro);
// Saída: true (Converte a string "18" para o número 18)
// Comparação Estrita (Identidade de Valor e Tipo - RECOMENDADO)
console.log(stringNumero === numeroPuro);
// Saída: false (Valores são iguais, mas String !== Number)
console.log(stringNumero !== numeroPuro); 
// Saída: true (Confirma que eles são diferentes em tipo)