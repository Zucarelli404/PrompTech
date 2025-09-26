# Regras para Desenvolvimento de Aplicações

Este documento descreve a pilha de tecnologia utilizada neste projeto e as diretrizes para o uso de bibliotecas e ferramentas. O objetivo é garantir consistência, manutenibilidade e eficiência no desenvolvimento.

## Pilha de Tecnologia

Nosso aplicativo é construído com as seguintes tecnologias principais:

*   **Vite**: Ferramenta de build rápida para desenvolvimento frontend.
*   **TypeScript**: Linguagem de programação que adiciona tipagem estática ao JavaScript, melhorando a robustez do código.
*   **React**: Biblioteca JavaScript para construção de interfaces de usuário interativas.
*   **shadcn/ui**: Coleção de componentes de UI reutilizáveis, construídos sobre Radix UI e estilizados com Tailwind CSS.
*   **Tailwind CSS**: Framework CSS utilitário para estilização rápida e responsiva.
*   **React Router**: Biblioteca para gerenciamento de rotas e navegação na aplicação.
*   **TanStack Query**: Para gerenciamento de estado do servidor e cache de dados.
*   **Recharts**: Biblioteca para criação de gráficos e visualizações de dados.
*   **Lucide React**: Biblioteca de ícones leves e personalizáveis.
*   **Zod & React Hook Form**: Para validação e gerenciamento de formulários.
*   **Sonner**: Para notificações de toast elegantes e acessíveis.

## Regras de Uso de Bibliotecas e Ferramentas

Para manter a consistência e a qualidade do código, siga estas regras ao implementar novas funcionalidades ou modificar as existentes:

1.  **Componentes de UI**:
    *   Sempre utilize os componentes do `shadcn/ui` quando disponíveis.
    *   Se um componente específico não existir no `shadcn/ui` ou precisar de personalização significativa, crie um novo componente em `src/components/` utilizando Tailwind CSS para estilização.
    *   Não modifique os arquivos de componentes do `shadcn/ui` diretamente.

2.  **Estilização**:
    *   Utilize **exclusivamente Tailwind CSS** para toda a estilização.
    *   Evite criar arquivos CSS personalizados, exceto para variáveis CSS globais ou estilos base em `src/index.css`.
    *   Priorize classes utilitárias do Tailwind para layout, espaçamento, cores, tipografia e responsividade.

3.  **Roteamento**:
    *   Utilize `react-router-dom` para todas as necessidades de navegação.
    *   As rotas principais devem ser definidas em `src/App.tsx`.

4.  **Gerenciamento de Estado e Dados**:
    *   Para busca, cache e sincronização de dados do servidor, utilize `@tanstack/react-query`.
    *   Para estados locais de componentes, utilize os hooks `useState` e `useReducer` do React.

5.  **Formulários**:
    *   Gerencie formulários com `react-hook-form`.
    *   Utilize `zod` em conjunto com `@hookform/resolvers` para validação de esquemas de formulário.

6.  **Ícones**:
    *   Utilize ícones da biblioteca `lucide-react`.

7.  **Gráficos**:
    *   Para visualizações de dados e gráficos, utilize `recharts`.

8.  **Notificações**:
    *   Para exibir mensagens de feedback ao usuário (toasts), utilize `sonner`.

9.  **Utilitários de Classes CSS**:
    *   Sempre utilize a função `cn` (de `src/lib/utils.ts`) para combinar e condicionar classes Tailwind, que internamente usa `clsx` e `tailwind-merge`.

10. **Estrutura de Arquivos**:
    *   Páginas devem ser colocadas em `src/pages/`.
    *   Componentes reutilizáveis devem ser colocados em `src/components/`.
    *   Hooks personalizados devem ser colocados em `src/hooks/`.
    *   Funções utilitárias gerais devem ser colocadas em `src/lib/utils.ts`.

11. **Linguagem**:
    *   Todo o código deve ser escrito em TypeScript.

12. **Design Responsivo**:
    *   Todos os componentes e layouts devem ser projetados para serem responsivos e funcionar bem em diferentes tamanhos de tela, utilizando as classes responsivas do Tailwind CSS.