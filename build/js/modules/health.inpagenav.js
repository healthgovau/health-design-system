/*! @health.gov.au/health-design-system v4.0.1 */
var health = health || {};
(function ($) {
  /**
   * Dynamically generate the in page nav links.
   *
   * Will only look for and link to H2's.
   *
   * @param selector
   *   The area to look for the links, in a jQuery selector.
   */
  health.inpagenav = function (selector) {
    if (typeof $.fn.anchorific !== "undefined") {
      var config = {
        navigation: ".au-inpage-nav-links",
        headers: "h2",
        anchorText: false,
        spy: false
      };
      $(selector).anchorific(config);
    }
  };
})(jQuery);