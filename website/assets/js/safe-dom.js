/**
 * safe-dom.js
 * Prevents site.js from crashing on pages that don't have all index.html elements.
 * Wraps getElementById to return a no-op dummy object instead of null.
 */
(function () {
  var _orig = document.getElementById.bind(document);
  var dummy = new Proxy({}, {
    get: function (_, prop) {
      // Return no-op function for any method call
      if (prop === 'addEventListener' || prop === 'removeEventListener' ||
          prop === 'click' || prop === 'focus' || prop === 'blur' ||
          prop === 'classList' ) {
        return new Proxy(function(){}, {
          get: function(){ return new Proxy(function(){},{get:function(){return function(){}}}); },
          apply: function(){ return; }
        });
      }
      // Return empty string for string props
      if (prop === 'textContent' || prop === 'innerHTML' ||
          prop === 'value' || prop === 'placeholder' ||
          prop === 'href' || prop === 'src' || prop === 'style') {
        return '';
      }
      // Return dummy for children/queries
      if (prop === 'querySelectorAll') return function(){ return []; };
      if (prop === 'querySelector') return function(){ return null; };
      if (prop === 'closest') return function(){ return null; };
      if (prop === 'dataset') return {};
      if (prop === 'offsetHeight' || prop === 'offsetTop' ||
          prop === 'scrollHeight' || prop === 'clientHeight') return 0;
      if (prop === 'hidden') return false;
      if (prop === 'checked') return false;
      if (prop === 'disabled') return false;
      if (prop === 'options') return [];
      return '';
    },
    set: function () { return true; } // silently ignore all assignments
  });

  document.getElementById = function (id) {
    var el = _orig(id);
    return el !== null ? el : dummy;
  };
})();
