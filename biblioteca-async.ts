// Crie um sistema para gerenciar livros usando POO + async/await
// Classes: livros, biblioteca
class Livros{
   public título: string
   public autor: string
   disponivel: boolean
   constructor(título: string, autor: string, disponivel:boolean = true){
    this.título = título;
    this.autor = autor;
    this.disponivel = disponivel
   } emprestar(): void{
    if(this.disponivel){
        this.disponivel = false;
        console.log(`O livro "${this.título}" foi emprestado com sucesso!`)
    } else{
        console.log(`O livro "${this.título}" já está emprestado`)
    }
   } devolver():void{
    if (!this.disponivel){
        this.disponivel = true;
        console.log(`O livro "${this.título}" foi devolvido com sucesso!`)
    } else{
        console.log(`O livro "${this.título}" não foi devolvido`)
    }
   }
}

class Biblioteca{
    livros: Livros[]
    constructor(){
        this.livros = []
    } 
    
    adicionarLivro(Livros: Livros):void{
        this.livros.push(Livros);
    console.log(`O livro "${Livros.título}" foi adicionado á biblioteca!`);
    } 
    
    async emprestarLivro(título: string): Promise<void>{
         const livro = this.livros.find(l => l.título === título);
         if (!livro) {
    console.log(`O livro "${título}" não foi encontrado na biblioteca.`);
    return;
}
  
await delay (1000);
livro.emprestar();

}
async devolverLivro(titulo: string):Promise<void>{
    const livro = this.livros.find(l => l.título === titulo);
    if (!livro){
        console.log(`O livro "${titulo}" não foi encontrado na biblioteca.`);
        return;
    }
    await delay(1000);
    livro.devolver();
}

}

function delay(ms: number){
    return new Promise(resolve => setTimeout(resolve, ms));
}
async function main() {
    // Criar alguns livros
    const livro1 = new Livros("Dom Casmurro", "Machado de Assis");
    const livro2 = new Livros("O Alquimista", "Paulo Coelho");
    const livro3 = new Livros("1984", "George Orwell");

    // Criar a biblioteca
    const biblioteca = new Biblioteca();

    // Adicionar livros à biblioteca
    biblioteca.adicionarLivro(livro1);
    biblioteca.adicionarLivro(livro2);
    biblioteca.adicionarLivro(livro3);

    console.log("\n--- Tentando emprestar livros ---");
    await biblioteca.emprestarLivro("Dom Casmurro"); // deve emprestar
    await biblioteca.emprestarLivro("Dom Casmurro"); // já emprestado
    await biblioteca.emprestarLivro("O Pequeno Príncipe"); // não existe

    console.log("\n--- Tentando devolver livros ---");
    await biblioteca.devolverLivro("Dom Casmurro"); // devolve
    await biblioteca.devolverLivro("Dom Casmurro"); // já devolvido
    await biblioteca.devolverLivro("O Pequeno Príncipe"); // não existe
}

// Executar a função main
main();

// function main -> assincrona deve criar uma biblioteca com alguns livros, deve tentar emprestar e devolver.
