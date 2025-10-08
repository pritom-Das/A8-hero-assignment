const getFromStore = () => {
  const storedapps = localStorage.getItem("applist");
  if (storedapps) {
    const appsdata = JSON.parse(storedapps);
    return appsdata;
  } else {
    return [];
  }
};
const addTOstore = (id) => {
  const storedapps = getFromStore();
  if (storedapps.includes(id)) {
    alert(
      "Tmi je id wala install button a click korcho seta already local store e ache "
    );
  } else {
    storedapps.push(id);
    const appdata = JSON.stringify(storedapps);
    localStorage.setItem("applist", appdata);
  }
};

export { addTOstore, getFromStore };
