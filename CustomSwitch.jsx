import { Children } from "react";

const CustomSwitch = ({ children, value }) => {
  const cases = [];
  let defaults = [];

  Children.forEach(children, (child) => {
    if (child.type.name === "CustomCase") {
      if (typeof child.props.value === "function") {
        if (child.props.value(value)) {
          cases.push(child);
        }
      } else if (child.props.value === value) {
        cases.push(child);
      }
    } else if (child.type.name === "DefaultCase") {
      defaults.push(child);
    }
  });

  if (cases.length > 0) {
    return cases;
  } else if (defaults.length > 0) {
    return defaults;
  }

  return null;
};

export default CustomSwitch;
