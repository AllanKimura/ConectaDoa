import "./style.css";
import { lerNomeUsuario, lerToken, sair } from "./api.js";
import { telaDoacoes, telaNovaDoacao } from "./pages/doacoes.js";
import { telaDoadores } from "./pages/doadores.js";
import { telaLogin } from "./pages/login.js";
const app = document.querySelector("#app");
const telas = {
  "/doadores": telaDoadores,
  "/doacoes": telaDoacoes,
  "/doacoes/nova": telaNovaDoacao,
};
let conteudoAtual = null;
function navegar() {
  if (!conteudoAtual) return;
  const tela = telas[location.hash.slice(1)] || telaDoadores;
  tela(conteudoAtual);
}
window.addEventListener("hashchange", navegar);
function mostrarApp() {
 app.innerHTML = `
 <header class="topo">
 <strong>ConectaDoa</strong>
 <nav>
 <button data-tela="doadores">Doadores</button>
 <button data-tela="doacoes">Doações</button>
 </nav>
 <span class="usuario"></span>
 <button id="sair" class="secundario">Sair</button>
 </header>
 <div id="conteudo"></div>
 `;
 app.querySelector(".usuario").textContent = lerNomeUsuario();
 conteudoAtual = app.querySelector("#conteudo");
 for (const botao of app.querySelectorAll("nav button")) {
 botao.onclick = () => {
 const hash = `#/${botao.dataset.tela}`;
 if (location.hash === hash) navegar();
 else location.hash = hash;
 };
 }
 app.querySelector("#sair").onclick = () => {
 conteudoAtual = null;
 sair();
 iniciar();
 };
 navegar();
}
function iniciar() {
 if (lerToken()) mostrarApp();
 else telaLogin(app, mostrarApp);
}
iniciar();