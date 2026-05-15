// ======= ESOLANG – MODAL =======
// Modules Driven Adaptive Language

const App = new ModalApp();
const TextG = App.InstantiateTextG;
const BoxG = App.InstantiateBoxG;
// empty zastępuje null
const content = App.block(empty);
const headerButtonPrefab = App.prefab(
  BoxG.box(
    `
    <T #1 To jest przycisk! />
    <T #2 {%1} />
    <B #bottomSpace />
  `,
    {
      1: {
        backgroundColor: "#aaaaaa",
        fontSize: "20px",
      },
      2: { fontSize: "10px" },
      B: { margin: "5px" },
    },
  ),
);

const btn = App.add(headerButtonPrefab, ["Subtekst"], {
  on: {
    click: () => {
      console.log("Wciśnięto");
    },
  },
});
