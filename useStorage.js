export const storage = {
  save(term) {
    if (!term) return;
    let data = JSON.parse(localStorage.getItem("searches")) || [];
    data.push(term);
    localStorage.setItem("searches", JSON.stringify(data)
  );
  },

  getAll() {
    return JSON.parse(localStorage.getItem("searches")) || [];
  }
};
