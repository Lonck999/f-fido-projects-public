import { Plugins } from "@capacitor/core";

const { Storage } = Plugins;
const setStorage = async (key: string, value: string) => {
  await Storage.set({
    key,
    value,
  });
};
const getStorage = async (key: string) => {
  const { value } = await Storage.get({ key });
  return value;
};
const removeStorage = async (key: string) => {
  await Storage.remove({ key });
};

export const localStorage = {
  set: setStorage,
  get: getStorage,
  remove: removeStorage,
};
