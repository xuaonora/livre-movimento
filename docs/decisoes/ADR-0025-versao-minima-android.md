# ADR-0025 · Versão mínima do Android: Android 10

| Campo | Valor |
| --- | --- |
| Situação | aceito |
| Data | 2026-12-04 |
| Dono | João Pedro Nora Bueno, o autor |
| Perguntas | [Q-29](perguntas/Q-29.md) |
| Aprovação | 2026-12-07, pelo autor no chat da sessão da B2 (diário da 0.07.0) |

Nasce na B2 (0.07.0), que pede "propor ao autor a versão mínima do Android e registrar em ADR". O autor já respondeu no ajuste de 01/12/2026 à Q-29; este ADR só registra a resposta e o que muda por causa dela. Não está entre as ADR00 a ADR23 da seção 22 do Documento de Projeto.

## Contexto

O público do Livre Movimento são idosos e pessoas que não usam o celular pelas mãos. Muita gente desse grupo tem um aparelho antigo ou barato, que não recebe mais atualização do Android. Quanto mais antiga a versão mínima, mais gente consegue usar a assistente. Por outro lado, versões antigas não têm recursos que ajudam o operador de tela:

- a **captura de tela pela acessibilidade** (`takeScreenshot`) só existe a partir do Android 11;
- as **configurações restritas**, que dificultam ligar um serviço de acessibilidade instalado fora da loja, existem a partir do Android 13 e mudam o passo a passo da instalação;
- cada versão nova muda um pouco as permissões de microfone em segundo plano e de notificação.

O primeiro aparelho real é um Samsung Galaxy A71 (Q-29), que saiu com o Android 10 e recebeu atualizações até o Android 13.

## Decisão

- **A versão mínima do app é o Android 10 (API 29).** O `minSdk` do app é 29, desde o primeiro projeto Gradle (C1).
- **O que só existe do Android 11 em diante é opcional.** A assistente usa esses recursos quando o aparelho tem, e sempre tem um caminho que funciona no Android 10. Nenhuma função do primeiro recorte (WhatsApp, SMS, telefone, câmera, alarme, cronômetro e abrir apps) pode depender só deles.
- **A versão alvo acompanha a mais nova** que o projeto usa para compilar (hoje o Android 16, API 36, em `tools/ambiente/versoes.toml`).
- **Os testes rodam nas duas pontas:** os emuladores de referência (B2) têm Android 10 e Android 16, cada um com 4 GB e com 16 GB de memória.

## Consequências

- Mais aparelhos antigos funcionam; o custo é manter um caminho sem a captura de tela da acessibilidade e testar tudo também no Android 10.
- Toda função que usar uma API do Android 11 em diante precisa de um teste que roda no emulador de Android 10 e confere o caminho alternativo.
- Subir a versão mínima no futuro é uma mudança de escopo: volta ao autor como um ADR novo, que substitui este.
- Como se confere: `api_minima = 29` em `tools/ambiente/versoes.toml` (conferido pela parte `versoes` da verificação); a partir da C1, o `minSdk` do app; e os perfis `lm-android10-*` em `tools/emuladores/perfis.toml`.
