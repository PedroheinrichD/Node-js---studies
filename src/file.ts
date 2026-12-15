import { writeFile } from "fs/promises";

async function exec() {
    const list = ["Pedro", "João", "Maria"];
    const listName = list.join("\n") 

    // writeFile(nome/onde fica o arquivo, conteudo do arquivo)
    await writeFile("./teste.txt", listName)
} 

exec();