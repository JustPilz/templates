var loadGitHubScript = url => fetch(url).
  then(res => res.blob()).
  then(body => loadScript(URL.createObjectURL(body)));

var loadScript = url => new Promise(function(resolve, reject) {
  var script = document.createElement('script');
  script.src = url;
  script.onload = resolve;
  script.onerror = reject; // TODO Not sure it really works
  document.head.appendChild(script);
});

// Usage

var lodashUrl = 'https://raw.githubusercontent.com/lodash/lodash/master/lodash.js';
loadGitHubScript(lodashUrl).then(() => {
  document.querySelector('p').innerText = `This is lodash ${_.VERSION}`;
});