const uploadBtn = document.getElementById("upload_btn");
const inputUpload = document.getElementById("image_upload");

uploadBtn.addEventListener("click", () => {
  inputUpload.click();
})

function lerConteudoDoArquivo(arquivo) {
  return new Promise((resolve, reject) => {
    const leitor = new FileReader();
    leitor.onload = () => {
      resolve({ url: leitor.result, nome: arquivo.name })
    }
    leitor.onerror = () => {
      reject(`Erro na leitura do arquivo ${arquivo.name}`)
    }
    leitor.readAsDataURL(arquivo)
  })
}

inputUpload.addEventListener('change', function (event) {
  var file = event.target.files[0];
  if (!file.type.match('image/png') && !file.type.match('image/jpeg')) {
    alert('Por favor, selecione uma imagem PNG ou JPEG.');
    return;
  }
  if (file.size > 2 * 1024 * 1024) {
    alert('A imagem deve ter no máximo 2MB.');
    return;
  }
});

const imagePrincipal = document.querySelector(".main_imagem");
const nomeDaImagem = document.querySelector(".container_imagem_nome p")

inputUpload.addEventListener("change", async (evento) => {
  const arquivo = evento.target.files[0];
  if (arquivo) {
    try {
      const ConteudoDoArquivo = await lerConteudoDoArquivo(arquivo);
      imagePrincipal.src = ConteudoDoArquivo.url;
      nomeDaImagem.textContent = ConteudoDoArquivo.nome
    } catch (erro) {
      console.error("Erro na leitura do arquivo")
    }
  }
});

const inputTags = document.getElementById("input_tags");
const listaTags = document.getElementById("lista-tags");


listaTags.addEventListener("click", (evento) => {
  if (evento.target.classList.contains("remove-tag")) {
    const tagRemover = event.target.parentElement;
    listaTags.removeChild(tagRemover);
  }
})

const tagsDisponiveis = ["Front-End", "Programação", "FullStack", "HTML", "Css"];

async function verificaTagsDisponiveis(tagTexto) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(tagsDisponiveis.includes(tagTexto));
    }, 1000)
  })
}

inputTags.addEventListener("keypress", async (evento) => {
  if (evento.key === "Enter") {
    evento.preventDefault();
    const tagTexto = inputTags.value.trim();
    if (tagTexto !== "") {
      try {
        const tagExiste = await verificaTagsDisponiveis(tagTexto);
        if (tagExiste) {
          const novaTag = document.createElement("li");
          novaTag.innerHTML = `<p>${tagTexto}</p> <img src="./img/close-black.svg" class="remove-tag">`
          listaTags.appendChild(novaTag);
          inputTags.value = "";
        } else {
          alert("Tag não foi encontrada");
        }
      } catch (error) {
        console.error("Erro ao verificar a existência da tag");
        alert("Erro ao verificar a existência da tag");
      }
    }
  }
})

const botaoPublicar = document.querySelector(".botao_publicar");

async function publicarProjeto(nomeDoProjeto, descricaoProjeto, tagsProjeto) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const deuCerto = Math.random() > 0.5;

      if (deuCerto) {
        resolve("Projeto publicado com sucesso");
      } else {
        reject("Erro ao publicar projeto")
      }
    }, 2000)
  })
}

botaoPublicar.addEventListener("click", async (evento) => {
  evento.preventDefault();

  const nomeDoProjeto = document.getElementById("nome").value.trim(); // Adicionei .trim() para remover espaços
  const descricaoProjeto = document.getElementById("descricao").value.trim(); // Adicionei .trim() para remover espaços
  const tagsProjeto = Array.from(listaTags.querySelectorAll("p")).map((tag) => tag.textContent);

  if (!nomeDoProjeto) {
    alert("Por favor, preencha o Nome do Projeto.");
    return; // Impede a continuação do código se o nome estiver vazio
  }

  if (!descricaoProjeto) {
    alert("Por favor, preencha a Descrição do Projeto.");
    return; // Impede a continuação do código se a descrição estiver vazia
  }

  if (tagsProjeto.length === 0) {
    alert("Por favor, adicione pelo menos 1 Tag.");
    return; // Impede a continuação do código se não houver tags
  }

  try {
    const resultado = await publicarProjeto(nomeDoProjeto, descricaoProjeto, tagsProjeto);
    console.log(resultado);
    alert("Deu tudo certo");
  } catch (error) {
    console.log("Deu errado:", error);
    alert("Algo deu Errado");
  }
});

const botaoDescartar = document.querySelector(".botao-descartar");

botaoDescartar.addEventListener("click", (evento) => {
  evento.preventDefault();

  const formulario = document.querySelector("form");
  formulario.reset();

  imagePrincipal.src = "./img/image1.png";
  nomeDaImagem.textContent = "image_projeto.png";

  listaTags.innerHTML = "";
})