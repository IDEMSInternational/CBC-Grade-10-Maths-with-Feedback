// Starts the feedback tool (IDEMSInternational/feedback-tool) on a page of the book. project.ptx adds this script to
// every page of the teacher version (html.js.extra), and print-button.js adds it to the lesson plans'. PreTeXt can't
// give a script settings, so this adds the tool's own script tag with the book's.
//
// TOOL is the version of the tool the book uses, served by jsDelivr: a commit of feedback-tool for now, a release
// once there is one. Feedback goes to REPOSITORY's issues. Readers without a GitHub account send theirs through
// RELAY, a copy of the tool's relay/ web app, which posts as the GitHub account BOT.
(function () {
  const TOOL = "https://cdn.jsdelivr.net/gh/IDEMSInternational/feedback-tool@79971258bd0ee2bc55393c141814ae71c4b537ea/web/";
  const REPOSITORY = "IDEMSInternational/CBC-Grade-10-Maths-with-Feedback";
  const RELAY = "https://script.google.com/macros/s/AKfycbzZXpIhfpd7Nyxk2Mw437hdz4XYe_aYtrGB95hmyvDp6cfhrSsAhjERnE2GXHHZbzIx/exec";
  const BOT = "idems-feedback-bot";

  const tag = document.createElement("script");
  tag.src = TOOL + "start.js";
  Object.assign(tag.dataset, { repo: REPOSITORY, site: "pretext" }, RELAY ? { relay: RELAY, bot: BOT } : {});
  // The lesson plans are published in the plans/ folder of the book's site, and print-button.js says so with
  // data-root="..", so that their pages, which have the same names as the teacher version's, keep their own feedback.
  if (document.currentScript.dataset.root) tag.dataset.root = document.currentScript.dataset.root;
  document.head.append(tag);
})();
