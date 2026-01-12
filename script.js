{
  alunoId: "abc123",
  categoria: "AB",
  valorTotal: 2400,
  parcelas: 12,
  criadoEm: "2026-01-10"
}


{
  contratoId: "xyz456",
  valor: 200,
  status: "pago", // pago | pendente
  forma: "cartao",
  data: "2026-01-15"
}


{
  contratoId: "xyz456",
  valor: 200,
  status: "pago", // pago | pendente
  forma: "cartao",
  data: "2026-01-15"
}



{
  descricao: "Combustível",
  valor: 450,
  data: "2026-01-12"
}

allow read, write: if request.auth != null;
allow read, write: if request.auth != null;
allow read, write: if request.auth != null;




const updateFinanceiro = (pagamentos, despesas) => {
  const recebido = pagamentos
    .filter(p => p.status === 'pago')
    .reduce((a, b) => a + b.valor, 0);

  const pendente = pagamentos
    .filter(p => p.status === 'pendente')
    .reduce((a, b) => a + b.valor, 0);

  const total = recebido + pendente;

  const totalDespesas = despesas.reduce((a, b) => a + b.valor, 0);

  document.getElementById('fin-total').innerText = `R$ ${total.toLocaleString('pt-BR')}`;
  document.getElementById('fin-recebido').innerText = `R$ ${recebido.toLocaleString('pt-BR')}`;
  document.getElementById('fin-pendente').innerText = `R$ ${pendente.toLocaleString('pt-BR')}`;
  document.getElementById('fin-despesas').innerText = `R$ ${totalDespesas.toLocaleString('pt-BR')}`;
};
