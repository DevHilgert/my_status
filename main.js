document.addEventListener('DOMContentLoaded', function() {

    const nameElement = document.querySelector('#name');
    const usernameElement = document.querySelector('#username');
    const avatarElement = document.querySelector('#avatar');
    const reposElement = document.querySelector('#repos');
    const followersElement = document.querySelector('#followers');
    const followingElement = document.querySelector('#following');
    const linkElement = document.querySelector('#link');


    const endpoint = 'https://api.github.com/users/DevHilgert';

    // 3. Função assíncrona para buscar os dados (AJAX)
    async function buscarPerfilGithub() {
        try {

            const resposta = await fetch(endpoint);


            if (!resposta.ok) {

                throw new Error("Não foi possível encontrar o usuário. Status: " + resposta.status);
            }


            const json = await resposta.json();

        
            nameElement.innerText = json.name || json.login;
            usernameElement.innerText = '@' + json.login;
            avatarElement.src = json.avatar_url;
            reposElement.innerText = json.public_repos;
            followersElement.innerText = json.followers;
            followingElement.innerText = json.following;
            linkElement.href = json.html_url;

        } catch (erro) {
            console.error("Erro na requisição AJAX: ", erro);
        
            alert("Ocorreu um erro ao carregar o perfil: " + erro.message);
        }
    }


    buscarPerfilGithub();
});