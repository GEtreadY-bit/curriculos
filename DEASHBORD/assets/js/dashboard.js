async function carregarUsuarios() {
  const { data, error } = await supabaseClient
    .from("candidatos")
    .select("*");

  if (error) {
    console.error("Erro ao carregar:", error);
    return;
  }

  const tbody = document.querySelector("#candidatesTable tbody");
  if (!tbody) {
    console.error("Tabela não encontrada: #candidatesTable tbody");
    return;
  }
  tbody.innerHTML = "";

  data.forEach(candidatos => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
    <td>${candidatos.Nome}</td>
    <td>${candidatos.Email}</td>
    <td>${candidatos.Telefone}</td>
    <td>${candidatos.Endereco}</td>
    <td>${candidatos.FormacaoAcademica}</td>
    <td>${candidatos.Experiencia}</td>
    <td>${candidatos.PontuacaoFinal}</td>
    <td>${candidatos.LinkDoCurriculo}</td>
    <td>${candidatos.Descricao}</td>
    <td>${candidatos.Status}</td>
    `;

    tbody.appendChild(tr);
  });
}

carregarUsuarios();
