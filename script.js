class ModalApp {
  constructor() {
    this.TextG = new TextG();
  }

  InstantiateTextG() {
    return this.TextG;
  }

  block(content) {
    const div = document.createElement("div");
    if (content === empty) {
      return div;
    }
    div.innerHTML = content;
    return div;
  }
}

class TextGen {
  constructor() {}
}

class BoxGen {
  constructor() {}

  box(content, styleArgs) {
    let elements = content
      .split("/>")
      .map((el) => el.trim())
      .filter((el) => el.length > 0);

    elements = elements.map((element) => {
      if (element.startsWith("<")) {
        return element.slice(1).trim();
      }
      return element;
    });

    console.log(elements);

    let htmlElements = [];
    elements.forEach((element) => {
      let htmlElement;
      if (element.startsWith("T")) {
        console.log("T=>text");
        htmlElement = document.createElement("p");
      } else if (element.startsWith("B")) {
        console.log("B=>div");
        htmlElement = document.createElement("div");
      } else console.log("Unrecognized: " + element);

      htmlElements.push({
        element: htmlElement,
        content: element.slice(1).trim(),
      });
    });

    console.log(htmlElements);

    htmlElements.forEach((element) => {
      if (element.element == null || element.content == null) return;
    });
  }
}

class Node {
  constructor(type, props = {}, children = []) {
    this.type = type;
    this.props = props;
    this.children = children;
  }
}

const BoxG = new BoxGen();
BoxG.box(
  `
    <T #1 To jest przycisk! />
    <T #2 {%1} />
    <B #bottomSpace />
  `,
  {},
);
