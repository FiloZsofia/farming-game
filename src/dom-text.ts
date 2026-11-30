// Replacing identical text nodes invalidates layout during every walking frame.
export function setElementText(element:Pick<Element,'textContent'>,text:string){if(element.textContent!==text)element.textContent=text;}
