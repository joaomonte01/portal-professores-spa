function showPage(pageId) {

    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });

    const activePage = document.getElementById(pageId);
    if (activePage) {
        activePage.classList.add('active');
    }
}

function handleFormSubmit(event, professorName) {
    event.preventDefault();

    const form = event.target;

    // Extrai os valores dos campos
    const nome = form.querySelector('input[name="nome"]').value;
    const assunto = form.querySelector('input[name="assunto"]').value;
    const mensagem = form.querySelector('textarea[name="mensagem"]').value;

    document.getElementById('modal-prof').innerText = professorName;
    document.getElementById('modal-nome').innerText = nome;
    document.getElementById('modal-assunto').innerText = assunto;
    document.getElementById('modal-mensagem').innerText = mensagem;

    document.getElementById('contatoModal').style.display = 'block';

    form.reset();
}

function closeModal() {
    document.getElementById('contatoModal').style.display = 'none';
}

window.onclick = function(event) {
    const modal = document.getElementById('contatoModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}