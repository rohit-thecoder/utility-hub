import {visibleTools,activeCategories} from "../src/data/toolsRegistry";
import {editorialGuides} from "../src/data/editorialGuides";
console.log(JSON.stringify({tools:visibleTools.map(({slug,name})=>({slug,name})),pages:["/","/all-tools","/guides","/editorial-policy","/about","/contact","/privacy-policy","/terms","/disclaimer",...activeCategories.map(x=>"/category/"+x.slug),...editorialGuides.map(x=>"/guides/"+x.slug)]}));
