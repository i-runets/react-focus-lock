export function deferAction(action) {
  setTimeout(action, 1);
}

export const inlineProp = (name, value) => {
  const obj = {};
  obj[name] = value;
  return obj;
};

export const extractRef = ref => ((ref && 'current' in ref) ? ref.current : ref);

export const getActiveElement = () => {
  let element = document.activeElement;
  while (element) {
    if (element.shadowRoot) {
      const inner = element.shadowRoot.activeElement;
      if (inner) {
        element = inner;
      } else {
        return element;
      }
    } else {
      return element;
    }
  }
  return element;
};
