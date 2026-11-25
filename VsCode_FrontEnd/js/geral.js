



document.addEventListener("DOMContentLoaded", async function() {

    const utilizadorLogado = await window.sessaoPromise;

    const headerUtilizadorNome = document.getElementById("utilizador_nome");

    const headerImagemPerfil = document.getElementById("header_imagem_perfil");

    let nomeImagem = "Conta_sem_perfil.jpg"

    let aluno = null;
    let bibliotecario = null;

    const perfilEnum = utilizadorLogado.perfil.toUpperCase();

    if (perfilEnum === "ALUNO") {
        try {

            const resposta = await fetch("http://localhost:8080/api/alunos", { method: "GET", credentials: "include"});

            if (resposta.ok) {
                const alunos = await resposta.json();

                aluno = alunos.find(a => a.utilizador.idUtilizador === utilizadorLogado.idUtilizador);

                if (aluno) {
                    headerUtilizadorNome.textContent = `${aluno.nome}`;

                    nomeImagem = aluno.utilizador.imagemPerfil;
                }

            }
        } catch (erro) {
            console.error("Erro ao carregar os dados do aluno: ", erro);
            headerUtilizadorNome.textContent = " "
        }
    } else if (perfilEnum === "BIBLIOTECARIO") {
        try {

            const resposta = await fetch("http://localhost:8080/api/bibliotecarios", {method: "GET", credentials: "include"});

            if (resposta.ok) {
                const bibliotecarios = await resposta.json();

                bibliotecario = bibliotecarios.find(b => b.utilizador.idUtilizador === utilizadorLogado.idUtilizador);

                if (bibliotecario) {
                    headerUtilizadorNome.textContent = `${bibliotecario.nome}`;

                    nomeImagem = bibliotecario.utilizador.imagemPerfil;
                }
            }
        } catch (erro) {
            console.error("Erro ao carregar os dados do bibliotecário: ", erro);
            headerUtilizadorNome.textContent = " "
        }
    } else if (perfilEnum === "ADMIN") {

        if (utilizadorLogado && utilizadorLogado.imagemPerfil) {
            headerUtilizadorNome.textContent = `Administrador`

            nomeImagem = utilizadorLogado.imagemPerfil
        }

        
    }

    headerImagemPerfil.style.backgroundImage = `url('../imagens/perfis/${nomeImagem}')`;
});