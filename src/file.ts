import { readFile, unlink, writeFile } from "fs/promises";

async function exec() {
    const list = ["Pedro", "João", "Maria"];
    const listName = list.join("\n") 
    const fileName = './teste.txt'

    // writeFile(nome/onde fica o arquivo, conteudo do arquivo)
    await writeFile(fileName, listName)
    
    // readFile lê bites, ou seja, retorna algo como <Buffer 50 65 64 72 6f 0a 4a 6f c3 a3 6f 0a 4d 61 72 69 61>
    const fileContent = await readFile(fileName, { encoding: 'utf8' })// traduz os bites em texto
    console.log(fileContent);

    // a função unlink remove o arquivo.
    // await unlink(fileName);
} 

exec();