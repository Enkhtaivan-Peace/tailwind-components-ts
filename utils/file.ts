export const convertBase64 = (file: File, callback: (val: any) => void) => {
  const reader = new FileReader();
  reader.onloadend = () => {
    callback(reader.result?.toString());
  };
  reader.readAsDataURL(file);
};
