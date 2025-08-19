const apiKey = "32120804e5500b59d74c859d0f4597f4";
const cidadeInput = document.getElementById('cidade-input');
const buscarBtn = document.getElementById('buscar-btn');

const cidadeNomeElement = document.getElementById('cidade-nome');
const temperaturaElement = document.getElementById('temperatura');
const descricaoElement = document.getElementById('descricao');

async function buscarClima(cidade) {
    // Exibe "Carregando..." enquanto a busca é feita
    cidadeNomeElement.textContent = 'Carregando...';
    temperaturaElement.textContent = '';
    descricaoElement.textContent = '';

    // Remove acentos e caracteres especiais do nome da cidade para a requisição
    const cidadeFormatada = cidade.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${cidadeFormatada}&appid=${apiKey}&units=metric&lang=pt_br`;

    try {
        const response = await fetch(url);
        
        if (!response.ok) {
            // Se a resposta não for OK (por exemplo, status 404), lança um erro
            throw new Error(`Cidade não encontrada.`);
        }
        
        const data = await response.json();
        
        // Se a resposta for válida, preenche os elementos
        cidadeNomeElement.textContent = data.name;
        temperaturaElement.textContent = `${Math.round(data.main.temp)}°C`;
        descricaoElement.textContent = data.weather[0].description;

    } catch (error) {
        // Captura e exibe a mensagem de erro
        console.error('Houve um problema com a requisição fetch:', error);
        cidadeNomeElement.textContent = 'Cidade não encontrada.';
        temperaturaElement.textContent = '';
        descricaoElement.textContent = 'Verifique o nome da cidade.';
    }
}

// Adiciona um evento de clique ao botão de busca
buscarBtn.addEventListener('click', () => {
    const cidadeDigitada = cidadeInput.value.trim();
    if (cidadeDigitada) {
        buscarClima(cidadeDigitada);
    }
});

// Opcional: permite buscar ao pressionar a tecla "Enter" no campo de input
cidadeInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        const cidadeDigitada = cidadeInput.value.trim();
        if (cidadeDigitada) {
            buscarClima(cidadeDigitada);
        }
    }
});

// Busca a previsão do tempo para uma cidade padrão quando a página carrega
document.addEventListener('DOMContentLoaded', () => {
    buscarClima('Sao Paulo');
});