chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {
    if (request.action === 'executeCode') {
      // Wait for the page to load completely
      window.onload = function() {
        // Get the input element and set its value
        var inputElement = document.querySelector('body > div.content-wrapper > section.hero-section > div > div > div > form > div.input-group.mb-3 > input');
        if (inputElement) {
          inputElement.value = request.url;
  
          // Click the button
          var buttonElement = document.evaluate('/html/body/div[1]/section[1]/div/div/div/form/div[2]/div/button', document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
          if (buttonElement) {
            buttonElement.click();
          } else {
            console.error('Button element not found.');
          }
        } else {
          console.error('Input element not found.');
        }
      };
    }
  });
  