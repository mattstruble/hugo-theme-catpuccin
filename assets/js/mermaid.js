const mermaid_resolveThemeVariables = () => {
  const styles = getComputedStyle(document.documentElement);
  const variable = (name, fallback) => styles.getPropertyValue(name).trim() || fallback;

  return {
    // General
    background: variable('--bg0', '#ffffff'),
    textColor: variable('--fg1', '#333333'),
    primaryColor: variable('--bg1', '#eeeeee'),
    primaryTextColor: variable('--fg1', '#333333'),
    primaryBorderColor: variable('--blue', '#1e66f5'),
    secondaryColor: variable('--bg2', '#dddddd'),
    tertiaryColor: variable('--bg3', '#cccccc'),
    lineColor: variable('--gray1', '#999999'),
    edgeLabelBackground: variable('--bg0', '#ffffff'),
    errorBkgColor: variable('--red', '#bb0000'),
    errorTextColor: variable('--bg0', '#ffffff'),
    // Sequence diagrams
    actorBkg: variable('--bg1', '#eeeeee'),
    actorBorder: variable('--blue', '#1e66f5'),
    actorTextColor: variable('--fg1', '#333333'),
    signalColor: variable('--fg1', '#333333'),
    signalTextColor: variable('--fg1', '#333333'),
    labelBoxBkgColor: variable('--bg1', '#eeeeee'),
    labelBoxBorderColor: variable('--gray1', '#999999'),
    labelTextColor: variable('--fg1', '#333333'),
    loopTextColor: variable('--fg1', '#333333'),
    noteBkgColor: variable('--bg2', '#dddddd'),
    noteTextColor: variable('--fg1', '#333333'),
    noteBorderColor: variable('--gray1', '#999999'),
  };
};

const mermaid_initializeAndRun = () => {
  if (!window.mermaid?.initialize) {
    return;
  }

  window.mermaid.initialize({
    securityLevel: 'loose',
    startOnLoad: false,
    theme: 'base',
    themeVariables: mermaid_resolveThemeVariables(),
  });
  window.mermaid.run();
}

mermaid_initializeAndRun();
window.initializeAndRunMermaid = mermaid_initializeAndRun;