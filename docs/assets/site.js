const ja = document.documentElement.lang === "ja";
const navigation = document.querySelector(".navigation");
const mobile = window.matchMedia("(max-width: 760px)");
const resizeNavigation = () => {
  navigation.open = !mobile.matches;
};
resizeNavigation();
mobile.addEventListener("change", resizeNavigation);
for (const link of document.querySelectorAll(".navigation a")) {
  if (new URL(link.href).pathname === location.pathname)
    link.setAttribute("aria-current", "page");
}
const outline = document.querySelector(".page-outline");
const title = document.createElement("strong");
title.textContent = ja ? "このページ" : "On this page";
outline.append(title);
for (const heading of document.querySelectorAll("article h2[id]")) {
  const link = document.createElement("a");
  link.href = "#" + heading.id;
  link.textContent = heading.textContent;
  outline.append(link);
}
for (const table of document.querySelectorAll("article table")) {
  const rows = [...table.querySelectorAll("tbody tr")];
  if (rows.length < 15) continue;
  table.classList.add("large-table");
  const label = document.createElement("label");
  label.className = "table-filter";
  label.append(
    document.createTextNode(ja ? "この表を絞り込む" : "Filter this table"),
  );
  const input = document.createElement("input");
  input.type = "search";
  input.placeholder = ja
    ? "ケース名・国・結果など"
    : "Case, country, adapter or result…";
  label.append(input);
  table.before(label);
  input.addEventListener("input", () => {
    const query = input.value.toLocaleLowerCase();
    for (const row of rows)
      row.hidden = !row.textContent.toLocaleLowerCase().includes(query);
  });
}
