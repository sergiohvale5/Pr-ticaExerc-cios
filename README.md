# Sistema de Gerenciamento de Alunos

Aplicação de linha de comando desenvolvida com **Node.js, TypeScript e PostgreSQL**, que permite cadastrar alunos, consultar seus dados e acompanhar indicadores de desempenho da turma.

## Funcionalidades

- **Cadastro de alunos:** registra o nome e as duas notas do aluno.
- **Listagem de alunos:** consulta os alunos cadastrados e apresenta suas notas, média e situação.
- **Estatísticas gerais:** apresenta indicadores de desempenho da turma.
- **Persistência de dados:** armazena os registros em um banco de dados PostgreSQL.

## Regras de negócio

### Cadastro de alunos

Antes de cadastrar um aluno, a aplicação realiza validações:

- O nome é obrigatório.
- O nome deve conter caracteres válidos, permitindo letras, acentos, espaços, hífen e apóstrofo.
- As duas notas são obrigatórias.
- As notas devem ser valores numéricos finitos.
- Cada nota deve estar entre 0 e 10, inclusive.
- Dados inválidos não devem ser enviados ao Repository para persistência.

### Consulta de alunos

Durante a consulta dos dados, a aplicação:

- Verifica se existem alunos cadastrados.
- Trata o cenário em que nenhum aluno foi encontrado.
- Valida os valores das notas antes de realizar os cálculos.
- Calcula a média aritmética das duas notas.

### Critérios de aprovação

A situação do aluno é determinada pela média das duas notas:

| Média | Situação |
|---|---|
| Maior ou igual a 7 | Aprovado |
| Maior ou igual a 5 e menor que 7 | Recuperação |
| Menor que 5 | Reprovado |

### Estatísticas gerais

A aplicação apresenta:

- Total de alunos cadastrados.
- Quantidade de alunos aprovados.
- Quantidade de alunos em recuperação.
- Quantidade de alunos reprovados.
- Média geral da turma.
- Maior média.
- Menor média.

## Tecnologias utilizadas

- **Node.js:** ambiente de execução JavaScript.
- **TypeScript:** tipagem estática e organização do código.
- **PostgreSQL:** banco de dados relacional.
- **pg:** comunicação com o PostgreSQL por meio de Pool.
- **dotenv:** gerenciamento de variáveis de ambiente.
- **Winston:** registro de logs.
- **tsx:** execução de arquivos TypeScript durante o desenvolvimento.

### Responsabilidade das camadas

| Camada | Responsabilidade |
|---|---|
| View | Interação com o usuário e apresentação dos dados. |
| Controller | Recebe as chamadas da View e aciona os Services. |
| Service | Executa as regras de negócio e validações. |
| Repository | Realiza as operações e consultas no banco de dados. |
| Database | Configura a conexão com o PostgreSQL. |
| Config | Gerencia configurações e registros de log. |

## Modelo de dados

A aplicação utiliza a tabela `alunos` no PostgreSQL.

| Campo | Tipo | Descrição |
|---|---|---|
| `id` | SERIAL | Identificador único do aluno. |
| `nome` | VARCHAR(100) | Nome do aluno. |
| `nota_1` | DECIMAL | Primeira nota. |
| `nota_2` | DECIMAL | Segunda nota. |

## Instalação e execução

### 1. Clonar o repositório

```bash
git clone <URL_DO_REPOSITORIO>
cd SistemaDeGerenciamentoDeAlunos
```

Substitua `<URL_DO_REPOSITORIO>` pela URL do seu repositório.

### 2. Instalar as dependências

```bash
npm install
```

### 3. Criar o banco de dados

No PostgreSQL, execute:

```sql
CREATE DATABASE gerenciamento_alunos;
```

Depois, conecte-se ao banco e crie a tabela:

```sql
CREATE TABLE IF NOT EXISTS alunos (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    nota_1 DECIMAL NOT NULL,
    nota_2 DECIMAL NOT NULL
);
```

**Observação:** o projeto possui uma migration em `src/database/migrations/001_create_alunos.ts`, mas sua execução não está integrada automaticamente à inicialização.

### 4. Configurar as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
HOST=localhost
PORT=5432
USER=seu_usuario_postgres
PASSWORD=sua_senha_postgres
DATABASE=gerenciamento_alunos
```

Preencha as variáveis conforme a configuração do seu PostgreSQL.

**Importante:** nunca compartilhe ou versione o arquivo `.env`. Utilize o `.gitignore` para impedir que credenciais sejam enviadas ao repositório.

### 5. Executar a aplicação

```bash
npm run dev
```

## Scripts disponíveis

| Comando | Descrição |
|---|---|
| `npm run dev` | Executa a aplicação em ambiente de desenvolvimento. |
| `npm run build` | Compila o projeto utilizando o TypeScript. |
| `npm test` | Testes automatizados ainda não implementados. |

## Logs

A aplicação utiliza Winston para registrar informações e erros.

Os arquivos de log são:

- `logs/combined.log`: registra mensagens gerais.
- `logs/error.log`: registra mensagens de erro.

## Segurança e boas práticas

- Utilização de consultas SQL parametrizadas para reduzir riscos de SQL Injection.
- Utilização de variáveis de ambiente para armazenar credenciais.
- Separação de responsabilidades por camadas.
- Validação dos dados antes da persistência.
- Utilização de TypeScript para melhorar a segurança dos tipos.

## Status do projeto

Projeto de estudo em desenvolvimento, com foco na aplicação prática de Node.js, TypeScript, PostgreSQL, arquitetura em camadas e regras de negócio.