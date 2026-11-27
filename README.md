# Poeira: a rede social da turma do off road

Fotos, provas e trilhas, no estilo Instagram. O app usa o Firebase **poeira-offroad** para login e dados.

## Baixar o APK (Android)
1. No celular, abra **github.com/fabriciobqueiroz/Poeira/releases**, logado no GitHub.
2. Toque em **poeira.apk** para baixar.
3. Abra o arquivo baixado e toque em **Instalar**. Se o Android pedir, permita "instalar apps desta fonte".

Cada vez que o código muda, o GitHub monta um APK novo sozinho (aba **Actions**, leva uns 5 minutos) e troca o arquivo em Releases. A versão nova instala por cima da antiga, sem perder nada.

## Configuração do Firebase (uma vez só)
No **console.firebase.google.com**, projeto **poeira-offroad**:

1. **Login:** Criação → Authentication → Vamos começar → aba **Método de login** → ative **E-mail/senha**. Se for usar a versão web, ative também o **Google**.
2. **Banco de dados:** Criação → Firestore Database → **Criar banco de dados** → local **southamerica-east1 (São Paulo)** → **modo de produção**.
3. **Regras de segurança:** ainda no Firestore, abra a aba **Regras**, apague o que estiver lá, cole todo o conteúdo do arquivo [`firestore.rules`](firestore.rules) e clique em **Publicar**.
4. **Administrador:** depois de entrar no app, abra Perfil → Editar perfil e copie o **código de usuário** que aparece no final. No console: Firestore → **Iniciar coleção** → nome `admins` → ID do documento = o código → um campo qualquer (ex.: `ativo` = `true`) → Salvar. A área de Moderação aparece no seu perfil.

## No app Android
- O login é com **e-mail e senha**. O login com Google funciona na versão web e pode ser adicionado ao APK depois.
- As fotos são comprimidas no celular e guardadas no Firestore. Isso funciona no plano gratuito.

## Versão web (opcional)
A mesma pasta `public/` também roda como site instalável: `firebase deploy --only hosting,firestore` publica em https://poeira-offroad.web.app.

## Estrutura
| Caminho | O que é |
|---|---|
| `public/` | O app (telas e funcionamento) |
| `public/firebase-config.js` | Configuração do Firebase poeira-offroad |
| `firestore.rules` | Regras de segurança do banco |
| `.github/workflows/apk.yml` | Roteiro que monta o APK no GitHub |
| `resources/android/` | Ícone e tela de abertura do Android |
| `android-debug.keystore` | Assinatura fixa do APK de teste, para as atualizações instalarem por cima |
