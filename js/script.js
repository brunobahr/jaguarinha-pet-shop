const formulario = document.querySelector("#form-contato");
const campoServico = document.querySelector("#servico");
const campoMensagem = document.querySelector("#mensagem");
const mensagemSucesso = document.querySelector("#mensagem-sucesso");

const botoesDeServico = document.querySelectorAll("[data-servico]");

const mensagensDosServicos = {
    "banho-tosa": "Quero um banho pro meu jaguara.",
    "consulta": "Meu jaguara ta doente, ou quero previnir",
    "produtos": "Quero produtos pro meu jaguarinha",
    "hotel": "Cuida do meu jaguara"
};

botoesDeServico.forEach((botao) => {
    botao.addEventListener("click", () => {
        const servicoEscolhido = botao.dataset.servico;

        campoServico.value = servicoEscolhido;
        campoMensagem.value = mensagensDosServicos[servicoEscolhido];
    });
});

formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    if (!formulario.checkValidity()) {
        formulario.reportValidity();
        return;
    }

    mensagemSucesso.hidden = false;
    formulario.reset();

    mensagemSucesso.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});