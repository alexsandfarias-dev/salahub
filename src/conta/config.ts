// Dados do projeto no Firebase (Console, Configurações do projeto, Seus aplicativos).
// Não são senhas: vão no site de qualquer forma. Quem protege os dados são as regras em firestore.rules.
// Enquanto apiKey estiver vazia, o site funciona sem contas.
export const firebaseConfig = {
  apiKey: "AIzaSyD2PvbSDC_JFVR1nQHUMGDarGwzxqedpYo",
  authDomain: "salahub-e6e7f.firebaseapp.com",
  projectId: "salahub-e6e7f",
  appId: "1:1021343373166:web:53a322d20f06743fcb937f",
};

/** Conta do administrador, que controla os acessos. Se mudar, mude também em firestore.rules. */
export const administrador = "alexsandfarias@gmail.com";

/** Quem responde pelos dados pessoais. Aparece na Política de Privacidade. */
export const responsavel = { nome: "Alexsander Farias", email: "alexsandfarias@gmail.com" };
