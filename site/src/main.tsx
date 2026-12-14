import "bootstrap-icons/font/bootstrap-icons.css";
import "../../css/index.css";
import "../../css/themes/aero.css";
import "../../css/pro/daw.css";
import "./site.css";
import { render } from "@solidjs/web";
import "./sw";
import { App } from "./App";

render(() => <App />, document.getElementById("app")!);
