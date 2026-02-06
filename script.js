const tabuada= Number(document.getElementsByid("tabuada").value);

function gerarTabuada(){
    
tirar.style.display='none';

    for (let i = 0; i <=10; i++) {
        mult= i * tabuada;
        document.getElementById("resultado").innerText = `${tabuada} x ${i} = ${mult}`
    }
 

}

button.addEventListener("click", gerarTabuada);