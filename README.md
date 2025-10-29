# Pesquisa de Segurança Digital

Um quiz interativo e moderno sobre segurança digital com design mobile-first, desenvolvido para identificar os hábitos de segurança online dos usuários.

## 🎯 Características

- **Design Mobile-First**: Totalmente otimizado para dispositivos móveis
- **Interface Moderna**: Gradientes azul/roxo que remetem à segurança digital
- **Progresso Visual**: Indicador de progresso e barra de resultados
- **Resultados Instantâneos**: Análise imediata após completar as 10 perguntas
- **100% Privado**: Nenhum dado é armazenado no navegador ou servidor

## 📱 Como Usar

### Opção 1: Abrir Diretamente no Navegador
1. Abra o arquivo `index.html` no seu navegador
2. Clique em "Iniciar Pesquisa"
3. Responda as 10 perguntas
4. Veja seus resultados instantaneamente

### Opção 2: Usando um Servidor Local

Se quiser testar com um servidor HTTP (recomendado):

1. Abra um terminal na pasta do projeto
2. Certifique-se de ter o Node.js instalado
3. Execute o comando `npm install` para instalar as dependências (caso necessário)
4. Inicie o servidor local com o comando:
   ```
   npm run dev
   ```
5. Acesse o endereço informado no terminal (geralmente `http://localhost:5173` ou similar) no seu navegador




## 📊 Sistema de Pontuação

Cada pergunta vale 10% do total (10 perguntas = 100%).

### Respostas Consideradas Seguras:

- **Perguntas 1, 3, 4, 7, 10**: Resposta **NÃO** é a segura
- **Pergunta 2**: Resposta **NÃO** é a segura (não reutilizar senhas)
- **Perguntas 5, 6, 8, 9**: Resposta **SIM** é a segura

## 🎨 Estrutura do Projeto

```
pesquisa/
├── index.html      # Estrutura HTML
├── styles.css      # Estilos e design
├── script.js       # Lógica do quiz e resultados
└── README.md       # Este arquivo
```

## 📋 Perguntas do Quiz

1. Você já recebeu uma mensagem suspeita na internet?
2. Você usa a mesma senha em todas as suas contas?
3. Você costuma clicar em links que chegam por mensagem?
4. Você já contou sua senha para alguém?
5. Você sabe o que é uma senha forte?
6. Você verifica se o site é seguro antes de colocar seus dados?
7. Você já foi enganado(a) por uma mensagem falsa?
8. Você tem a autenticação de dois fatores (2FA) ativada em contas importantes?
9. Você realiza backups regulares de arquivos importantes?
10. Você aceita todas as permissões que um novo aplicativo solicita sem ler?

## 🔧 Personalização

### Cores
As cores principais podem ser alteradas em `styles.css`:
- Azul/Purple: `#667eea` e `#764ba2`
- Verde: `#10b981`
- Vermelho: `#ef4444`

### Perguntas
Para modificar as perguntas, edite o array `questions` em `script.js`.

### Mensagens de Feedback
As mensagens de resultado podem ser personalizadas na função `displayFeedbackMessage()` em `script.js`.

## 📱 Compatibilidade

- ✅ Navegadores modernos (Chrome, Firefox, Safari, Edge)
- ✅ Dispositivos móveis (iOS, Android)
- ✅ Tablets
- ✅ Desktop

## 🚀 Tecnologias Utilizadas

- HTML5
- CSS3 (com gradientes e animações)
- JavaScript (Vanilla)
- SVG para ícones e gráficos

## 📄 Licença

Este projeto é de código aberto e livre para uso.

---

Criado com ❤️ para promover a conscientização sobre segurança digital.

