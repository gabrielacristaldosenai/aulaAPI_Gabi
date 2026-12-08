const btnP = document.getElementById("btnpesquisar");
const btnL = document.getElementById("btnlimpar");
const result = document.getElementById("resultado");

btnP.addEventListener("click", event => {
    event.preventDefault();
    const cep = document.getElementById("cepInput");
    const valorCEP = cep.value.trim();

    if (valorCEP === ""){
        alert("Por Favor, insira um CEP válido.");
    }
    const url = `https://viacep.com.br/ws/${valorCEP}/json/`;
    fetch(url)
        .then(response => response.json())
        .then(data => {
            if(data.erro){
                alert("O CEP digitado está inválido!");
                console.log("O CEP Digitado está inválido");
            }
            atribuirCampos(data)
        })
        .catch(erro => {
            console.error("Erro ao Buscaro o CEP");
            alert("Erro ao Buscar o CEP");
        })
});

function atribuirCampos(data){
    document.querySelector("#rua").value = data.logradouro;
    document.querySelector("#complemento").value = data.complemento;
    document.querySelector("#bairro").value = data.bairro;
    document.querySelector("#cidade").value = data.localidade;
    document.querySelector("#estado").value = data.estado;
    document.querySelector("#regiao").value = data.regiao;
}
btnL.addEventListener("click", (event) => {
    event.preventDefault();
    document.querySelector("#cepInput").value = "";
    document.querySelector("#rua").value = "";
    document.querySelector("#complemento").value = "";
    document.querySelector("#bairro").value = "";
    document.querySelector("#cidade").value = "";
    document.querySelector("#estado").value = "";
    document.querySelector("#pais").value = "";
});