

//Complete a classe Temperatura com os seguintes métodos de instância:
//    obterLocalizacao(), de forma que retorne o nome da cidade seguido por uma vírgula, um caractere de espaço e o nome do país. Por exemplo: Florianópolis, Brasil
//    obterIcone(), de modo que retorne o ícone que representa o clima.
//    obterTemperatura(), de modo que retorne a temperatura seguida do símbolo de grau (use uma entidade HTML que é &deg;) e seguida do caractere C (para Celsius). Por exemplo, 10°C (mas você tem que usar a entidade HTML acima.
//Lembre-se que o console.log() é seu amigo! Ele permitirá que você visualize a estrutura do objeto com o qual está trabalhando. Veja que o objeto com o qual você deve trabalhar neste exercício é o dadosDoClima.
//Se perceber que há tudo o que precisa em dadosDoClima. Vai ver que o ícone se encontra lá também. Para acessá-lo é simples: dadosDoClima.current.weather_icons. Ele é um endereço eletrônico que será o src da tag img.
//Note que a classe é inicializada com um argumento: o objeto de detalhes contendo os dados meteorológicos.
//Portanto:
//    crie um método construtor que faça essa inicialização.
//    Outro detalhe é que alguns itens dentro do objeto dadosDoClima estão em inglês.
//(Isso acontece porque se trata de um objeto produzido por um site externo, então fique atento para reproduzir o nome dos itens fielmente no seu código).



class Temperatura {
    constructor(dadosDoClima){
        this.dados = dadosDoClima;
    }

    obterLocalizacao() {
        return `${this.dados.location.name}, ${this.dados.location.country}`;
    }

    obterIcone() {
        // weather_icons é um array, então pegamos o primeiro item
        return this.dados.current.weather_icons[0];
    }

    obterTemperatura() {
        return `${this.dados.current.temperature}&deg;C`;
    }
}

// dados utilizados para trazer a temperatura

let dadosDoClima = {
  "request": {
    "type": "Cidade",
    "query": "Florianopolis",
    "language": "pt",
    "unit": "m"
  },
  "location": {
    "name": "Florianópolis",
    "country": "Brasil",
    "region": "Santa Catarina",
    "lat": "52.374",
    "lon": "4.890",
    "timezone_id": "Brasil/Brasília",
    "localtime": "2020-11-25 09:11",
    "localtime_epoch": 1606295460,
    "utc_offset": "1.0"
  },
  "current": {
    "observation_time": "08:11 AM",
    "temperature": 25,
    "weather_code": 113,
    "weather_icons": [
      "https://assets.weatherstack.com/images/wsymbols01_png_64/wsymbol_0001_sunny.png"
    ],
    "weather_descriptions": [
      "Clear"
    ],
    "wind_speed": 17,
    "wind_degree": 160,
    "wind_dir": "SSE",
    "pressure": 1014,
    "precip": 0,
    "humidity": 87,
    "cloudcover": 0,
    "feelslike": 1,
    "uv_index": 1,
    "visibility": 10,
    "is_day": "yes"
  }
}

// ---- Modifique apenas o código que está acima desta linha ----
document.write(`
<div style="font-family: Verdana, Geneva, Tahoma, sans-serif;">
    <div>
        <h2>Previsão do tempo</h2>
    <div><hr />
        <h3 id="dv-cidade-pais"></h3>
        <div style="display:flex; margin-left:1.5em">
            <img src="" alt="Ícone de temperatura" id="dv-icone" />
            <h3 style="margin-left:1.5em" 
            id="dv-temperatura"></h3>
        </div>
    </div>
</div>
`);

let dvCidadePais = document.querySelector("#dv-cidade-pais");
let dvIcone = document.querySelector("#dv-icone");
let temperature = document.querySelector("#dv-temperatura");

// Inicializando a classe Temperatura com os dados do Clima. 
let temperatura = new Temperatura(dadosDoClima);

dvCidadePais.textContent = temperatura.obterLocalizacao();
dvIcone.src = temperatura.obterIcone();
temperature.innerHTML = temperatura.obterTemperatura();