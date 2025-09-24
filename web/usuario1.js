

document.addEventListener('DOMContentLoaded', () => {
  const equipamentos = [
    {
      id: 1,
      nome: "Automação Industrial",
      descricao: "Equipamento para automação de processos.",
      imagem: "1.jpg"
    },
    {
      id: 2,
      nome: "Mixer Professional Plus",
      descricao: "Mixer industrial de alta performance.",
      imagem: "2.jpg"
    },
    {
      id: 3,
      nome: "Padaria Industrial",
      descricao: "Equipamento para produção em padarias.",
      imagem: "3.jpg"
    }
  ];

  const container = document.querySelector('.equip-list');
  equipamentos.forEach(eq => {
    const card = document.createElement('div');
    card.className = 'equip-card';
    card.innerHTML = `
      <img src="${eq.imagem}" alt="${eq.nome}">
      <h2>${eq.nome}</h2>
      <p>${eq.descricao}</p>
      <div class="acoes">
        <button onclick="mostrarComentarios(${eq.id})">💬 Comentários</button>
      </div>
    `;
    container.appendChild(card);
  });
});

function mostrarComentarios(id) {

  const comentarios = {
    1: ["Manutenção preventiva realizada.", "Funcionando normalmente."],
    2: ["Limpeza realizada."],
    3: ["Troca de peça realizada."]
  };
  let msg = `Comentários do equipamento ${id}:\n`;
  if (comentarios[id]) {
    msg += comentarios[id].join('\n');
  } else {
    msg += "Nenhum comentário disponível.";
  }
  alert(msg);
}
