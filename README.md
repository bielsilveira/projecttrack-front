# ProjectTrack Web

**Autor:** Gabriel Pinheiro Silveira

**Disciplina:** Desenvolvimento Full Stack Básico da PUC-Rio

O ProjectTrack surgiu da experiência profissional do autor com gerenciamento de projetos e da necessidade de acompanhar prazos e definir prioridades no dia a dia.

SPA para acompanhar projetos individuais em cards, com prazos, prioridades, busca e indicadores. Usa HTML, CSS e JavaScript puro. Não exige Node, compilação, CDN ou Live Server.

## Como abrir no Windows

A interface requer um navegador e a API em execução. Para clonar os projetos e iniciar a API, instale o Git e o Python 3.12 com pip.

No PowerShell, abra a pasta onde deseja guardar os projetos. Execute apenas o comando de clonagem de cada repositório que ainda não tiver baixado.

```powershell
git clone https://github.com/bielsilveira/projecttrack-api.git
git clone https://github.com/bielsilveira/projecttrack-front.git
```

Mantenha `projecttrack-api` e `projecttrack-front` lado a lado na mesma pasta para executar o teste integrado.

1. Siga as [instruções de instalação e execução da API](https://github.com/bielsilveira/projecttrack-api#instalação-no-windows). O ambiente virtual fica em `projecttrack-api/.venv`. Mantenha o terminal da API aberto.
2. Confira se o [Swagger UI](http://127.0.0.1:5000/docs/) carrega.
3. No Explorador de Arquivos, abra `projecttrack-front/index.html` com o Microsoft Edge. O endereço deve começar com `file://`. Mantenha `index.html`, `style.css` e `app.js` na mesma pasta.
4. Clique em **Novo projeto**, preencha os campos e salve. A API grava os dados no SQLite.

Se a lista não carregar, confira se a API está em execução em `http://127.0.0.1:5000`, endereço configurado em `app.js`, e clique em **Atualizar**. A API aceita a origem `null` de arquivos locais. Use apenas dados de demonstração.

## Recursos e integração

| Ação | Operação |
|---|---|
| Abrir ou atualizar | GET /projects/ e GET /projects/summary |
| Salvar novo | POST /projects/ |
| Abrir edição | GET /projects/{id} |
| Salvar edição | PUT /projects/{id} |
| Confirmar exclusão | DELETE /projects/{id} |
| Alternar Top 3 | GET /projects/focus ou GET /projects/ |

Os totais são globais. A busca por nome e o filtro de situação atuam sobre a lista exibida. Top 3 seleciona pendências por prioridade, depois prazo e identificador. Desative o botão e limpe os filtros para voltar à lista completa.

## Teste e demonstração

Cadastre uma pendência com prazo passado. Confira o contador de atrasos e recarregue a página. Busque pelo título e filtre por situação. Ative Top 3, edite o projeto e marque Concluído. O card sai da seleção e o resumo muda. Desative Top 3 e exclua o card com confirmação.

Para automatizar a verificação, pare a API e siga as [instruções dos testes automatizados](https://github.com/bielsilveira/projecttrack-api#testes-automatizados). O teste integrado requer Microsoft Edge, Playwright instalado em `projecttrack-api/.venv` e a porta 5000 livre. O script `projecttrack-api/browser_test.py` abre `projecttrack-front/index.html` via `file://` e verifica as sete operações da API.

