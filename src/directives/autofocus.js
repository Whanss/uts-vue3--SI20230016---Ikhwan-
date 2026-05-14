export const vAutofocus = {
  mounted(el) {
    if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
      el.focus();
    } else {
      const input = el.querySelector("input, textarea");
      if (input) input.focus();
    }
  },
};
