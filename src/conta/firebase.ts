import { initializeApp } from "firebase/app";
import {
  browserLocalPersistence, browserSessionPersistence, connectAuthEmulator, createUserWithEmailAndPassword, deleteUser, EmailAuthProvider, getAuth, GoogleAuthProvider,
  onAuthStateChanged, reauthenticateWithCredential, reauthenticateWithPopup, sendEmailVerification, sendPasswordResetEmail, setPersistence, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile, type User,
} from "firebase/auth";
import { arrayUnion, collection, connectFirestoreEmulator, deleteDoc, doc, getFirestore, onSnapshot, serverTimestamp, setDoc, writeBatch } from "firebase/firestore";
import { lerFicha, type Ficha } from "../turma";
import { soltarConta } from "../estado";
import { administrador, firebaseConfig } from "./config";
import type { Dados, Gravacao, Servico, Usuario } from "./tipos";

const usuario = (u: User): Usuario => ({ uid: u.uid, nome: u.displayName ?? "", email: u.email ?? "", foto: u.photoURL, confirmado: u.emailVerified, temSenha: u.providerData.some((p) => p.providerId === "password") });

/** O que vai para o banco. As etapas vistas são somadas às que já estão lá. */
export const paraBanco = (g: Gravacao) => {
  const { vistas, ...resto } = g.so ?? {};
  return {
    ...(g.so ? { so: { ...resto, ...(vistas ? { vistas: Object.fromEntries(Object.entries(vistas).filter(([, k]) => k.length).map(([a, k]) => [a, arrayUnion(...k)])) } : {}) } } : {}),
    atualizadoEm: serverTimestamp(),
  };
};

export function criar(): Servico {
  const emulador = import.meta.env.VITE_EMULADOR;
  const app = initializeApp(emulador ? { apiKey: "teste", projectId: "demo-salahub", authDomain: "localhost" } : firebaseConfig);
  const auth = getAuth(app), banco = getFirestore(app), ficha = (uid: string) => doc(banco, "usuarios", uid);
  auth.languageCode = "pt-BR";
  if (emulador) { connectAuthEmulator(auth, "http://127.0.0.1:9099", { disableWarnings: true }); connectFirestoreEmulator(banco, "127.0.0.1", 8080); }
  const google = () => { const g = new GoogleAuthProvider(); g.setCustomParameters({ prompt: "select_account" }); return g; };
  const manterSessao = (sim: boolean) => setPersistence(auth, sim ? browserLocalPersistence : browserSessionPersistence);
  const turma = (email: string) => doc(banco, "turma", email.toLowerCase());
  // Depois de confirmar o e-mail, o link traz a pessoa de volta para o site.
  const confirmar = (u: User) => sendEmailVerification(u, { url: location.origin + location.pathname });
  const registrar = async (ficha?: Ficha) => {
    const u = auth.currentUser;
    if (!u?.email) return;
    await setDoc(doc(banco, "cadastros", u.uid), { nome: (u.displayName ?? "").slice(0, 80), email: u.email.toLowerCase(), confirmado: u.emailVerified, google: !usuario(u).temSenha, acesso: serverTimestamp(), ...ficha }, { merge: true });
  };
  let avisar: (u: Usuario | null) => void = () => {};
  return {
    observar(f) { avisar = f; return onAuthStateChanged(auth, (u) => f(u && usuario(u))); },
    // A janela do Google precisa abrir logo após o clique, por isso a sessão é ajustada sem esperar.
    async entrarGoogle(manter) { void manterSessao(manter); await signInWithPopup(auth, google()); },
    async entrar(email, senha, manter) { await manterSessao(manter); await signInWithEmailAndPassword(auth, email, senha); },
    async cadastrar(nome, email, senha, ficha) { await manterSessao(true); const c = await createUserWithEmailAndPassword(auth, email, senha); await updateProfile(c.user, { displayName: nome }); void registrar(ficha).catch(() => {}); await confirmar(c.user).catch(() => {}); },
    recuperar: (email) => sendPasswordResetEmail(auth, email),
    async reenviar() { if (auth.currentUser) await confirmar(auth.currentUser); },
    async atualizar() { const u = auth.currentUser; if (!u) return; await u.reload(); avisar(usuario(auth.currentUser ?? u)); },
    acesso(u, f, falhou) {
      let parar = () => {}, vale = true;
      // O crachá guardado pode ser de antes da confirmação do e-mail. As regras do banco leem o novo.
      void (auth.currentUser?.getIdToken(true) ?? Promise.reject()).then(() => {
        if (!vale) return;
        void registrar().catch(() => {});
        if (u.email.toLowerCase() === administrador) { f("administrador"); return; }
        parar = onSnapshot(turma(u.email), { includeMetadataChanges: true }, (s) => { if (!s.metadata.fromCache) f(s.exists() ? "aluno" : null); }, falhou);
      }).catch(() => { if (vale) falhou(); });
      return () => { vale = false; parar(); };
    },
    ouvirTurma: (f, falhou) => onSnapshot(collection(banco, "turma"), (q) => f(q.docs.map((d) => ({ email: d.id, nome: String(d.data().nome ?? "") }))), falhou),
    ouvirCadastros: (f, falhou) => onSnapshot(collection(banco, "cadastros"), (q) => f(q.docs.map((d) => { const x = d.data({ serverTimestamps: "estimate" }); return { uid: d.id, nome: String(x.nome ?? ""), email: String(x.email ?? ""), confirmado: x.confirmado === true, google: x.google === true, acesso: x.acesso?.toDate?.() ?? null, ficha: lerFicha(x) }; })), falhou),
    registrar,
    ouvirFicha: (uid, f, falhou) => onSnapshot(doc(banco, "cadastros", uid), { includeMetadataChanges: true }, (s) => { if (!s.metadata.fromCache) f(lerFicha(s.data())); }, falhou),
    async incluir(l) {
      for (let i = 0; i < l.length; i += 400) {
        const lote = writeBatch(banco);
        l.slice(i, i + 400).forEach((a) => lote.set(turma(a.email), { nome: a.nome, desde: serverTimestamp() }));
        await lote.commit();
      }
    },
    remover: (email) => deleteDoc(turma(email)),
    sair: () => signOut(auth),
    async renomear(nome) { if (auth.currentUser) { await updateProfile(auth.currentUser, { displayName: nome }); void registrar().catch(() => {}); } },
    async excluir(senha) {
      const u = auth.currentUser;
      if (!u?.email) return;
      if (usuario(u).temSenha) await reauthenticateWithCredential(u, EmailAuthProvider.credential(u.email, senha));
      else await reauthenticateWithPopup(u, google());
      soltarConta();
      await deleteDoc(ficha(u.uid));
      await deleteDoc(doc(banco, "cadastros", u.uid));
      await deleteUser(u);
    },
    // Sem internet, o Firestore avisa com uma ficha vazia. Só vale depois da primeira resposta do servidor,
    // para uma anotação em branco nunca ficar por cima da que está na conta.
    ouvir(uid, f, falhou) {
      let doServidor = false;
      return onSnapshot(ficha(uid), { includeMetadataChanges: true }, (s) => { doServidor ||= !s.metadata.fromCache; if (doServidor) f((s.data() ?? {}) as Dados); }, falhou);
    },
    gravar: (uid, g) => setDoc(ficha(uid), paraBanco(g), { merge: true }),
  };
}
