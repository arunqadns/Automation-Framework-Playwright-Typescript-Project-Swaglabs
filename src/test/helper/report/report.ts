//https://github.com/WasiqB/multiple-cucumber-html-reporter
//ee git hub il ninnum copy cheytha page aanu.
//const report = require("multiple-cucumber-html-reporter");//ithu upayogichal error vannal import upayogikkuka.
import report from 'multiple-cucumber-html-reporter';

report.generate({
  jsonDir: "./test-results/",//JSON files evide ennu reporter-nu paranju kodukkunnu.
  //aa file useythanu ithureport undakunnath.
  reportPath: "./test-results/external-cucumber-report.html",//undakunna report evide save cheyyanam ennu paranju kodukkunnu.
  metadata: {
    browser: {
      name: "chrome",
      version: "latest",
    },
    device: "Local test machine",
    platform: {
      name: "osx",
      version: "Sonoma",
    },
  },
  customData: {
    title: "Run info",
    data: [
      { label: "Project", value: "My Awesome Project" },
      { label: "Release", value: "1.0.0" },
    ],
  },
});