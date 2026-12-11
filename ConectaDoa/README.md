# ConectaDoa

Projeto de estudo de sistema web para cadastro de doadores e doações para ONGs

O sistema possui cadastro de doadores, registro de doações com itens e autenticação de voluntários. A interface usa Vite+, a API usa Node.js e Express, o banco de dados usado é o MySQL.

## Índice

- [Recursos](#recursos)
- [Requisitos](#requisitos)
- [Configuração](#configuração)
- [Como executar](#como-executar)
- [Acesso de demonstração](#acesso-de-demonstração)
- [API e testes manuais](#api-e-testes-manuais)
- [Backup e restauração](#backup-e-restauração)
- [Estrutura do projeto](#estrutura-do-projeto)

## Recursos

- Autenticação de voluntários com token JWT.
- Cadastro, edição e exclusão de doadores.
- Consulta de itens e registro de doações.
- Banco de dados MySQL.

## Requisitos

- Node.js 22 ou superior.
- Vite+ (`vp`) instalado seguindo o [guia oficial](https://viteplus.dev/guide/).
- MySQL 8 ou MariaDB 10.6 ou superior, em execução.

## Configuração

1. Clone o repositório e entre na pasta do projeto:

   ```sh
   git clone https://github.com/AllanKimura/ConectaDoa.git
   cd ConectaDoa/ConectaDoa
   ```

2. Instale as dependências:

   ```sh
   vp install
   ```

3. Crie o banco e carregue os dados de exemplo. Na raiz do projeto, abra o cliente MySQL:

   ```sh
   mysql -u root -p
   ```

   No prompt do MySQL, execute:

   ```sql
   SOURCE db/schema.sql;
   SOURCE db/seed.sql;
   ```

   Também é possível executar os arquivos, nessa ordem, pelo MySQL Workbench ou PHPMyAdmin.

   > **Atenção:** `db/schema.sql` apaga e recria o banco `conectadoa`. Não o execute se quiser preservar dados existentes.

4. Copie o arquivo de ambiente de exemplo:

   ```powershell
   Copy-Item .env.example .env
   ```

   Em macOS ou Linux, use `cp .env.example .env`.

5. Edite `.env` com as credenciais do seu banco. Defina também um `JWT_SECRET` longo, aleatório e exclusivo para seu ambiente local. Não compartilhe nem versione o arquivo `.env`.

   As variáveis usadas pela aplicação são:

   | Variável | Finalidade | Padrão |
   | --- | --- | --- |
   | `PORT` | Porta da API | `3000` |
   | `DB_HOST` | Endereço do banco | — |
   | `DB_PORT` | Porta do banco | `3306` |
   | `DB_USER` | Usuário do banco | — |
   | `DB_PASSWORD` | Senha do banco | — |
   | `DB_NAME` | Nome do banco | `conectadoa` |
   | `JWT_SECRET` | Segredo usado para assinar tokens | obrigatório |
   | `JWT_EXPIRES_IN` | Validade do token | `8h` |

   Para uma conexão local no Windows, `DB_HOST=127.0.0.1` pode funcionar melhor do que `localhost`.

## Como executar

Inicie os serviços em **dois terminais**, a partir da pasta do projeto.

Terminal 1 — API:

```sh
vp run api
```

Terminal 2 — interface:

```sh
vp dev
```

Abra o endereço indicado pelo Vite no terminal. Por padrão, é <http://localhost:5173>. Durante o desenvolvimento, o Vite encaminha as chamadas `/api` para a API na porta `3000`.

## Acesso de demonstração

Após carregar `db/seed.sql`, entre com:

| E-mail | Senha |
| --- | --- |
| `voluntario@exemplo.com` | `conectadoa123` |

Para criar um hash bcrypt para outra senha:

```sh
node server/gerar-hash.js NOVA_SENHA
```

Atualize o valor de `senha_hash` no registro do usuário no banco. O arquivo `db/seed.sql` contém o usuário de demonstração e será aplicado quando os dados de exemplo forem carregados.

## API e testes manuais

As rotas de login e saúde são públicas. As demais rotas exigem um token JWT.

| Método | Rota | Autenticação |
| --- | --- | --- |
| `GET` | `/api/health` | Não |
| `POST` | `/api/auth/login` | Não |
| `GET`, `POST` | `/api/doadores` | Sim |
| `GET`, `PUT`, `DELETE` | `/api/doadores/:id` | Sim |
| `GET` | `/api/itens` | Sim |
| `GET`, `POST` | `/api/doacoes` | Sim |

Use [`api.http`](./api.http) para enviar requisições de teste pelo VS Code com uma extensão compatível com arquivos HTTP.

## Backup e restauração

Crie um backup do banco:

```sh
mysqldump -u root -p conectadoa > backup.sql
```

Para restaurar pelo terminal do MySQL, abra o cliente a partir da raiz do projeto e execute:

```sql
USE conectadoa;
SOURCE backup.sql;
```

## Estrutura do projeto

```text
db/       schema.sql e seed.sql
server/   API Express, autenticação e rotas
src/      interface web, chamadas à API e páginas
api.http  requisições para testes manuais da API
```
