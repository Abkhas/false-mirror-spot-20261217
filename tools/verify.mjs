// Catalogue audit: every plate unique, every kind used, fair spacing.
import { audit, PLATES, DIFFERENCES, KINDS } from "../game/src/catalogue.js";
const a=audit(); console.log(a);
const ok=a.unique===PLATES&&a.duplicates===0&&a.differences===DIFFERENCES
  &&a.kindsUsed===KINDS&&a.minGap>=40;
console.log(ok?"VERIFY PASS":"VERIFY FAIL"); process.exit(ok?0:1);
