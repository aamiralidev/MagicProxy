chrome.contextMenus.create({
  id: "openInPlainProxies",
  title: "Open in PlainProxies",
  contexts: ["link"],
});

// chrome.contextMenus.create({
//   id: "openInProxySite",
//   title: "Open in ProxySite",
//   contexts: ["link"],
// });

chrome.contextMenus.onClicked.addListener(function (info, tab) {
  switch (info.menuItemId) {
    case "openInPlainProxies":
      openInPlainProxies(
        info.linkUrl,
        "https://plainproxies.com/resources/free-web-proxy"
      );
      break;
    case "openInProxySite":
      openInProxySite(info.linkUrl, "https://proxysite.us/?cdURL=");
      break;
  }
});

function openInProxySite(url, proxyUrl) {
  const finalUrl = proxyUrl + encodeURIComponent(url);
  chrome.tabs.create({ url: finalUrl });
}

function openInPlainProxies(url, proxyUrl) {
  chrome.tabs.create({ url: proxyUrl, active: false }, (tab) => {
    console.log('created new tab')
    chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: openURL,
      args: [url]
    });
  });
}

function openURL(url) {
    window.onload = function() {
      var inputElement = document.querySelector('body > div.content-wrapper > section.hero-section > div > div > div > form > div.input-group.mb-3 > input');
      if (inputElement) {
        inputElement.value = url;
      } else {
        console.error('Input element not found.');
      }
      var buttonElement = document.evaluate('/html/body/div[1]/section[1]/div/div/div/form/div[2]/div/button', document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;

      if (buttonElement) {
        buttonElement.click();
      } else {
        console.error('Button element not found.');
      }
    };
  }
  
