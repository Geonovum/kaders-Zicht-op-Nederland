// zie: https://geonovum.github.io/handleiding-tooling/ReSpec/ReSpec-publiceren/
import { loadRespecWithConfiguration } from "https://tools.geostandaarden.nl/respec/config/geonovum-config.mjs";

let respecConfig =
{
  title: "Handreiking kaders Zicht op Nederland",
  shortName: "zon-kaders",
  pubDomain: "ngii",
  specStatus: "wv",
  specType: "hr",
  license: "cc-by",
  publishDate: "2026-01-06",
  publishVersion: "1.1.0",
  previousPublishDate: "2026-04-02",
  previousPublishVersion: "1.0.0",
  previousMaturity: "def",
  prevVersion: "https://geonovum.github.io/kaders-Zicht-op-Nederland/HandreikingZoNEcosysteem-2026.pdf",
  edDraftURI: "https://geonovum.github.io/kaders-Zicht-op-Nederland/",
  //canonicalURI: "https://docs.geostandaarden.nl/ngii/zon-kaders/",
  authors: [
    {
      name: "Begeleidingsgroep kaders Zicht op Nederland",
      company: "onder leiding van Geonovum",
      companyURL: "https://www.geonovum.nl/"
    }
  ],
  editors: [
    {
      name: "Begeleidingsgroep kaders Zicht op Nederland",
      company: "onder leiding van Geonovum",
      companyURL: "https://www.geonovum.nl/"
    }
  ]
};

// 'callback' geonovum-config.mjs
loadRespecWithConfiguration(respecConfig);