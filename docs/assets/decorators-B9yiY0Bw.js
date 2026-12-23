import{a as e,n as t,t as n}from"./rolldown-runtime-Dxh6kD9_.js";var r=n((e=>{e.__esModule=!0,e.extend=a,e.indexOf=function(e,t){for(var n=0,r=e.length;n<r;n++)if(e[n]===t)return n;return-1},e.escapeExpression=function(e){if(typeof e!=`string`){if(e&&typeof e.toHTML==`function`)return e.toHTML();if(e==null)return``;if(!e)return e+``;e=``+e}return r.test(e)?e.replace(n,i):e},e.isEmpty=function(e){return!!(!e&&e!==0||c(e)&&e.length===0)},e.createFrame=function(e){var t=a({},e);return t._parent=e,t},e.blockParams=function(e,t){return e.path=t,e},e.appendContextPath=function(e,t){return(e?e+`.`:``)+t};var t={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#x27;`,"`":`&#x60;`,"=":`&#x3D;`},n=/[&<>"'`=]/g,r=/[&<>"'`=]/;function i(e){return t[e]}function a(e){for(var t=1;t<arguments.length;t++)for(var n in arguments[t])Object.prototype.hasOwnProperty.call(arguments[t],n)&&(e[n]=arguments[t][n]);return e}var o=Object.prototype.toString;e.toString=o;var s=function(e){return typeof e==`function`};s(/x/)&&(e.isFunction=s=function(e){return typeof e==`function`&&o.call(e)===`[object Function]`}),e.isFunction=s;var c=Array.isArray||function(e){return e&&typeof e==`object`?o.call(e)===`[object Array]`:!1};e.isArray=c})),i=n(((e,t)=>{e.__esModule=!0;var n=[`description`,`fileName`,`lineNumber`,`endLineNumber`,`message`,`name`,`number`,`stack`];function r(e,t){var i=t&&t.loc,a=void 0,o=void 0,s=void 0,c=void 0;i&&i.start&&(a=i.start.line,s=i.start.column,i.end&&(o=i.end.line,c=i.end.column),e+=` - `+a+`:`+s);for(var l=Error.prototype.constructor.call(this,e),u=0;u<n.length;u++)this[n[u]]=l[n[u]];Error.captureStackTrace&&Error.captureStackTrace(this,r);try{i&&(this.lineNumber=a,this.endLineNumber=o,Object.defineProperty?(Object.defineProperty(this,"column",{value:s,enumerable:!0}),Object.defineProperty(this,"endColumn",{value:c,enumerable:!0})):(this.column=s,this.endColumn=c))}catch{}}r.prototype=Error(),e.default=r,t.exports=e.default})),a=n(((e,t)=>{e.__esModule=!0;var n=r();e.default=function(e){e.registerHelper(`blockHelperMissing`,function(t,r){var i=r.inverse,a=r.fn;if(t===!0)return a(this);if(t===!1||t==null)return i(this);if(n.isArray(t))return t.length>0?(r.ids&&(r.ids=[r.name]),e.helpers.each(t,r)):i(this);if(r.data&&r.ids){var o=n.createFrame(r.data);o.contextPath=n.appendContextPath(r.data.contextPath,r.name),r={data:o}}return a(t,r)})},t.exports=e.default})),o=n(((e,t)=>{var n;e.__esModule=!0;var a=r(),o=(n=i())&&n.__esModule?n:{default:n};function s(e){try{var t=e.return;a.isFunction(t)&&t.call(e)}catch{}}e.default=function(e){e.registerHelper(`each`,function(e,t){if(!t)throw new o.default(`Must pass iterator to #each`);var n=t.fn,r=t.inverse,i=0,c=``,l=void 0,u=void 0;t.data&&t.ids&&(u=a.appendContextPath(t.data.contextPath,t.ids[0])+`.`),a.isFunction(e)&&(e=e.call(this)),t.data&&(l=a.createFrame(t.data));function d(e,t,r,i){l&&(l.key=e,l.index=t,l.first=t===0,l.last=!!r,u&&(l.contextPath=u+e)),c+=n(i,{data:l,blockParams:a.blockParams([i,e],[u+e,null])})}if(e&&typeof e==`object`){if(a.isArray(e))for(var f=e.length;i<f;i++)i in e&&d(i,i,i===e.length-1,e[i]);else if(typeof Symbol==`function`&&e[Symbol.iterator])for(var p=e[Symbol.iterator](),m=p.next();!m.done;){var h=p.next();try{d(i,i,h.done,m.value)}catch(e){throw h.done||s(p),e}m=h,i++}else(function(){var t=void 0;Object.keys(e).forEach(function(n){t!==void 0&&d(t,i-1,!1,e[t]),t=n,i++}),t!==void 0&&d(t,i-1,!0,e[t])})()}return i===0&&(c=r(this)),c})},t.exports=e.default})),s=n(((e,t)=>{var n;e.__esModule=!0;var r=(n=i())&&n.__esModule?n:{default:n};e.default=function(e){e.registerHelper(`helperMissing`,function(){if(arguments.length!==1)throw new r.default(`Missing helper: "`+arguments[arguments.length-1].name+`"`)})},t.exports=e.default})),c=n(((e,t)=>{var n;e.__esModule=!0;var a=r(),o=(n=i())&&n.__esModule?n:{default:n};e.default=function(e){e.registerHelper(`if`,function(e,t){if(arguments.length!=2)throw new o.default(`#if requires exactly one argument`);return a.isFunction(e)&&(e=e.call(this)),!t.hash.includeZero&&!e||a.isEmpty(e)?t.inverse(this):t.fn(this)}),e.registerHelper(`unless`,function(t,n){if(arguments.length!=2)throw new o.default(`#unless requires exactly one argument`);return e.helpers.if.call(this,t,{fn:n.inverse,inverse:n.fn,hash:n.hash})})},t.exports=e.default})),l=n(((e,t)=>{e.__esModule=!0,e.default=function(e){e.registerHelper(`log`,function(){for(var t=[void 0],n=arguments[arguments.length-1],r=0;r<arguments.length-1;r++)t.push(arguments[r]);var i=1;n.hash.level==null?n.data&&n.data.level!=null&&(i=n.data.level):i=n.hash.level,t[0]=i,e.log.apply(e,t)})},t.exports=e.default})),u=n(((e,t)=>{e.__esModule=!0,e.default=function(e){e.registerHelper(`lookup`,function(e,t,n){return e&&n.lookupProperty(e,t)})},t.exports=e.default})),d=n(((e,t)=>{var n;e.__esModule=!0;var a=r(),o=(n=i())&&n.__esModule?n:{default:n};e.default=function(e){e.registerHelper(`with`,function(e,t){if(arguments.length!=2)throw new o.default(`#with requires exactly one argument`);a.isFunction(e)&&(e=e.call(this));var n=t.fn;if(a.isEmpty(e))return t.inverse(this);var r=t.data;return t.data&&t.ids&&(r=a.createFrame(t.data),r.contextPath=a.appendContextPath(t.data.contextPath,t.ids[0])),n(e,{data:r,blockParams:a.blockParams([e],[r&&r.contextPath])})})},t.exports=e.default})),f=n((e=>{e.__esModule=!0,e.registerDefaultHelpers=function(e){n.default(e),r.default(e),i.default(e),f.default(e),p.default(e),m.default(e),h.default(e)},e.moveHelperToHooks=function(e,t,n){e.helpers[t]&&(e.hooks[t]=e.helpers[t],n||(e.helpers[t]=void 0))};function t(e){return e&&e.__esModule?e:{default:e}}var n=t(a()),r=t(o()),i=t(s()),f=t(c()),p=t(l()),m=t(u()),h=t(d())})),p=n(((e,t)=>{e.__esModule=!0;var n=r();e.default=function(e){e.registerDecorator(`inline`,function(e,t,r,i){var a=e;return t.partials||(t.partials={},a=function(i,a){var o=r.partials;r.partials=n.extend({},o,t.partials);var s=e(i,a);return r.partials=o,s}),t.partials[i.args[0]]=i.fn,a})},t.exports=e.default})),m=n((e=>{var t;e.__esModule=!0,e.registerDefaultDecorators=function(e){n.default(e)};var n=(t=p())&&t.__esModule?t:{default:t}})),h=n(((e,t)=>{e.__esModule=!0;var n=r(),i={methodMap:[`debug`,`info`,`warn`,`error`],level:`info`,lookupLevel:function(e){if(typeof e==`string`){var t=n.indexOf(i.methodMap,e.toLowerCase());e=t>=0?t:parseInt(e,10)}return e},log:function(e){if(e=i.lookupLevel(e),typeof console<`u`&&i.lookupLevel(i.level)<=e){var t=i.methodMap[e];console[t]||(t=`log`);var n=[...arguments].slice(1);console[t].apply(console,n)}}};e.default=i,t.exports=e.default})),g=n((e=>{var t;e.__esModule=!0,e.createProtoAccessControl=function(e){var t=Object.create(null);t.__proto__=!1,n.extend(t,e.allowedProtoProperties);var r=Object.create(null);return r.constructor=!1,r.__defineGetter__=!1,r.__defineSetter__=!1,r.__lookupGetter__=!1,r.__lookupSetter__=!1,n.extend(r,e.allowedProtoMethods),{properties:{whitelist:t,defaultValue:e.allowProtoPropertiesByDefault},methods:{whitelist:r,defaultValue:e.allowProtoMethodsByDefault}}},e.resultIsAllowed=function(e,t,n){return function(e,t){return e.whitelist[t]===void 0?e.defaultValue===void 0?(function(e){a[e]!==!0&&(a[e]=!0,i.default.log(`error`,`Handlebars: Access has been denied to resolve the property "`+e+`" because it is not an "own property" of its parent.
You can add a runtime option to disable the check or this warning:
See https://handlebarsjs.com/api-reference/runtime-options.html#options-to-control-prototype-access for details`))}(t),!1):e.defaultValue:e.whitelist[t]===!0}(typeof e==`function`?t.methods:t.properties,n)},e.isPrototypeConstructor=function(e,t,n){return t===`constructor`&&typeof n==`function`&&e===n.prototype},e.resetLoggedProperties=function(){Object.keys(a).forEach(function(e){delete a[e]})};var n=r(),i=(t=h())&&t.__esModule?t:{default:t},a=Object.create(null)})),_=n((e=>{e.__esModule=!0,e.HandlebarsEnvironment=d;function t(e){return e&&e.__esModule?e:{default:e}}var n=r(),a=t(i()),o=f(),s=m(),c=t(h()),l=g();e.VERSION=`4.7.10`,e.COMPILER_REVISION=8,e.LAST_COMPATIBLE_COMPILER_REVISION=7,e.REVISION_CHANGES={1:`<= 1.0.rc.2`,2:`== 1.0.0-rc.3`,3:`== 1.0.0-rc.4`,4:`== 1.x.x`,5:`== 2.0.0-alpha.x`,6:`>= 2.0.0-beta.1`,7:`>= 4.0.0 <4.3.0`,8:`>= 4.3.0`};var u=`[object Object]`;function d(e,t,n){this.helpers=e||{},this.partials=t||{},this.decorators=n||{},o.registerDefaultHelpers(this),s.registerDefaultDecorators(this)}d.prototype={constructor:d,logger:c.default,log:c.default.log,registerHelper:function(e,t){if(n.toString.call(e)===u){if(t)throw new a.default(`Arg not supported with multiple helpers`);n.extend(this.helpers,e)}else this.helpers[e]=t},unregisterHelper:function(e){delete this.helpers[e]},registerPartial:function(e,t){if(n.toString.call(e)===u)n.extend(this.partials,e);else{if(t===void 0)throw new a.default(`Attempting to register a partial called "`+e+`" as undefined`);this.partials[e]=t}},unregisterPartial:function(e){delete this.partials[e]},registerDecorator:function(e,t){if(n.toString.call(e)===u){if(t)throw new a.default(`Arg not supported with multiple decorators`);n.extend(this.decorators,e)}else this.decorators[e]=t},unregisterDecorator:function(e){delete this.decorators[e]},resetLoggedPropertyAccesses:function(){l.resetLoggedProperties()}},e.log=c.default.log,e.createFrame=n.createFrame,e.logger=c.default})),v=n(((e,t)=>{e.__esModule=!0;function n(e){this.string=e}n.prototype.toString=n.prototype.toHTML=function(){return``+this.string},e.default=n,t.exports=e.default})),y=n((e=>{e.__esModule=!0,e.wrapHelper=function(e,t){return typeof e==`function`?function(){var n=arguments[arguments.length-1];return arguments[arguments.length-1]=t(n),e.apply(this,arguments)}:e}})),b=n((e=>{var t;e.__esModule=!0,e.checkRevision=function(e){var t=e&&e[0]||1,n=o.COMPILER_REVISION;if(!(t>=o.LAST_COMPATIBLE_COMPILER_REVISION&&t<=o.COMPILER_REVISION)){if(t<o.LAST_COMPATIBLE_COMPILER_REVISION){var r=o.REVISION_CHANGES[n],i=o.REVISION_CHANGES[t];throw new a.default(`Template was precompiled with an older version of Handlebars than the current runtime. Please update your precompiler to a newer version (`+r+`) or downgrade your runtime to an older version (`+i+`).`)}throw new a.default(`Template was precompiled with a newer version of Handlebars than the current runtime. Please update your runtime to a newer version (`+e[1]+`).`)}},e.template=function(e,t){if(!t)throw new a.default(`No environment passed to template`);if(!e||!e.main)throw new a.default(`Unknown template object: `+typeof e);e.main.decorator=e.main_d,t.VM.checkRevision(e.compiler);var r=e.compiler&&e.compiler[0]===7,i={strict:function(e,t,n){if(!e||!(t in e))throw new a.default(`"`+t+`" not defined in `+e,{loc:n});return i.lookupProperty(e,t)},lookupProperty:function(e,t){var n=e[t];if(n==null||Object.prototype.hasOwnProperty.call(e,t)&&!l.isPrototypeConstructor(e,t,n)||l.resultIsAllowed(n,i.protoAccessControl,t))return n},lookup:function(e,t){for(var n=e.length,r=0;r<n;r++){var a=e[r]&&i.lookupProperty(e[r],t);if(a!=null)return a}},lambda:function(e,t){return typeof e==`function`?e.call(t):e},escapeExpression:n.escapeExpression,invokePartial:function(r,i,o){o.hash&&(i=n.extend({},i,o.hash),o.ids&&(o.ids[0]=!0)),r=t.VM.resolvePartial.call(this,r,i,o),o.hooks=this.hooks,o.protoAccessControl=this.protoAccessControl;var s=t.VM.invokePartial.call(this,r,i,o);if(s==null&&n.isFunction(r))throw new a.default(`The partial `+o.name+` returned no output: partials must return a string`);if(s==null&&t.compile){if(typeof r!=`string`)throw new a.default(`The partial `+o.name+` could not be compiled: partials must be strings or functions returning strings`);o.partials[o.name]=t.compile(r,e.compilerOptions,t),s=o.partials[o.name](i,o)}if(s!=null){if(o.indent){for(var c=s.split(`
`),l=0,u=c.length;l<u&&(c[l]||l+1!==u);l++)c[l]=o.indent+c[l];s=c.join(`
`)}return s}throw new a.default(`The partial `+o.name+` could not be compiled when running in runtime-only mode`)},fn:function(t){var n=e[t];return n.decorator=e[t+`_d`],n},programs:[],program:function(e,t,n,r,i){var a=this.programs[e],o=this.fn(e);return t||i||r||n?a=u(this,e,o,t,n,r,i):a||=this.programs[e]=u(this,e,o),a},data:function(e,t){for(;e&&t--;)e=e._parent;return e},mergeIfNeeded:function(e,t){var r=e||t;return e&&t&&e!==t&&(r=n.extend({},t,e)),r},nullContext:Object.seal({}),noop:t.VM.noop,compilerInfo:e.compiler};function c(t){var n=arguments.length<=1||arguments[1]===void 0?{}:arguments[1],r=n.data;c._setup(n),!n.partial&&e.useData&&(r=function(e,t){return t&&`root`in t||(t=t?o.createFrame(t):{},t.root=e),t}(t,r));var a=void 0,s=e.useBlockParams?[]:void 0;e.useDepths&&(a=n.depths?t==n.depths[0]?n.depths:[t].concat(n.depths):[t]);function l(t){return``+e.main(i,t,i.helpers,i.partials,r,s,a)}return l=m(e.main,l,i,n.depths||[],r,s),l(t,n)}return c.isTop=!0,c._setup=function(a){if(a.partial)i.protoAccessControl=a.protoAccessControl,i.helpers=a.helpers,i.partials=a.partials,i.decorators=a.decorators,i.hooks=a.hooks;else{var o={};h(o,t.helpers,i),h(o,a.helpers,i),i.helpers=o,e.usePartial&&(i.partials=i.mergeIfNeeded(a.partials,t.partials)),(e.usePartial||e.useDecorators)&&(i.decorators=n.extend({},t.decorators,a.decorators)),i.hooks={},i.protoAccessControl=l.createProtoAccessControl(a);var c=a.allowCallsToHelperMissing||r;s.moveHelperToHooks(i,`helperMissing`,c),s.moveHelperToHooks(i,`blockHelperMissing`,c)}},c._child=function(t,n,r,o){if(e.useBlockParams&&!r)throw new a.default(`must pass block params`);if(e.useDepths&&!o)throw new a.default(`must pass parent depths`);return u(i,t,e[t],n,0,r,o)},c},e.wrapProgram=u,e.resolvePartial=function(e,t,n){return e?typeof e!=`function`&&!n.name&&(n.name=e,e=p(n.partials,e)):e=n.name===`@partial-block`?p(n.data,`partial-block`):p(n.partials,n.name),e},e.invokePartial=function(e,t,r){var i=p(r.data,`partial-block`);r.partial=!0,r.ids&&(r.data.contextPath=r.ids[0]||r.data.contextPath);var s=void 0;if(r.fn&&r.fn!==d&&(function(){r.data=o.createFrame(r.data);var e=r.fn;s=r.data[`partial-block`]=function(t){var n=arguments.length<=1||arguments[1]===void 0?{}:arguments[1];return n.data=o.createFrame(n.data),n.data[`partial-block`]=i,e(t,n)},e.partials&&(r.partials=n.extend({},r.partials,e.partials))})(),e===void 0&&s&&(e=s),e===void 0)throw new a.default(`The partial `+r.name+` could not be found`);if(e instanceof Function)return e(t,r)},e.noop=d;var n=function(e){if(e&&e.__esModule)return e;var t={};if(e!=null)for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[n]=e[n]);return t.default=e,t}(r()),a=(t=i())&&t.__esModule?t:{default:t},o=_(),s=f(),c=y(),l=g();function u(e,t,n,r,i,a,o){function s(t){var i=arguments.length<=1||arguments[1]===void 0?{}:arguments[1],s=o;return o&&t!=o[0]&&(t!==e.nullContext||o[0]!==null)&&(s=[t].concat(o)),n(e,t,e.helpers,e.partials,i.data||r,a&&[i.blockParams].concat(a),s)}return s=m(n,s,e,o,r,a),s.program=t,s.depth=o?o.length:0,s.blockParams=i||0,s}function d(){return``}function p(e,t){if(e&&Object.prototype.hasOwnProperty.call(e,t))return e[t]}function m(e,t,r,i,a,o){if(e.decorator){var s={};t=e.decorator(t,s,r,i&&i[0],a,o,i),n.extend(t,s)}return t}function h(e,t,n){t&&Object.keys(t).forEach(function(r){e[r]=function(e,t){var n=t.lookupProperty;return c.wrapHelper(e,function(e){return e.lookupProperty=n,e})}(t[r],n)})}})),x=n(((e,t)=>{e.__esModule=!0,e.default=function(e){typeof globalThis!=`object`&&(Object.prototype.__defineGetter__(`__magic__`,function(){return this}),__magic__.globalThis=__magic__,delete Object.prototype.__magic__);var t=globalThis.Handlebars;e.noConflict=function(){return globalThis.Handlebars===e&&(globalThis.Handlebars=t),e}},t.exports=e.default})),S=n(((e,t)=>{e.__esModule=!0;function n(e){return e&&e.__esModule?e:{default:e}}function a(e){if(e&&e.__esModule)return e;var t={};if(e!=null)for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[n]=e[n]);return t.default=e,t}var o=a(_()),s=n(v()),c=n(i()),l=a(r()),u=a(b()),d=n(x());function f(){var e=new o.HandlebarsEnvironment;return l.extend(e,o),e.SafeString=s.default,e.Exception=c.default,e.Utils=l,e.escapeExpression=l.escapeExpression,e.VM=u,e.template=function(t){return u.template(t,e)},e}var p=f();p.create=f,d.default(p),p.default=p,e.default=p,t.exports=e.default})),C=n(((e,t)=>{e.__esModule=!0;var n={helpers:{helperExpression:function(e){return e.type===`SubExpression`||(e.type===`MustacheStatement`||e.type===`BlockStatement`)&&!!(e.params&&e.params.length||e.hash)},scopedId:function(e){return/^\.|this\b/.test(e.original)},simpleId:function(e){return e.parts.length===1&&!n.helpers.scopedId(e)&&!e.depth}}};e.default=n,t.exports=e.default})),ee=n(((e,t)=>{e.__esModule=!0,e.default=(function(){var e={trace:function(){},yy:{},symbols_:{error:2,root:3,program:4,EOF:5,program_repetition0:6,statement:7,mustache:8,block:9,rawBlock:10,partial:11,partialBlock:12,content:13,COMMENT:14,CONTENT:15,openRawBlock:16,rawBlock_repetition0:17,END_RAW_BLOCK:18,OPEN_RAW_BLOCK:19,helperName:20,openRawBlock_repetition0:21,openRawBlock_option0:22,CLOSE_RAW_BLOCK:23,openBlock:24,block_option0:25,closeBlock:26,openInverse:27,block_option1:28,OPEN_BLOCK:29,openBlock_repetition0:30,openBlock_option0:31,openBlock_option1:32,CLOSE:33,OPEN_INVERSE:34,openInverse_repetition0:35,openInverse_option0:36,openInverse_option1:37,openInverseChain:38,OPEN_INVERSE_CHAIN:39,openInverseChain_repetition0:40,openInverseChain_option0:41,openInverseChain_option1:42,inverseAndProgram:43,INVERSE:44,inverseChain:45,inverseChain_option0:46,OPEN_ENDBLOCK:47,OPEN:48,mustache_repetition0:49,mustache_option0:50,OPEN_UNESCAPED:51,mustache_repetition1:52,mustache_option1:53,CLOSE_UNESCAPED:54,OPEN_PARTIAL:55,partialName:56,partial_repetition0:57,partial_option0:58,openPartialBlock:59,OPEN_PARTIAL_BLOCK:60,openPartialBlock_repetition0:61,openPartialBlock_option0:62,param:63,sexpr:64,OPEN_SEXPR:65,sexpr_repetition0:66,sexpr_option0:67,CLOSE_SEXPR:68,hash:69,hash_repetition_plus0:70,hashSegment:71,ID:72,EQUALS:73,blockParams:74,OPEN_BLOCK_PARAMS:75,blockParams_repetition_plus0:76,CLOSE_BLOCK_PARAMS:77,path:78,dataName:79,STRING:80,NUMBER:81,BOOLEAN:82,UNDEFINED:83,NULL:84,DATA:85,pathSegments:86,SEP:87,$accept:0,$end:1},terminals_:{2:`error`,5:`EOF`,14:`COMMENT`,15:`CONTENT`,18:`END_RAW_BLOCK`,19:`OPEN_RAW_BLOCK`,23:`CLOSE_RAW_BLOCK`,29:`OPEN_BLOCK`,33:`CLOSE`,34:`OPEN_INVERSE`,39:`OPEN_INVERSE_CHAIN`,44:`INVERSE`,47:`OPEN_ENDBLOCK`,48:`OPEN`,51:`OPEN_UNESCAPED`,54:`CLOSE_UNESCAPED`,55:`OPEN_PARTIAL`,60:`OPEN_PARTIAL_BLOCK`,65:`OPEN_SEXPR`,68:`CLOSE_SEXPR`,72:`ID`,73:`EQUALS`,75:`OPEN_BLOCK_PARAMS`,77:`CLOSE_BLOCK_PARAMS`,80:`STRING`,81:`NUMBER`,82:`BOOLEAN`,83:`UNDEFINED`,84:`NULL`,85:`DATA`,87:`SEP`},productions_:[0,[3,2],[4,1],[7,1],[7,1],[7,1],[7,1],[7,1],[7,1],[7,1],[13,1],[10,3],[16,5],[9,4],[9,4],[24,6],[27,6],[38,6],[43,2],[45,3],[45,1],[26,3],[8,5],[8,5],[11,5],[12,3],[59,5],[63,1],[63,1],[64,5],[69,1],[71,3],[74,3],[20,1],[20,1],[20,1],[20,1],[20,1],[20,1],[20,1],[56,1],[56,1],[79,2],[78,1],[86,3],[86,1],[6,0],[6,2],[17,0],[17,2],[21,0],[21,2],[22,0],[22,1],[25,0],[25,1],[28,0],[28,1],[30,0],[30,2],[31,0],[31,1],[32,0],[32,1],[35,0],[35,2],[36,0],[36,1],[37,0],[37,1],[40,0],[40,2],[41,0],[41,1],[42,0],[42,1],[46,0],[46,1],[49,0],[49,2],[50,0],[50,1],[52,0],[52,2],[53,0],[53,1],[57,0],[57,2],[58,0],[58,1],[61,0],[61,2],[62,0],[62,1],[66,0],[66,2],[67,0],[67,1],[70,1],[70,2],[76,1],[76,2]],performAction:function(e,t,n,r,i,a,o){var s=a.length-1;switch(i){case 1:return a[s-1];case 2:this.$=r.prepareProgram(a[s]);break;case 3:case 4:case 5:case 6:case 7:case 8:this.$=a[s];break;case 9:this.$={type:`CommentStatement`,value:r.stripComment(a[s]),strip:r.stripFlags(a[s],a[s]),loc:r.locInfo(this._$)};break;case 10:this.$={type:`ContentStatement`,original:a[s],value:a[s],loc:r.locInfo(this._$)};break;case 11:this.$=r.prepareRawBlock(a[s-2],a[s-1],a[s],this._$);break;case 12:this.$={path:a[s-3],params:a[s-2],hash:a[s-1]};break;case 13:this.$=r.prepareBlock(a[s-3],a[s-2],a[s-1],a[s],!1,this._$);break;case 14:this.$=r.prepareBlock(a[s-3],a[s-2],a[s-1],a[s],!0,this._$);break;case 15:this.$={open:a[s-5],path:a[s-4],params:a[s-3],hash:a[s-2],blockParams:a[s-1],strip:r.stripFlags(a[s-5],a[s])};break;case 16:case 17:this.$={path:a[s-4],params:a[s-3],hash:a[s-2],blockParams:a[s-1],strip:r.stripFlags(a[s-5],a[s])};break;case 18:this.$={strip:r.stripFlags(a[s-1],a[s-1]),program:a[s]};break;case 19:var c=r.prepareBlock(a[s-2],a[s-1],a[s],a[s],!1,this._$),l=r.prepareProgram([c],a[s-1].loc);l.chained=!0,this.$={strip:a[s-2].strip,program:l,chain:!0};break;case 20:this.$=a[s];break;case 21:this.$={path:a[s-1],strip:r.stripFlags(a[s-2],a[s])};break;case 22:case 23:this.$=r.prepareMustache(a[s-3],a[s-2],a[s-1],a[s-4],r.stripFlags(a[s-4],a[s]),this._$);break;case 24:this.$={type:`PartialStatement`,name:a[s-3],params:a[s-2],hash:a[s-1],indent:``,strip:r.stripFlags(a[s-4],a[s]),loc:r.locInfo(this._$)};break;case 25:this.$=r.preparePartialBlock(a[s-2],a[s-1],a[s],this._$);break;case 26:this.$={path:a[s-3],params:a[s-2],hash:a[s-1],strip:r.stripFlags(a[s-4],a[s])};break;case 27:case 28:this.$=a[s];break;case 29:this.$={type:`SubExpression`,path:a[s-3],params:a[s-2],hash:a[s-1],loc:r.locInfo(this._$)};break;case 30:this.$={type:`Hash`,pairs:a[s],loc:r.locInfo(this._$)};break;case 31:this.$={type:`HashPair`,key:r.id(a[s-2]),value:a[s],loc:r.locInfo(this._$)};break;case 32:this.$=r.id(a[s-1]);break;case 33:case 34:this.$=a[s];break;case 35:this.$={type:`StringLiteral`,value:a[s],original:a[s],loc:r.locInfo(this._$)};break;case 36:this.$={type:`NumberLiteral`,value:Number(a[s]),original:Number(a[s]),loc:r.locInfo(this._$)};break;case 37:this.$={type:`BooleanLiteral`,value:a[s]===`true`,original:a[s]===`true`,loc:r.locInfo(this._$)};break;case 38:this.$={type:`UndefinedLiteral`,original:void 0,value:void 0,loc:r.locInfo(this._$)};break;case 39:this.$={type:`NullLiteral`,original:null,value:null,loc:r.locInfo(this._$)};break;case 40:case 41:this.$=a[s];break;case 42:this.$=r.preparePath(!0,a[s],this._$);break;case 43:this.$=r.preparePath(!1,a[s],this._$);break;case 44:a[s-2].push({part:r.id(a[s]),original:a[s],separator:a[s-1]}),this.$=a[s-2];break;case 45:this.$=[{part:r.id(a[s]),original:a[s]}];break;case 46:this.$=[];break;case 47:a[s-1].push(a[s]);break;case 48:this.$=[];break;case 49:a[s-1].push(a[s]);break;case 50:this.$=[];break;case 51:a[s-1].push(a[s]);break;case 58:this.$=[];break;case 59:a[s-1].push(a[s]);break;case 64:this.$=[];break;case 65:a[s-1].push(a[s]);break;case 70:this.$=[];break;case 71:a[s-1].push(a[s]);break;case 78:this.$=[];break;case 79:a[s-1].push(a[s]);break;case 82:this.$=[];break;case 83:a[s-1].push(a[s]);break;case 86:this.$=[];break;case 87:a[s-1].push(a[s]);break;case 90:this.$=[];break;case 91:a[s-1].push(a[s]);break;case 94:this.$=[];break;case 95:a[s-1].push(a[s]);break;case 98:this.$=[a[s]];break;case 99:a[s-1].push(a[s]);break;case 100:this.$=[a[s]];break;case 101:a[s-1].push(a[s])}},table:[{3:1,4:2,5:[2,46],6:3,14:[2,46],15:[2,46],19:[2,46],29:[2,46],34:[2,46],48:[2,46],51:[2,46],55:[2,46],60:[2,46]},{1:[3]},{5:[1,4]},{5:[2,2],7:5,8:6,9:7,10:8,11:9,12:10,13:11,14:[1,12],15:[1,20],16:17,19:[1,23],24:15,27:16,29:[1,21],34:[1,22],39:[2,2],44:[2,2],47:[2,2],48:[1,13],51:[1,14],55:[1,18],59:19,60:[1,24]},{1:[2,1]},{5:[2,47],14:[2,47],15:[2,47],19:[2,47],29:[2,47],34:[2,47],39:[2,47],44:[2,47],47:[2,47],48:[2,47],51:[2,47],55:[2,47],60:[2,47]},{5:[2,3],14:[2,3],15:[2,3],19:[2,3],29:[2,3],34:[2,3],39:[2,3],44:[2,3],47:[2,3],48:[2,3],51:[2,3],55:[2,3],60:[2,3]},{5:[2,4],14:[2,4],15:[2,4],19:[2,4],29:[2,4],34:[2,4],39:[2,4],44:[2,4],47:[2,4],48:[2,4],51:[2,4],55:[2,4],60:[2,4]},{5:[2,5],14:[2,5],15:[2,5],19:[2,5],29:[2,5],34:[2,5],39:[2,5],44:[2,5],47:[2,5],48:[2,5],51:[2,5],55:[2,5],60:[2,5]},{5:[2,6],14:[2,6],15:[2,6],19:[2,6],29:[2,6],34:[2,6],39:[2,6],44:[2,6],47:[2,6],48:[2,6],51:[2,6],55:[2,6],60:[2,6]},{5:[2,7],14:[2,7],15:[2,7],19:[2,7],29:[2,7],34:[2,7],39:[2,7],44:[2,7],47:[2,7],48:[2,7],51:[2,7],55:[2,7],60:[2,7]},{5:[2,8],14:[2,8],15:[2,8],19:[2,8],29:[2,8],34:[2,8],39:[2,8],44:[2,8],47:[2,8],48:[2,8],51:[2,8],55:[2,8],60:[2,8]},{5:[2,9],14:[2,9],15:[2,9],19:[2,9],29:[2,9],34:[2,9],39:[2,9],44:[2,9],47:[2,9],48:[2,9],51:[2,9],55:[2,9],60:[2,9]},{20:25,72:[1,35],78:26,79:27,80:[1,28],81:[1,29],82:[1,30],83:[1,31],84:[1,32],85:[1,34],86:33},{20:36,72:[1,35],78:26,79:27,80:[1,28],81:[1,29],82:[1,30],83:[1,31],84:[1,32],85:[1,34],86:33},{4:37,6:3,14:[2,46],15:[2,46],19:[2,46],29:[2,46],34:[2,46],39:[2,46],44:[2,46],47:[2,46],48:[2,46],51:[2,46],55:[2,46],60:[2,46]},{4:38,6:3,14:[2,46],15:[2,46],19:[2,46],29:[2,46],34:[2,46],44:[2,46],47:[2,46],48:[2,46],51:[2,46],55:[2,46],60:[2,46]},{15:[2,48],17:39,18:[2,48]},{20:41,56:40,64:42,65:[1,43],72:[1,35],78:26,79:27,80:[1,28],81:[1,29],82:[1,30],83:[1,31],84:[1,32],85:[1,34],86:33},{4:44,6:3,14:[2,46],15:[2,46],19:[2,46],29:[2,46],34:[2,46],47:[2,46],48:[2,46],51:[2,46],55:[2,46],60:[2,46]},{5:[2,10],14:[2,10],15:[2,10],18:[2,10],19:[2,10],29:[2,10],34:[2,10],39:[2,10],44:[2,10],47:[2,10],48:[2,10],51:[2,10],55:[2,10],60:[2,10]},{20:45,72:[1,35],78:26,79:27,80:[1,28],81:[1,29],82:[1,30],83:[1,31],84:[1,32],85:[1,34],86:33},{20:46,72:[1,35],78:26,79:27,80:[1,28],81:[1,29],82:[1,30],83:[1,31],84:[1,32],85:[1,34],86:33},{20:47,72:[1,35],78:26,79:27,80:[1,28],81:[1,29],82:[1,30],83:[1,31],84:[1,32],85:[1,34],86:33},{20:41,56:48,64:42,65:[1,43],72:[1,35],78:26,79:27,80:[1,28],81:[1,29],82:[1,30],83:[1,31],84:[1,32],85:[1,34],86:33},{33:[2,78],49:49,65:[2,78],72:[2,78],80:[2,78],81:[2,78],82:[2,78],83:[2,78],84:[2,78],85:[2,78]},{23:[2,33],33:[2,33],54:[2,33],65:[2,33],68:[2,33],72:[2,33],75:[2,33],80:[2,33],81:[2,33],82:[2,33],83:[2,33],84:[2,33],85:[2,33]},{23:[2,34],33:[2,34],54:[2,34],65:[2,34],68:[2,34],72:[2,34],75:[2,34],80:[2,34],81:[2,34],82:[2,34],83:[2,34],84:[2,34],85:[2,34]},{23:[2,35],33:[2,35],54:[2,35],65:[2,35],68:[2,35],72:[2,35],75:[2,35],80:[2,35],81:[2,35],82:[2,35],83:[2,35],84:[2,35],85:[2,35]},{23:[2,36],33:[2,36],54:[2,36],65:[2,36],68:[2,36],72:[2,36],75:[2,36],80:[2,36],81:[2,36],82:[2,36],83:[2,36],84:[2,36],85:[2,36]},{23:[2,37],33:[2,37],54:[2,37],65:[2,37],68:[2,37],72:[2,37],75:[2,37],80:[2,37],81:[2,37],82:[2,37],83:[2,37],84:[2,37],85:[2,37]},{23:[2,38],33:[2,38],54:[2,38],65:[2,38],68:[2,38],72:[2,38],75:[2,38],80:[2,38],81:[2,38],82:[2,38],83:[2,38],84:[2,38],85:[2,38]},{23:[2,39],33:[2,39],54:[2,39],65:[2,39],68:[2,39],72:[2,39],75:[2,39],80:[2,39],81:[2,39],82:[2,39],83:[2,39],84:[2,39],85:[2,39]},{23:[2,43],33:[2,43],54:[2,43],65:[2,43],68:[2,43],72:[2,43],75:[2,43],80:[2,43],81:[2,43],82:[2,43],83:[2,43],84:[2,43],85:[2,43],87:[1,50]},{72:[1,35],86:51},{23:[2,45],33:[2,45],54:[2,45],65:[2,45],68:[2,45],72:[2,45],75:[2,45],80:[2,45],81:[2,45],82:[2,45],83:[2,45],84:[2,45],85:[2,45],87:[2,45]},{52:52,54:[2,82],65:[2,82],72:[2,82],80:[2,82],81:[2,82],82:[2,82],83:[2,82],84:[2,82],85:[2,82]},{25:53,38:55,39:[1,57],43:56,44:[1,58],45:54,47:[2,54]},{28:59,43:60,44:[1,58],47:[2,56]},{13:62,15:[1,20],18:[1,61]},{33:[2,86],57:63,65:[2,86],72:[2,86],80:[2,86],81:[2,86],82:[2,86],83:[2,86],84:[2,86],85:[2,86]},{33:[2,40],65:[2,40],72:[2,40],80:[2,40],81:[2,40],82:[2,40],83:[2,40],84:[2,40],85:[2,40]},{33:[2,41],65:[2,41],72:[2,41],80:[2,41],81:[2,41],82:[2,41],83:[2,41],84:[2,41],85:[2,41]},{20:64,72:[1,35],78:26,79:27,80:[1,28],81:[1,29],82:[1,30],83:[1,31],84:[1,32],85:[1,34],86:33},{26:65,47:[1,66]},{30:67,33:[2,58],65:[2,58],72:[2,58],75:[2,58],80:[2,58],81:[2,58],82:[2,58],83:[2,58],84:[2,58],85:[2,58]},{33:[2,64],35:68,65:[2,64],72:[2,64],75:[2,64],80:[2,64],81:[2,64],82:[2,64],83:[2,64],84:[2,64],85:[2,64]},{21:69,23:[2,50],65:[2,50],72:[2,50],80:[2,50],81:[2,50],82:[2,50],83:[2,50],84:[2,50],85:[2,50]},{33:[2,90],61:70,65:[2,90],72:[2,90],80:[2,90],81:[2,90],82:[2,90],83:[2,90],84:[2,90],85:[2,90]},{20:74,33:[2,80],50:71,63:72,64:75,65:[1,43],69:73,70:76,71:77,72:[1,78],78:26,79:27,80:[1,28],81:[1,29],82:[1,30],83:[1,31],84:[1,32],85:[1,34],86:33},{72:[1,79]},{23:[2,42],33:[2,42],54:[2,42],65:[2,42],68:[2,42],72:[2,42],75:[2,42],80:[2,42],81:[2,42],82:[2,42],83:[2,42],84:[2,42],85:[2,42],87:[1,50]},{20:74,53:80,54:[2,84],63:81,64:75,65:[1,43],69:82,70:76,71:77,72:[1,78],78:26,79:27,80:[1,28],81:[1,29],82:[1,30],83:[1,31],84:[1,32],85:[1,34],86:33},{26:83,47:[1,66]},{47:[2,55]},{4:84,6:3,14:[2,46],15:[2,46],19:[2,46],29:[2,46],34:[2,46],39:[2,46],44:[2,46],47:[2,46],48:[2,46],51:[2,46],55:[2,46],60:[2,46]},{47:[2,20]},{20:85,72:[1,35],78:26,79:27,80:[1,28],81:[1,29],82:[1,30],83:[1,31],84:[1,32],85:[1,34],86:33},{4:86,6:3,14:[2,46],15:[2,46],19:[2,46],29:[2,46],34:[2,46],47:[2,46],48:[2,46],51:[2,46],55:[2,46],60:[2,46]},{26:87,47:[1,66]},{47:[2,57]},{5:[2,11],14:[2,11],15:[2,11],19:[2,11],29:[2,11],34:[2,11],39:[2,11],44:[2,11],47:[2,11],48:[2,11],51:[2,11],55:[2,11],60:[2,11]},{15:[2,49],18:[2,49]},{20:74,33:[2,88],58:88,63:89,64:75,65:[1,43],69:90,70:76,71:77,72:[1,78],78:26,79:27,80:[1,28],81:[1,29],82:[1,30],83:[1,31],84:[1,32],85:[1,34],86:33},{65:[2,94],66:91,68:[2,94],72:[2,94],80:[2,94],81:[2,94],82:[2,94],83:[2,94],84:[2,94],85:[2,94]},{5:[2,25],14:[2,25],15:[2,25],19:[2,25],29:[2,25],34:[2,25],39:[2,25],44:[2,25],47:[2,25],48:[2,25],51:[2,25],55:[2,25],60:[2,25]},{20:92,72:[1,35],78:26,79:27,80:[1,28],81:[1,29],82:[1,30],83:[1,31],84:[1,32],85:[1,34],86:33},{20:74,31:93,33:[2,60],63:94,64:75,65:[1,43],69:95,70:76,71:77,72:[1,78],75:[2,60],78:26,79:27,80:[1,28],81:[1,29],82:[1,30],83:[1,31],84:[1,32],85:[1,34],86:33},{20:74,33:[2,66],36:96,63:97,64:75,65:[1,43],69:98,70:76,71:77,72:[1,78],75:[2,66],78:26,79:27,80:[1,28],81:[1,29],82:[1,30],83:[1,31],84:[1,32],85:[1,34],86:33},{20:74,22:99,23:[2,52],63:100,64:75,65:[1,43],69:101,70:76,71:77,72:[1,78],78:26,79:27,80:[1,28],81:[1,29],82:[1,30],83:[1,31],84:[1,32],85:[1,34],86:33},{20:74,33:[2,92],62:102,63:103,64:75,65:[1,43],69:104,70:76,71:77,72:[1,78],78:26,79:27,80:[1,28],81:[1,29],82:[1,30],83:[1,31],84:[1,32],85:[1,34],86:33},{33:[1,105]},{33:[2,79],65:[2,79],72:[2,79],80:[2,79],81:[2,79],82:[2,79],83:[2,79],84:[2,79],85:[2,79]},{33:[2,81]},{23:[2,27],33:[2,27],54:[2,27],65:[2,27],68:[2,27],72:[2,27],75:[2,27],80:[2,27],81:[2,27],82:[2,27],83:[2,27],84:[2,27],85:[2,27]},{23:[2,28],33:[2,28],54:[2,28],65:[2,28],68:[2,28],72:[2,28],75:[2,28],80:[2,28],81:[2,28],82:[2,28],83:[2,28],84:[2,28],85:[2,28]},{23:[2,30],33:[2,30],54:[2,30],68:[2,30],71:106,72:[1,107],75:[2,30]},{23:[2,98],33:[2,98],54:[2,98],68:[2,98],72:[2,98],75:[2,98]},{23:[2,45],33:[2,45],54:[2,45],65:[2,45],68:[2,45],72:[2,45],73:[1,108],75:[2,45],80:[2,45],81:[2,45],82:[2,45],83:[2,45],84:[2,45],85:[2,45],87:[2,45]},{23:[2,44],33:[2,44],54:[2,44],65:[2,44],68:[2,44],72:[2,44],75:[2,44],80:[2,44],81:[2,44],82:[2,44],83:[2,44],84:[2,44],85:[2,44],87:[2,44]},{54:[1,109]},{54:[2,83],65:[2,83],72:[2,83],80:[2,83],81:[2,83],82:[2,83],83:[2,83],84:[2,83],85:[2,83]},{54:[2,85]},{5:[2,13],14:[2,13],15:[2,13],19:[2,13],29:[2,13],34:[2,13],39:[2,13],44:[2,13],47:[2,13],48:[2,13],51:[2,13],55:[2,13],60:[2,13]},{38:55,39:[1,57],43:56,44:[1,58],45:111,46:110,47:[2,76]},{33:[2,70],40:112,65:[2,70],72:[2,70],75:[2,70],80:[2,70],81:[2,70],82:[2,70],83:[2,70],84:[2,70],85:[2,70]},{47:[2,18]},{5:[2,14],14:[2,14],15:[2,14],19:[2,14],29:[2,14],34:[2,14],39:[2,14],44:[2,14],47:[2,14],48:[2,14],51:[2,14],55:[2,14],60:[2,14]},{33:[1,113]},{33:[2,87],65:[2,87],72:[2,87],80:[2,87],81:[2,87],82:[2,87],83:[2,87],84:[2,87],85:[2,87]},{33:[2,89]},{20:74,63:115,64:75,65:[1,43],67:114,68:[2,96],69:116,70:76,71:77,72:[1,78],78:26,79:27,80:[1,28],81:[1,29],82:[1,30],83:[1,31],84:[1,32],85:[1,34],86:33},{33:[1,117]},{32:118,33:[2,62],74:119,75:[1,120]},{33:[2,59],65:[2,59],72:[2,59],75:[2,59],80:[2,59],81:[2,59],82:[2,59],83:[2,59],84:[2,59],85:[2,59]},{33:[2,61],75:[2,61]},{33:[2,68],37:121,74:122,75:[1,120]},{33:[2,65],65:[2,65],72:[2,65],75:[2,65],80:[2,65],81:[2,65],82:[2,65],83:[2,65],84:[2,65],85:[2,65]},{33:[2,67],75:[2,67]},{23:[1,123]},{23:[2,51],65:[2,51],72:[2,51],80:[2,51],81:[2,51],82:[2,51],83:[2,51],84:[2,51],85:[2,51]},{23:[2,53]},{33:[1,124]},{33:[2,91],65:[2,91],72:[2,91],80:[2,91],81:[2,91],82:[2,91],83:[2,91],84:[2,91],85:[2,91]},{33:[2,93]},{5:[2,22],14:[2,22],15:[2,22],19:[2,22],29:[2,22],34:[2,22],39:[2,22],44:[2,22],47:[2,22],48:[2,22],51:[2,22],55:[2,22],60:[2,22]},{23:[2,99],33:[2,99],54:[2,99],68:[2,99],72:[2,99],75:[2,99]},{73:[1,108]},{20:74,63:125,64:75,65:[1,43],72:[1,35],78:26,79:27,80:[1,28],81:[1,29],82:[1,30],83:[1,31],84:[1,32],85:[1,34],86:33},{5:[2,23],14:[2,23],15:[2,23],19:[2,23],29:[2,23],34:[2,23],39:[2,23],44:[2,23],47:[2,23],48:[2,23],51:[2,23],55:[2,23],60:[2,23]},{47:[2,19]},{47:[2,77]},{20:74,33:[2,72],41:126,63:127,64:75,65:[1,43],69:128,70:76,71:77,72:[1,78],75:[2,72],78:26,79:27,80:[1,28],81:[1,29],82:[1,30],83:[1,31],84:[1,32],85:[1,34],86:33},{5:[2,24],14:[2,24],15:[2,24],19:[2,24],29:[2,24],34:[2,24],39:[2,24],44:[2,24],47:[2,24],48:[2,24],51:[2,24],55:[2,24],60:[2,24]},{68:[1,129]},{65:[2,95],68:[2,95],72:[2,95],80:[2,95],81:[2,95],82:[2,95],83:[2,95],84:[2,95],85:[2,95]},{68:[2,97]},{5:[2,21],14:[2,21],15:[2,21],19:[2,21],29:[2,21],34:[2,21],39:[2,21],44:[2,21],47:[2,21],48:[2,21],51:[2,21],55:[2,21],60:[2,21]},{33:[1,130]},{33:[2,63]},{72:[1,132],76:131},{33:[1,133]},{33:[2,69]},{15:[2,12],18:[2,12]},{14:[2,26],15:[2,26],19:[2,26],29:[2,26],34:[2,26],47:[2,26],48:[2,26],51:[2,26],55:[2,26],60:[2,26]},{23:[2,31],33:[2,31],54:[2,31],68:[2,31],72:[2,31],75:[2,31]},{33:[2,74],42:134,74:135,75:[1,120]},{33:[2,71],65:[2,71],72:[2,71],75:[2,71],80:[2,71],81:[2,71],82:[2,71],83:[2,71],84:[2,71],85:[2,71]},{33:[2,73],75:[2,73]},{23:[2,29],33:[2,29],54:[2,29],65:[2,29],68:[2,29],72:[2,29],75:[2,29],80:[2,29],81:[2,29],82:[2,29],83:[2,29],84:[2,29],85:[2,29]},{14:[2,15],15:[2,15],19:[2,15],29:[2,15],34:[2,15],39:[2,15],44:[2,15],47:[2,15],48:[2,15],51:[2,15],55:[2,15],60:[2,15]},{72:[1,137],77:[1,136]},{72:[2,100],77:[2,100]},{14:[2,16],15:[2,16],19:[2,16],29:[2,16],34:[2,16],44:[2,16],47:[2,16],48:[2,16],51:[2,16],55:[2,16],60:[2,16]},{33:[1,138]},{33:[2,75]},{33:[2,32]},{72:[2,101],77:[2,101]},{14:[2,17],15:[2,17],19:[2,17],29:[2,17],34:[2,17],39:[2,17],44:[2,17],47:[2,17],48:[2,17],51:[2,17],55:[2,17],60:[2,17]}],defaultActions:{4:[2,1],54:[2,55],56:[2,20],60:[2,57],73:[2,81],82:[2,85],86:[2,18],90:[2,89],101:[2,53],104:[2,93],110:[2,19],111:[2,77],116:[2,97],119:[2,63],122:[2,69],135:[2,75],136:[2,32]},parseError:function(e,t){throw Error(e)},parse:function(e){var t=this,n=[0],r=[null],i=[],a=this.table,o=``,s=0,c=0,l=0;this.lexer.setInput(e),this.lexer.yy=this.yy,this.yy.lexer=this.lexer,this.yy.parser=this,this.lexer.yylloc===void 0&&(this.lexer.yylloc={});var u=this.lexer.yylloc;i.push(u);var d=this.lexer.options&&this.lexer.options.ranges;typeof this.yy.parseError==`function`&&(this.parseError=this.yy.parseError);function f(){var e=t.lexer.lex()||1;return typeof e!=`number`&&(e=t.symbols_[e]||e),e}for(var p,m,h,g,_,v={},y,b,x,S;;){if(h=n[n.length-1],this.defaultActions[h]?g=this.defaultActions[h]:(p??=f(),g=a[h]&&a[h][p]),g===void 0||!g.length||!g[0]){var C=``;if(!l){for(y in S=[],a[h])this.terminals_[y]&&y>2&&S.push(`'`+this.terminals_[y]+`'`);C=this.lexer.showPosition?`Parse error on line `+(s+1)+`:
`+this.lexer.showPosition()+`
Expecting `+S.join(`, `)+`, got '`+(this.terminals_[p]||p)+`'`:`Parse error on line `+(s+1)+`: Unexpected `+(p==1?`end of input`:`'`+(this.terminals_[p]||p)+`'`),this.parseError(C,{text:this.lexer.match,token:this.terminals_[p]||p,line:this.lexer.yylineno,loc:u,expected:S})}}if(g[0]instanceof Array&&g.length>1)throw Error(`Parse Error: multiple actions possible at state: `+h+`, token: `+p);switch(g[0]){case 1:n.push(p),r.push(this.lexer.yytext),i.push(this.lexer.yylloc),n.push(g[1]),p=null,m?(p=m,m=null):(c=this.lexer.yyleng,o=this.lexer.yytext,s=this.lexer.yylineno,u=this.lexer.yylloc,l>0&&l--);break;case 2:if(b=this.productions_[g[1]][1],v.$=r[r.length-b],v._$={first_line:i[i.length-(b||1)].first_line,last_line:i[i.length-1].last_line,first_column:i[i.length-(b||1)].first_column,last_column:i[i.length-1].last_column},d&&(v._$.range=[i[i.length-(b||1)].range[0],i[i.length-1].range[1]]),(_=this.performAction.call(v,o,c,s,this.yy,g[1],r,i))!==void 0)return _;b&&(n=n.slice(0,-1*b*2),r=r.slice(0,-1*b),i=i.slice(0,-1*b)),n.push(this.productions_[g[1]][0]),r.push(v.$),i.push(v._$),x=a[n[n.length-2]][n[n.length-1]],n.push(x);break;case 3:return!0}}return!0}};e.lexer=(function(){var e={EOF:1,parseError:function(e,t){if(this.yy.parser)this.yy.parser.parseError(e,t);else throw Error(e)},setInput:function(e){return this._input=e,this._more=this._less=this.done=!1,this.yylineno=this.yyleng=0,this.yytext=this.matched=this.match=``,this.conditionStack=[`INITIAL`],this.yylloc={first_line:1,first_column:0,last_line:1,last_column:0},this.options.ranges&&(this.yylloc.range=[0,0]),this.offset=0,this},input:function(){var e=this._input[0];return this.yytext+=e,this.yyleng++,this.offset++,this.match+=e,this.matched+=e,e.match(/(?:\r\n?|\n).*/g)?(this.yylineno++,this.yylloc.last_line++):this.yylloc.last_column++,this.options.ranges&&this.yylloc.range[1]++,this._input=this._input.slice(1),e},unput:function(e){var t=e.length,n=e.split(/(?:\r\n?|\n)/g);this._input=e+this._input,this.yytext=this.yytext.substr(0,this.yytext.length-t-1),this.offset-=t;var r=this.match.split(/(?:\r\n?|\n)/g);this.match=this.match.substr(0,this.match.length-1),this.matched=this.matched.substr(0,this.matched.length-1),n.length-1&&(this.yylineno-=n.length-1);var i=this.yylloc.range;return this.yylloc={first_line:this.yylloc.first_line,last_line:this.yylineno+1,first_column:this.yylloc.first_column,last_column:n?(n.length===r.length?this.yylloc.first_column:0)+r[r.length-n.length].length-n[0].length:this.yylloc.first_column-t},this.options.ranges&&(this.yylloc.range=[i[0],i[0]+this.yyleng-t]),this},more:function(){return this._more=!0,this},less:function(e){this.unput(this.match.slice(e))},pastInput:function(){var e=this.matched.substr(0,this.matched.length-this.match.length);return(e.length>20?`...`:``)+e.substr(-20).replace(/\n/g,``)},upcomingInput:function(){var e=this.match;return e.length<20&&(e+=this._input.substr(0,20-e.length)),(e.substr(0,20)+(e.length>20?`...`:``)).replace(/\n/g,``)},showPosition:function(){var e=this.pastInput(),t=Array(e.length+1).join(`-`);return e+this.upcomingInput()+`
`+t+`^`},next:function(){if(this.done)return this.EOF;this._input||(this.done=!0);var e,t,n,r,i;this._more||(this.yytext=``,this.match=``);for(var a=this._currentRules(),o=0;o<a.length&&!((n=this._input.match(this.rules[a[o]]))&&(!t||n[0].length>t[0].length)&&(t=n,r=o,!this.options.flex));o++);return t?((i=t[0].match(/(?:\r\n?|\n).*/g))&&(this.yylineno+=i.length),this.yylloc={first_line:this.yylloc.last_line,last_line:this.yylineno+1,first_column:this.yylloc.last_column,last_column:i?i[i.length-1].length-i[i.length-1].match(/\r?\n?/)[0].length:this.yylloc.last_column+t[0].length},this.yytext+=t[0],this.match+=t[0],this.matches=t,this.yyleng=this.yytext.length,this.options.ranges&&(this.yylloc.range=[this.offset,this.offset+=this.yyleng]),this._more=!1,this._input=this._input.slice(t[0].length),this.matched+=t[0],e=this.performAction.call(this,this.yy,this,a[r],this.conditionStack[this.conditionStack.length-1]),this.done&&this._input&&(this.done=!1),e||void 0):this._input===``?this.EOF:this.parseError(`Lexical error on line `+(this.yylineno+1)+`. Unrecognized text.
`+this.showPosition(),{text:``,token:null,line:this.yylineno})},lex:function(){var e=this.next();return e===void 0?this.lex():e},begin:function(e){this.conditionStack.push(e)},popState:function(){return this.conditionStack.pop()},_currentRules:function(){return this.conditions[this.conditionStack[this.conditionStack.length-1]].rules},topState:function(){return this.conditionStack[this.conditionStack.length-2]},pushState:function(e){this.begin(e)}};return e.options={},e.performAction=function(e,t,n,r){function i(e,n){return t.yytext=t.yytext.substring(e,t.yyleng-n+e)}switch(n){case 0:if(t.yytext.slice(-2)===`\\\\`?(i(0,1),this.begin(`mu`)):t.yytext.slice(-1)===`\\`?(i(0,1),this.begin(`emu`)):this.begin(`mu`),t.yytext)return 15;break;case 1:return 15;case 2:return this.popState(),15;case 3:return this.begin(`raw`),15;case 4:return this.popState(),this.conditionStack[this.conditionStack.length-1]===`raw`?15:(i(5,9),`END_RAW_BLOCK`);case 5:return 15;case 6:return this.popState(),14;case 7:return 65;case 8:return 68;case 9:return 19;case 10:return this.popState(),this.begin(`raw`),23;case 11:return 55;case 12:return 60;case 13:return 29;case 14:return 47;case 15:case 16:return this.popState(),44;case 17:return 34;case 18:return 39;case 19:return 51;case 20:return 48;case 21:this.unput(t.yytext),this.popState(),this.begin(`com`);break;case 22:return this.popState(),14;case 23:return 48;case 24:return 73;case 25:case 26:return 72;case 27:return 87;case 28:break;case 29:return this.popState(),54;case 30:return this.popState(),33;case 31:return t.yytext=i(1,2).replace(/\\"/g,`"`),80;case 32:return t.yytext=i(1,2).replace(/\\'/g,`'`),80;case 33:return 85;case 34:case 35:return 82;case 36:return 83;case 37:return 84;case 38:return 81;case 39:return 75;case 40:return 77;case 41:return 72;case 42:return t.yytext=t.yytext.replace(/\\([\\\]])/g,`$1`),72;case 43:return`INVALID`;case 44:return 5}},e.rules=[/^(?:[^\x00]*?(?=(\{\{)))/,/^(?:[^\x00]+)/,/^(?:[^\x00]{2,}?(?=(\{\{|\\\{\{|\\\\\{\{|$)))/,/^(?:\{\{\{\{(?=[^\/]))/,/^(?:\{\{\{\{\/[^\s!"#%-,\.\/;->@\[-\^`\{-~]+(?=[=}\s\/.])\}\}\}\})/,/^(?:[^\x00]+?(?=(\{\{\{\{)))/,/^(?:[\s\S]*?--(~)?\}\})/,/^(?:\()/,/^(?:\))/,/^(?:\{\{\{\{)/,/^(?:\}\}\}\})/,/^(?:\{\{(~)?>)/,/^(?:\{\{(~)?#>)/,/^(?:\{\{(~)?#\*?)/,/^(?:\{\{(~)?\/)/,/^(?:\{\{(~)?\^\s*(~)?\}\})/,/^(?:\{\{(~)?\s*else\s*(~)?\}\})/,/^(?:\{\{(~)?\^)/,/^(?:\{\{(~)?\s*else\b)/,/^(?:\{\{(~)?\{)/,/^(?:\{\{(~)?&)/,/^(?:\{\{(~)?!--)/,/^(?:\{\{(~)?![\s\S]*?\}\})/,/^(?:\{\{(~)?\*?)/,/^(?:=)/,/^(?:\.\.)/,/^(?:\.(?=([=~}\s\/.)|])))/,/^(?:[\/.])/,/^(?:\s+)/,/^(?:\}(~)?\}\})/,/^(?:(~)?\}\})/,/^(?:"(\\["]|[^"])*")/,/^(?:'(\\[']|[^'])*')/,/^(?:@)/,/^(?:true(?=([~}\s)])))/,/^(?:false(?=([~}\s)])))/,/^(?:undefined(?=([~}\s)])))/,/^(?:null(?=([~}\s)])))/,/^(?:-?[0-9]+(?:\.[0-9]+)?(?=([~}\s)])))/,/^(?:as\s+\|)/,/^(?:\|)/,/^(?:([^\s!"#%-,\.\/;->@\[-\^`\{-~]+(?=([=~}\s\/.)|]))))/,/^(?:\[(\\\]|[^\]])*\])/,/^(?:.)/,/^(?:$)/],e.conditions={mu:{rules:[7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44],inclusive:!1},emu:{rules:[2],inclusive:!1},com:{rules:[6],inclusive:!1},raw:{rules:[3,4,5],inclusive:!1},INITIAL:{rules:[0,1,44],inclusive:!0}},e})();function t(){this.yy={}}return t.prototype=e,e.Parser=t,new t})(),t.exports=e.default})),te=n((e=>{e.__esModule=!0,e.NODE_TYPES=[`Program`,`BlockStatement`,`DecoratorBlock`,`PartialStatement`,`PartialBlockStatement`,`Decorator`,`MustacheStatement`,`ContentStatement`,`CommentStatement`,`SubExpression`,`PathExpression`,`StringLiteral`,`NumberLiteral`,`BooleanLiteral`,`UndefinedLiteral`,`NullLiteral`,`Hash`,`HashPair`]})),ne=n(((e,t)=>{var n;e.__esModule=!0;var a=(n=i())&&n.__esModule?n:{default:n},o=r(),s=te();function c(){this.parents=[]}function l(e,t){return o.indexOf(s.NODE_TYPES,t)!==-1||!(t in c.prototype)&&typeof e[t]==`function`}c.prototype={constructor:c,mutating:!1,acceptKey:function(e,t){var n=this.accept(e[t]);if(this.mutating){if(n&&!l(this,n.type))throw new a.default(`Unexpected node type "`+n.type+`" found when accepting `+t+` on `+e.type);e[t]=n}},acceptRequired:function(e,t){if(this.acceptKey(e,t),!e[t])throw new a.default(e.type+` requires `+t)},acceptArray:function(e){for(var t=0,n=e.length;t<n;t++)this.acceptKey(e,t),e[t]||(e.splice(t,1),t--,n--)},accept:function(e){if(e){if(!l(this,e.type)||!this[e.type])throw new a.default(`Unknown type: `+e.type,e);this.current&&this.parents.unshift(this.current),this.current=e;var t=this[e.type](e);if(this.current=this.parents.shift(),!this.mutating||t)return t;if(t!==!1)return e}},Program:function(e){this.acceptArray(e.body)},MustacheStatement:u,Decorator:u,BlockStatement:d,DecoratorBlock:d,PartialStatement:f,PartialBlockStatement:function(e){f.call(this,e),this.acceptKey(e,`program`)},ContentStatement:function(){},CommentStatement:function(){},SubExpression:u,PathExpression:function(){},StringLiteral:function(){},NumberLiteral:function(){},BooleanLiteral:function(){},UndefinedLiteral:function(){},NullLiteral:function(){},Hash:function(e){this.acceptArray(e.pairs)},HashPair:function(e){this.acceptRequired(e,`value`)}};function u(e){this.acceptRequired(e,`path`),this.acceptArray(e.params),this.acceptKey(e,`hash`)}function d(e){u.call(this,e),this.acceptKey(e,`program`),this.acceptKey(e,`inverse`)}function f(e){this.acceptRequired(e,`name`),this.acceptArray(e.params),this.acceptKey(e,`hash`)}e.default=c,t.exports=e.default})),re=n(((e,t)=>{var n;e.__esModule=!0;function r(){var e=arguments.length<=0||arguments[0]===void 0?{}:arguments[0];this.options=e}r.prototype=new((n=ne())&&n.__esModule?n:{default:n}).default,r.prototype.Program=function(e){var t=!this.options.ignoreStandalone,n=!this.isRootSeen;this.isRootSeen=!0;for(var r=e.body,c=0,l=r.length;c<l;c++){var u=r[c],d=this.accept(u);if(d){var f=i(r,c,n),p=a(r,c,n),m=d.openStandalone&&f,h=d.closeStandalone&&p,g=d.inlineStandalone&&f&&p;d.close&&o(r,c,!0),d.open&&s(r,c,!0),t&&g&&(o(r,c),s(r,c)&&u.type===`PartialStatement`&&(u.indent=/(?:^|[^ \t])([ \t]+)$/.exec(r[c-1].original)[1])),t&&m&&(o((u.program||u.inverse).body),s(r,c)),t&&h&&(o(r,c),s((u.inverse||u.program).body))}}return e},r.prototype.BlockStatement=r.prototype.DecoratorBlock=r.prototype.PartialBlockStatement=function(e){this.accept(e.program),this.accept(e.inverse);var t=e.program||e.inverse,n=e.program&&e.inverse,r=n,c=n;if(n&&n.chained)for(r=n.body[0].program;c.chained;)c=c.body[c.body.length-1].program;var l={open:e.openStrip.open,close:e.closeStrip.close,openStandalone:a(t.body),closeStandalone:i((r||t).body)};if(e.openStrip.close&&o(t.body,null,!0),n){var u=e.inverseStrip;u.open&&s(t.body,null,!0),u.close&&o(r.body,null,!0),e.closeStrip.open&&s(c.body,null,!0),!this.options.ignoreStandalone&&i(t.body)&&a(r.body)&&(s(t.body),o(r.body))}else e.closeStrip.open&&s(t.body,null,!0);return l},r.prototype.Decorator=r.prototype.MustacheStatement=function(e){return e.strip},r.prototype.PartialStatement=r.prototype.CommentStatement=function(e){var t=e.strip||{};return{inlineStandalone:!0,open:t.open,close:t.close}};function i(e,t,n){t===void 0&&(t=e.length);var r=e[t-1],i=e[t-2];if(!r)return n;if(r.type===`ContentStatement`)return(i||!n?/(?:^|\S)[^\S\n]*\n\s*$/:/^\s*$|(?:^|\S)[^\S\n]*\n\s*$/).test(r.original)}function a(e,t,n){t===void 0&&(t=-1);var r=e[t+1],i=e[t+2];if(!r)return n;if(r.type===`ContentStatement`)return(i||!n?/^\s*?\r?\n/:/^\s*?(\r?\n|$)/).test(r.original)}function o(e,t,n){var r=e[t==null?0:t+1];if(!(!r||r.type!==`ContentStatement`||!n&&r.rightStripped)){var i=r.value;r.value=r.value.replace(n?/^\s+/:/^[ \t]*\r?\n?/,``),r.rightStripped=r.value!==i}}function s(e,t,n){var r=e[t==null?e.length-1:t-1];if(!(!r||r.type!==`ContentStatement`||!n&&r.leftStripped)){var i=r.value;return r.value=r.value.replace(n?/(^|\S)\s+$/:/(^|[^ \t])[ \t]+$/,`$1`),r.leftStripped=r.value!==i,r.leftStripped}}e.default=r,t.exports=e.default})),ie=n((e=>{var t;e.__esModule=!0,e.SourceLocation=function(e,t){this.source=e,this.start={line:t.first_line,column:t.first_column},this.end={line:t.last_line,column:t.last_column}},e.id=function(e){return/^\[.*\]$/.test(e)?e.substring(1,e.length-1):e},e.stripFlags=function(e,t){return{open:e.charAt(2)===`~`,close:t.charAt(t.length-3)===`~`}},e.stripComment=function(e){return e.replace(/^\{\{~?!-?-?/,``).replace(/-?-?~?\}\}$/,``)},e.preparePath=function(e,t,r){r=this.locInfo(r);for(var i=e?`@`:``,a=[],o=0,s=0,c=t.length;s<c;s++){var l=t[s].part,u=t[s].original!==l;if(i+=(t[s].separator||``)+l,!u&&(l===`..`||l===`.`||l===`this`)){if(a.length>0)throw new n.default(`Invalid path: `+i,{loc:r});l===`..`&&o++}else a.push(l)}return{type:`PathExpression`,data:e,depth:o,parts:a,original:i,loc:r}},e.prepareMustache=function(e,t,n,r,i,a){var o=r.charAt(3)||r.charAt(2),s=o!==`{`&&o!==`&`;return{type:/\*/.test(r)?`Decorator`:`MustacheStatement`,path:e,params:t,hash:n,escaped:s,strip:i,loc:this.locInfo(a)}},e.prepareRawBlock=function(e,t,n,i){r(e,n),i=this.locInfo(i);var a={type:`Program`,body:t,strip:{},loc:i};return{type:`BlockStatement`,path:e.path,params:e.params,hash:e.hash,program:a,openStrip:{},inverseStrip:{},closeStrip:{},loc:i}},e.prepareBlock=function(e,t,i,a,o,s){a&&a.path&&r(e,a);var c=/\*/.test(e.open);t.blockParams=e.blockParams;var l=void 0,u=void 0;if(i){if(c)throw new n.default(`Unexpected inverse block on decorator`,i);i.chain&&(i.program.body[0].closeStrip=a.strip),u=i.strip,l=i.program}return o&&(o=l,l=t,t=o),{type:c?`DecoratorBlock`:`BlockStatement`,path:e.path,params:e.params,hash:e.hash,program:t,inverse:l,openStrip:e.strip,inverseStrip:u,closeStrip:a&&a.strip,loc:this.locInfo(s)}},e.prepareProgram=function(e,t){if(!t&&e.length){var n=e[0].loc,r=e[e.length-1].loc;n&&r&&(t={source:n.source,start:{line:n.start.line,column:n.start.column},end:{line:r.end.line,column:r.end.column}})}return{type:`Program`,body:e,strip:{},loc:t}},e.preparePartialBlock=function(e,t,n,i){return r(e,n),{type:`PartialBlockStatement`,name:e.path,params:e.params,hash:e.hash,program:t,openStrip:e.strip,closeStrip:n&&n.strip,loc:this.locInfo(i)}};var n=(t=i())&&t.__esModule?t:{default:t};function r(e,t){if(t=t.path?t.path.original:t,e.path.original!==t){var r={loc:e.path.loc};throw new n.default(e.path.original+` doesn't match `+t,r)}}})),ae=n((e=>{e.__esModule=!0,e.parseWithoutProcessing=c,e.parse=function(e,t){var n=c(e,t);return new i.default(t).accept(n)};function t(e){return e&&e.__esModule?e:{default:e}}var n=t(ee()),i=t(re()),a=function(e){if(e&&e.__esModule)return e;var t={};if(e!=null)for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[n]=e[n]);return t.default=e,t}(ie()),o=r();e.parser=n.default;var s={};o.extend(s,a);function c(e,t){return e.type===`Program`?e:(n.default.yy=s,s.locInfo=function(e){return new s.SourceLocation(t&&t.srcName,e)},n.default.parse(e))}})),oe=n((e=>{e.__esModule=!0,e.Compiler=l,e.precompile=function(e,t,r){if(e==null||typeof e!=`string`&&e.type!==`Program`)throw new n.default(`You must pass a string or Handlebars AST to Handlebars.precompile. You passed `+e);t||={},`data`in t||(t.data=!0),t.compat&&(t.useDepths=!0);var i=r.parse(e,t),a=new r.Compiler().compile(i,t);return new r.JavaScriptCompiler().compile(a,t)},e.compile=function(e,t,r){if(t===void 0&&(t={}),e==null||typeof e!=`string`&&e.type!==`Program`)throw new n.default(`You must pass a string or Handlebars AST to Handlebars.compile. You passed `+e);t=a.extend({},t),`data`in t||(t.data=!0),t.compat&&(t.useDepths=!0);var i=void 0;function o(){var n=r.parse(e,t),i=new r.Compiler().compile(n,t),a=new r.JavaScriptCompiler().compile(i,t,void 0,!0);return r.template(a)}function s(e,t){return(i||=o()).call(this,e,t)}return s._setup=function(e){return(i||=o())._setup(e)},s._child=function(e,t,n,r){return(i||=o())._child(e,t,n,r)},s};function t(e){return e&&e.__esModule?e:{default:e}}var n=t(i()),a=r(),o=t(C()),s=te(),c=[].slice;function l(){}l.prototype={compiler:l,equals:function(e){var t=this.opcodes.length;if(e.opcodes.length!==t)return!1;for(var n=0;n<t;n++){var r=this.opcodes[n],i=e.opcodes[n];if(r.opcode!==i.opcode||!h(r.args,i.args))return!1}t=this.children.length;for(var n=0;n<t;n++)if(!this.children[n].equals(e.children[n]))return!1;return!0},guid:0,compile:function(e,t){return this.sourceNode=[],this.opcodes=[],this.children=[],this.options=t,this.stringParams=t.stringParams,this.trackIds=t.trackIds,t.blockParams=t.blockParams||[],t.knownHelpers=a.extend(Object.create(null),{helperMissing:!0,blockHelperMissing:!0,each:!0,if:!0,unless:!0,with:!0,log:!0,lookup:!0},t.knownHelpers),this.accept(e)},compileProgram:function(e){var t=new this.compiler().compile(e,this.options),n=this.guid++;return this.usePartial=this.usePartial||t.usePartial,this.children[n]=t,this.useDepths=this.useDepths||t.useDepths,n},accept:function(e){if(a.indexOf(s.NODE_TYPES,e.type)===-1||!this[e.type])throw new n.default(`Unknown type: `+e.type,e);this.sourceNode.unshift(e);var t=this[e.type](e);return this.sourceNode.shift(),t},Program:function(e){(function(e){e.blockParams!=null&&p(e,e.blockParams,`blockParams`)})(e),this.options.blockParams.unshift(e.blockParams);for(var t=e.body,n=t.length,r=0;r<n;r++)this.accept(t[r]);return this.options.blockParams.shift(),this.isSimple=n===1,this.blockParams=e.blockParams?e.blockParams.length:0,this},BlockStatement:function(e){g(e);var t=e.program,n=e.inverse;t&&=this.compileProgram(t),n&&=this.compileProgram(n);var r=this.classifySexpr(e);r===`helper`?this.helperSexpr(e,t,n):r===`simple`?(this.simpleSexpr(e),this.opcode(`pushProgram`,t),this.opcode(`pushProgram`,n),this.opcode(`emptyHash`),this.opcode(`blockValue`,e.path.original)):(this.ambiguousSexpr(e,t,n),this.opcode(`pushProgram`,t),this.opcode(`pushProgram`,n),this.opcode(`emptyHash`),this.opcode(`ambiguousBlockValue`)),this.opcode(`append`)},DecoratorBlock:function(e){var t=e.program&&this.compileProgram(e.program),n=this.setupFullMustacheParams(e,t,void 0),r=e.path;this.useDecorators=!0,this.opcode(`registerDecorator`,n.length,r.original)},PartialStatement:function(e){this.usePartial=!0;var t=e.program;t&&=this.compileProgram(e.program);var r=e.params;if(r.length>1)throw new n.default(`Unsupported number of partial arguments: `+r.length,e);r.length||(this.options.explicitPartialContext?this.opcode(`pushLiteral`,`undefined`):r.push({type:`PathExpression`,parts:[],depth:0}));var i=e.name.original,a=e.name.type===`SubExpression`;a&&this.accept(e.name),this.setupFullMustacheParams(e,t,void 0,!0);var o=e.indent||``;this.options.preventIndent&&o&&(this.opcode(`appendContent`,o),o=``),this.opcode(`invokePartial`,a,i,o),this.opcode(`append`)},PartialBlockStatement:function(e){this.PartialStatement(e)},MustacheStatement:function(e){this.SubExpression(e),e.escaped&&!this.options.noEscape?this.opcode(`appendEscaped`):this.opcode(`append`)},Decorator:function(e){this.DecoratorBlock(e)},ContentStatement:function(e){if(e.value!=null&&typeof e.value!=`string`)throw u(e,`value must be a string`);e.value&&this.opcode(`appendContent`,e.value)},CommentStatement:function(){},SubExpression:function(e){g(e);var t=this.classifySexpr(e);t===`simple`?this.simpleSexpr(e):t===`helper`?this.helperSexpr(e):this.ambiguousSexpr(e)},ambiguousSexpr:function(e,t,n){var r=e.path,i=r.parts[0],a=t!=null||n!=null;this.opcode(`getContext`,d(r)),this.opcode(`pushProgram`,t),this.opcode(`pushProgram`,n),r.strict=!0,this.accept(r),this.opcode(`invokeAmbiguous`,i,a)},simpleSexpr:function(e){var t=e.path;t.strict=!0,this.accept(t),this.opcode(`resolvePossibleLambda`)},helperSexpr:function(e,t,r){var i=this.setupFullMustacheParams(e,t,r),a=e.path,s=a.parts[0];if(this.options.knownHelpers[s])this.opcode(`invokeKnownHelper`,i.length,s);else if(this.options.knownHelpersOnly)throw new n.default(`You specified knownHelpersOnly, but used the unknown helper `+s,e);else a.strict=!0,a.falsy=!0,this.accept(a),this.opcode(`invokeHelper`,i.length,a.original,o.default.helpers.simpleId(a))},PathExpression:function(e){var t=d(e),n=m(e);this.addDepth(t),this.opcode(`getContext`,t);var r=n[0],i=o.default.helpers.scopedId(e),a=!t&&!i&&this.blockParamIndex(r);a?this.opcode(`lookupBlockParam`,a,n):r?e.data?(this.options.data=!0,this.opcode(`lookupData`,t,n,e.strict)):this.opcode(`lookupOnContext`,n,e.falsy,e.strict,i):this.opcode(`pushContext`)},StringLiteral:function(e){f(e),this.opcode(`pushString`,e.value)},NumberLiteral:function(e){f(e),this.opcode(`pushLiteral`,e.value)},BooleanLiteral:function(e){f(e),this.opcode(`pushLiteral`,e.value)},UndefinedLiteral:function(){this.opcode(`pushLiteral`,`undefined`)},NullLiteral:function(){this.opcode(`pushLiteral`,`null`)},Hash:function(e){var t=e.pairs,n=0,r=void 0;if(!a.isArray(t))throw u(e,`pairs must be an array`);r=t.length;for(var i=0;i<r;i++)if(!t[i]||typeof t[i].key!=`string`)throw u(e,`pair keys must be strings`);for(this.opcode(`pushHash`);n<r;n++)this.pushParam(t[n].value);for(;n--;)this.opcode(`assignToHash`,t[n].key);this.opcode(`popHash`)},opcode:function(e){this.opcodes.push({opcode:e,args:c.call(arguments,1),loc:this.sourceNode[0].loc})},addDepth:function(e){e&&(this.useDepths=!0)},classifySexpr:function(e){m(e.path);var t=o.default.helpers.simpleId(e.path),n=t&&!!this.blockParamIndex(e.path.parts[0]),r=!n&&o.default.helpers.helperExpression(e),i=!n&&(r||t);if(i&&!r){var a=e.path.parts[0],s=this.options;s.knownHelpers[a]?r=!0:s.knownHelpersOnly&&(i=!1)}return r?`helper`:i?`ambiguous`:`simple`},pushParams:function(e){for(var t=0,n=e.length;t<n;t++)this.pushParam(e[t])},pushParam:function(e){f(e);var t=e.value==null?e.original||``:e.value,n=d(e);if(this.stringParams)typeof t!=`number`&&typeof t!=`boolean`&&(t=String(t)),t.replace&&(t=t.replace(/^(\.?\.\/)*/g,``).replace(/\//g,`.`)),n&&this.addDepth(n),this.opcode(`getContext`,n),this.opcode(`pushStringParam`,t,e.type),e.type===`SubExpression`&&this.accept(e);else{if(this.trackIds){var r=void 0;if(e.parts&&!o.default.helpers.scopedId(e)&&!n&&(r=this.blockParamIndex(m(e)[0])),r){var i=e.parts.slice(1).join(`.`);this.opcode(`pushId`,`BlockParam`,r,i)}else(t=e.original||t).replace&&(t=t.replace(/^this(?:\.|$)/,``).replace(/^\.\//,``).replace(/^\.$/,``)),this.opcode(`pushId`,e.type,t)}this.accept(e)}},setupFullMustacheParams:function(e,t,n,r){var i=e.params;return this.pushParams(i),this.opcode(`pushProgram`,t),this.opcode(`pushProgram`,n),e.hash?this.accept(e.hash):this.opcode(`emptyHash`,r),i},blockParamIndex:function(e){for(var t=0,n=this.options.blockParams.length;t<n;t++){var r=this.options.blockParams[t],i=r&&a.indexOf(r,e);if(r&&i>=0)return[t,i]}}};function u(e,t){return new n.default(`Invalid AST: `+e.type+` `+t,e)}function d(e){var t=e.depth;if(t==null)return 0;if(typeof t!=`number`||!isFinite(t)||Math.floor(t)!==t||t<0)throw u(e,`depth must be a non-negative integer`);return t}function f(e){var t=e.value;if(e.type===`StringLiteral`&&typeof t!=`string`)throw u(e,`value must be a string`);if(e.type===`NumberLiteral`&&typeof t!=`number`)throw u(e,`value must be a number`);if(e.type===`BooleanLiteral`&&typeof t!=`boolean`)throw u(e,`value must be a boolean`)}function p(e,t,n){if(!a.isArray(t))throw u(e,n+` must be an array`);for(var r=0;r<t.length;r++)if(typeof t[r]!=`string`)throw u(e,n+` must only contain strings`);return t}function m(e){return p(e,e.parts,`parts`)}function h(e,t){if(e===t)return!0;if(a.isArray(e)&&a.isArray(t)&&e.length===t.length){for(var n=0;n<e.length;n++)if(!h(e[n],t[n]))return!1;return!0}}function g(e){if(!e.path.parts){var t=e.path;e.path={type:`PathExpression`,data:!1,depth:0,parts:[t.original+``],original:t.original+``,loc:t.loc}}}})),se=n((e=>{var t=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/`.split(``);e.encode=function(e){if(0<=e&&e<t.length)return t[e];throw TypeError(`Must be between 0 and 63: `+e)},e.decode=function(e){return 65<=e&&e<=90?e-65:97<=e&&e<=122?e-97+26:48<=e&&e<=57?e-48+52:e==43?62:e==47?63:-1}})),ce=n((e=>{var t=se(),n=5,r=1<<n,i=r-1,a=r;e.encode=function(e){var r=``,o,s=e<0?(-e<<1)+1:e<<1;do o=s&i,(s>>>=n)>0&&(o|=a),r+=t.encode(o);while(s>0);return r},e.decode=function(e,r,o){var s=e.length,c=0,l=0,u,d;do{if(r>=s)throw Error(`Expected more digits in base 64 VLQ value.`);if((d=t.decode(e.charCodeAt(r++)))===-1)throw Error(`Invalid base64 digit: `+e.charAt(r-1));u=!!(d&a),d&=i,c+=d<<l,l+=n}while(u);o.value=function(e){var t=(e&1)==1,n=e>>1;return t?-n:n}(c),o.rest=r}})),w=n((e=>{e.getArg=function(e,t,n){if(t in e)return e[t];if(arguments.length===3)return n;throw Error(`"`+t+`" is a required argument.`)};var t=/^(?:([\w+\-.]+):)?\/\/(?:(\w+:\w+)@)?([\w.-]*)(?::(\d+))?(.*)$/,n=/^data:.+\,.+$/;function r(e){var n=e.match(t);return n?{scheme:n[1],auth:n[2],host:n[3],port:n[4],path:n[5]}:null}e.urlParse=r;function i(e){var t=``;return e.scheme&&(t+=e.scheme+`:`),t+=`//`,e.auth&&(t+=e.auth+`@`),e.host&&(t+=e.host),e.port&&(t+=`:`+e.port),e.path&&(t+=e.path),t}e.urlGenerate=i;function a(t){var n=t,a=r(t);if(a){if(!a.path)return t;n=a.path}for(var o=e.isAbsolute(n),s=n.split(/\/+/),c,l=0,u=s.length-1;u>=0;u--)(c=s[u])===`.`?s.splice(u,1):c===`..`?l++:l>0&&(c===``?(s.splice(u+1,l),l=0):(s.splice(u,2),l--));return(n=s.join(`/`))===``&&(n=o?`/`:`.`),a?(a.path=n,i(a)):n}e.normalize=a;function o(e,t){e===``&&(e=`.`),t===``&&(t=`.`);var o=r(t),s=r(e);if(s&&(e=s.path||`/`),o&&!o.scheme)return s&&(o.scheme=s.scheme),i(o);if(o||t.match(n))return t;if(s&&!s.host&&!s.path)return s.host=t,i(s);var c=t.charAt(0)===`/`?t:a(e.replace(/\/+$/,``)+`/`+t);return s?(s.path=c,i(s)):c}e.join=o,e.isAbsolute=function(e){return e.charAt(0)===`/`||t.test(e)},e.relative=function(e,t){e===``&&(e=`.`),e=e.replace(/\/$/,``);for(var n=0;t.indexOf(e+`/`)!==0;){var r=e.lastIndexOf(`/`);if(r<0||(e=e.slice(0,r)).match(/^([^\/]+:\/)?\/*$/))return t;++n}return Array(n+1).join(`../`)+t.substr(e.length+1)};var s=!(`__proto__`in Object.create(null));function c(e){return e}e.toSetString=s?c:function(e){return l(e)?`$`+e:e},e.fromSetString=s?c:function(e){return l(e)?e.slice(1):e};function l(e){if(!e)return!1;var t=e.length;if(t<9||e.charCodeAt(t-1)!==95||e.charCodeAt(t-2)!==95||e.charCodeAt(t-3)!==111||e.charCodeAt(t-4)!==116||e.charCodeAt(t-5)!==111||e.charCodeAt(t-6)!==114||e.charCodeAt(t-7)!==112||e.charCodeAt(t-8)!==95||e.charCodeAt(t-9)!==95)return!1;for(var n=t-10;n>=0;n--)if(e.charCodeAt(n)!==36)return!1;return!0}e.compareByOriginalPositions=function(e,t,n){var r=u(e.source,t.source);return r!==0||(r=e.originalLine-t.originalLine)!==0||(r=e.originalColumn-t.originalColumn)!==0||n||(r=e.generatedColumn-t.generatedColumn)!==0||(r=e.generatedLine-t.generatedLine)!==0?r:u(e.name,t.name)},e.compareByGeneratedPositionsDeflated=function(e,t,n){var r=e.generatedLine-t.generatedLine;return r!==0||(r=e.generatedColumn-t.generatedColumn)!==0||n||(r=u(e.source,t.source))!==0||(r=e.originalLine-t.originalLine)!==0||(r=e.originalColumn-t.originalColumn)!==0?r:u(e.name,t.name)};function u(e,t){return e===t?0:e===null?1:t===null?-1:e>t?1:-1}e.compareByGeneratedPositionsInflated=function(e,t){var n=e.generatedLine-t.generatedLine;return n!==0||(n=e.generatedColumn-t.generatedColumn)!==0||(n=u(e.source,t.source))!==0||(n=e.originalLine-t.originalLine)!==0||(n=e.originalColumn-t.originalColumn)!==0?n:u(e.name,t.name)},e.parseSourceMapInput=function(e){return JSON.parse(e.replace(/^\)]}'[^\n]*\n/,``))},e.computeSourceURL=function(e,t,n){if(t||=``,e&&(e[e.length-1]!==`/`&&t[0]!==`/`&&(e+=`/`),t=e+t),n){var s=r(n);if(!s)throw Error(`sourceMapURL could not be parsed`);if(s.path){var c=s.path.lastIndexOf(`/`);c>=0&&(s.path=s.path.substring(0,c+1))}t=o(i(s),t)}return a(t)}})),le=n((e=>{var t=w(),n=Object.prototype.hasOwnProperty,r=typeof Map<`u`;function i(){this._array=[],this._set=r?new Map:Object.create(null)}i.fromArray=function(e,t){for(var n=new i,r=0,a=e.length;r<a;r++)n.add(e[r],t);return n},i.prototype.size=function(){return r?this._set.size:Object.getOwnPropertyNames(this._set).length},i.prototype.add=function(e,i){var a=r?e:t.toSetString(e),o=r?this.has(e):n.call(this._set,a),s=this._array.length;(!o||i)&&this._array.push(e),o||(r?this._set.set(e,s):this._set[a]=s)},i.prototype.has=function(e){if(r)return this._set.has(e);var i=t.toSetString(e);return n.call(this._set,i)},i.prototype.indexOf=function(e){if(r){var i=this._set.get(e);if(i>=0)return i}else{var a=t.toSetString(e);if(n.call(this._set,a))return this._set[a]}throw Error(`"`+e+`" is not in the set.`)},i.prototype.at=function(e){if(e>=0&&e<this._array.length)return this._array[e];throw Error(`No element indexed by `+e)},i.prototype.toArray=function(){return this._array.slice()},e.ArraySet=i})),ue=n((e=>{var t=w();function n(){this._array=[],this._sorted=!0,this._last={generatedLine:-1,generatedColumn:0}}n.prototype.unsortedForEach=function(e,t){this._array.forEach(e,t)},n.prototype.add=function(e){(function(e,n){var r=e.generatedLine,i=n.generatedLine,a=e.generatedColumn,o=n.generatedColumn;return i>r||i==r&&o>=a||t.compareByGeneratedPositionsInflated(e,n)<=0})(this._last,e)?(this._last=e,this._array.push(e)):(this._sorted=!1,this._array.push(e))},n.prototype.toArray=function(){return this._sorted||=(this._array.sort(t.compareByGeneratedPositionsInflated),!0),this._array},e.MappingList=n})),de=n((e=>{var t=ce(),n=w(),r=le().ArraySet,i=ue().MappingList;function a(e){e||={},this._file=n.getArg(e,`file`,null),this._sourceRoot=n.getArg(e,`sourceRoot`,null),this._skipValidation=n.getArg(e,`skipValidation`,!1),this._sources=new r,this._names=new r,this._mappings=new i,this._sourcesContents=null}a.prototype._version=3,a.fromSourceMap=function(e){var t=e.sourceRoot,r=new a({file:e.file,sourceRoot:t});return e.eachMapping(function(e){var i={generated:{line:e.generatedLine,column:e.generatedColumn}};e.source!=null&&(i.source=e.source,t!=null&&(i.source=n.relative(t,i.source)),i.original={line:e.originalLine,column:e.originalColumn},e.name!=null&&(i.name=e.name)),r.addMapping(i)}),e.sources.forEach(function(i){var a=i;t!==null&&(a=n.relative(t,i)),r._sources.has(a)||r._sources.add(a);var o=e.sourceContentFor(i);o!=null&&r.setSourceContent(i,o)}),r},a.prototype.addMapping=function(e){var t=n.getArg(e,`generated`),r=n.getArg(e,`original`,null),i=n.getArg(e,`source`,null),a=n.getArg(e,`name`,null);this._skipValidation||this._validateMapping(t,r,i,a),i!=null&&(i=String(i),this._sources.has(i)||this._sources.add(i)),a!=null&&(a=String(a),this._names.has(a)||this._names.add(a)),this._mappings.add({generatedLine:t.line,generatedColumn:t.column,originalLine:r!=null&&r.line,originalColumn:r!=null&&r.column,source:i,name:a})},a.prototype.setSourceContent=function(e,t){var r=e;this._sourceRoot!=null&&(r=n.relative(this._sourceRoot,r)),t==null?this._sourcesContents&&(delete this._sourcesContents[n.toSetString(r)],Object.keys(this._sourcesContents).length===0&&(this._sourcesContents=null)):(this._sourcesContents||=Object.create(null),this._sourcesContents[n.toSetString(r)]=t)},a.prototype.applySourceMap=function(e,t,i){var a=t;if(t==null){if(e.file==null)throw Error(`SourceMapGenerator.prototype.applySourceMap requires either an explicit source file, or the source map's "file" property. Both were omitted.`);a=e.file}var o=this._sourceRoot;o!=null&&(a=n.relative(o,a));var s=new r,c=new r;this._mappings.unsortedForEach(function(t){if(t.source===a&&t.originalLine!=null){var r=e.originalPositionFor({line:t.originalLine,column:t.originalColumn});r.source!=null&&(t.source=r.source,i!=null&&(t.source=n.join(i,t.source)),o!=null&&(t.source=n.relative(o,t.source)),t.originalLine=r.line,t.originalColumn=r.column,r.name!=null&&(t.name=r.name))}var l=t.source;l!=null&&!s.has(l)&&s.add(l);var u=t.name;u!=null&&!c.has(u)&&c.add(u)},this),this._sources=s,this._names=c,e.sources.forEach(function(t){var r=e.sourceContentFor(t);r!=null&&(i!=null&&(t=n.join(i,t)),o!=null&&(t=n.relative(o,t)),this.setSourceContent(t,r))},this)},a.prototype._validateMapping=function(e,t,n,r){if(t&&typeof t.line!=`number`&&typeof t.column!=`number`)throw Error(`original.line and original.column are not numbers -- you probably meant to omit the original mapping entirely and only map the generated position. If so, pass null for the original mapping instead of an object with empty or null values.`);if(!(e&&`line`in e&&`column`in e&&e.line>0&&e.column>=0&&!t&&!n&&!r)&&!(e&&`line`in e&&`column`in e&&t&&`line`in t&&`column`in t&&e.line>0&&e.column>=0&&t.line>0&&t.column>=0&&n))throw Error(`Invalid mapping: `+JSON.stringify({generated:e,source:n,original:t,name:r}))},a.prototype._serializeMappings=function(){for(var e=0,r=1,i=0,a=0,o=0,s=0,c=``,l,u,d,f,p=this._mappings.toArray(),m=0,h=p.length;m<h;m++){if(u=p[m],l=``,u.generatedLine!==r)for(e=0;u.generatedLine!==r;)l+=`;`,r++;else if(m>0){if(!n.compareByGeneratedPositionsInflated(u,p[m-1]))continue;l+=`,`}l+=t.encode(u.generatedColumn-e),e=u.generatedColumn,u.source!=null&&(f=this._sources.indexOf(u.source),l+=t.encode(f-s),s=f,l+=t.encode(u.originalLine-1-a),a=u.originalLine-1,l+=t.encode(u.originalColumn-i),i=u.originalColumn,u.name!=null&&(d=this._names.indexOf(u.name),l+=t.encode(d-o),o=d)),c+=l}return c},a.prototype._generateSourcesContent=function(e,t){return e.map(function(e){if(!this._sourcesContents)return null;t!=null&&(e=n.relative(t,e));var r=n.toSetString(e);return Object.prototype.hasOwnProperty.call(this._sourcesContents,r)?this._sourcesContents[r]:null},this)},a.prototype.toJSON=function(){var e={version:this._version,sources:this._sources.toArray(),names:this._names.toArray(),mappings:this._serializeMappings()};return this._file!=null&&(e.file=this._file),this._sourceRoot!=null&&(e.sourceRoot=this._sourceRoot),this._sourcesContents&&(e.sourcesContent=this._generateSourcesContent(e.sources,e.sourceRoot)),e},a.prototype.toString=function(){return JSON.stringify(this.toJSON())},e.SourceMapGenerator=a})),et=n((e=>{e.GREATEST_LOWER_BOUND=1,e.LEAST_UPPER_BOUND=2;function t(n,r,i,a,o,s){var c=Math.floor((r-n)/2)+n,l=o(i,a[c],!0);return l===0?c:l>0?r-c>1?t(c,r,i,a,o,s):s==e.LEAST_UPPER_BOUND?r<a.length?r:-1:c:c-n>1?t(n,c,i,a,o,s):s==e.LEAST_UPPER_BOUND?c:n<0?-1:n}e.search=function(n,r,i,a){if(r.length===0)return-1;var o=t(-1,r.length,n,r,i,a||e.GREATEST_LOWER_BOUND);if(o<0)return-1;for(;o-1>=0&&i(r[o],r[o-1],!0)===0;)--o;return o}})),tt=n((e=>{function t(e,t,n){var r=e[t];e[t]=e[n],e[n]=r}function n(e,r,i,a){if(i<a){var o=function(e,t){return Math.round(e+Math.random()*(t-e))}(i,a),s=i-1;t(e,o,a);for(var c=e[a],l=i;l<a;l++)r(e[l],c)<=0&&(s+=1,t(e,s,l));t(e,s+1,l);var u=s+1;n(e,r,i,u-1),n(e,r,u+1,a)}}e.quickSort=function(e,t){n(e,t,0,e.length-1)}})),nt=n((e=>{var t=w(),n=et(),r=le().ArraySet,i=ce(),a=tt().quickSort;function o(e,n){var r=e;return typeof e==`string`&&(r=t.parseSourceMapInput(e)),r.sections==null?new s(r,n):new l(r,n)}o.fromSourceMap=function(e,t){return s.fromSourceMap(e,t)},o.prototype._version=3,o.prototype.__generatedMappings=null,Object.defineProperty(o.prototype,"_generatedMappings",{configurable:!0,enumerable:!0,get:function(){return this.__generatedMappings||this._parseMappings(this._mappings,this.sourceRoot),this.__generatedMappings}}),o.prototype.__originalMappings=null,Object.defineProperty(o.prototype,"_originalMappings",{configurable:!0,enumerable:!0,get:function(){return this.__originalMappings||this._parseMappings(this._mappings,this.sourceRoot),this.__originalMappings}}),o.prototype._charIsMappingSeparator=function(e,t){var n=e.charAt(t);return n===`;`||n===`,`},o.prototype._parseMappings=function(e,t){throw Error(`Subclasses must implement _parseMappings`)},o.GENERATED_ORDER=1,o.ORIGINAL_ORDER=2,o.GREATEST_LOWER_BOUND=1,o.LEAST_UPPER_BOUND=2,o.prototype.eachMapping=function(e,n,r){var i=n||null,a=r||o.GENERATED_ORDER,s;switch(a){case o.GENERATED_ORDER:s=this._generatedMappings;break;case o.ORIGINAL_ORDER:s=this._originalMappings;break;default:throw Error(`Unknown order of iteration.`)}var c=this.sourceRoot;s.map(function(e){var n=e.source===null?null:this._sources.at(e.source);return n=t.computeSourceURL(c,n,this._sourceMapURL),{source:n,generatedLine:e.generatedLine,generatedColumn:e.generatedColumn,originalLine:e.originalLine,originalColumn:e.originalColumn,name:e.name===null?null:this._names.at(e.name)}},this).forEach(e,i)},o.prototype.allGeneratedPositionsFor=function(e){var r=t.getArg(e,`line`),i={source:t.getArg(e,`source`),originalLine:r,originalColumn:t.getArg(e,`column`,0)};if(i.source=this._findSourceIndex(i.source),i.source<0)return[];var a=[],o=this._findMapping(i,this._originalMappings,`originalLine`,`originalColumn`,t.compareByOriginalPositions,n.LEAST_UPPER_BOUND);if(o>=0){var s=this._originalMappings[o];if(e.column===void 0)for(var c=s.originalLine;s&&s.originalLine===c;)a.push({line:t.getArg(s,`generatedLine`,null),column:t.getArg(s,`generatedColumn`,null),lastColumn:t.getArg(s,`lastGeneratedColumn`,null)}),s=this._originalMappings[++o];else for(var l=s.originalColumn;s&&s.originalLine===r&&s.originalColumn==l;)a.push({line:t.getArg(s,`generatedLine`,null),column:t.getArg(s,`generatedColumn`,null),lastColumn:t.getArg(s,`lastGeneratedColumn`,null)}),s=this._originalMappings[++o]}return a},e.SourceMapConsumer=o;function s(e,n){var i=e;typeof e==`string`&&(i=t.parseSourceMapInput(e));var a=t.getArg(i,`version`),o=t.getArg(i,`sources`),s=t.getArg(i,`names`,[]),c=t.getArg(i,`sourceRoot`,null),l=t.getArg(i,`sourcesContent`,null),u=t.getArg(i,`mappings`),d=t.getArg(i,`file`,null);if(a!=this._version)throw Error(`Unsupported version: `+a);c&&=t.normalize(c),o=o.map(String).map(t.normalize).map(function(e){return c&&t.isAbsolute(c)&&t.isAbsolute(e)?t.relative(c,e):e}),this._names=r.fromArray(s.map(String),!0),this._sources=r.fromArray(o,!0),this._absoluteSources=this._sources.toArray().map(function(e){return t.computeSourceURL(c,e,n)}),this.sourceRoot=c,this.sourcesContent=l,this._mappings=u,this._sourceMapURL=n,this.file=d}s.prototype=Object.create(o.prototype),s.prototype.consumer=o,s.prototype._findSourceIndex=function(e){var n=e;if(this.sourceRoot!=null&&(n=t.relative(this.sourceRoot,n)),this._sources.has(n))return this._sources.indexOf(n);for(var r=0;r<this._absoluteSources.length;++r)if(this._absoluteSources[r]==e)return r;return-1},s.fromSourceMap=function(e,n){var i=Object.create(s.prototype),o=i._names=r.fromArray(e._names.toArray(),!0),l=i._sources=r.fromArray(e._sources.toArray(),!0);i.sourceRoot=e._sourceRoot,i.sourcesContent=e._generateSourcesContent(i._sources.toArray(),i.sourceRoot),i.file=e._file,i._sourceMapURL=n,i._absoluteSources=i._sources.toArray().map(function(e){return t.computeSourceURL(i.sourceRoot,e,n)});for(var u=e._mappings.toArray().slice(),d=i.__generatedMappings=[],f=i.__originalMappings=[],p=0,m=u.length;p<m;p++){var h=u[p],g=new c;g.generatedLine=h.generatedLine,g.generatedColumn=h.generatedColumn,h.source&&(g.source=l.indexOf(h.source),g.originalLine=h.originalLine,g.originalColumn=h.originalColumn,h.name&&(g.name=o.indexOf(h.name)),f.push(g)),d.push(g)}return a(i.__originalMappings,t.compareByOriginalPositions),i},s.prototype._version=3,Object.defineProperty(s.prototype,"sources",{get:function(){return this._absoluteSources.slice()}});function c(){this.generatedLine=0,this.generatedColumn=0,this.source=null,this.originalLine=null,this.originalColumn=null,this.name=null}s.prototype._parseMappings=function(e,n){for(var r=1,o=0,s=0,l=0,u=0,d=0,f=e.length,p=0,m={},h={},g=[],_=[],v,y,b,x,S;p<f;)if(e.charAt(p)===`;`)r++,p++,o=0;else if(e.charAt(p)===`,`)p++;else{for(v=new c,v.generatedLine=r,x=p;x<f&&!this._charIsMappingSeparator(e,x);x++);if(y=e.slice(p,x),b=m[y])p+=y.length;else{for(b=[];p<x;)i.decode(e,p,h),S=h.value,p=h.rest,b.push(S);if(b.length===2)throw Error(`Found a source, but no line and column`);if(b.length===3)throw Error(`Found a source and line, but no column`);m[y]=b}v.generatedColumn=o+b[0],o=v.generatedColumn,b.length>1&&(v.source=u+b[1],u+=b[1],v.originalLine=s+b[2],s=v.originalLine,v.originalLine+=1,v.originalColumn=l+b[3],l=v.originalColumn,b.length>4&&(v.name=d+b[4],d+=b[4])),_.push(v),typeof v.originalLine==`number`&&g.push(v)}a(_,t.compareByGeneratedPositionsDeflated),this.__generatedMappings=_,a(g,t.compareByOriginalPositions),this.__originalMappings=g},s.prototype._findMapping=function(e,t,r,i,a,o){if(e[r]<=0)throw TypeError(`Line must be greater than or equal to 1, got `+e[r]);if(e[i]<0)throw TypeError(`Column must be greater than or equal to 0, got `+e[i]);return n.search(e,t,a,o)},s.prototype.computeColumnSpans=function(){for(var e=0;e<this._generatedMappings.length;++e){var t=this._generatedMappings[e];if(e+1<this._generatedMappings.length){var n=this._generatedMappings[e+1];if(t.generatedLine===n.generatedLine){t.lastGeneratedColumn=n.generatedColumn-1;continue}}t.lastGeneratedColumn=1/0}},s.prototype.originalPositionFor=function(e){var n={generatedLine:t.getArg(e,`line`),generatedColumn:t.getArg(e,`column`)},r=this._findMapping(n,this._generatedMappings,`generatedLine`,`generatedColumn`,t.compareByGeneratedPositionsDeflated,t.getArg(e,`bias`,o.GREATEST_LOWER_BOUND));if(r>=0){var i=this._generatedMappings[r];if(i.generatedLine===n.generatedLine){var a=t.getArg(i,`source`,null);a!==null&&(a=this._sources.at(a),a=t.computeSourceURL(this.sourceRoot,a,this._sourceMapURL));var s=t.getArg(i,`name`,null);return s!==null&&(s=this._names.at(s)),{source:a,line:t.getArg(i,`originalLine`,null),column:t.getArg(i,`originalColumn`,null),name:s}}}return{source:null,line:null,column:null,name:null}},s.prototype.hasContentsOfAllSources=function(){return this.sourcesContent?this.sourcesContent.length>=this._sources.size()&&!this.sourcesContent.some(function(e){return e==null}):!1},s.prototype.sourceContentFor=function(e,n){if(!this.sourcesContent)return null;var r=this._findSourceIndex(e);if(r>=0)return this.sourcesContent[r];var i=e;this.sourceRoot!=null&&(i=t.relative(this.sourceRoot,i));var a;if(this.sourceRoot!=null&&(a=t.urlParse(this.sourceRoot))){var o=i.replace(/^file:\/\//,``);if(a.scheme==`file`&&this._sources.has(o))return this.sourcesContent[this._sources.indexOf(o)];if((!a.path||a.path==`/`)&&this._sources.has(`/`+i))return this.sourcesContent[this._sources.indexOf(`/`+i)]}if(n)return null;throw Error(`"`+i+`" is not in the SourceMap.`)},s.prototype.generatedPositionFor=function(e){var n=t.getArg(e,`source`);if((n=this._findSourceIndex(n))<0)return{line:null,column:null,lastColumn:null};var r={source:n,originalLine:t.getArg(e,`line`),originalColumn:t.getArg(e,`column`)},i=this._findMapping(r,this._originalMappings,`originalLine`,`originalColumn`,t.compareByOriginalPositions,t.getArg(e,`bias`,o.GREATEST_LOWER_BOUND));if(i>=0){var a=this._originalMappings[i];if(a.source===r.source)return{line:t.getArg(a,`generatedLine`,null),column:t.getArg(a,`generatedColumn`,null),lastColumn:t.getArg(a,`lastGeneratedColumn`,null)}}return{line:null,column:null,lastColumn:null}},e.BasicSourceMapConsumer=s;function l(e,n){var i=e;typeof e==`string`&&(i=t.parseSourceMapInput(e));var a=t.getArg(i,`version`),s=t.getArg(i,`sections`);if(a!=this._version)throw Error(`Unsupported version: `+a);this._sources=new r,this._names=new r;var c={line:-1,column:0};this._sections=s.map(function(e){if(e.url)throw Error(`Support for url field in sections not implemented.`);var r=t.getArg(e,`offset`),i=t.getArg(r,`line`),a=t.getArg(r,`column`);if(i<c.line||i===c.line&&a<c.column)throw Error(`Section offsets must be ordered and non-overlapping.`);return c=r,{generatedOffset:{generatedLine:i+1,generatedColumn:a+1},consumer:new o(t.getArg(e,`map`),n)}})}l.prototype=Object.create(o.prototype),l.prototype.constructor=o,l.prototype._version=3,Object.defineProperty(l.prototype,"sources",{get:function(){for(var e=[],t=0;t<this._sections.length;t++)for(var n=0;n<this._sections[t].consumer.sources.length;n++)e.push(this._sections[t].consumer.sources[n]);return e}}),l.prototype.originalPositionFor=function(e){var r={generatedLine:t.getArg(e,`line`),generatedColumn:t.getArg(e,`column`)},i=n.search(r,this._sections,function(e,t){return e.generatedLine-t.generatedOffset.generatedLine||e.generatedColumn-t.generatedOffset.generatedColumn}),a=this._sections[i];return a?a.consumer.originalPositionFor({line:r.generatedLine-(a.generatedOffset.generatedLine-1),column:r.generatedColumn-(a.generatedOffset.generatedLine===r.generatedLine?a.generatedOffset.generatedColumn-1:0),bias:e.bias}):{source:null,line:null,column:null,name:null}},l.prototype.hasContentsOfAllSources=function(){return this._sections.every(function(e){return e.consumer.hasContentsOfAllSources()})},l.prototype.sourceContentFor=function(e,t){for(var n=0;n<this._sections.length;n++){var r=this._sections[n].consumer.sourceContentFor(e,!0);if(r)return r}if(t)return null;throw Error(`"`+e+`" is not in the SourceMap.`)},l.prototype.generatedPositionFor=function(e){for(var n=0;n<this._sections.length;n++){var r=this._sections[n];if(r.consumer._findSourceIndex(t.getArg(e,`source`))!==-1){var i=r.consumer.generatedPositionFor(e);if(i)return{line:i.line+(r.generatedOffset.generatedLine-1),column:i.column+(r.generatedOffset.generatedLine===i.line?r.generatedOffset.generatedColumn-1:0)}}}return{line:null,column:null}},l.prototype._parseMappings=function(e,n){this.__generatedMappings=[],this.__originalMappings=[];for(var r=0;r<this._sections.length;r++)for(var i=this._sections[r],o=i.consumer._generatedMappings,s=0;s<o.length;s++){var c=o[s],l=i.consumer._sources.at(c.source);l=t.computeSourceURL(i.consumer.sourceRoot,l,this._sourceMapURL),this._sources.add(l),l=this._sources.indexOf(l);var u=null;c.name&&(u=i.consumer._names.at(c.name),this._names.add(u),u=this._names.indexOf(u));var d={source:l,generatedLine:c.generatedLine+(i.generatedOffset.generatedLine-1),generatedColumn:c.generatedColumn+(i.generatedOffset.generatedLine===c.generatedLine?i.generatedOffset.generatedColumn-1:0),originalLine:c.originalLine,originalColumn:c.originalColumn,name:u};this.__generatedMappings.push(d),typeof d.originalLine==`number`&&this.__originalMappings.push(d)}a(this.__generatedMappings,t.compareByGeneratedPositionsDeflated),a(this.__originalMappings,t.compareByOriginalPositions)},e.IndexedSourceMapConsumer=l})),rt=n((e=>{var t=de().SourceMapGenerator,n=w(),r=/(\r?\n)/,i=10,a=`$$$isSourceNode$$$`;function o(e,t,n,r,i){this.children=[],this.sourceContents={},this.line=e??null,this.column=t??null,this.source=n??null,this.name=i??null,this[a]=!0,r!=null&&this.add(r)}o.fromStringWithSourceMap=function(e,t,i){var a=new o,s=e.split(r),c=0,l=function(){return e()+(e()||``);function e(){return c<s.length?s[c++]:void 0}},u=1,d=0,f=null;return t.eachMapping(function(e){if(f!==null){if(u<e.generatedLine)p(f,l()),u++,d=0;else{var t=s[c]||``,n=t.substr(0,e.generatedColumn-d);s[c]=t.substr(e.generatedColumn-d),d=e.generatedColumn,p(f,n),f=e;return}}for(;u<e.generatedLine;)a.add(l()),u++;if(d<e.generatedColumn){var t=s[c]||``;a.add(t.substr(0,e.generatedColumn)),s[c]=t.substr(e.generatedColumn),d=e.generatedColumn}f=e},this),c<s.length&&(f&&p(f,l()),a.add(s.splice(c).join(``))),t.sources.forEach(function(e){var r=t.sourceContentFor(e);r!=null&&(i!=null&&(e=n.join(i,e)),a.setSourceContent(e,r))}),a;function p(e,t){if(e===null||e.source===void 0)a.add(t);else{var r=i?n.join(i,e.source):e.source;a.add(new o(e.originalLine,e.originalColumn,r,t,e.name))}}},o.prototype.add=function(e){if(Array.isArray(e))e.forEach(function(e){this.add(e)},this);else if(e[a]||typeof e==`string`)e&&this.children.push(e);else throw TypeError(`Expected a SourceNode, string, or an array of SourceNodes and strings. Got `+e);return this},o.prototype.prepend=function(e){if(Array.isArray(e))for(var t=e.length-1;t>=0;t--)this.prepend(e[t]);else if(e[a]||typeof e==`string`)this.children.unshift(e);else throw TypeError(`Expected a SourceNode, string, or an array of SourceNodes and strings. Got `+e);return this},o.prototype.walk=function(e){for(var t,n=0,r=this.children.length;n<r;n++)(t=this.children[n])[a]?t.walk(e):t!==``&&e(t,{source:this.source,line:this.line,column:this.column,name:this.name})},o.prototype.join=function(e){var t,n,r=this.children.length;if(r>0){for(t=[],n=0;n<r-1;n++)t.push(this.children[n]),t.push(e);t.push(this.children[n]),this.children=t}return this},o.prototype.replaceRight=function(e,t){var n=this.children[this.children.length-1];return n[a]?n.replaceRight(e,t):typeof n==`string`?this.children[this.children.length-1]=n.replace(e,t):this.children.push(``.replace(e,t)),this},o.prototype.setSourceContent=function(e,t){this.sourceContents[n.toSetString(e)]=t},o.prototype.walkSourceContents=function(e){for(var t=0,r=this.children.length;t<r;t++)this.children[t][a]&&this.children[t].walkSourceContents(e);for(var i=Object.keys(this.sourceContents),t=0,r=i.length;t<r;t++)e(n.fromSetString(i[t]),this.sourceContents[i[t]])},o.prototype.toString=function(){var e=``;return this.walk(function(t){e+=t}),e},o.prototype.toStringWithSourceMap=function(e){var n={code:``,line:1,column:0},r=new t(e),a=!1,o=null,s=null,c=null,l=null;return this.walk(function(e,t){n.code+=e,t.source!==null&&t.line!==null&&t.column!==null?((o!==t.source||s!==t.line||c!==t.column||l!==t.name)&&r.addMapping({source:t.source,original:{line:t.line,column:t.column},generated:{line:n.line,column:n.column},name:t.name}),o=t.source,s=t.line,c=t.column,l=t.name,a=!0):a&&=(r.addMapping({generated:{line:n.line,column:n.column}}),o=null,!1);for(var u=0,d=e.length;u<d;u++)e.charCodeAt(u)===i?(n.line++,n.column=0,u+1===d?(o=null,a=!1):a&&r.addMapping({source:t.source,original:{line:t.line,column:t.column},generated:{line:n.line,column:n.column},name:t.name})):n.column++}),this.walkSourceContents(function(e,t){r.setSourceContent(e,t)}),{code:n.code,map:r}},e.SourceNode=o})),it=n((e=>{e.SourceMapGenerator=de().SourceMapGenerator,e.SourceMapConsumer=nt().SourceMapConsumer,e.SourceNode=rt().SourceNode})),at=n((e=>{var t;e.__esModule=!0,e.safeJsonLiteral=s;var n=r(),i=/[\x00-\x1f\\"\u2028\u2029<\ud800-\udfff]/,a=/<(?=!--|\/?script)/gi;function o(e){return`\\u`+e.charCodeAt(0).toString(16)}function s(e){return JSON.stringify(e).replace(/\u2028/g,`\\u2028`).replace(/\u2029/g,`\\u2029`).replace(/[\ud800-\udfff]/g,o).replace(a,`\\u003C`)}var c=void 0;try{typeof t==`function`&&t.amd||(c=it().SourceNode)}catch{}c||(c=function(e,t,n,r){this.src=``,r&&this.add(r)},c.prototype={add:function(e){n.isArray(e)&&(e=e.join(``)),this.src+=e},prepend:function(e){n.isArray(e)&&(e=e.join(``)),this.src=e+this.src},toStringWithSourceMap:function(){return{code:this.toString()}},toString:function(){return this.src}});function l(e,t,r){if(n.isArray(e)){for(var i=[],a=0,o=e.length;a<o;a++)i.push(t.wrap(e[a],r));return i}return typeof e==`boolean`||typeof e==`number`?e+``:e}function u(e){this.srcFile=e,this.source=[]}u.prototype={isEmpty:function(){return!this.source.length},prepend:function(e,t){this.source.unshift(this.wrap(e,t))},push:function(e,t){this.source.push(this.wrap(e,t))},merge:function(){var e=this.empty();return this.each(function(t){e.add([`  `,t,`
`])}),e},each:function(e){for(var t=0,n=this.source.length;t<n;t++)e(this.source[t])},empty:function(){var e=this.currentLocation||{start:{}};return new c(e.start.line,e.start.column,this.srcFile)},wrap:function(e){var t=arguments.length<=1||arguments[1]===void 0?this.currentLocation||{start:{}}:arguments[1];return e instanceof c?e:(e=l(e,this,t),new c(t.start.line,t.start.column,this.srcFile,e))},functionCall:function(e,t,n){return n=this.generateList(n),this.wrap([e,t?`.`+t+`(`:`(`,n,`)`])},quotedString:function(e){return e+=``,i.test(e)?s(e):`"`+e+`"`},objectLiteral:function(e){var t=this,n=[];Object.keys(e).forEach(function(r){var i=l(e[r],t);i!==`undefined`&&n.push([t.quotedString(r),`:`,i])});var r=this.generateList(n);return r.prepend(`{`),r.add(`}`),r},generateList:function(e){for(var t=this.empty(),n=0,r=e.length;n<r;n++)n&&t.add(`,`),t.add(l(e[n],this));return t},generateArray:function(e){var t=this.generateList(e);return t.prepend(`[`),t.add(`]`),t}},e.default=u})),ot=n(((e,t)=>{e.__esModule=!0;function n(e){return e&&e.__esModule?e:{default:e}}var a=_(),o=n(i()),s=r(),c=at(),l=n(c);function u(e){this.value=e}function d(){}d.prototype={nameLookup:function(e,t){return this.internalNameLookup(e,t)},depthedLookup:function(e){return[this.aliasable(`container.lookup`),`(depths, `,this.quotedString(e),`)`]},compilerInfo:function(){var e=a.COMPILER_REVISION;return[e,a.REVISION_CHANGES[e]]},appendToBuffer:function(e,t,n){return s.isArray(e)||(e=[e]),e=this.source.wrap(e,t),this.environment.isSimple?[`return `,e,`;`]:n?[`buffer += `,e,`;`]:(e.appendToBuffer=!0,e)},initializeBuffer:function(){return this.quotedString(``)},internalNameLookup:function(e,t){return this.lookupPropertyFunctionIsUsed=!0,[`lookupProperty(`,e,`,`,this.quotedString(t),`)`]},lookupPropertyFunctionIsUsed:!1,compile:function(e,t,n,r){this.environment=e,this.options=t,this.stringParams=this.options.stringParams,this.trackIds=this.options.trackIds,this.precompile=!r,this.name=this.environment.name,this.isChild=!!n,this.context=n||{decorators:[],programs:[],environments:[]},this.preamble(),this.stackSlot=0,this.stackVars=[],this.aliases={},this.registers={list:[]},this.hashes=[],this.compileStack=[],this.inlineStack=[],this.blockParams=[],this.compileChildren(e,t),this.useDepths=this.useDepths||e.useDepths||e.useDecorators||this.options.compat,this.useBlockParams=this.useBlockParams||e.useBlockParams;var i=e.opcodes,a=void 0,s=void 0,c=void 0,l=void 0;for(c=0,l=i.length;c<l;c++)a=i[c],this.source.currentLocation=a.loc,s||=a.loc,this[a.opcode].apply(this,a.args);if(this.source.currentLocation=s,this.pushSource(``),this.stackSlot||this.inlineStack.length||this.compileStack.length)throw new o.default(`Compile completed with content left on stack`);this.decorators.isEmpty()?this.decorators=void 0:(this.useDecorators=!0,this.decorators.prepend([`var decorators = container.decorators, `,this.lookupPropertyFunctionVarDeclaration(),`;
`]),this.decorators.push(`return fn;`),r?this.decorators=Function.apply(this,[`fn`,`props`,`container`,`depth0`,`data`,`blockParams`,`depths`,this.decorators.merge()]):(this.decorators.prepend(`function(fn, props, container, depth0, data, blockParams, depths) {
`),this.decorators.push(`}
`),this.decorators=this.decorators.merge()));var u=this.createFunctionContext(r);if(this.isChild)return u;var d={compiler:this.compilerInfo(),main:u};this.decorators&&(d.main_d=this.decorators,d.useDecorators=!0);var f=this.context,p=f.programs,m=f.decorators;for(c=0,l=p.length;c<l;c++)d[c]=p[c],m[c]&&(d[c+`_d`]=m[c],d.useDecorators=!0);return this.environment.usePartial&&(d.usePartial=!0),this.options.data&&(d.useData=!0),this.useDepths&&(d.useDepths=!0),this.useBlockParams&&(d.useBlockParams=!0),this.options.compat&&(d.compat=!0),r?d.compilerOptions=this.options:(d.compiler=JSON.stringify(d.compiler),this.source.currentLocation={start:{line:1,column:0}},d=this.objectLiteral(d),t.srcName?(d=d.toStringWithSourceMap({file:t.destName}),d.map=d.map&&d.map.toString()):d=d.toString()),d},preamble:function(){this.lastContext=0,this.source=new l.default(this.options.srcName),this.decorators=new l.default(this.options.srcName)},createFunctionContext:function(e){var t=this,n=``,r=this.stackVars.concat(this.registers.list);r.length>0&&(n+=`, `+r.join(`, `));var i=0;Object.keys(this.aliases).forEach(function(e){var r=t.aliases[e];r.children&&r.referenceCount>1&&(n+=`, alias`+ ++i+`=`+e,r.children[0]=`alias`+i)}),this.lookupPropertyFunctionIsUsed&&(n+=`, `+this.lookupPropertyFunctionVarDeclaration());var a=[`container`,`depth0`,`helpers`,`partials`,`data`];(this.useBlockParams||this.useDepths)&&a.push(`blockParams`),this.useDepths&&a.push(`depths`);var o=this.mergeSource(n);return e?(a.push(o),Function.apply(this,a)):this.source.wrap([`function(`,a.join(`,`),`) {
  `,o,`}`])},mergeSource:function(e){var t=this.environment.isSimple,n=!this.forceBuffer,r=void 0,i=void 0,a=void 0,o=void 0;return this.source.each(function(e){e.appendToBuffer?(a?e.prepend(`  + `):a=e,o=e):(a&&=(i?a.prepend(`buffer += `):r=!0,o.add(`;`),o=void 0),i=!0,t||(n=!1))}),n?a?(a.prepend(`return `),o.add(`;`)):i||this.source.push(`return "";`):(e+=`, buffer = `+(r?``:this.initializeBuffer()),a?(a.prepend(`return buffer + `),o.add(`;`)):this.source.push(`return buffer;`)),e&&this.source.prepend(`var `+e.substring(2)+(r?``:`;
`)),this.source.merge()},lookupPropertyFunctionVarDeclaration:function(){return`lookupProperty = container.lookupProperty || function(parent, propertyName) {
        if (Object.prototype.hasOwnProperty.call(parent, propertyName)) {
          return parent[propertyName];
        }
        return undefined
    }`},blockValue:function(e){var t=this.aliasable(`container.hooks.blockHelperMissing`),n=[this.contextName(0)];this.setupHelperArgs(e,0,n);var r=this.popStack();n.splice(1,0,r),this.push(this.source.functionCall(t,`call`,n))},ambiguousBlockValue:function(){var e=this.aliasable(`container.hooks.blockHelperMissing`),t=[this.contextName(0)];this.setupHelperArgs(``,0,t,!0),this.flushInline();var n=this.topStack();t.splice(1,0,n),this.pushSource([`if (!`,this.lastHelper,`) { `,n,` = `,this.source.functionCall(e,`call`,t),`}`])},appendContent:function(e){this.pendingContent?e=this.pendingContent+e:this.pendingLocation=this.source.currentLocation,this.pendingContent=e},append:function(){if(this.isInline())this.replaceStack(function(e){return[` != null ? `,e,` : ""`]}),this.pushSource(this.appendToBuffer(this.popStack()));else{var e=this.popStack();this.pushSource([`if (`,e,` != null) { `,this.appendToBuffer(e,void 0,!0),` }`]),this.environment.isSimple&&this.pushSource([`else { `,this.appendToBuffer(`''`,void 0,!0),` }`])}},appendEscaped:function(){this.pushSource(this.appendToBuffer([this.aliasable(`container.escapeExpression`),`(`,this.popStack(),`)`]))},getContext:function(e){this.lastContext=e},pushContext:function(){this.pushStackLiteral(this.contextName(this.lastContext))},lookupOnContext:function(e,t,n,r){var i=0;!r&&this.options.compat&&!this.lastContext?this.push(this.depthedLookup(e[i++])):this.pushContext(),this.resolvePath(`context`,e,i,t,n)},lookupBlockParam:function(e,t){this.useBlockParams=!0,this.push([`blockParams[`,e[0],`][`,e[1],`]`]),this.resolvePath(`context`,t,1)},lookupData:function(e,t,n){e?this.pushStackLiteral(`container.data(data, `+e+`)`):this.pushStackLiteral(`data`),this.resolvePath(`data`,t,0,!0,n)},resolvePath:function(e,t,n,r,i){var a=this;if(this.options.strict||this.options.assumeObjects)this.push(p(this.options.strict&&i,this,t,n,e));else for(var o=t.length,s=function(n){a.replaceStack(function(i){var o=a.nameLookup(i,t[n],e);return r?[` && `,o]:[` != null ? `,o,` : `,i]})},c=n;c<o;c++)s(c)},resolvePossibleLambda:function(){this.push([this.aliasable(`container.lambda`),`(`,this.popStack(),`, `,this.contextName(0),`)`])},pushStringParam:function(e,t){this.pushContext(),this.pushString(t),t!==`SubExpression`&&(typeof e==`string`?this.pushString(e):this.pushStackLiteral(e))},emptyHash:function(e){this.trackIds&&this.push(`{}`),this.stringParams&&(this.push(`{}`),this.push(`{}`)),this.pushStackLiteral(e?`undefined`:`{}`)},pushHash:function(){this.hash&&this.hashes.push(this.hash),this.hash={values:{},types:[],contexts:[],ids:[]}},popHash:function(){var e=this.hash;this.hash=this.hashes.pop(),this.trackIds&&this.push(this.objectLiteral(e.ids)),this.stringParams&&(this.push(this.objectLiteral(e.contexts)),this.push(this.objectLiteral(e.types))),this.push(this.objectLiteral(e.values))},pushString:function(e){this.pushStackLiteral(this.quotedString(e))},pushLiteral:function(e){this.pushStackLiteral(e)},pushProgram:function(e){e==null?this.pushStackLiteral(null):this.pushStackLiteral(this.programExpression(e))},registerDecorator:function(e,t){var n=this.nameLookup(`decorators`,t,`decorator`),r=this.setupHelperArgs(t,e);this.decorators.push([`var decorator = `,n,`;`]),this.decorators.push([`if (typeof decorator !== "function") { throw new Error(`,this.quotedString(`Missing decorator: "`+t+`"`),`); }`]),this.decorators.push([`fn = `,this.decorators.functionCall(`decorator`,``,[`fn`,`props`,`container`,r]),` || fn;`])},invokeHelper:function(e,t,n){var r=this.popStack(),i=this.setupHelper(e,t),a=[];n&&a.push(i.name),a.push(r),this.options.strict||a.push(this.aliasable(`container.hooks.helperMissing`));var o=[`(`,this.itemsSeparatedBy(a,`||`),`)`],s=this.source.functionCall(o,`call`,i.callParams);this.push(s)},itemsSeparatedBy:function(e,t){var n=[];n.push(e[0]);for(var r=1;r<e.length;r++)n.push(t,e[r]);return n},invokeKnownHelper:function(e,t){var n=this.setupHelper(e,t);this.push(this.source.functionCall(n.name,`call`,n.callParams))},invokeAmbiguous:function(e,t){this.useRegister(`helper`);var n=this.popStack();this.emptyHash();var r=this.setupHelper(0,e,t),i=[`(`,`(helper = `,this.lastHelper=this.nameLookup(`helpers`,e,`helper`),` || `,n,`)`];this.options.strict||(i[0]=`(helper = `,i.push(` != null ? helper : `,this.aliasable(`container.hooks.helperMissing`))),this.push([`(`,i,r.paramsInit?[`),(`,r.paramsInit]:[],`),`,`(typeof helper === `,this.aliasable(`"function"`),` ? `,this.source.functionCall(`helper`,`call`,r.callParams),` : helper))`])},invokePartial:function(e,t,n){var r=[],i=this.setupParams(t,1,r);e&&(t=this.popStack(),delete i.name),n&&(i.indent=this.quotedString(n)),i.helpers=`helpers`,i.partials=`partials`,i.decorators=`container.decorators`,e?r.unshift(t):r.unshift(this.nameLookup(`partials`,t,`partial`)),this.options.compat&&(i.depths=`depths`),i=this.objectLiteral(i),r.push(i),this.push(this.source.functionCall(`container.invokePartial`,``,r))},assignToHash:function(e){var t=this.popStack(),n=void 0,r=void 0,i=void 0;this.trackIds&&(i=this.popStack()),this.stringParams&&(r=this.popStack(),n=this.popStack());var a=this.hash;n&&(a.contexts[e]=n),r&&(a.types[e]=r),i&&(a.ids[e]=i),a.values[e]=t},pushId:function(e,t,n){e===`BlockParam`?this.pushStackLiteral(`blockParams[`+t[0]+`].path[`+t[1]+`]`+(n?` + `+this.quotedString(`.`+n):``)):e===`PathExpression`?this.pushString(t):e===`SubExpression`?this.pushStackLiteral(`true`):this.pushStackLiteral(`null`)},compiler:d,compileChildren:function(e,t){for(var n=e.children,r=void 0,i=void 0,a=0,o=n.length;a<o;a++){r=n[a],i=new this.compiler;var s=this.matchExistingProgram(r);if(s==null){var c=this.context.programs.push(``)-1;r.index=c,r.name=`program`+c,this.context.programs[c]=i.compile(r,t,this.context,!this.precompile),this.context.decorators[c]=i.decorators,this.context.environments[c]=r,this.useDepths=this.useDepths||i.useDepths,this.useBlockParams=this.useBlockParams||i.useBlockParams,r.useDepths=this.useDepths,r.useBlockParams=this.useBlockParams}else r.index=s.index,r.name=`program`+s.index,this.useDepths=this.useDepths||s.useDepths,this.useBlockParams=this.useBlockParams||s.useBlockParams}},matchExistingProgram:function(e){for(var t=0,n=this.context.environments.length;t<n;t++){var r=this.context.environments[t];if(r&&r.equals(e))return r}},programExpression:function(e){var t=this.environment.children[e],n=[t.index,`data`,t.blockParams];return(this.useBlockParams||this.useDepths)&&n.push(`blockParams`),this.useDepths&&n.push(`depths`),`container.program(`+n.join(`, `)+`)`},useRegister:function(e){this.registers[e]||(this.registers[e]=!0,this.registers.list.push(e))},push:function(e){return e instanceof u||(e=this.source.wrap(e)),this.inlineStack.push(e),e},pushStackLiteral:function(e){this.push(new u(e))},pushSource:function(e){this.pendingContent&&=(this.source.push(this.appendToBuffer(this.source.quotedString(this.pendingContent),this.pendingLocation)),void 0),e&&this.source.push(e)},replaceStack:function(e){var t=[`(`],n=void 0,r=void 0,i=void 0;if(!this.isInline())throw new o.default(`replaceStack on non-inline`);var a=this.popStack(!0);if(a instanceof u)n=[a.value],t=[`(`,n],i=!0;else{r=!0;var s=this.incrStack();t=[`((`,this.push(s),` = `,a,`)`],n=this.topStack()}var c=e.call(this,n);i||this.popStack(),r&&this.stackSlot--,this.push(t.concat(c,`)`))},incrStack:function(){return this.stackSlot++,this.stackSlot>this.stackVars.length&&this.stackVars.push(`stack`+this.stackSlot),this.topStackName()},topStackName:function(){return`stack`+this.stackSlot},flushInline:function(){var e=this.inlineStack;this.inlineStack=[];for(var t=0,n=e.length;t<n;t++){var r=e[t];if(r instanceof u)this.compileStack.push(r);else{var i=this.incrStack();this.pushSource([i,` = `,r,`;`]),this.compileStack.push(i)}}},isInline:function(){return this.inlineStack.length},popStack:function(e){var t=this.isInline(),n=(t?this.inlineStack:this.compileStack).pop();if(!e&&n instanceof u)return n.value;if(!t){if(!this.stackSlot)throw new o.default(`Invalid stack pop`);this.stackSlot--}return n},topStack:function(){var e=this.isInline()?this.inlineStack:this.compileStack,t=e[e.length-1];return t instanceof u?t.value:t},contextName:function(e){return this.useDepths&&e?`depths[`+e+`]`:`depth`+e},quotedString:function(e){return this.source.quotedString(e)},objectLiteral:function(e){return this.source.objectLiteral(e)},aliasable:function(e){var t=this.aliases[e];return t?(t.referenceCount++,t):(t=this.aliases[e]=this.source.wrap(e),t.aliasable=!0,t.referenceCount=1,t)},setupHelper:function(e,t,n){var r=[];return{params:r,paramsInit:this.setupHelperArgs(t,e,r,n),name:this.nameLookup(`helpers`,t,`helper`),callParams:[this.aliasable(this.contextName(0)+` != null ? `+this.contextName(0)+` : (container.nullContext || {})`)].concat(r)}},setupParams:function(e,t,n){var r={},i=[],a=[],o=[],s=!n,c=void 0;s&&(n=[]),r.name=this.quotedString(e),r.hash=this.popStack(),this.trackIds&&(r.hashIds=this.popStack()),this.stringParams&&(r.hashTypes=this.popStack(),r.hashContexts=this.popStack());var l=this.popStack(),u=this.popStack();(u||l)&&(r.fn=u||`container.noop`,r.inverse=l||`container.noop`);for(var d=t;d--;)c=this.popStack(),n[d]=c,this.trackIds&&(o[d]=this.popStack()),this.stringParams&&(a[d]=this.popStack(),i[d]=this.popStack());return s&&(r.args=this.source.generateArray(n)),this.trackIds&&(r.ids=this.source.generateArray(o)),this.stringParams&&(r.types=this.source.generateArray(a),r.contexts=this.source.generateArray(i)),this.options.data&&(r.data=`data`),this.useBlockParams&&(r.blockParams=`blockParams`),r},setupHelperArgs:function(e,t,n,r){var i=this.setupParams(e,t,n);return i.loc=f(this),i=this.objectLiteral(i),r?(this.useRegister(`options`),n.push(`options`),[`options=`,i]):n?(n.push(i),``):i}},(function(){for(var e=`break else new var case finally return void catch for switch while continue function this with default if throw delete in try do instanceof typeof abstract enum int short boolean export interface static byte extends long super char final native synchronized class float package throws const goto private transient debugger implements protected volatile double import public let yield await null true false`.split(` `),t=d.RESERVED_WORDS={},n=0,r=e.length;n<r;n++)t[e[n]]=!0})(),d.isValidJavaScriptVariableName=function(e){return!d.RESERVED_WORDS[e]&&/^[a-zA-Z_$][0-9a-zA-Z_$]*$/.test(e)};function f(e){var t=e.source.currentLocation;return t?c.safeJsonLiteral(t):`undefined`}function p(e,t,n,r,i){var a=t.popStack(),o=n.length;e&&o--;for(var s=r;s<o;s++)a=t.nameLookup(a,n[s],i);return e?[t.aliasable(`container.strict`),`(`,a,`, `,t.quotedString(n[o]),`, `,f(t),` )`]:a}e.default=d,t.exports=e.default})),st=n(((e,t)=>{e.__esModule=!0;function n(e){return e&&e.__esModule?e:{default:e}}var r=n(S()),i=n(C()),a=ae(),o=oe(),s=n(ot()),c=n(ne()),l=n(x()),u=r.default.create;function d(){var e=u();return e.compile=function(t,n){return o.compile(t,n,e)},e.precompile=function(t,n){return o.precompile(t,n,e)},e.AST=i.default,e.Compiler=o.Compiler,e.JavaScriptCompiler=s.default,e.Parser=a.parser,e.parse=a.parse,e.parseWithoutProcessing=a.parseWithoutProcessing,e}var f=d();f.create=d,l.default(f),f.Visitor=c.default,f.default=f,e.default=f,t.exports=e.default})),T;function E(){return(E=t((()=>{T=`<div class="au-accordion-group__controls">
    <button class="au-accordion-group__control" onclick="return AU.accordion.Open(document.querySelector('#accordion-group-1').getElementsByClassName('js-au-accordion'))">Open all</button>
    <button class="au-accordion-group__control" onclick="return AU.accordion.Close(document.querySelector('#accordion-group-1').getElementsByClassName('js-au-accordion'))">Close all</button>
</div>

<ul class="au-accordion-group{{# if modifier }} {{ modifier }}{{/ if }}" id="accordion-group-1">
  <li>
    <section class="au-accordion">
      <button class="au-accordion__title js-au-accordion au-accordion--closed" aria-controls="accordion-1-1"
        aria-expanded="false" onclick="return AU.accordion.Toggle( this )">
        {{ title }}
      </button>

      <div class="au-accordion__body au-accordion--closed" id="accordion-1-1">
        <div class="au-accordion__body-wrapper">
          {{{ content }}}
        </div>
      </div>
    </section>
  </li>
  <li>
    <section class="au-accordion">
      <button class="au-accordion__title js-au-accordion au-accordion--closed" aria-controls="accordion-1-2"
        aria-expanded="false" onclick="return AU.accordion.Toggle( this )">
        {{ title }}
      </button>

      <div class="au-accordion__body au-accordion--closed" id="accordion-1-2">
        <div class="au-accordion__body-wrapper">
          {{{ content }}}
        </div>
      </div>
    </section>
  </li>
  <li>
    <section class="au-accordion">
      <button class="au-accordion__title js-au-accordion au-accordion--closed" aria-controls="accordion-1-3"
        aria-expanded="false" onclick="return AU.accordion.Toggle( this )">
        {{ title }}
      </button>

      <div class="au-accordion__body au-accordion--closed" id="accordion-1-3">
        <div class="au-accordion__body-wrapper">
          {{{ content }}}
        </div>
      </div>
    </section>
  </li>
</ul>`})))()}var D;function O(){return(O=t((()=>{D=`<button class="health-back-to-top {{#if isVisible }}isVisible{{/if}}">
  <a class="au-btn au-btn--secondary" href="#">
    <span class="svg-inline--fa fa-fw">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M240.971 130.524l194.343 194.343c9.373 9.373 9.373 24.569 0 33.941l-22.667 22.667c-9.357 9.357-24.522 9.375-33.901.04L224 227.495 69.255 381.516c-9.379 9.335-24.544 9.317-33.901-.04l-22.667-22.667c-9.373-9.373-9.373-24.569 0-33.941L207.03 130.525c9.372-9.373 24.568-9.373 33.941-.001z"></path></svg>
    </span>
    Back to top
  </a>
</button>`})))()}var k;function A(){return(A=t((()=>{k=`<div class="health-band health-band--full-width-bg{{#if modifier}} health-band--{{ modifier }}{{/if}}">
  <div class="health-band__container">
    <h2>List of call-to-action cards</h2>
    <div class="row">
      <div class="col-xs-12 col-sm-3">
        {{> @card--without-image card }}
      </div>
      <div class="col-xs-12 col-sm-3">
        {{> @card--without-image card }}
      </div>
      <div class="col-xs-12 col-sm-3">
        {{> @card--without-image card }}
      </div>
      <div class="col-xs-12 col-sm-3">
        {{> @card--without-image card }}
      </div>
    </div>
  </div>
</div>
`})))()}var j;function M(){return(M=t((()=>{j=`<div class="health-band health-band--full-width-bg{{#if modifier}} health-band--{{ modifier }}{{/if}}">
  <div class="health-band__container">
    <h2>List of image (vertical) cards</h2>
    <div class="row">
      <div class="col-xs-12 col-sm-4">
        {{> @card card }}
      </div>
      <div class="col-xs-12 col-sm-4">
        {{> @card card }}
      </div>
      <div class="col-xs-12 col-sm-4">
        {{> @card card }}
      </div>
    </div>
    <h2>List of image (horizontal) cards</h2>
    <div class="row">
      <div class="col-xs-12 col-sm-6">
        {{> @card--horizontal horizontalCard }}
      </div>
      <div class="col-xs-12 col-sm-6">
        {{> @card--horizontal horizontalCard }}
      </div>
    </div>
    <div class="row standard-gap">
      <div class="col-xs-12 text--align-right">
        <a href="#" class="au-cta-link">All news</a>
      </div>
    </div>
  </div>
</div>
`})))()}var N;function P(){return(P=t((()=>{N=`<div class="health-band">
  <div class="health-band__container">
    <div class="row">
      <div class="col-xs-12">
        <h2>{{title}}</h2>
      </div>
    </div>
    <div class="row">
      <div class="col-sm-6">
        {{> @card--without-image card }}
      </div>
      <div class="col-sm-6">
        {{> @card--without-image card }}
      </div>
      <div class="col-sm-6">
        {{> @card--without-image card }}
      </div>
      <div class="col-sm-6">
        {{> @card--without-image card }}
      </div>
    </div>
    <div class="row standard-gap">
      <div class="col-xs-12 text--align-right">
        <a href="#" class="au-cta-link">View more resources</a>
      </div>
    </div>
  </div>
</div>`})))()}var F;function I(){return(I=t((()=>{F=`<div class="health-band{{#if modifier}} health-band--{{ modifier }}{{/if}}">
  <div class="health-band__container">
    <div class="row">
      <div class="col-xs-12">
        <h2>{{ title }}</h2>
      </div>
    </div>
    <div class="row standard-gap">
      <div class="col-sm-3 col-xs-4">
        {{> @image image }}
      </div>
      <div class="col-sm-9 col-xs-8">
        <h3><a href="#">Tyrannosaurus</a></h3>
        <p>Tyrannosaurus is a genus of coelurosaurian theropod dinosaur. The species Tyrannosaurus rex (rex meaning
          "king" in Latin), often called T. rex or colloquially T-Rex, is one of the most well-represented of the large
          theropods.</p>
      </div>
    </div>
  </div>
</div>
`})))()}var L;function R(){return(R=t((()=>{L=`<div class="health-band{{#if modifier}} health-band--{{ modifier }}{{/if}} au-body au-body--dark">
  <div class="health-band__container">
    <div class="row">
      <div class="col-sm-4">
        <h2>{{ title }}</h2>
      </div>
      <div class="col-sm-8 standard-gap--mobile-only">
        <a href="tel:{{ number }}" class="au-display-lg au-display--inline">
          <span class="svg-inline--fa">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M493.4 24.6l-104-24c-11.3-2.6-22.9 3.3-27.5 13.9l-48 112c-4.2 9.8-1.4 21.3 6.9 28l60.6 49.6c-36 76.7-98.9 140.5-177.2 177.2l-49.6-60.6c-6.8-8.3-18.2-11.1-28-6.9l-112 48C3.9 366.5-2 378.1.6 389.4l24 104C27.1 504.2 36.7 512 48 512c256.1 0 464-207.5 464-464 0-11.2-7.7-20.9-18.6-23.4z"></path></svg>
          </span>
          {{ number }}
        </a>
        <p>
          {{ text }}
        </p>
      </div>
    </div>
  </div>
</div>`})))()}var z;function B(){return(B=t((()=>{z=`<div class="health-band health-band--secondary au-body au-body--dark">
  <div class="health-band__container">
    <div class="row">
      <h2 class="col-xs-12">Did you know?</h2>
    </div>
    <div class="row">
      <div class="col-sm-4 stat">
        <div class="wrapper">
          <p class="au-display-xxxl">94.14%</p>
          <p class="au-display-md--text">of people think dinosaurs are awesome</p>
          <div class="stat__trend">
            <span class="svg-inline--fa">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 448 512"
              ><path
                  d="M34.9 289.5l-22.2-22.2c-9.4-9.4-9.4-24.6 0-33.9L207 39c9.4-9.4 24.6-9.4 33.9 0l194.3 194.3c9.4 9.4 9.4 24.6 0 33.9L413 289.4c-9.5 9.5-25 9.3-34.3-.4L264 168.6V456c0 13.3-10.7 24-24 24h-32c-13.3 0-24-10.7-24-24V168.6L69.2 289.1c-9.3 9.8-24.8 10-34.3.4z"
                ></path></svg>
            </span>
            <p class="stat__trend-value">13% increase in 2019</p>
          </div>
        </div>
      </div>
      <div class="col-sm-4 stat stat--no-trend">
        <div class="wrapper">
          <p class="au-display-xxxl">100%</p>
          <p class="au-display-md--text">of dinosaurs are extinct</p>
        </div>
      </div>
      <div class="col-sm-4 stat">
        <div class="wrapper">
          <p class="au-display-xxxl">$8.6 million</p>
          <p class="au-display-md--text">is spent every year on dinosaur
            containment</p>
          <div class="stat__trend">
            <span class="svg-inline--fa">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 448 512"
              ><path
                  d="M413.1 222.5l22.2 22.2c9.4 9.4 9.4 24.6 0 33.9L241 473c-9.4 9.4-24.6 9.4-33.9 0L12.7 278.6c-9.4-9.4-9.4-24.6 0-33.9l22.2-22.2c9.5-9.5 25-9.3 34.3.4L184 343.4V56c0-13.3 10.7-24 24-24h32c13.3 0 24 10.7 24 24v287.4l114.8-120.5c9.3-9.8 24.8-10 34.3-.4z"
                ></path></svg>
            </span>
            <p class="stat__trend-value">25% decrease over 2017-19</p>
          </div>
        </div>
      </div>
    </div>
    <div class="row">
      <div class="col-xs-12">
        <p>Source: Australian Bureau of Dinosaurs</p>
      </div>
    </div>
    <div class="row">
      <div class="col-xs-12">
        <a href="#" class="au-cta-link">More amazing dinosaur facts</a>
      </div>
    </div>
  </div>
</div>`})))()}var V;function H(){return(H=t((()=>{V=`<div class="health-band{{#if modifier}} health-band--{{ modifier }}{{/if}}">
  <div class="health-band__container">
    <div class="row">
      <div class="col-xs-12">
        <h2>{{ title }}</h2>
      </div>
    </div>
    <div class="row standard-gap">
      <div class="col-sm-4">
        {{> @video--preview image=image }}
      </div>
      <div class="col-sm-4">
        {{> @video--preview image=image }}
      </div>
      <div class="col-sm-4">
        {{> @video--preview image=image }}
      </div>
    </div>
    <div class="row standard-gap">
      <div class="col-xs-12 text--align-right">
        <a href="#" class="au-cta-link">View more videos</a>
      </div>
    </div>
  </div>
</div>
`})))()}var U;function W(){return(W=t((()=>{U=`<div class="health-book-nav standard-gap" role="navigation" aria-label="Book">
  <div class="row">
    <div class="col-xs-6">
      <a class="health-book-nav--left" href="#">
        <span class="au-direction-link au-direction-link--left">Previous</span>
        <span class="au-display-lg au-display--light health-book-nav__title">Diplodocus</span>
      </a>
    </div>

    <div class="col-xs-6">
      <a class="health-book-nav--right" href="#">
        <span class="au-direction-link au-direction-link--right">Next</span>
        <span class="au-display-lg au-display--light health-book-nav__title">Velociraptor</span>
      </a>
    </div>
  </div>
</div>`})))()}var G;function K(){return(K=t((()=>{G=`<nav class="au-breadcrumbs" aria-label="Breadcrumb">
  <h2 class="au-sronly">You are here</h2>
  <ol class="au-link-list au-link-list--inline">
    <li><a href="#">Home</a></li>
    <li><a href="#">Dinosaurs</a></li>
    <li><a href="#">Theropods</a></li>
  </ol>
</nav>
`})))()}var q;function J(){return(J=t((()=>{q=`<div class="health-btn--sticky-bottom">
    <button class="au-btn au-btn--primary">Register for webinar</button>
</div>`})))()}var Y;function X(){return(X=t((()=>{Y=`<button class="au-btn{{#if modifier}} au-btn--{{modifier}}{{/if}}">{{title}}</button>`})))()}var ct;function lt(){return(lt=t((()=>{ct=`<p class="au-callout {{#if modifier}}{{modifier}}{{/if}}">
  {{content}}
</p>`})))()}var ut;function dt(){return(dt=t((()=>{ut=`<ul class="list--cta-links">
  <li><a href="#" class="list--cta-links__link">Link one</a></li>
  <li><a href="#" class="list--cta-links__link">Link two</a></li>
  <li><a href="#" class="list--cta-links__link">Link three</a></li>
  <li><a href="#" class="list--cta-links__link">Link four</a></li>
  <li><a href="#" class="list--cta-links__link">Link five</a></li>
  <li><a href="#" class="list--cta-links__link">Link with a longer title to
      cause wrapping</a></li>
</ul>`})))()}var Z;function en(){return(en=t((()=>{Z=`<div class="health-card health-card--clickable health-card--shadow {{class}}">
  {{! <div class="health-card__header">
    <p>Header</p>
  </div> }}
  <div class="health-card__image">
    <img src="./images/picsum-867-1280x720.jpg" />
  </div>
  <div class="health-card__body">
    <h2 class="health-card__title">
      <a class="health-card__link" href="#">{{title}}</a>
    </h2>
    <div class="health-card__text">
      <p>{{content}}</p>
    </div>
    <div class="health-card__date">{{date}}</div>
    <div class="health-card__tag">{{tag}}</div>
  </div>
  {{! <div class="health-card__footer">
    <p>Footer</p>
  </div> }}
</div>`})))()}var tn;function nn(){return(nn=t((()=>{tn=`<div class="health-card health-card--clickable health-card--shadow {{class}}">
  {{! <div class="health-card__header">
    <p>Header</p>
  </div> }}
  <div class="health-card__body">
    <h2 class="health-card__title">
      <a class="health-card__link" href="#">{{title}}</a>
    </h2>
    <div class="health-card__text">
      <p>{{content}}</p>
    </div>
    <div class="health-card__date">{{date}}</div>
    <div class="health-card__tag">{{tag}}</div>
  </div>
  {{! <div class="health-card__footer">
    <p>Footer</p>
  </div> }}
</div>`})))()}var rn;function an(){return(an=t((()=>{rn=`<div class="au-form__item">
  <label for="is-this-feedback-for">
    {{label}}
    {{> @label-mandatory }}
  </label>
  <div class="au-form__item-description">
    Check all that apply
  </div>
  <div id="interested-in" class="form-checkboxes">
    <div class="au-form__item-type--checkbox">
      <div class="au-control-input">
        <input required="required" type="checkbox" id="interested-in-1"
               name="submitted[is_this_feedback_for]"
               value="Dinosaurs"
               class="au-control-input__input{{#if error}} error{{/if}}"/>
        <label class="au-control-input__text" for="interested-in-1">
          Dinosaurs
        </label>
      </div>
    </div>

    <div class="au-form__item-type--checkbox">
      <div class="au-control-input">
        <input required="required" type="checkbox" id="interested-in-2"
               name="submitted[is_this_feedback_for]"
               value="Birds"
               class="au-control-input__input{{#if error}} error{{/if}}"/>
        <label class="au-control-input__text" for="interested-in-2">
          Birds
        </label>
      </div>
    </div>

    <div class="au-form__item-type--checkbox">
      <div class="au-control-input">
        <input required="required" type="checkbox" id="interested-in-2"
               name="submitted[is_this_feedback_for]"
               value="Mammals"
               class="au-control-input__input{{#if error}} error{{/if}}"/>
        <label class="au-control-input__text" for="interested-in-2">
          Mammals
        </label>
      </div>
    </div>
  </div>
</div>`})))()}var on;function sn(){return(sn=t((()=>{on=`<dl class="health-dl">
  <dt>AFBP</dt>
  <dd>Aboriginal Family Birthing Program</dd>
  <dt>AFP</dt>
  <dd>α-fetoprotein</dd>
  <dt>AGREE</dt>
  <dd>Appraisal of Guidelines Research and Evaluation</dd>
  <dt>AHMAC</dt>
  <dd>Australian Health Ministers’ Advisory Council</dd>
</dl>`})))()}var cn;function ln(){return(ln=t((()=>{cn=`<div class="health-facet">
  <h2 class="au-display-sm">Classification</h2>
  <div id="interested-in" class="health-facet__list">
    <div class="au-control-input au-control-input--compact au-control-input--block">
      <input type="checkbox" id="topic-1"
             name="topic"
             value="1"
             class="au-control-input__input"/>
      <label class="au-control-input__text" for="topic-1">Prosauropoda (25)</label>
    </div>

    <div class="au-control-input au-control-input--compact au-control-input--block">
      <input type="checkbox" id="topic-2"
             name="topic"
             value="2"
             class="au-control-input__input"/>
      <label class="au-control-input__text" for="topic-2">Sauropoda (164)</label>
    </div>

    <div class="au-control-input au-control-input--compact au-control-input--block">
      <input type="checkbox" id="topic-3"
             name="topic"
             value="3"
             class="au-control-input__input"/>
      <label class="au-control-input__text" for="topic-3">Ceratosauria (35)</label>
    </div>

    <div class="au-control-input au-control-input--compact au-control-input--block">
      <input type="checkbox" id="topic-4"
             name="topic"
             value="4"
             class="au-control-input__input"/>
      <label class="au-control-input__text" for="topic-4">Tetanurae (29)</label>
    </div>

    <div class="au-control-input au-control-input--compact au-control-input--block">
      <input type="checkbox" id="topic-5"
             name="topic"
             value="5"
             class="au-control-input__input"/>
      <label class="au-control-input__text" for="topic-5">Ornithopoda (11)</label>
    </div>

    <div class="au-control-input au-control-input--compact au-control-input--block">
      <input type="checkbox" id="topic-6"
             name="topic"
             value="6"
             class="au-control-input__input"/>
      <label class="au-control-input__text" for="topic-6">Pachycephalosauria (5)</label>
    </div>

    <div class="au-control-input au-control-input--compact au-control-input--block">
      <input type="checkbox" id="topic-7"
             name="topic"
             value="7"
             class="au-control-input__input"/>
      <label class="au-control-input__text" for="topic-7">Ceratopsia (44)</label>
    </div>

    <div class="au-control-input au-control-input--compact au-control-input--block">
      <input type="checkbox" id="topic-8"
             name="topic"
             value="8"
             class="au-control-input__input"/>
      <label class="au-control-input__text" for="topic-8">Stegosauria (7)</label>
    </div>

    <div class="au-control-input au-control-input--compact au-control-input--block">
      <input type="checkbox" id="topic-9"
             name="topic"
             value="9"
             class="au-control-input__input"/>
      <label class="au-control-input__text" for="topic-9">Ankylosauria (6)</label>
    </div>

    <div class="au-control-input au-control-input--compact au-control-input--block">
      <input type="checkbox" id="topic-2"
             name="topic"
             value="2"
             class="au-control-input__input"/>
      <label class="au-control-input__text" for="topic-2">Sauropoda (164)</label>
    </div>

    <div class="au-control-input au-control-input--compact au-control-input--block">
      <input type="checkbox" id="topic-3"
             name="topic"
             value="3"
             class="au-control-input__input"/>
      <label class="au-control-input__text" for="topic-3">Ceratosauria (35)</label>
    </div>

  </div>

  <script language="JavaScript">
    $(document).ready(function () {
      health.facetShowMore('.health-facet', 8);
    });
  <\/script>
</div>

`})))()}var un;function dn(){return(dn=t((()=>{un=`<div class="health-field{{#if modifier}} {{modifier}}{{/if}} health-field--icon-date">
  <div class="health-field__label">Date published:</div>
  <div class="health-field__item">23 May 2024</div>
</div>
<div class="health-field{{#if modifier}} {{modifier}}{{/if}} health-field--icon-date">
  <div class="health-field__label">Audience:</div>
  <div class="health-field__item">General public</div>
  <div class="health-field__item">Specialists</div>
  <div class="health-field__item">Industry experts</div>
  <div class="health-field__item">Newcomers</div>
</div>`})))()}var er;function tr(){return(tr=t((()=>{er=`<div class="health-figure health-figure--border">

  <p class="au-display-sm">Lorem ipsum dolor sit amet, consectetur adipisicing elithic!
  </p>

  <figure role="group" class="au-accordion au-accordion--small">

    <a href="{{ path './images/picsum-20-1865x1319.jpg' }}" data-lightbox="fancybox" class="health-figure__image-link" aria-label="Zoom in">
      <span class="health-figure__image-link__icon svg-inline--fa fa-2x">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M304 192v32c0 6.6-5.4 12-12 12h-56v56c0 6.6-5.4 12-12 12h-32c-6.6 0-12-5.4-12-12v-56h-56c-6.6 0-12-5.4-12-12v-32c0-6.6 5.4-12 12-12h56v-56c0-6.6 5.4-12 12-12h32c6.6 0 12 5.4 12 12v56h56c6.6 0 12 5.4 12 12zm201 284.7L476.7 505c-9.4 9.4-24.6 9.4-33.9 0L343 405.3c-4.5-4.5-7-10.6-7-17V372c-35.3 27.6-79.7 44-128 44C93.1 416 0 322.9 0 208S93.1 0 208 0s208 93.1 208 208c0 48.3-16.4 92.7-44 128h16.3c6.4 0 12.5 2.5 17 7l99.7 99.7c9.3 9.4 9.3 24.6 0 34zM344 208c0-75.2-60.8-136-136-136S72 132.8 72 208s60.8 136 136 136 136-60.8 136-136z"></path></svg>
      </span>
      <img src="{{ path './images/picsum-20-1865x1319.jpg' }}"/>
    </a>
    <div class="text--minor standard-gap">
      <p>
        Source: <a href="https://en.wikipedia.org/wiki/Tyrannosaurus#/media/File:Tyrannosaurus-rex-Profile-steveoc86.png">Wikipedia</a>
      </p>
    </div>

    <a href="#figcaption"
       class="standard-gap au-accordion__title au-accordion--closed js-au-accordion"
       aria-controls="figcaption" aria-expanded="false"
       onclick="return AU.accordion.Toggle( this )">
      Show description of image
    </a>

    <figcaption class="au-accordion__body au-accordion--closed" id="figcaption">
      <div class="au-accordion__body-wrapper">
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Odio dolores voluptate amet quidem sit asperiores ex tempora possimus vitae aperiam voluptatum enim, eos quibusdam quo dolore fugiat porro nemo officia?</p>
      </div>
    </figcaption>

  </figure>

</div>`})))()}var nr;function rr(){return(rr=t((()=>{nr=`<div class="au-callout au-callout--secondary">
  <div class="row">
    <div class="container">

      <div class="health-file">
        <span class="svg-inline--fa">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><path d="M369.9 97.9L286 14C277 5 264.8-.1 252.1-.1H48C21.5 0 0 21.5 0 48v416c0 26.5 21.5 48 48 48h288c26.5 0 48-21.5 48-48V131.9c0-12.7-5.1-25-14.1-34zM332.1 128H256V51.9l76.1 76.1zM48 464V48h160v104c0 13.3 10.7 24 24 24h104v288H48zm250.2-143.7c-12.2-12-47-8.7-64.4-6.5-17.2-10.5-28.7-25-36.8-46.3 3.9-16.1 10.1-40.6 5.4-56-4.2-26.2-37.8-23.6-42.6-5.9-4.4 16.1-.4 38.5 7 67.1-10 23.9-24.9 56-35.4 74.4-20 10.3-47 26.2-51 46.2-3.3 15.8 26 55.2 76.1-31.2 22.4-7.4 46.8-16.5 68.4-20.1 18.9 10.2 41 17 55.8 17 25.5 0 28-28.2 17.5-38.7zm-198.1 77.8c5.1-13.7 24.5-29.5 30.4-35-19 30.3-30.4 35.7-30.4 35zm81.6-190.6c7.4 0 6.7 32.1 1.8 40.8-4.4-13.9-4.3-40.8-1.8-40.8zm-24.4 136.6c9.7-16.9 18-37 24.7-54.7 8.3 15.1 18.9 27.2 30.1 35.5-20.8 4.3-38.9 13.1-54.8 19.2zm131.6-5s-5 6-37.3-7.8c35.1-2.6 40.9 5.4 37.3 7.8z"/></svg>
        </span>
        <a class="health-file__link" href="#">
          <span class="health-file__link--visible">
            Download
            <span class="sr-only">Out-of-Pocket Costs Transparency Reference Group Terms of Reference as </span>
            PDF
          </span>
          - 276 KB, 3 pages
        </a>
      </div>

      <div class="health-file">
        <span class="svg-inline--fa">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><path d="M369.9 97.9L286 14C277 5 264.8-.1 252.1-.1H48C21.5 0 0 21.5 0 48v416c0 26.5 21.5 48 48 48h288c26.5 0 48-21.5 48-48V131.9c0-12.7-5.1-25-14.1-34zM332.1 128H256V51.9l76.1 76.1zM48 464V48h160v104c0 13.3 10.7 24 24 24h104v288H48zm220.1-208c-5.7 0-10.6 4-11.7 9.5-20.6 97.7-20.4 95.4-21 103.5-.2-1.2-.4-2.6-.7-4.3-.8-5.1.3.2-23.6-99.5-1.3-5.4-6.1-9.2-11.7-9.2h-13.3c-5.5 0-10.3 3.8-11.7 9.1-24.4 99-24 96.2-24.8 103.7-.1-1.1-.2-2.5-.5-4.2-.7-5.2-14.1-73.3-19.1-99-1.1-5.6-6-9.7-11.8-9.7h-16.8c-7.8 0-13.5 7.3-11.7 14.8 8 32.6 26.7 109.5 33.2 136 1.3 5.4 6.1 9.1 11.7 9.1h25.2c5.5 0 10.3-3.7 11.6-9.1l17.9-71.4c1.5-6.2 2.5-12 3-17.3l2.9 17.3c.1.4 12.6 50.5 17.9 71.4 1.3 5.3 6.1 9.1 11.6 9.1h24.7c5.5 0 10.3-3.7 11.6-9.1 20.8-81.9 30.2-119 34.5-136 1.9-7.6-3.8-14.9-11.6-14.9h-15.8z"/></svg>
        </span>
        <a class="health-file__link" href="#">
          <span class="health-file__link--visible">
            Download
            <span class="sr-only">Out-of-Pocket Costs Transparency Reference Group Terms of Reference as </span>
            Word
          </span>
          - 125 KB, 1 page
        </a>
      </div>
    </div>
  </div>
</div>

`})))()}var ir;function ar(){return(ar=t((()=>{ir=`<div class="health-filter">
  <h3 class="health-filter__title au-display-md">
    <span class="svg-inline--fa fa-fw"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M487.976 0H24.028C2.71 0-8.047 25.866 7.058 40.971L192 225.941V432c0 7.831 3.821 15.17 10.237 19.662l80 55.98C298.02 518.69 320 507.493 320 487.98V225.941l184.947-184.97C520.021 25.896 509.338 0 487.976 0z"/></svg></span>
    Filter results
  </h3>
  <p class="au-sronly">You can narrow down the results using the filters</p>
</div>`})))()}var or;function sr(){return(sr=t((()=>{or=`<footer class="au-footer au-footer--dark au-body au-body--dark" role="contentinfo">
  <div class="container">
    <nav class="au-footer__navigation row" aria-label="footer">
      <div class="col-sm-6 col-md-3 au-footer__navigation-section">
        <h3>About Dinosaurs</h3>
        <ul class="au-link-list">
          <li><a href="#">About us</a></li>
          <li><a href="#">Careers</a></li>
          <li><a href="#">Corporate reporting</a></li>
          <li><a href="#">Portfolio agencies</a></li>
          <li><a href="#">Contact us</a></li>
        </ul>
      </div>
      <div class="col-sm-6 col-md-3 au-footer__navigation-section">
        <h3>Using our websites</h3>
        <ul class="au-link-list">
          <li><a href="#">About our website</a></li>
          <li><a href="#">Accessibility</a></li>
          <li><a href="#">Copyright</a></li>
          <li><a href="#">Disclaimer</a></li>
          <li><a href="#">Privacy</a></li>
          <li><a href="#">Social media</a></li>
          <li><a href="#">RSS feed</a></li>
        </ul>
      </div>
      <div class="col-sm-6 col-md-3 au-footer__navigation-section" >
        <h3>Follow us</h3>
        <ul class="au-link-list">
          <li><a href="#">Media centre</a></li>
          <li><a href="#">News</a></li>
          <li><a href="#">Facebook</a></li>
          <li><a href="#">LinkedIn</a></li>
          <li><a href="#">Twitter</a></li>
          <li><a href="#">Youtube</a></li>
        </ul>
      </div>
      <div class="col-sm-6 col-md-3 au-footer__navigation-section">
        <h3>Help us improve</h3>
        <p>We are always looking for ways to improve our website.</p>
        <a href="#" class="au-btn au-btn--secondary au-btn--dark standard-gap">Provide feedback</a>
      </div>
    </nav>
    <div class="au-footer__end">
      <div class="row">
        <div class="col-xs-12">
          <p><small>© Commonwealth of Australia</small></p>
        </div>
      </div>
    </div>
  </div>
</footer>`})))()}var cr;function lr(){return(lr=t((()=>{cr=`<ul class="health-footnotes list--remove text--minor">
  <li class="row">
    <span class="col-xs-2 col-sm-1">1</span>
    <span class="col-xs-10 col-sm-11">One study of Tyrannosaurus specimens with tooth marks in the bones attributable to the same genus was presented as evidence of cannibalism.</span>
  </li>
  <li class="row">
    <span class="col-xs-2 col-sm-1">2</span>
    <span class="col-xs-10 col-sm-11">Evidence of intraspecific attack were found by Joseph Peterson and his colleagues in the juvenile Tyrannosaurus nicknamed Jane</span>
  </li>
</ul>`})))()}var ur;function dr(){return(dr=t((()=>{ur=`<header class="au-header au-header--simple pillars-container" role="banner">
  <div class="container">
    <div id="pillars"></div>
    <div class="row">
      <div class="col-sm-5">
        <a href="/" title="Home" rel="home" class="au-header__logo">
          <img
            src="{{path './images/{{ image }}'}}"
            alt="Australia Government Department of Health and Aged Care"
            class="au-header__logo-image au-responsive-media-img"
            width="600"
            height="146"
          />
        </a>
        <div class="au-sronly">
          <p>Australian Government Department of Health and Aged Care</p>
        </div>
      </div>
    </div>
  </div>
</header>`})))()}var ei;function ti(){return(ti=t((()=>{ei=`<header class="au-header pillars-container" role="banner">
  <div class="container">
    <div id="pillars"></div>
    <div class="row">
      <div class="col-xs-12 col-md-6">
        <a href="/" title="Home" rel="home" class="au-header__logo">
          <img
            src="{{path './images/{{ image }}'}}"
            alt="Australia Government Department of Health"
            class="au-header__logo-image au-responsive-media-img"
          />
        </a>
        <div class="au-sronly">
          <p>Australian Government Department of Health and Aged Care</p>
        </div>
      </div>
      <div class="col-xs-12 col-md-6">
        {{> @sub-nav }}
        {{> @search placeholder=searchForm.placeholder id=searchForm.id global=searchForm.global searchLoading=searchForm.searchLoading }}
      </div>
    </div>
  </div>
</header>

{{> @main-nav mainNav }}`})))()}var ni;function ri(){return(ri=t((()=>{ni=`
{{#if modifier}}
  <div class="{{modifier}}">
{{/if}}
{{#if link}}
  <a href="#">
{{/if}}
  <div class="image-outer">
    <div class="image-placeholder" style="max-width: {{width}}px;">
      <div style="padding-top: {{ratio}}%;"></div>
    </div>
    <div class="image-wrapper image-loading">
      <div class="image">
        <img width="{{width}}" height="{{height}}" data-src="{{ path url}}">
      </div>
    </div>
  </div>

{{#if link}}
  </a>
{{/if}}
{{#if modifier}}
  </div>
{{/if}}`})))()}var ii;function ai(){return(ai=t((()=>{ii=`<div class="row au-callout au-callout--secondary au-callout--grid-row">
  <div about="/contacts/cancer-council" typeof="sioc:Item foaf:Document">

    <div class=" col-sm-2 col-xs-3">
      <div class="image--circle">
        <a href="#">
          <img src="{{ path './images/contact-single.png'}}"/>
        </a>
      </div>
    </div>

    <div class=" col-sm-10 col-xs-9">

      <p class="au-display-md">Dinosaur containment hotline</p>
      <p>Call us if you spot a dinosaur on the loose.</p>

      <div class="health-field health-field--label-hidden">

        <div class="health-field__item">
          <div class="health-field health-field--light health-field--inline">
            <div class="health-field__label">
              Switchboard
            </div>
            <div class="health-field__item">
              <span class="svg-inline--fa fa-fw fa-left">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M493.4 24.6l-104-24c-11.3-2.6-22.9 3.3-27.5 13.9l-48 112c-4.2 9.8-1.4 21.3 6.9 28l60.6 49.6c-36 76.7-98.9 140.5-177.2 177.2l-49.6-60.6c-6.8-8.3-18.2-11.1-28-6.9l-112 48C3.9 366.5-2 378.1.6 389.4l24 104C27.1 504.2 36.7 512 48 512c256.1 0 464-207.5 464-464 0-11.2-7.7-20.9-18.6-23.4z"/></svg>
              </span><a href="#">0123 456 789</a>
            </div>
          </div>
        </div>

        <div class="health-field__item">
          <div class="health-field health-field--light health-field--inline">
            <div class="health-field__label">
              After hours
            </div>
            <div class="health-field__item">
              <span class="svg-inline--fa fa-fw fa-left">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M493.4 24.6l-104-24c-11.3-2.6-22.9 3.3-27.5 13.9l-48 112c-4.2 9.8-1.4 21.3 6.9 28l60.6 49.6c-36 76.7-98.9 140.5-177.2 177.2l-49.6-60.6c-6.8-8.3-18.2-11.1-28-6.9l-112 48C3.9 366.5-2 378.1.6 389.4l24 104C27.1 504.2 36.7 512 48 512c256.1 0 464-207.5 464-464 0-11.2-7.7-20.9-18.6-23.4z"/></svg>
              </span><a href="#">0123 456 789</a>
            </div>
          </div>
        </div>

      </div>

      <div class="health-field health-field--label-hidden">
        <div class="health-field__item">
          <span class="svg-inline--fa fa-fw fa-left">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M502.3 190.8c3.9-3.1 9.7-.2 9.7 4.7V400c0 26.5-21.5 48-48 48H48c-26.5 0-48-21.5-48-48V195.6c0-5 5.7-7.8 9.7-4.7 22.4 17.4 52.1 39.5 154.1 113.6 21.1 15.4 56.7 47.8 92.2 47.6 35.7.3 72-32.8 92.3-47.6 102-74.1 131.6-96.3 154-113.7zM256 320c23.2.4 56.6-29.2 73.4-41.4 132.7-96.3 142.8-104.7 173.4-128.7 5.8-4.5 9.2-11.5 9.2-18.9v-19c0-26.5-21.5-48-48-48H48C21.5 64 0 85.5 0 112v19c0 7.4 3.4 14.3 9.2 18.9 30.6 23.9 40.7 32.4 173.4 128.7 16.8 12.2 50.2 41.8 73.4 41.4z"/></svg>
          </span><a href="#">info@dinosaurs-r-us.com.au</a>
        </div>
      </div>

      <div class="health-field health-field--label-hidden">
        <div class="health-field__item">
          <span class="svg-inline--fa fa-fw fa-left">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 496 512"><path d="M248 8C111.03 8 0 119.03 0 256s111.03 248 248 248 248-111.03 248-248S384.97 8 248 8zm82.29 357.6c-3.9 3.88-7.99 7.95-11.31 11.28-2.99 3-5.1 6.7-6.17 10.71-1.51 5.66-2.73 11.38-4.77 16.87l-17.39 46.85c-13.76 3-28 4.69-42.65 4.69v-27.38c1.69-12.62-7.64-36.26-22.63-51.25-6-6-9.37-14.14-9.37-22.63v-32.01c0-11.64-6.27-22.34-16.46-27.97-14.37-7.95-34.81-19.06-48.81-26.11-11.48-5.78-22.1-13.14-31.65-21.75l-.8-.72a114.792 114.792 0 0 1-18.06-20.74c-9.38-13.77-24.66-36.42-34.59-51.14 20.47-45.5 57.36-82.04 103.2-101.89l24.01 12.01C203.48 89.74 216 82.01 216 70.11v-11.3c7.99-1.29 16.12-2.11 24.39-2.42l28.3 28.3c6.25 6.25 6.25 16.38 0 22.63L264 112l-10.34 10.34c-3.12 3.12-3.12 8.19 0 11.31l4.69 4.69c3.12 3.12 3.12 8.19 0 11.31l-8 8a8.008 8.008 0 0 1-5.66 2.34h-8.99c-2.08 0-4.08.81-5.58 2.27l-9.92 9.65a8.008 8.008 0 0 0-1.58 9.31l15.59 31.19c2.66 5.32-1.21 11.58-7.15 11.58h-5.64c-1.93 0-3.79-.7-5.24-1.96l-9.28-8.06a16.017 16.017 0 0 0-15.55-3.1l-31.17 10.39a11.95 11.95 0 0 0-8.17 11.34c0 4.53 2.56 8.66 6.61 10.69l11.08 5.54c9.41 4.71 19.79 7.16 30.31 7.16s22.59 27.29 32 32h66.75c8.49 0 16.62 3.37 22.63 9.37l13.69 13.69a30.503 30.503 0 0 1 8.93 21.57 46.536 46.536 0 0 1-13.72 32.98zM417 274.25c-5.79-1.45-10.84-5-14.15-9.97l-17.98-26.97a23.97 23.97 0 0 1 0-26.62l19.59-29.38c2.32-3.47 5.5-6.29 9.24-8.15l12.98-6.49C440.2 193.59 448 223.87 448 256c0 8.67-.74 17.16-1.82 25.54L417 274.25z"/></svg>
          </span><a href="#">www.dinosaurs-r-us.com.au</a>
        </div>
      </div>

      <div class="health-field">
        <div class="health-field__label">Postal addresses:</div>
        <div class="health-field__item">
          <div>GPO Box 1234</div>
          <div>Sydney NSW 2001</div>
        </div>
      </div>

      <div class="health-field">
        <div class="health-field__label">Street addresses:</div>
        <div class="health-field__item">
          <div>1 Dinosaur Lane</div>
          <div>Sydney NSW 2001</div>
        </div>
      </div>

      <p><a href="#">View contact</a></p>
    </div>

  </div>

</div>`})))()}var oi;function si(){return(si=t((()=>{oi=`<div class="row au-callout au-callout--secondary au-callout--grid-row ">
  <div class=" col-xs-3 col-md-2">
    {{> @image url=image.url width=image.width height=image.height ratio=image.ratio modifier=image.modifier link=image.link }}
  </div>
  <div class=" col-xs-9 col-md-10">
    <p class="au-display-md"><a href="#">Tyrannosaurus factsheet</a></p>
    <p>Tyrannosaurus is a genus of coelurosaurian theropod dinosaur. The species Tyrannosaurus rex (rex meaning
      "king" in Latin), often called T. rex or colloquially T-Rex, is one of the most well-represented of the large
      theropods.</p>
  </div>
</div>`})))()}var ci;function li(){return(li=t((()=>{ci=`<div class="row au-callout au-callout--secondary au-callout--grid-row ">
  <div class=" col-xs-3 col-md-2">
    {{> @video--preview image=image }}
  </div>
  <div class=" col-xs-9 col-md-10">
    <p class="au-display-md"><a href="#">Tyrannosaurus video</a></p>
    <p>Tyrannosaurus is a genus of coelurosaurian theropod dinosaur. The species Tyrannosaurus rex (rex meaning
      "king" in Latin), often called T. rex or colloquially T-Rex, is one of the most well-represented of the large
      theropods.</p>
  </div>
</div>`})))()}var ui;function di(){return(di=t((()=>{ui=`<nav class="au-inpage-nav-links" aria-label="On this page">
  <div class="au-inpage-nav-links__heading">On this page</div>
  <ul>
    <li><a href="#description">Description</a></li>
    <li><a href="#what-can-you-disclose">History of research</a></li>
    <li><a href="#who-can-make-a-disclosure">Amazing facts</a></li>
    <li><a href="#how-to-make-a-disclosure">Getting away from a Tyrannosaurus rex</a></li>
    <li><a href="#what-happens-next">Glossary</a></li>
    <li><a href="#contact">References</a></li>
  </ul>
</nav>`})))()}var ea;function ta(){return(ta=t((()=>{ea=`<span class="form-required">(mandatory)</span>`})))()}var na;function ra(){return(ra=t((()=>{na=`<div class="row">
  <div class=" col-xs-3">
    {{> @image url=image.url link=image.link width=image.width height=image.height ratio=image.ratio modifier=image.modifier }}
  </div>

  <div class="col-xs-9">
    <h2 class="au-display-lg"><a href="#">Why the Tyrannosaurus is the best</a></h2>
    {{> @metadata }}
    <div class="health-field health-field--label-hidden">
      <div class="health-field__item">
        Tyrannosaurus is a genus of coelurosaurian theropod dinosaur. The species Tyrannosaurus rex (rex meaning
        "king" in Latin), often called T. rex or colloquially T-Rex, is one of the most well-represented of the
        large theropods.
      </div>
    </div>
  </div>
</div>`})))()}var ia;function aa(){return(aa=t((()=>{ia=`<ul class="health-listing">
  <li>
    {{> @listing-video image=videoImage }}
  </li>
  <li>
    {{> @listing-publication image=publicationImage }}
  </li>
  <li>
    {{> @listing-video image=videoImage }}
  </li>
  <li>
    {{> @listing-publication image=publicationImage }}
  </li>
  <li>
    {{> @listing-video image=videoImage }}
  </li>
  <li>
    {{> @listing-publication image=publicationImage }}
  </li>
  <li>
    {{> @listing-video image=videoImage }}
  </li>
  <li>
    {{> @listing-publication image=publicationImage }}
  </li>
  <li>
    {{> @listing-video image=videoImage }}
  </li>
  <li>
    {{> @listing-publication image=publicationImage }}
  </li>
</ul>
`})))()}var oa;function sa(){return(sa=t((()=>{oa=`<div class="row">
  <div class=" col-xs-3">
    {{> @video--preview image=image }}
  </div>

  <div class="col-xs-9">
    <h2 class="au-display-lg"><a href="#">Tyrannosaurus</a></h2>
    {{> @metadata }}
    <div class="health-field health-field--label-hidden">
      <div class="health-field__item">
        Tyrannosaurus is a genus of coelurosaurian theropod dinosaur. The species Tyrannosaurus rex (rex meaning
        "king" in Latin), often called T. rex or colloquially T-Rex, is one of the most well-represented of the
        large theropods.
      </div>
    </div>
  </div>
</div>`})))()}var ca;function la(){return(la=t((()=>{ca=`<div class="health-loading{{#if active}} health-loading--active{{/if}}{{#if modifier}} {{modifier}}{{/if}}"></div>`})))()}var ua;function da(){return(da=t((()=>{ua=`<nav class="au-main-nav {{# if modifier }} {{ modifier }}{{/ if }}" aria-label="main">
  <div class="container">
    <div class="row">
      <div class="col-md-12">
        <div id="main-nav-default" class="au-main-nav__content">
          <button aria-controls="main-nav-default" class="au-main-nav__toggle au-main-nav__toggle--open" onclick="return AU.mainNav.Toggle( this )">
            <span class="svg-inline--fa fa-fw">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M16 132h416c8.837 0 16-7.163 16-16V76c0-8.837-7.163-16-16-16H16C7.163 60 0 67.163 0 76v40c0 8.837 7.163 16 16 16zm0 160h416c8.837 0 16-7.163 16-16v-40c0-8.837-7.163-16-16-16H16c-8.837 0-16 7.163-16 16v40c0 8.837 7.163 16 16 16zm0 160h416c8.837 0 16-7.163 16-16v-40c0-8.837-7.163-16-16-16H16c-8.837 0-16 7.163-16 16v40c0 8.837 7.163 16 16 16z"></path></svg>
            </span>
            Menu
          </button>
          <button class="au-main-nav__toggle au-main-nav__toggle--search au-main-nav__toggle--open">
            <span class="svg-inline--fa fa-fw au-main-nav__toggle--search__closed">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M505 442.7L405.3 343c-4.5-4.5-10.6-7-17-7H372c27.6-35.3 44-79.7 44-128C416 93.1 322.9 0 208 0S0 93.1 0 208s93.1 208 208 208c48.3 0 92.7-16.4 128-44v16.3c0 6.4 2.5 12.5 7 17l99.7 99.7c9.4 9.4 24.6 9.4 33.9 0l28.3-28.3c9.4-9.4 9.4-24.6.1-34zM208 336c-70.7 0-128-57.2-128-128 0-70.7 57.2-128 128-128 70.7 0 128 57.2 128 128 0 70.7-57.2 128-128 128z"></path></svg>
            </span>
            <span class="svg-inline--fa fa-fw au-main-nav__toggle--search__open">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 352 512"><path d="M242.72 256l100.07-100.07c12.28-12.28 12.28-32.19 0-44.48l-22.24-22.24c-12.28-12.28-32.19-12.28-44.48 0L176 189.28 75.93 89.21c-12.28-12.28-32.19-12.28-44.48 0L9.21 111.45c-12.28 12.28-12.28 32.19 0 44.48L109.28 256 9.21 356.07c-12.28 12.28-12.28 32.19 0 44.48l22.24 22.24c12.28 12.28 32.2 12.28 44.48 0L176 322.72l100.07 100.07c12.28 12.28 32.2 12.28 44.48 0l22.24-22.24c12.28-12.28 12.28-32.19 0-44.48L242.72 256z"></path></svg>
            </span>
            Search
          </button>
          <div class="au-main-nav__menu">
            <div class="au-main-nav__menu-inner">
              <div class="au-main-nav__focus-trap-top"></div>
              <button aria-controls="main-nav-default" class="au-main-nav__toggle au-main-nav__toggle--close"
                onclick="return AU.mainNav.Toggle( this )">
                <span class="svg-inline--fa fa-fw">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 352 512"><path d="M242.72 256l100.07-100.07c12.28-12.28 12.28-32.19 0-44.48l-22.24-22.24c-12.28-12.28-32.19-12.28-44.48 0L176 189.28 75.93 89.21c-12.28-12.28-32.19-12.28-44.48 0L9.21 111.45c-12.28 12.28-12.28 32.19 0 44.48L109.28 256 9.21 356.07c-12.28 12.28-12.28 32.19 0 44.48l22.24 22.24c12.28 12.28 32.2 12.28 44.48 0L176 322.72l100.07 100.07c12.28 12.28 32.2 12.28 44.48 0l22.24-22.24c12.28-12.28 12.28-32.19 0-44.48L242.72 256z"></path></svg>
                </span>
                Close
              </button>
              <ul class="au-link-list">
                <li class="active"><a href="#" aria-current="page">Home</a></li>
                <li><a href="#">Dinosaurs</a></li>
                <li><a href="#">Interesting facts</a></li>
                <li><a href="#">Resources</a></li>
              </ul>
              <div class="au-main-nav__focus-trap-bottom"></div>
            </div>
          </div>
          <div class="au-main-nav__overlay" aria-controls="main-nav-default" onclick="return AU.mainNav.Toggle( this )">
          </div>
        </div>
      </div>
    </div>
  </div>
</nav>`})))()}var eo;function to(){return(to=t((()=>{eo=`<div class="health-metadata health-metadata--inline au-display-sm--text">
  <div class="health-field health-field--label-hidden">
    <div class="health-field__item">3 April 2019</div>
  </div>
  <div class="health-field health-field--label-hidden">
    <div class="health-field__item">Factsheet</div>
  </div>
</div>`})))()}var no;function ro(){return(ro=t((()=>{no=`<div class="health-pager">
  <h2 class="sr-only">Pages</h2>
  <ul class="au-link-list au-link-list--inline">
    <li><a href="#">« first</a></li>
    <li><a href="#">‹ previous</a></li>
    <li><a href="#">1</a></li>
    <li><a href="#">2</a></li>
    <li><a href="#">3</a></li>
    <li><a href="#">4</a></li>
    <li class="active">5</li>
    <li><a href="#">6</a></li>
    <li><a href="#">7</a></li>
    <li><a href="#">8</a></li>
    <li><a href="#">9</a></li>
    <li>…</li>
    <li><a href="#">next ›</a></li>
    <li><a href="#">last »</a></li>
  </ul>
</div>`})))()}var io;function ao(){return(ao=t((()=>{io=`<div id="quickexit" class="quick-exit">
  <button tabindex="1" class="quick-exit__action">
    <div class="quick-exit__container container">
      <div class="quick-exit__icon">
        <span class="svg-inline--fa fa-fw fa-left">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path
              d="M497 273L329 441c-15 15-41 4.5-41-17v-96H152c-13.3 0-24-10.7-24-24v-96c0-13.3 10.7-24 24-24h136V88c0-21.4 25.9-32 41-17l168 168c9.3 9.4 9.3 24.6 0 34zM192 436v-40c0-6.6-5.4-12-12-12H96c-17.7 0-32-14.3-32-32V160c0-17.7 14.3-32 32-32h84c6.6 0 12-5.4 12-12V76c0-6.6-5.4-12-12-12H96c-53 0-96 43-96 96v192c0 53 43 96 96 96h84c6.6 0 12-5.4 12-12z"
            ></path>
          </svg>
        </span>
      </div>
      <div class="quick-exit__text">
        <div class="quick-exit__title">Quick exit</div>
        <div class="quick-exit__subline">Click anywhere in this banner
          <span class="mobile-hidden">or press
            <span class="quick-exit__subline-key">esc<span
                class="sr-only"
              >ape</span></span></span>
          to exit.
          <a href="https://www.health.gov.au" class="quick-exit__link">What is
            this?</a>
        </div>
      </div>
    </div>
  </button>
</div>`})))()}var oo;function so(){return(so=t((()=>{oo=`<div class="au-form__item">
  <label for="is-this-feedback-for">
    {{radios.label}}
    {{> @label-mandatory }}
  </label>
  <div id="is-this-feedback-for" class="form-radios">
    <div class="au-form__item-type--radio">
      <div class="au-control-input">
        <input required="required" type="radio" id="is-this-feedback-for-1"
               name="submitted[is_this_feedback_for]"
               value="The whole website"
               class="au-control-input__input{{#if error}} error{{/if}}"/>
        <label class="au-control-input__text" for="is-this-feedback-for-1">
          The whole website
        </label>
      </div>
    </div>
    <div class="au-form__item-type--radio">
      <div class="au-control-input">
        <input required="required" type="radio" id="is-this-feedback-for-2"
               name="submitted[is_this_feedback_for]"
               value="The page you were just on"
               class="au-control-input__input{{#if error}} error{{/if}}"/>
        <label class="au-control-input__text" for="is-this-feedback-for-2">
          The page you were just on
        </label>
      </div>
    </div>
  </div>
</div>`})))()}var co;function lo(){return(lo=t((()=>{co=`<ul class="list--remove text--minor standard-gap">
  <li>
    Anderson, J. F.; Hall-Martin, A. J.; Russell, D. (1985). "Long bone circumference and weight in mammals, birds and
    dinosaurs". Journal of Zoology. 207 (1): 53–61
  </li>
  <li>
    Henderson, D. M. (1999-01-01). "Estimating the masses and centers of mass of extinct animals by 3-D mathematical
    slicing". Paleobiology. 25 (1): 88–106.
  </li>
  <li>
    Carr, T. D.; Williamson, T. E. (2004). "Diversity of late Maastrichtian Tyrannosauridae (Dinosauria: Theropoda) from
    western North America". Zoological Journal of the Linnean Society. 142 (4): 479–523
  </li>
</ul>`})))()}var uo;function es(){return(es=t((()=>{uo=`<div class="health-release-status au-body au-body--dark">
  <div class="container">
    <div class="row">
      <div class="col-xs-12">
        <span class="health-release-status__icon{{#if modifier}} health-release-status__icon--{{modifier}}{{/if}}">
          {{status}}
        </span>
        <div class="health-release-status--desktop">
          Welcome to our new website. <a href="#">Learn more about it</a>. This
          is still a work in progress, so please <a href="#">let us know what you
          think</a>.
        </div>
        <div class="health-release-status--mobile">
          Welcome to Health’s new website. <a href="#">Learn more about it</a>.
        </div>
      </div>
    </div>
  </div>
</div>`})))()}var ts;function ns(){return(ns=t((()=>{ts=`<div class="health-search-result">
  <a href="#" class="health-search-result__link">
    <h2 class="au-display-md health-search-result__link-title">
      Tyrannosaurus Rex
    </h2>
  </a>
  <nav class="au-breadcrumbs au-breadcrumbs--flush rs_skip" aria-label="Breadcrumb">
    <ol class="health-search-result__link-path au-link-list au-link-list--inline">
      <li><a href="#">Dinosaurs</a></li>
      <li><a href="#">Theropods</a></li>
    </ol>
  </nav>
  <p class="health-search-result__summary">
    <span class="health-search-result__summary-date">
      16 July 2019
    </span>
    -
    Tyrannosaurus is a genus of coelurosaurian theropod dinosaur. The species Tyrannosaurus rex (rex meaning "king" in
    Latin), often called T. rex or colloquially T-Rex, is one of the most well-represented of the large theropods.
  </p>
  <div class="health-metadata health-metadata--inline text--minor">
    Tags:
    <ul class="au-tags au-tags--inline text--minor">
      <li><a href="#">Dinosaurs</a></li>
      <li><a href="#">Theropods</a></li>
    </ul>
    <br />
    Audience: General public
  </div>
</div>`})))()}var rs;function is(){return(is=t((()=>{rs=`<div class="health-search{{#if global}} health-search--global{{/if}}">
  <form class="au-form">
    <div class="health-search__form__input-wrapper">
      <div class="au-form__item">
        <label class="au-sronly" for="search-field">Search</label>
        <input placeholder="{{placeholder}}"
               class="health-search__form__input au-text-input au-text-input au-text-input--block ui-autocomplete-input"
               size="30" type="text" id="{{id}}" name="funnelback_search_field" value=""
               maxlength="128" autocomplete="off">
      </div>
      {{> @loading loading=searchLoading.loading modifier=searchLoading.modifier link=searchLoading.link }}
    </div>
    <input class="health-search__form__submit au-btn au-btn" type="submit" name="submit" value="Search">
  </form>
</div>

<script language="JavaScript">
  $(document).ready(function () {
    health.searchAutocomplete('#{{id}}', dinosaurData);
  });
<\/script>`})))()}var as;function os(){return(os=t((()=>{as=`<div class="au-form__item">
  <label for="favourite">
    {{label}}
    {{> @label-mandatory }}
  </label>
  <select class="au-select{{#if error}} error{{/if}}" id="favourite">
    <option>Dinosaurs</option>
    <option>Birds</option>
    <option>Mammals</option>
  </select>
</div>
`})))()}var ss;function cs(){return(cs=t((()=>{ss=`<div class="health-separator"></div>`})))()}var ls;function us(){return(us=t((()=>{ls=`<aside class="au-side-nav" aria-label="side navigation">
  <div id="nav-default" class="au-side-nav__content">
    <h2 class="au-sidenav__title"><a href="#">Animals</a></h2>
    <nav>
      <ul class="au-link-list">
        <li><a href="#">Mammals</a></li>
        <li class="collapsed"><a href="#">Reptiles</a></li>
        <li class="collapsed"><a href="#">Insects</a></li>
        <li class="expanded active-trail"><a href="#">Dinosaurs</a>
          <ul class="au-link-list">
            <li><a href="#">Ornithischia</a></li>
            <li><a href="#">Sauropodomorpha </a></li>
            <li class="expanded active-trail"><a href="#">Theropods</a>
              <ul class="au-link-list">
                <li><a href="#" class="active">Tyrannosaurus</a></li>
                <li><a href="#">Massospondylus</a></li>
                <li><a href="#">Baryonyx</a></li>
              </ul>
            </li>
          </ul>
        </li>
        <li><a href="#">Birds</a></li>
      </ul>
    </nav>
  </div>
</aside>`})))()}var ds;function ec(){return(ec=t((()=>{ds=`<nav class="au-skip-link" aria-label="skip links navigation">
  <a class="au-skip-link__link" href="#content">Skip to main content</a>
  <a class="au-skip-link__link" href="#nav">Skip to main navigation</a>
</nav>`})))()}var tc;function nc(){return(nc=t((()=>{tc=`<div class="container standard-gap print--hide">
  <div class="row">
    <p class="col-xs-12">
      <a class="link-help-improve" href="#" rel="nofollow" aria-controls="block-webform-client-block-1291" aria-expanded="false">
        Is there anything wrong with this page?
      </a>
    </p>
  </div>
</div>`})))()}var rc;function ic(){return(ic=t((()=>{rc=` <!--
   Output inline style for image for more granular control
   Preferably add to CSS but this depends on the implementation
-->
<style>
  .health-sub-header--campaign {
    background-image: url('{{ image }}') !important; // reqd to override .au-body--dark bg
  }
</style>

<div class="health-sub-header health-sub-header--campaign au-body au-body--dark">
  <div class="container">
    <div class="row">
      <div class="health-sub-header__content{{ color }} col-sm-7">
        <h1>{{ title }}</h1>
        <p class="au-introduction">
          {{ summary }}
        </p>
        <p>
          <a class="au-btn au-btn--dark au-btn--large" href="#">
            {{ callout }}
          </a>
        </p>
      </div>
    </div>
  </div>
</div>`})))()}var ac;function oc(){return(oc=t((()=>{ac=`
<div class="health-sub-header health-sub-header--dark">
  <div class="container">
    <div class="row">
      <div class="col-xs-12 col-md-8">
        {{> @breadcrumb }}
        <div class="health-sub-header__section-title">
          <a class="au-direction-link au-direction-link--left" href="/about-us">About us</a>
        </div>
        <h1>{{ title }}</h1>
        <p class="au-introduction">
          {{ summary }}
        </p>
      </div>
      <div class="col-xs-12 col-md-4">
        {{> @toolbar }}
      </div>
    </div>
  </div>
</div>

<style>.health-sub-header.health-sub-header--dark .health-toolbar .au-btn.au-btn--tertiary{color: #FFF;}</style>`})))()}var sc;function cc(){return(cc=t((()=>{sc=`<div class="health-sub-nav text--align-right">
  <h3 class="au-sronly">Sub menu</h3>
  <ul class="au-link-list au-link-list--inline">
    <li><a href="#">Link 1</a></li>
    <li><a href="#">Link 2</a></li>
    <li><a href="#">Link 3</a></li>
  </ul>
</div>`})))()}var Q;function lc(){return(lc=t((()=>{Q=`<div class="health-table__responsive">
  <table class="health-table{{#if modifier}}{{modifier}}{{/if}}">
    <caption><p class="au-display-sm">Comparison of dinosaur sizes</p></caption>
    <tbody>
    <tr>
      <th>Dinosaur</th>
      <th>Weight</th>
      <th>Length</th>
    </tr>
    <tr>
      <td>Spinosaurus
        <sup class="health-footnotes__links">
          [<span class="health-footnotes__link" title="Sizes are given with a range, where possible, of estimates that have not been contradicted by more recent studies">1</span>]
        </sup>
      </td>
      <td>21 tonnes</td>
      <td>18 meters</td>
    </tr>
    <tr>
      <td>Tyrannosaurus rex</td>
      <td>18 tonnes</td>
      <td>13 meters</td>
    </tr>
    <tr>
      <td>Carcharodontosaurus</td>
      <td>15 tonnes</td>
      <td>14 meters</td>
    </tr>
    <tr>
      <td>Giganotosaurus</td>
      <td>14 tonnes</td>
      <td>14 meters</td>
    </tr>
    <tr>
      <td>Acrocanthosaurus
        <sup class="health-footnotes__links">
          [<span class="health-footnotes__link" title="Sauropodomorph size is difficult to estimate given their usually fragmentary state of preservation">2</span>]
        </sup>
      </td>
      <td>7 tonnes</td>
      <td>11 meters</td>
    </tr>
    </tbody>
    <tfoot>
    <tr>
      <td colspan="3">
        <ul class="health-footnotes list--remove text--minor">
          <li class="row">
            <span class="col-xs-1">1</span>
            <span class="col-xs-11">One study of Tyrannosaurus specimens with tooth marks in the bones attributable to the same genus was presented as evidence of cannibalism.</span>
          </li>
          <li class="row">
            <span class="col-xs-1">2</span>
            <span class="col-xs-11">Evidence of intraspecific attack were found by Joseph Peterson and his colleagues in the juvenile Tyrannosaurus nicknamed Jane</span>
          </li>
        </ul>
      </td>
    </tr>
    </tfoot>
  </table>
</div>`})))()}var uc;function dc(){return(dc=t((()=>{uc=`<div class="au-form__item">
  <label for="email">
    {{label}}
    {{> @label-mandatory }}
  </label>
  <div class="au-form__item-description">
    Please do not include any personal or financial information
  </div>
  <textarea class="au-text-input au-text-input--block{{#if error}} error{{/if}}" id="description" name="description" maxlength="1200"></textarea>
</div>

<script language="JavaScript">
  $(document).ready(function () {
    health.fieldLengthCounter('#description');
  });
<\/script>
`})))()}var el;function tl(){return(tl=t((()=>{el=`<div class="au-form__item">
  <label for="email">
    {{label}}
    {{> @label-mandatory }}
  </label>
  <div class="au-form__item-description">
    Health will not share this email. It will only be used to contact you regarding your feedback.
  </div>
  <input class="au-text-input au-text-input--block{{#if error}} error{{/if}}" type="email" id="email" name="email" maxlength="50">
</div>

<script language="JavaScript">
  $(document).ready(function () {
    health.fieldLengthCounter('#email');
  });
<\/script>
`})))()}var nl;function rl(){return(rl=t((()=>{nl=`<div class="health-toolbar">
  <ul class="health-toolbar__items au-link-list au-link-list--inline">
    <li>
      <button id="health-toolbar__listen" href="#" class="au-btn au-btn--tertiary">
        <span class="svg-inline--fa fa-fw fa-left">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512">
            <path
              d="M215.03 71.05L126.06 160H24c-13.26 0-24 10.74-24 24v144c0 13.25 10.74 24 24 24h102.06l88.97 88.95c15.03 15.03 40.97 4.47 40.97-16.97V88.02c0-21.46-25.96-31.98-40.97-16.97zm233.32-51.08c-11.17-7.33-26.18-4.24-33.51 6.95-7.34 11.17-4.22 26.18 6.95 33.51 66.27 43.49 105.82 116.6 105.82 195.58 0 78.98-39.55 152.09-105.82 195.58-11.17 7.32-14.29 22.34-6.95 33.5 7.04 10.71 21.93 14.56 33.51 6.95C528.27 439.58 576 351.33 576 256S528.27 72.43 448.35 19.97zM480 256c0-63.53-32.06-121.94-85.77-156.24-11.19-7.14-26.03-3.82-33.12 7.46s-3.78 26.21 7.41 33.36C408.27 165.97 432 209.11 432 256s-23.73 90.03-63.48 115.42c-11.19 7.14-14.5 22.07-7.41 33.36 6.51 10.36 21.12 15.14 33.12 7.46C447.94 377.94 480 319.54 480 256zm-141.77-76.87c-11.58-6.33-26.19-2.16-32.61 9.45-6.39 11.61-2.16 26.2 9.45 32.61C327.98 228.28 336 241.63 336 256c0 14.38-8.02 27.72-20.92 34.81-11.61 6.41-15.84 21-9.45 32.61 6.43 11.66 21.05 15.8 32.61 9.45 28.23-15.55 45.77-45 45.77-76.88s-17.54-61.32-45.78-76.86z">
            </path>
          </svg>
        </span>Listen
      </button>
    </li>
    <li>
      <button id="health-toolbar__print" class="au-btn au-btn--tertiary">
        <span class="svg-inline--fa fa-fw fa-left">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
            <path
              d="M448 192V77.25c0-8.49-3.37-16.62-9.37-22.63L393.37 9.37c-6-6-14.14-9.37-22.63-9.37H96C78.33 0 64 14.33 64 32v160c-35.35 0-64 28.65-64 64v112c0 8.84 7.16 16 16 16h48v96c0 17.67 14.33 32 32 32h320c17.67 0 32-14.33 32-32v-96h48c8.84 0 16-7.16 16-16V256c0-35.35-28.65-64-64-64zm-64 256H128v-96h256v96zm0-224H128V64h192v48c0 8.84 7.16 16 16 16h48v96zm48 72c-13.25 0-24-10.75-24-24 0-13.26 10.75-24 24-24s24 10.74 24 24c0 13.25-10.75 24-24 24z">
            </path>
          </svg>
        </span>Print
      </button>
    </li>
    <li>
      <button id="health-toolbar__share" class="au-btn au-btn--tertiary">
        <span class="svg-inline--fa fa-fw fa-left">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
            <path
              d="M352 320c-22.608 0-43.387 7.819-59.79 20.895l-102.486-64.054a96.551 96.551 0 0 0 0-41.683l102.486-64.054C308.613 184.181 329.392 192 352 192c53.019 0 96-42.981 96-96S405.019 0 352 0s-96 42.981-96 96c0 7.158.79 14.13 2.276 20.841L155.79 180.895C139.387 167.819 118.608 160 96 160c-53.019 0-96 42.981-96 96s42.981 96 96 96c22.608 0 43.387-7.819 59.79-20.895l102.486 64.054A96.301 96.301 0 0 0 256 416c0 53.019 42.981 96 96 96s96-42.981 96-96-42.981-96-96-96z">
            </path>
          </svg>
        </span>Share
      </button>
      <div id="health-share-menu">
        <ul class="au-link-list">
          <li>
            <span class="svg-inline--fa fa-fw"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                <path
                  d="M459.37 151.716c.325 4.548.325 9.097.325 13.645 0 138.72-105.583 298.558-298.558 298.558-59.452 0-114.68-17.219-161.137-47.106 8.447.974 16.568 1.299 25.34 1.299 49.055 0 94.213-16.568 130.274-44.832-46.132-.975-84.792-31.188-98.112-72.772 6.498.974 12.995 1.624 19.818 1.624 9.421 0 18.843-1.3 27.614-3.573-48.081-9.747-84.143-51.98-84.143-102.985v-1.299c13.969 7.797 30.214 12.67 47.431 13.319-28.264-18.843-46.781-51.005-46.781-87.391 0-19.492 5.197-37.36 14.294-52.954 51.655 63.675 129.3 105.258 216.365 109.807-1.624-7.797-2.599-15.918-2.599-24.04 0-57.828 46.782-104.934 104.934-104.934 30.213 0 57.502 12.67 76.67 33.137 23.715-4.548 46.456-13.32 66.599-25.34-7.798 24.366-24.366 44.833-46.132 57.827 21.117-2.273 41.584-8.122 60.426-16.243-14.292 20.791-32.161 39.308-52.628 54.253z">
                </path>
              </svg></span>
            <a href="#">X (Twitter)</a>
          </li>
          <li>
            <span class="svg-inline--fa fa-fw"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512">
                <path
                  d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z">
                </path>
              </svg></span>
            <a href="#">Facebook</a>
          </li>
          <li>
            <span class="svg-inline--fa fa-fw"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                <path
                  d="M502.3 190.8c3.9-3.1 9.7-.2 9.7 4.7V400c0 26.5-21.5 48-48 48H48c-26.5 0-48-21.5-48-48V195.6c0-5 5.7-7.8 9.7-4.7 22.4 17.4 52.1 39.5 154.1 113.6 21.1 15.4 56.7 47.8 92.2 47.6 35.7.3 72-32.8 92.3-47.6 102-74.1 131.6-96.3 154-113.7zM256 320c23.2.4 56.6-29.2 73.4-41.4 132.7-96.3 142.8-104.7 173.4-128.7 5.8-4.5 9.2-11.5 9.2-18.9v-19c0-26.5-21.5-48-48-48H48C21.5 64 0 85.5 0 112v19c0 7.4 3.4 14.3 9.2 18.9 30.6 23.9 40.7 32.4 173.4 128.7 16.8 12.2 50.2 41.8 73.4 41.4z">
                </path>
              </svg></span>
            <a href="#">Email</a>
          </li>
        </ul>
      </div>
    </li>
  </ul>
</div>

<div id="health-tooltip" class="health-tooltip">
    <div class="health-tooltip__content"></div>
</div>

<script language="JavaScript">
  (function ($) {
    $(document).ready(function() {
      var element = document.getElementById("health-toolbar__share");
      health.tooltip(element, {
        html: document.getElementById("health-share-menu").outerHTML,
        triggerOn: 'click'
      });
    });
  })(jQuery);
<\/script>
`})))()}var il;function al(){return(al=t((()=>{il=`<div class="health-video">
  <div class="health-video__preview">
    {{> @image image }}
    <div class="health-video__preview__length health-video__preview__length--small">
      <span class="svg-inline--fa">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M256 8C119 8 8 119 8 256s111 248 248 248 248-111 248-248S393 8 256 8zm0 448c-110.5 0-200-89.5-200-200S145.5 56 256 56s200 89.5 200 200-89.5 200-200 200zm61.8-104.4l-84.9-61.7c-3.1-2.3-4.9-5.9-4.9-9.7V116c0-6.6 5.4-12 12-12h32c6.6 0 12 5.4 12 12v141.7l66.8 48.6c5.4 3.9 6.5 11.4 2.6 16.8L334.6 349c-3.9 5.3-11.4 6.5-16.8 2.6z"/></svg>
      </span>
      3:35
    </div>
  </div>
</div>`})))()}var ol;function $(){return($=t((()=>{ol=`<div class="health-video">
  <div class="health-video__preview">
    <a class="health-video__preview__link" href="" data-youtubeid="soDUaoPKcjY">
      <div class="au-responsive-media-img">
        <img src="{{ path "https://picsum.photos/id/867/1600/900" }}">
      </div>
      <div class="health-video__preview__play-button">
        <span class="svg-inline--fa">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><path
            d="M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z"/></svg>
        </span>
      </div>
    </a>
    <div class="au-video__preview__length health-video__preview__length">
      <span class="svg-inline--fa">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M256 8C119 8 8 119 8 256s111 248 248 248 248-111 248-248S393 8 256 8zm0 448c-110.5 0-200-89.5-200-200S145.5 56 256 56s200 89.5 200 200-89.5 200-200 200zm61.8-104.4l-84.9-61.7c-3.1-2.3-4.9-5.9-4.9-9.7V116c0-6.6 5.4-12 12-12h32c6.6 0 12 5.4 12 12v141.7l66.8 48.6c5.4 3.9 6.5 11.4 2.6 16.8L334.6 349c-3.9 5.3-11.4 6.5-16.8 2.6z"/></svg>
      </span>
      3:35
    </div>
  </div>
</div>

<section class="health-video__transcript au-accordion">
    <button class="au-accordion__title js-au-accordion au-accordion--closed"
            aria-controls="accordion-default"
            aria-expanded="false"
            onclick="return AU.accordion.Toggle( this )">
        {{ accordion.title }}
    </button>

    <div class="au-accordion__body au-accordion--closed" id="accordion-default">
        <div class="au-accordion__body-wrapper">
          {{{ accordion.content }}}
        </div>
    </div>
</section>`})))()}var sl;function cl(){return(cl=t((()=>{E(),O(),A(),M(),P(),I(),R(),B(),H(),W(),K(),J(),X(),lt(),dt(),en(),nn(),an(),sn(),ln(),dn(),tr(),rr(),ar(),sr(),lr(),dr(),ti(),ri(),ai(),si(),li(),di(),ta(),ra(),aa(),sa(),la(),da(),to(),ro(),ao(),so(),lo(),es(),ns(),is(),os(),cs(),us(),ec(),nc(),ic(),oc(),cc(),lc(),dc(),tl(),rl(),al(),$(),sl={"@accordion-group":T,"@back-to-top":D,"@band--cards-call-to-action":k,"@band--cards-image":j,"@band--cards-resources":N,"@band--featured":F,"@band--hotline":L,"@band--statistics":z,"@band--video-listing":V,"@book-nav":U,"@breadcrumb":G,"@button":Y,"@button--sticky":q,"@callout":ct,"@card":Z,"@card--horizontal":Z,"@card--without-image":tn,"@checkboxes":rn,"@facet":cn,"@field--inline":un,"@figure":er,"@file":nr,"@filter":ir,"@footer":or,"@footnotes":cr,"@header":ei,"@header--simple":ur,"@image":ni,"@inline-reference":oi,"@inline-reference--contact":ii,"@inline-reference--video":ci,"@inpage-nav":ui,"@label-mandatory":ea,"@link--call-to-action-list":ut,"@listing":ia,"@listing-publication":na,"@listing-video":oa,"@lists--definition-list":on,"@loading":ca,"@main-nav":ua,"@metadata":eo,"@pager":no,"@quick-exit":io,"@radios":oo,"@references":co,"@release-status":uo,"@search":rs,"@search-result":ts,"@select":as,"@separator":ss,"@side-nav":ls,"@skip":ds,"@something-wrong":tc,"@sub-header":ac,"@sub-header--campaign":rc,"@sub-nav":sc,"@table":Q,"@text--counter":el,"@text-area--counter":uc,"@toolbar":nl,"@video":ol,"@video--preview":il}})))()}function ll(e,t={}){let n=ul.default.create();return n.registerPartial({...sl,...t}),n.registerHelper(`path`,function(e){return n.compile(e)(this)}),n.compile(e)}var ul;function dl(){return(dl=t((()=>{ul=e(st()),cl()})))()}var eu,tu;function nu(){return(nu=t((()=>{eu=e=>`
    <div class="au-body au-grid">
      <div class="container">
        <div class="row">
          ${e()}
        </div>
      </div>
    </div>
  `,tu=e=>`<div class="au-body au-grid">${e()}</div>`})))()}export{ia as $,H as $t,is as A,cn as At,ao as B,dt as Bt,rc as C,ar as Ct,ss as D,tr as Dt,cs as E,er as Et,uo as F,an as Ft,eo as G,X as Gt,ro as H,ct as Ht,lo as I,tn as It,la as J,G as Jt,da as K,q as Kt,co as L,nn as Lt,ns as M,sn as Mt,ts as N,on as Nt,os as O,un as Ot,es as P,rn as Pt,aa as Q,V as Qt,so as R,Z as Rt,ic as S,ir as St,ls as T,rr as Tt,no as U,lt as Ut,io as V,ut as Vt,to as W,Y as Wt,oa as X,U as Xt,ca as Y,K as Yt,sa as Z,W as Zt,Q as _,dr as _t,dl as a,I as an,ui as at,oc as b,or as bt,al as c,j as cn,si as ct,nl as d,A as dn,ii as dt,z as en,na as et,tl as f,D as fn,ni as ft,lc as g,ur as gt,uc as h,E as hn,ti as ht,ll as i,F as in,di as it,rs as j,ln as jt,as as k,dn as kt,il as l,M as ln,oi as lt,dc as m,T as mn,ei as mt,tu as n,L as nn,ta as nt,$ as o,N as on,li as ot,el as p,O as pn,ri as pt,ua as q,J as qt,nu as r,R as rn,ea as rt,ol as s,P as sn,ci as st,eu as t,B as tn,ra as tt,rl as u,k as un,ai as ut,cc as v,cr as vt,us as w,nr as wt,ac as x,sr as xt,sc as y,lr as yt,oo as z,en as zt};