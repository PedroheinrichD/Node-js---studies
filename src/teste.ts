function nomeUsuario() {
    let nome:string = "Pedro";
    console.log("Olá, " + nome + "! Bem-vindo ao nosso site.");
}

function exibirToken() {
    const token = process.env.GOOGLE_DRIVE_API_KEY;
    console.log(`token do google drive: ${token}`);
}

nomeUsuario();
exibirToken();