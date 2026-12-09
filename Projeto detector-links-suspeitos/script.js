
// Função chamada ao clicar no botão
function verificarLink() {

    // 1. Pega o link digitado
    let link = document.getElementById("campoLink").value;

    // 2. Local onde o resultado será exibido
    let resultado = document.getElementById("resultado");


    // 3. Verifica se o campo está vazio
    if (link === "") {

        resultado.innerHTML = "Por favor, cole um link para verificar.";

    }

    // 4. Verifica as condições de segurança
    else {

   // Transforma todo o link em letras minúsculas
   // para facilitar a identificação de palavras suspeitas
   let linkMinusculo = link.toLowerCase();

   // Separa o link pelas barras "/" e pega o domínio
   // [2] indica a terceira parte do link
   // || "" evita que a variável fique sem valor
   let dominio = link.split("/")[2] || "";

// Cria uma lista vazia para armazenar os alertas encontrados
let alertas = [];


        // Verifica se utiliza HTTPS
        if (link.startsWith("https://") === false) {
            alertas.push("⚠️ O link não utiliza HTTPS.");
        }

        // Verifica possíveis sinais de SQL Injection
        if (link.includes("'") || link.includes("--") || link.includes("1=1")) {
            alertas.push("🚨 Possível SQL Injection.");
        }

        // Verifica se o domínio parece suspeito
        if (dominio.length < 4 || dominio.includes("free") || dominio.includes("click")) {
            alertas.push("⚠️ Domínio suspeito.");
        }

       // Verifica se o link possui alguma palavra suspeita
if (linkMinusculo.includes("premio") ||
    linkMinusculo.includes("ganhou") ||
    linkMinusculo.includes("senha") ||
    linkMinusculo.includes("banco") ||
    linkMinusculo.includes("verifique") ||
    linkMinusculo.includes("urgente")) {

    alertas.push("⚠️ O link contém palavras suspeitas.");

}

        // Verifica se o link é muito longo
        if (link.length > 120) {
            alertas.push("⚠️ Link muito longo.");
        }


        // 5. Mostra o resultado na tela

        // LINK SEM ALERTAS
        if (alertas.length === 0) {

            resultado.innerHTML = "<h3>👍 O link parece seguro.</h3>";

        }

        // LINK COM ALERTAS
        else {

            resultado.innerHTML =
                "<h3>⚠️ Problemas encontrados:</h3>" +
                "<p>" + alertas.join("</p><p>") + "</p>";

        }

    }

}
