const cheerio = require("cheerio");

function parseLinkedInHTML(html) {
  const $ = cheerio.load(html);

  const name = $("h1").first().text().trim();
  const jobTitle = $(".text-body-medium").first().text().trim();
  const location = $(".text-body-small").first().text().trim();
  const about = $("#about").text().trim() || "";

  return {
    name,
    jobTitle,
    location,
    about,
  };
}

module.exports = parseLinkedInHTML;
