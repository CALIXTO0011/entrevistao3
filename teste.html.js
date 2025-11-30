<!DOCTYPE html>
<html lang="pt-br">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Perguntas de TI</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      background-color: #f5f5f5;
      margin: 0;
      padding: 20px;
    }
    h1 {
      text-align: center;
      color: #333;
    }
    .container {
      max-width: 700px;
      margin: 20px auto;
      background-color: #fff;
      padding: 20px;
      border-radius: 8px;
      box-shadow: 0px 2px 8px rgba(0,0,0,0.2);
    }
    button {
      margin: 5px;
      padding: 10px 20px;
      border: none;
      border-radius: 4px;
      background-color: #007bff;
      color: white;
      cursor: pointer;
      transition: 0.2s;
    }
    button:hover {
      background-color: #0056b3;
    }
    ul {
      margin-top: 15px;
    }
    li {
      margin-bottom: 10px;
    }
  </style>
</head>
<body>

  <h1>Perguntas para Profissionais de TI</h1>

  <div class="container">
    <div>
      <button onclick="showQuestions('soft')">Soft Skills</button>
      <button onclick="showQuestions('hard')">Hard Skills</button>
      <button onclick="showQuestions('all')">Todas</button>
    </div>

    <ul id="questionsList"></ul>
  </div>

  <script>
    const softSkills = [
      "Quais habilidades você acha que são mais importantes para quem está entrando em TI?",
      "Tem algo que você vê no dia a dia que os iniciantes poderiam praticar mais?",
      "O que você recomendaria que eu estudasse primeiro, baseado no que você observa no trabalho?",
      "Tem alguma coisa que você gostaria que tivessem te explicado quando começou em TI?",
      "Quais erros comuns você vê o pessoal cometendo na área?",
      "Como você faz para explicar algo técnico de forma simples para quem não entende muito?",
      "Como você faz quando outra pessoa pensa diferente de você sobre a solução?",
      "Como você mantém a calma quando as pessoas estão esperando uma solução rápida?",
      "Qual soft skill você acha que mais te ajudou na sua carreira?"
    ];

    const hardSkills = [
      "Quais tipos de problemas aparecem com mais frequência para você resolver?",
      "Quais ferramentas você usa mais no seu dia a dia?",
      "Quando algo não tem solução óbvia, como você investiga?",
      "Que boas práticas você acha fundamentais na área de TI?"
    ];

    function showQuestions(type) {
      const list = document.getElementById('questionsList');
      list.innerHTML = '';

      let questionsToShow = [];

      if (type === 'soft') {
        questionsToShow = softSkills;
      } else if (type === 'hard') {
        questionsToShow = hardSkills;
      } else if (type === 'all') {
        questionsToShow = [...softSkills, ...hardSkills];
      }

      questionsToShow.forEach(q => {
        const li = document.createElement('li');
        li.textContent = q;
        list.appendChild(li);
      });
    }
  </script>

</body>
</html>
