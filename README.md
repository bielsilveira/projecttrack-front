# ProjectTrack Web

SPA para acompanhar projetos individuais em cards, com prazos, prioridades, busca e indicadores. Usa HTML, CSS e JavaScript puro. Não exige Node, compilação, CDN ou Live Server.

## Como abrir

1. Inicie a API conforme o README do backend. Confira [Swagger](http://127.0.0.1:5000/docs/).
2. Abra index.html com dois cliques no Edge. A barra de endereço deve começar com `file://`.
3. Clique em Novo projeto, preencha os campos e salve. Os dados ficam no SQLite do backend.

Se a API estiver indisponível, inicie-a e clique em Atualizar. A URL em app.js usa 127.0.0.1 na porta 5000. Mantenha a pasta com index.html, style.css e app.js juntos. A API local permite a origem null usada pelo navegador. Use apenas dados de demonstração.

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

Para repetir automaticamente no Edge, mantenha os repositórios irmãos com nomes backend e frontend. Pare a API e siga a seção de verificação do backend para executar browser_test.py. O script abre este index.html diretamente e verifica métodos, caminhos e respostas HTTP.

