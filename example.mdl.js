// ==== ESOLANG – MODAL ====
// Modules Driven Adaptive Language

const App = new ModalApp();
const TextG = App.InstantiateTextG;
const BoxG = App.InstantiateBoxG;
// empty zastępuje null
const content = App.block(empty);
const headerButtonPrefab = App.prefab(
  BoxG.box("
    <T To jest przycisk! />
    <T {%1} />
  ", {
    background-color: "#aaaaaa",
  }, {element: "T#2", font-size: "10px",})
);
 
const btn = App.add(headerButtonPrefab, ["Subtekst" ], (action) => {
  if(action === "click") console.log("Wciśnięto" );
});