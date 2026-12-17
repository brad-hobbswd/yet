document.addEventListener("DOMContentLoaded", async () => {
  const mount = document.getElementById("site-footer");
  if (!mount) return;
  try {
    const response = await fetch("footer.html");
    if (!response.ok) throw new Error("Footer could not be loaded");
    mount.innerHTML = await response.text();
  } catch (error) {
    console.error(error);
  }
});