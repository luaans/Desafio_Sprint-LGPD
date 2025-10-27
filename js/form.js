
//class contato

class contato {
    
        constructor(nome,sobrenome,email,cpf,telefone,contato){
        this.nome = nome;
        this.sobrenome = sobrenome;
        this.email = email;
        this.cpf = cpf;
        this.telefone = telefone;
        this.contato = contato;
    }
}

function Post(event,form) {
   event.preventDefault(); // Impede o reload da página
  let data = new contato(form.elements.namedItem("nome").value,
            form.elements.namedItem("sobrenome").value, 
            form.elements.namedItem("email").value, 
            form.elements.namedItem("cpf").value, 
            form.elements.namedItem("telefone").value, 
            form.elements.namedItem("contato").value);
            console.log(data);
  
}

function Enviar() {
    
    if (form.nome.value != "") {
        alert('Obrigado sr(a) ' + form.nome.value+ ' os seus dados foram encaminhados com sucesso');
    }
    
}

function desabilitar(check){
     
    const botao =document.getElementById("botao")
   
    if(check.checked){
         botao.disabled = false;
         botao.classList.remove("off");
     }else{
         botao.disabled = true
         botao.classList.toggle("off");
     }
}



