# Single Element Tooltip

A Pen created on CodePen.

Original URL: [https://codepen.io/Moiety/pen/oNOqGK](https://codepen.io/Moiety/pen/oNOqGK).

This is a single element tooltip that is somewhat accessible. Tooltips are activated on hover, or when they receive focus. VoiceOver does announce the content on focus, but not on hover.

To make this even more accessible, we could use two element and a `role`-attribute of `tooltip` on the element that represents the tooltip. We can link to that element with `aria-describedby`. You can read more about `role="tooltip"` in the [WAI-ARIA specification](http://www.w3.org/TR/wai-aria/roles#tooltip).

@heydon made an [example with `role="tooltip"`](http://heydonworks.com/practical_aria_examples/#input-tooltip) available on his website.