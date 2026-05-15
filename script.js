const form = document.getElementById("form");

const nome = document.getElementById("nome");

const email = document.getElementById("email");

const senha = document.getElementById("senha");

const userTable = document.getElementById("userTable");

let usuarios = JSON.parse(
  localStorage.getItem("usuarios")
) || [];

let editIndex = null;


// =====================
// RENDERIZAR
// =====================

function renderUsers(){

  userTable.innerHTML = "";

  usuarios.forEach((usuario, index)=>{

    userTable.innerHTML += `

      <tr>

        <td>${usuario.nome}</td>

        <td>${usuario.email}</td>

        <td>

          <button
            class="edit-btn"
            onclick="editarUsuario(${index})"
          >
            Editar
          </button>

          <button
            class="delete-btn"
            onclick="deletarUsuario(${index})"
          >
            Excluir
          </button>

        </td>

      </tr>

    `;

  });

}


// =====================
// SALVAR LOCALSTORAGE
// =====================

function salvarLocalStorage(){

  localStorage.setItem(
    "usuarios",
    JSON.stringify(usuarios)
  );

}


// =====================
// CADASTRAR
// =====================

form.addEventListener("submit", (e)=>{

  e.preventDefault();

  const usuario = {

    nome:nome.value,

    email:email.value,

    senha:senha.value

  };

  // EDITAR

  if(editIndex !== null){

    usuarios[editIndex] = usuario;

    editIndex = null;

  }else{

    usuarios.push(usuario);

  }

  salvarLocalStorage();

  renderUsers();

  form.reset();

});


// =====================
// EDITAR
// =====================

function editarUsuario(index){

  nome.value = usuarios[index].nome;

  email.value = usuarios[index].email;

  senha.value = usuarios[index].senha;

  editIndex = index;

}


// =====================
// DELETAR
// =====================

function deletarUsuario(index){

  usuarios.splice(index, 1);

  salvarLocalStorage();

  renderUsers();

}


// =====================
// INICIAR
// =====================

renderUsers();