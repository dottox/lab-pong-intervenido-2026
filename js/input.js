(function registerInput(Pong) {
  "use strict";

  function createInput(options) {
    const keys = new Set();
    const onReset = options && typeof options.onReset === "function" ? options.onReset : null;

    function handleKeyDown(event) {
      keys.add(event.code);

      if (["ArrowUp", "ArrowDown", "Space"].includes(event.code)) {
        event.preventDefault();
      }

      if (event.code === "KeyR" && onReset) {
        onReset();
      }
    }

    function handleKeyUp(event) {
      keys.delete(event.code);
    }

    function handleBlur() {
      keys.clear();
    }

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    window.addEventListener("blur", handleBlur);

    return {
      keys,
      isPressed(code) {
        return keys.has(code);
      },
    };
  }

  Pong.input = {
    createInput,
  };
})(window.Pong);
