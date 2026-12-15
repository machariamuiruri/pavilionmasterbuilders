// Our project photos come in two files, made by scripts/mark-photos.py:
//   NAME-logo.webp   full size, with the Pavilion logo in a corner
//   NAME-small.webp  a small copy without it
//
// Data files always name the -logo one. Cards, tiles and banners crop a photo
// to fit, which would cut the logo in half, so they show the small copy and
// the viewer (main.js) opens the -logo file from data-full. Every other image
// passes through unchanged.
export const smallPhoto = (src) =>
  typeof src === 'string' ? src.replace(/-logo\.(webp|jpe?g)$/, '-small.$1') : src;

// Attributes for an <img>: <img {...photo(src)} alt="..." />
export const photo = (src) => {
  const small = smallPhoto(src);
  return small === src ? { src } : { src: small, 'data-full': src };
};
