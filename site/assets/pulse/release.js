// Keep the signed release in the HTML if the update feed is missing or invalid.
async function updatePulseDownload() {
  const response = await fetch("/pulse/appcast.xml", { mode: "same-origin", redirect: "error" });
  if (!response.ok) return;
  const feed = new DOMParser().parseFromString(await response.text(), "application/xml");
  if (feed.querySelector("parsererror")) return;

  const sparkle = "http://www.andymatuschak.org/xml-namespaces/sparkle";
  let latest = document.querySelector(".pulse-version").textContent;
  let download;
  for (const item of feed.querySelectorAll("channel > item")) {
    const version = item.getElementsByTagNameNS(sparkle, "shortVersionString")[0]?.textContent.trim();
    if (!/^\d+\.\d+\.\d+$/.test(version) || version.localeCompare(latest, "en", { numeric: true }) <= 0) continue;
    const url = item.querySelector("enclosure")?.getAttribute("url");
    if (url !== `https://github.com/orivdev/pulse/releases/download/v${version}/OrivPulse-${version}.dmg`) continue;
    latest = version;
    download = url;
  }
  if (!download) return;
  for (const link of document.querySelectorAll(".pulse-download")) link.href = download;
  for (const label of document.querySelectorAll(".pulse-version")) label.textContent = latest;
}

updatePulseDownload().catch(() => {});
