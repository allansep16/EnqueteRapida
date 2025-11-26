# Projeto TODO - Aplicação de Enquete Web

## Fase 1: Banco de Dados e Schema
- [x] Criar tabela `tbl_votos` com Drizzle ORM (opcao_nome, total_votos)
- [x] Executar migração do banco de dados (pnpm db:push)
- [x] Seed inicial com opções: JavaScript, Python, Java, C#

## Fase 2: Backend (tRPC Procedures)
- [x] Criar procedure `votos.list` - listar todas as opções e votos
- [x] Criar procedure `votos.vote` - registrar um voto para uma opção
- [x] Criar helper em `server/db.ts` para queries de votos
- [x] Escrever testes Vitest para procedures de votos

## Fase 3: Frontend (React/Tailwind)
- [x] Criar página Home com interface de votação
- [x] Integrar com tRPC para carregar opções de votos
- [x] Implementar botões de votação com mutação tRPC
- [x] Exibir resultados em tempo real (barras de progresso, percentuais)
- [x] Adicionar estilos responsivos com Tailwind CSS

## Fase 4: Testes e Validação
- [x] Testar fluxo completo de votação
- [x] Validar atualização em tempo real dos resultados
- [x] Testar responsividade em mobile/desktop
- [x] Executar `pnpm test` para validar testes Vitest (5 testes passando)

## Fase 5: Entrega
- [x] Criar checkpoint final
- [x] Documentar instruções de uso
- [x] Entregar aplicação ao usuário
