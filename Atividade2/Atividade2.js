// Dados simulados de um sistema
const possuiCupomValido = true;
const valorCarrinho = 150.00;
const clientePremium = true;
// Exemplo com E (&&) - Ambos precisam ser verdadeiros
const aplicarDesconto = (valorCarrinho > 100) && possuiCupomValido;
console.log(aplicarDesconto);
// Saída: true
// Exemplo com OU (||) - Pelo menos um precisa ser verdadeiro
const ganhouFreteGratis = (valorCarrinho > 200) || clientePremium;
console.log(ganhouFreteGratis);
// Saída: true (clientePremium salvou a condição)
// Exemplo com NEGAÇÃO (!) - Inverte o booleano
const sistemaEmManutencao = false;
console.log(!sistemaEmManutencao);
// Saída: true (o sistema está disponível)