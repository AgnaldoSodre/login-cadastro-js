var email = document.getElementById("email");
var senha = document.getElementById("senha");
var btn = document.getElementById("btn");
var p = document.getElementById("error");
var form1 = document.getElementById("form1");
var form2 = document.getElementById("form2");
var criar = document.getElementById("criar");
var logar = document.getElementById("logar");
var titulo = document.getElementById("titulo");
var cadastro = document.getElementById("cadastro");
var login = document.getElementById("login");
var header1 = document.getElementById("header1");
var header2 = document.getElementById("header2");
var branco = document.getElementById("branco");
var seta = document.getElementById("seta");

form1.addEventListener("submit", function(e){
    if(email.value === "" || senha.value === ""){
        e.preventDefault();
        p.textContent ="email ou senha não preenchidos.";
    }else{
        alert("tudo certo!")
        p.textContent ="";
    }
});


function MostrarCadastro(){
    form2.style.display = "flex";
    header2.style.display = "block";
    login.style.display = "flex";

    header1.style.display = "none";
    form1.style.display = "none";
    cadastro.style.display = "none";
    titulo.style.display = "none";

    branco.style.height = "90%"
    header2.style.height = "10%";
}

function MostrarLogin(){
    form2.style.display = "none";
    header2.style.display = "none";
    login.style.display = "none";

    header1.style.display = "flex";
    form1.style.display = "flex";
    cadastro.style.display = "flex";
    titulo.style.display = "flex";

    branco.style.height = "70%"
    header2.style.height = "30%";
}

criar.addEventListener("click",MostrarCadastro)
login.addEventListener("click",MostrarLogin)
seta.addEventListener("click",MostrarLogin)

var ernome = document.getElementById("ernome");
var ersobrenome = document.getElementById("ersobrenome");
var eremail = document.getElementById("eremail");
var ersenha = document.getElementById("ersenha");
var fname = document.getElementById("fname");
var lname = document.getElementById("lname");
var cadEmail = document.getElementById("cad-email");
var cadSenha = document.getElementById("cad-senha");
var conSenha = document.getElementById("con-senha");
var btn2 = document.getElementById("btn2");

function validar(e){

    e.preventDefault();

    ernome.textContent = "";
    ersobrenome.textContent = "";
    eremail.textContent = "";
    ersenha.textContent = "";

    let valido = true;

    if(fname.value === ""){
        ernome.textContent = "Digite seu nome"
        valido = false;
    }
    if(lname.value === ""){
        ersobrenome.textContent = "Digite seu sobrenome"
        valido = false;
    }
    if(cadEmail.value === ""){
        eremail.textContent = "Digite seu email"
        valido = false;
    }
    if(cadSenha.value === "" || conSenha.value === ""){
        ersenha.textContent = "Digite sua senha"
        valido = false;
    }else if(cadSenha.value !== conSenha.value){
        ersenha.textContent = "Digite a mesma senha!"
        valido = false;
    }
    
    if(valido){
        alert("Cadastro realizado com sucesso!");
        MostrarLogin()
    }
}

form2.addEventListener("submit", validar);