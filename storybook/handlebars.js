import Handlebars from "handlebars";
import sharedPartials from "./partials";

export default function compileTemplate(source, partials = {}) {
  const handlebars = Handlebars.create();
  handlebars.registerPartial({ ...sharedPartials, ...partials });
  handlebars.registerHelper("path", function assetPath(path) {
    return handlebars.compile(path)(this);
  });

  return handlebars.compile(source);
}
