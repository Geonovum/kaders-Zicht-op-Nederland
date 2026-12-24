// zie: https://geonovum.github.io/handleiding-tooling/ReSpec/ReSpec-publiceren/
var respecConfig =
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
}
if (!organisationConfig) {
  console.log("organisationConfig not loaded yet!");
}
else {
  const mergedLocalBiblio = {...organisationConfig.localBiblio, ...respecConfig.localBiblio ?? []};
  const mergedPostProcess = [...(organisationConfig.postProcess ?? []),...(respecConfig.postProcess ?? [])];
  respecConfig = {...organisationConfig, ...respecConfig, 
    postProcess: mergedPostProcess, 
    localBiblio: mergedLocalBiblio};
}
document.title = respecConfig.title;