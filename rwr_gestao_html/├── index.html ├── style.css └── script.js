<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>RWR Gestão</title>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="stylesheet" href="style.css">
</head>
<body>

  <!-- LOGIN -->
  <section id="login">
    <h1>RWR Gestão</h1>
    <input type="text" id="cpf" placeholder="CPF">
    <button onclick="login()">Entrar</button>
  </section>

  <!-- MENU -->
  <section id="menu" class="hidden">
    <h2>Menu Principal</h2>
    <button onclick="showSection('frota')">🚚 Frota</button>
    <button onclick="showSection('checklist')">📋 Checklist</button>
  </section>

  <!-- FROTA -->
  <section id="frota" class="hidden">
    <h2>Cadastro de Frota</h2>
    <input id="placa" placeholder="Placa / Prefixo">
    <input id="modelo" placeholder="Modelo">
    <button onclick="salvarVeiculo()">Salvar</button>
    <ul id="listaFrota"></ul>
    <button onclick="voltarMenu()">⬅ Voltar</button>
  </section>

  <!-- CHECKLIST -->
  <section id="checklist" class="hidden">
    <h2>Checklist Simples</h2>

    <label>
      Freios OK?
      <select>
        <option>OK</option>
        <option>Não conforme</option>
      </select>
    </label>

    <label>
      Pneus OK?
      <select>
        <option>OK</option>
        <option>Não conforme</option>
      </select>
    </label>

    <button onclick="alert('Checklist salvo!')">Salvar Checklist</button>
    <button onclick="voltarMenu()">⬅ Voltar</button>
  </section>

<script src="script.js"></script>
</body>
</html>
