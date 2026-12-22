async function carregarPerfil(usuario) {
    const nome = document.querySelector('.profile-name');
    try {
        const resposta = await fetch('https://api.github.com/users/' + encodeURIComponent(usuario));
        if (!resposta.ok) throw new Error('HTTP ' + resposta.status);
        const perfil = await resposta.json();
        nome.textContent = perfil.name || perfil.login;
        document.querySelector('.profile-username').textContent = '@' + perfil.login;
        const foto = document.querySelector('.profile-avatar');
        foto.src = perfil.avatar_url;
        foto.hidden = false;
        for (const campo of ['public_repos', 'followers', 'following']) {
            document.getElementById(campo).textContent = perfil[campo];
        }
        const link = document.querySelector('.profile-link');
        link.href = perfil.html_url;
        link.hidden = false;
    } catch (erro) {
        nome.textContent = usuario;
        document.querySelector('[role=status]').textContent =
            'Não foi possível carregar o perfil. Tente novamente em instantes.';
        console.error(erro);
    }
}

carregarPerfil('Fjota1985F');
