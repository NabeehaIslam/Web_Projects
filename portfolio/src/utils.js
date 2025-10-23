export const GetImgUrl = (path) => {
  return new URL(`./${path}`, import.meta.url).href;
};
