# app

O aplicativo Android, em **Kotlin** (Q-17): o serviço da assistente e o app de configuração (até 50 aparelhos, sem loja, Q-20). Versão mínima: Android 10.

**Vai aqui:** o módulo principal do app (telas, serviço de acessibilidade, permissões), que junta os módulos de `core/` e `feature/`.

**Não vai aqui:** regras de negócio reutilizáveis (vão para `core/`), cada função de uso (vai para `feature/`), código nativo (vai para `runtime/`). Nunca chave de assinatura, `.jks` ou `.keystore`: a barreira de commit recusa.

Ainda vazia: o código nasce nas subfases do app, na ordem do catálogo.
