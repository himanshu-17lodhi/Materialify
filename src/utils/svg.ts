const extract = (svgString: string): string => {
  svgString = svgString.replace(/(\r\n|\n|\r)/gm, '');
  svgString = svgString.replace(/>\s+</gm, '><');

  const parser = new DOMParser();
  const svg = parser
    .parseFromString(svgString, 'text/html')
    .querySelector('svg');

  if (svg.hasAttribute('style')) {
    svg.style.width = '';
    svg.style.height = '';
  }

  if (svg.viewBox.baseVal.width === 0 && svg.viewBox.baseVal.height === 0) {
    const width = svg.width.baseVal.value ?? 16;
    const height = svg.height.baseVal.value ?? 16;
    svg.viewBox.baseVal.width = width;
    svg.viewBox.baseVal.height = height;
  }

  if (!svg.hasAttribute('fill')) {
    svg.setAttribute('fill', 'currentColor');
  }

  const possibleTitle = svg.querySelector('title');
  if (possibleTitle) {
    possibleTitle.remove();
  }

  svg.setAttribute('width', '16px');
  svg.setAttribute('height', '16px');

  return svg.outerHTML;
};

const setFontSize = (svgString: string, fontSize: number): string => {
  const widthRe = new RegExp(/width="[\d.]+(px)?"/);
  const heightRe = new RegExp(/height="[\d.]+(px)?"/);
  if (svgString.match(widthRe)) {
    svgString = svgString.replace(widthRe, `width="${fontSize}px"`);
  }
  if (svgString.match(heightRe)) {
    svgString = svgString.replace(heightRe, `height="${fontSize}px"`);
  }
  return svgString;
};

const colorize = (
  svgString: string,
  color: string | undefined | null,
): string => {
  if (!color) {
    color = 'currentColor';
  }

  const parser = new DOMParser();
  // Tries to parse the string into a HTML node.
  const parsedNode = parser.parseFromString(svgString, 'text/html');
  const svg = parsedNode.querySelector('svg');

  if (svg) {
    if (svg.hasAttribute('fill') && svg.getAttribute('fill') !== 'none') {
      svg.setAttribute('fill', color);
    } else if (
      svg.hasAttribute('stroke') &&
      svg.getAttribute('stroke') !== 'none'
    ) {
      svg.setAttribute('stroke', color);
    }

    return svg.outerHTML;
  }

  return svgString;
};

export default {
  extract,
  colorize,
  setFontSize,
};
