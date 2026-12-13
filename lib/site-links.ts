/** Path to a file in /public. */
export const asset = (p: string) => p;

export const isExternal = (href: string) => /^(https?:)?\/\//.test(href) || /^(mailto|tel):/.test(href);
