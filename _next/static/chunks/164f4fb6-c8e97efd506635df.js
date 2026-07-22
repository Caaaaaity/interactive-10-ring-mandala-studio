"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[930],{26597:(t,e,r)=>{r.d(e,{uE:()=>q});var n=r(86608),i=r(61260),a=function(){return"undefined"!=typeof window?window:void 0!==r.g?r.g:"undefined"!=typeof self?self:this}();function o(){a.console&&"function"==typeof a.console.log&&a.console.log.apply(a.console,arguments)}var s={log:o,warn:function(t){a.console&&("function"==typeof a.console.warn?a.console.warn.apply(a.console,arguments):o.call(null,arguments))},error:function(t){a.console&&("function"==typeof a.console.error?a.console.error.apply(a.console,arguments):o(t))}};function c(t,e,r){var n=new XMLHttpRequest;n.open("GET",t),n.responseType="blob",n.onload=function(){d(n.response,e,r)},n.onerror=function(){s.error("could not download file")},n.send()}function u(t){var e=new XMLHttpRequest;e.open("HEAD",t,!1);try{e.send()}catch(t){}return e.status>=200&&e.status<=299}function h(t){try{t.dispatchEvent(new MouseEvent("click"))}catch(r){var e=document.createEvent("MouseEvents");e.initMouseEvent("click",!0,!0,window,0,0,0,80,20,!1,!1,!1,!1,0,null),t.dispatchEvent(e)}}var l,f,d=a.saveAs||("object"!==("undefined"==typeof window?"undefined":(0,n.A)(window))||window!==a?function(){}:"undefined"!=typeof HTMLAnchorElement&&"download"in HTMLAnchorElement.prototype?function(t,e,r){var n=a.URL||a.webkitURL,i=document.createElement("a");i.download=e=e||t.name||"download",i.rel="noopener","string"==typeof t?(i.href=t,i.origin!==location.origin?u(i.href)?c(t,e,r):h(i,i.target="_blank"):h(i)):(i.href=n.createObjectURL(t),setTimeout(function(){n.revokeObjectURL(i.href)},4e4),setTimeout(function(){h(i)},0))}:"msSaveOrOpenBlob"in navigator?function(t,e,r){if(e=e||t.name||"download","string"==typeof t)if(u(t))c(t,e,r);else{var i,a=document.createElement("a");a.href=t,a.target="_blank",setTimeout(function(){h(a)})}else navigator.msSaveOrOpenBlob((void 0===(i=r)?i={autoBom:!1}:"object"!==(0,n.A)(i)&&(s.warn("Deprecated: Expected third argument to be a object"),i={autoBom:!i}),i.autoBom&&/^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(t.type)?new Blob([String.fromCharCode(65279),t],{type:t.type}):t),e)}:function(t,e,r,i){if((i=i||open("","_blank"))&&(i.document.title=i.document.body.innerText="downloading..."),"string"==typeof t)return c(t,e,r);var o="application/octet-stream"===t.type,s=/constructor/i.test(a.HTMLElement)||a.safari,u=/CriOS\/[\d]+/.test(navigator.userAgent);if((u||o&&s)&&"object"===("undefined"==typeof FileReader?"undefined":(0,n.A)(FileReader))){var h=new FileReader;h.onloadend=function(){var t=h.result;t=u?t:t.replace(/^data:[^;]*;/,"data:attachment/file;"),i?i.location.href=t:location=t,i=null},h.readAsDataURL(t)}else{var l=a.URL||a.webkitURL,f=l.createObjectURL(t);i?i.location=f:location.href=f,i=null,setTimeout(function(){l.revokeObjectURL(f)},4e4)}});function p(t){var e;t=t||"",this.ok=!1,"#"==t.charAt(0)&&(t=t.substr(1,6)),t=({aliceblue:"f0f8ff",antiquewhite:"faebd7",aqua:"00ffff",aquamarine:"7fffd4",azure:"f0ffff",beige:"f5f5dc",bisque:"ffe4c4",black:"000000",blanchedalmond:"ffebcd",blue:"0000ff",blueviolet:"8a2be2",brown:"a52a2a",burlywood:"deb887",cadetblue:"5f9ea0",chartreuse:"7fff00",chocolate:"d2691e",coral:"ff7f50",cornflowerblue:"6495ed",cornsilk:"fff8dc",crimson:"dc143c",cyan:"00ffff",darkblue:"00008b",darkcyan:"008b8b",darkgoldenrod:"b8860b",darkgray:"a9a9a9",darkgreen:"006400",darkkhaki:"bdb76b",darkmagenta:"8b008b",darkolivegreen:"556b2f",darkorange:"ff8c00",darkorchid:"9932cc",darkred:"8b0000",darksalmon:"e9967a",darkseagreen:"8fbc8f",darkslateblue:"483d8b",darkslategray:"2f4f4f",darkturquoise:"00ced1",darkviolet:"9400d3",deeppink:"ff1493",deepskyblue:"00bfff",dimgray:"696969",dodgerblue:"1e90ff",feldspar:"d19275",firebrick:"b22222",floralwhite:"fffaf0",forestgreen:"228b22",fuchsia:"ff00ff",gainsboro:"dcdcdc",ghostwhite:"f8f8ff",gold:"ffd700",goldenrod:"daa520",gray:"808080",green:"008000",greenyellow:"adff2f",honeydew:"f0fff0",hotpink:"ff69b4",indianred:"cd5c5c",indigo:"4b0082",ivory:"fffff0",khaki:"f0e68c",lavender:"e6e6fa",lavenderblush:"fff0f5",lawngreen:"7cfc00",lemonchiffon:"fffacd",lightblue:"add8e6",lightcoral:"f08080",lightcyan:"e0ffff",lightgoldenrodyellow:"fafad2",lightgrey:"d3d3d3",lightgreen:"90ee90",lightpink:"ffb6c1",lightsalmon:"ffa07a",lightseagreen:"20b2aa",lightskyblue:"87cefa",lightslateblue:"8470ff",lightslategray:"778899",lightsteelblue:"b0c4de",lightyellow:"ffffe0",lime:"00ff00",limegreen:"32cd32",linen:"faf0e6",magenta:"ff00ff",maroon:"800000",mediumaquamarine:"66cdaa",mediumblue:"0000cd",mediumorchid:"ba55d3",mediumpurple:"9370d8",mediumseagreen:"3cb371",mediumslateblue:"7b68ee",mediumspringgreen:"00fa9a",mediumturquoise:"48d1cc",mediumvioletred:"c71585",midnightblue:"191970",mintcream:"f5fffa",mistyrose:"ffe4e1",moccasin:"ffe4b5",navajowhite:"ffdead",navy:"000080",oldlace:"fdf5e6",olive:"808000",olivedrab:"6b8e23",orange:"ffa500",orangered:"ff4500",orchid:"da70d6",palegoldenrod:"eee8aa",palegreen:"98fb98",paleturquoise:"afeeee",palevioletred:"d87093",papayawhip:"ffefd5",peachpuff:"ffdab9",peru:"cd853f",pink:"ffc0cb",plum:"dda0dd",powderblue:"b0e0e6",purple:"800080",red:"ff0000",rosybrown:"bc8f8f",royalblue:"4169e1",saddlebrown:"8b4513",salmon:"fa8072",sandybrown:"f4a460",seagreen:"2e8b57",seashell:"fff5ee",sienna:"a0522d",silver:"c0c0c0",skyblue:"87ceeb",slateblue:"6a5acd",slategray:"708090",snow:"fffafa",springgreen:"00ff7f",steelblue:"4682b4",tan:"d2b48c",teal:"008080",thistle:"d8bfd8",tomato:"ff6347",turquoise:"40e0d0",violet:"ee82ee",violetred:"d02090",wheat:"f5deb3",white:"ffffff",whitesmoke:"f5f5f5",yellow:"ffff00",yellowgreen:"9acd32"})[t=(t=t.replace(/ /g,"")).toLowerCase()]||t;for(var r=[{re:/^rgb\((\d{1,3}),\s*(\d{1,3}),\s*(\d{1,3})\)$/,example:["rgb(123, 234, 45)","rgb(255,234,245)"],process:function(t){return[parseInt(t[1]),parseInt(t[2]),parseInt(t[3])]}},{re:/^(\w{2})(\w{2})(\w{2})$/,example:["#00ff00","336699"],process:function(t){return[parseInt(t[1],16),parseInt(t[2],16),parseInt(t[3],16)]}},{re:/^(\w{1})(\w{1})(\w{1})$/,example:["#fb0","f0f"],process:function(t){return[parseInt(t[1]+t[1],16),parseInt(t[2]+t[2],16),parseInt(t[3]+t[3],16)]}}],n=0;n<r.length;n++){var i=r[n].re,a=r[n].process,o=i.exec(t);o&&(e=a(o),this.r=e[0],this.g=e[1],this.b=e[2],this.ok=!0)}this.r=this.r<0||isNaN(this.r)?0:this.r>255?255:this.r,this.g=this.g<0||isNaN(this.g)?0:this.g>255?255:this.g,this.b=this.b<0||isNaN(this.b)?0:this.b>255?255:this.b,this.toRGB=function(){return"rgb("+this.r+", "+this.g+", "+this.b+")"},this.toHex=function(){var t=this.r.toString(16),e=this.g.toString(16),r=this.b.toString(16);return 1==t.length&&(t="0"+t),1==e.length&&(e="0"+e),1==r.length&&(r="0"+r),"#"+t+e+r}}function g(t,e){var r=t[0],n=t[1],i=t[2],a=t[3];r=v(r,n,i,a,e[0],7,-0x28955b88),a=v(a,r,n,i,e[1],12,-0x173848aa),i=v(i,a,r,n,e[2],17,0x242070db),n=v(n,i,a,r,e[3],22,-0x3e423112),r=v(r,n,i,a,e[4],7,-0xa83f051),a=v(a,r,n,i,e[5],12,0x4787c62a),i=v(i,a,r,n,e[6],17,-0x57cfb9ed),n=v(n,i,a,r,e[7],22,-0x2b96aff),r=v(r,n,i,a,e[8],7,0x698098d8),a=v(a,r,n,i,e[9],12,-0x74bb0851),i=v(i,a,r,n,e[10],17,-42063),n=v(n,i,a,r,e[11],22,-0x76a32842),r=v(r,n,i,a,e[12],7,0x6b901122),a=v(a,r,n,i,e[13],12,-0x2678e6d),i=v(i,a,r,n,e[14],17,-0x5986bc72),r=b(r,n=v(n,i,a,r,e[15],22,0x49b40821),i,a,e[1],5,-0x9e1da9e),a=b(a,r,n,i,e[6],9,-0x3fbf4cc0),i=b(i,a,r,n,e[11],14,0x265e5a51),n=b(n,i,a,r,e[0],20,-0x16493856),r=b(r,n,i,a,e[5],5,-0x29d0efa3),a=b(a,r,n,i,e[10],9,0x2441453),i=b(i,a,r,n,e[15],14,-0x275e197f),n=b(n,i,a,r,e[4],20,-0x182c0438),r=b(r,n,i,a,e[9],5,0x21e1cde6),a=b(a,r,n,i,e[14],9,-0x3cc8f82a),i=b(i,a,r,n,e[3],14,-0xb2af279),n=b(n,i,a,r,e[8],20,0x455a14ed),r=b(r,n,i,a,e[13],5,-0x561c16fb),a=b(a,r,n,i,e[2],9,-0x3105c08),i=b(i,a,r,n,e[7],14,0x676f02d9),r=y(r,n=b(n,i,a,r,e[12],20,-0x72d5b376),i,a,e[5],4,-378558),a=y(a,r,n,i,e[8],11,-0x788e097f),i=y(i,a,r,n,e[11],16,0x6d9d6122),n=y(n,i,a,r,e[14],23,-0x21ac7f4),r=y(r,n,i,a,e[1],4,-0x5b4115bc),a=y(a,r,n,i,e[4],11,0x4bdecfa9),i=y(i,a,r,n,e[7],16,-0x944b4a0),n=y(n,i,a,r,e[10],23,-0x41404390),r=y(r,n,i,a,e[13],4,0x289b7ec6),a=y(a,r,n,i,e[0],11,-0x155ed806),i=y(i,a,r,n,e[3],16,-0x2b10cf7b),n=y(n,i,a,r,e[6],23,0x4881d05),r=y(r,n,i,a,e[9],4,-0x262b2fc7),a=y(a,r,n,i,e[12],11,-0x1924661b),i=y(i,a,r,n,e[15],16,0x1fa27cf8),r=w(r,n=y(n,i,a,r,e[2],23,-0x3b53a99b),i,a,e[0],6,-0xbd6ddbc),a=w(a,r,n,i,e[7],10,0x432aff97),i=w(i,a,r,n,e[14],15,-0x546bdc59),n=w(n,i,a,r,e[5],21,-0x36c5fc7),r=w(r,n,i,a,e[12],6,0x655b59c3),a=w(a,r,n,i,e[3],10,-0x70f3336e),i=w(i,a,r,n,e[10],15,-1051523),n=w(n,i,a,r,e[1],21,-0x7a7ba22f),r=w(r,n,i,a,e[8],6,0x6fa87e4f),a=w(a,r,n,i,e[15],10,-0x1d31920),i=w(i,a,r,n,e[6],15,-0x5cfebcec),n=w(n,i,a,r,e[13],21,0x4e0811a1),r=w(r,n,i,a,e[4],6,-0x8ac817e),a=w(a,r,n,i,e[11],10,-0x42c50dcb),i=w(i,a,r,n,e[2],15,0x2ad7d2bb),n=w(n,i,a,r,e[9],21,-0x14792c6f),t[0]=_(r,t[0]),t[1]=_(n,t[1]),t[2]=_(i,t[2]),t[3]=_(a,t[3])}function m(t,e,r,n,i,a){return e=_(_(e,t),_(n,a)),_(e<<i|e>>>32-i,r)}function v(t,e,r,n,i,a,o){return m(e&r|~e&n,t,e,i,a,o)}function b(t,e,r,n,i,a,o){return m(e&n|r&~n,t,e,i,a,o)}function y(t,e,r,n,i,a,o){return m(e^r^n,t,e,i,a,o)}function w(t,e,r,n,i,a,o){return m(r^(e|~n),t,e,i,a,o)}function x(t){var e,r=t.length,n=[0x67452301,-0x10325477,-0x67452302,0x10325476];for(e=64;e<=t.length;e+=64)g(n,function(t){var e,r=[];for(e=0;e<64;e+=4)r[e>>2]=t.charCodeAt(e)+(t.charCodeAt(e+1)<<8)+(t.charCodeAt(e+2)<<16)+(t.charCodeAt(e+3)<<24);return r}(t.substring(e-64,e)));t=t.substring(e-64);var i=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];for(e=0;e<t.length;e++)i[e>>2]|=t.charCodeAt(e)<<(e%4<<3);if(i[e>>2]|=128<<(e%4<<3),e>55)for(g(n,i),e=0;e<16;e++)i[e]=0;return i[14]=8*r,g(n,i),n}l=a.atob.bind(a),f=a.btoa.bind(a);var N="0123456789abcdef".split("");function L(t){return String.fromCharCode((255&t)>>0,(65280&t)>>8,(0xff0000&t)>>16,(0xff000000&t)>>24)}function A(t){return x(t).map(L).join("")}var S="5d41402abc4b2a76b9719d911017c592"!=function(t){for(var e=0;e<t.length;e++)t[e]=function(t){for(var e="",r=0;r<4;r++)e+=N[t>>8*r+4&15]+N[t>>8*r&15];return e}(t[e]);return t.join("")}(x("hello"));function _(t,e){if(S){var r=(65535&t)+(65535&e);return(t>>16)+(e>>16)+(r>>16)<<16|65535&r}return t+e&0xffffffff}function P(t,e){if(t!==r){for(var r,n,i=Array(1+(256/t.length>>0)+1).join(t),a=[],o=0;o<256;o++)a[o]=o;var s=0;for(o=0;o<256;o++){var c=a[o];s=(s+c+i.charCodeAt(o))%256,a[o]=a[s],a[s]=c}r=t,n=a}else a=n;var u=e.length,h=0,l=0,f="";for(o=0;o<u;o++)l=(l+(c=a[h=(h+1)%256]))%256,a[h]=a[l],a[l]=c,i=a[(a[h]+a[l])%256],f+=String.fromCharCode(e.charCodeAt(o)^i);return f}var k={print:4,modify:8,copy:16,"annot-forms":32};function I(t,e,r,n){this.v=1,this.r=2;var i=192;t.forEach(function(t){if(void 0!==k.perm)throw Error("Invalid permission: "+t);i+=k[t]}),this.padding="(\xbfN^Nu\x8aAd\0NV\xff\xfa\x01\b..\0\xb6\xd0h>\x80/\f\xa9\xfedSiz";var a=(e+this.padding).substr(0,32),o=(r+this.padding).substr(0,32);this.O=this.processOwnerPassword(a,o),this.P=-(1+(255^i)),this.encryptionKey=A(a+this.O+this.lsbFirstWord(this.P)+this.hexToBytes(n)).substr(0,5),this.U=P(this.encryptionKey,this.padding)}function F(t){if(/[^\u0000-\u00ff]/.test(t))throw Error("Invalid PDF Name Object: "+t+", Only accept ASCII characters.");for(var e="",r=t.length,n=0;n<r;n++){var i=t.charCodeAt(n);i<33||35===i||37===i||40===i||41===i||47===i||60===i||62===i||91===i||93===i||123===i||125===i||i>126?e+="#"+("0"+i.toString(16)).slice(-2):e+=t[n]}return e}function C(t){if("object"!==(0,n.A)(t))throw Error("Invalid Context passed to initialize PubSub (jsPDF-module)");var e={};this.subscribe=function(t,r,n){if(n=n||!1,"string"!=typeof t||"function"!=typeof r||"boolean"!=typeof n)throw Error("Invalid arguments passed to PubSub.subscribe (jsPDF-module)");e.hasOwnProperty(t)||(e[t]={});var i=Math.random().toString(35);return e[t][i]=[r,!!n],i},this.unsubscribe=function(t){for(var r in e)if(e[r][t])return delete e[r][t],0===Object.keys(e[r]).length&&delete e[r],!0;return!1},this.publish=function(r){if(e.hasOwnProperty(r)){var n=Array.prototype.slice.call(arguments,1),i=[];for(var o in e[r]){var c=e[r][o];try{c[0].apply(t,n)}catch(t){a.console&&s.error("jsPDF PubSub Error",t.message,t)}c[1]&&i.push(o)}i.length&&i.forEach(this.unsubscribe)}},this.getTopics=function(){return e}}function j(t){if(!(this instanceof j))return new j(t);var e="opacity,stroke-opacity".split(",");for(var r in t)t.hasOwnProperty(r)&&e.indexOf(r)>=0&&(this[r]=t[r]);this.id="",this.objectNumber=-1}function O(t,e){this.gState=t,this.matrix=e,this.id="",this.objectNumber=-1}function E(t,e,r,n,i){if(!(this instanceof E))return new E(t,e,r,n,i);this.type="axial"===t?2:3,this.coords=e,this.colors=r,O.call(this,n,i)}function M(t,e,r,n,i){if(!(this instanceof M))return new M(t,e,r,n,i);this.boundingBox=t,this.xStep=e,this.yStep=r,this.stream="",this.cloneIndex=0,O.call(this,n,i)}function q(t){var e,r="string"==typeof arguments[0]?arguments[0]:"p",i=arguments[1],o=arguments[2],c=arguments[3],u=[],h=1,l=16,g="S",m=null;"object"===(0,n.A)(t=t||{})&&(r=t.orientation,i=t.unit||i,o=t.format||o,c=t.compress||t.compressPdf||c,null!==(m=t.encryption||null)&&(m.userPassword=m.userPassword||"",m.ownerPassword=m.ownerPassword||"",m.userPermissions=m.userPermissions||[]),h="number"==typeof t.userUnit?Math.abs(t.userUnit):1,void 0!==t.precision&&(e=t.precision),void 0!==t.floatPrecision&&(l=t.floatPrecision),g=t.defaultPathOperation||"S"),u=t.filters||(!0===c?["FlateEncode"]:u),i=i||"mm",r=(""+(r||"P")).toLowerCase();var v=t.putOnlyUsedFonts||!1,b={},y={internal:{},__private__:{}};y.__private__.PubSub=C;var w="1.3",x=y.__private__.getPdfVersion=function(){return w};y.__private__.setPdfVersion=function(t){w=t};var N={a0:[2383.94,3370.39],a1:[1683.78,2383.94],a2:[1190.55,1683.78],a3:[841.89,1190.55],a4:[595.28,841.89],a5:[419.53,595.28],a6:[297.64,419.53],a7:[209.76,297.64],a8:[147.4,209.76],a9:[104.88,147.4],a10:[73.7,104.88],b0:[2834.65,4008.19],b1:[2004.09,2834.65],b2:[1417.32,2004.09],b3:[1000.63,1417.32],b4:[708.66,1000.63],b5:[498.9,708.66],b6:[354.33,498.9],b7:[249.45,354.33],b8:[175.75,249.45],b9:[124.72,175.75],b10:[87.87,124.72],c0:[2599.37,3676.54],c1:[1836.85,2599.37],c2:[1298.27,1836.85],c3:[918.43,1298.27],c4:[649.13,918.43],c5:[459.21,649.13],c6:[323.15,459.21],c7:[229.61,323.15],c8:[161.57,229.61],c9:[113.39,161.57],c10:[79.37,113.39],dl:[311.81,623.62],letter:[612,792],"government-letter":[576,756],legal:[612,1008],"junior-legal":[576,360],ledger:[1224,792],tabloid:[792,1224],"credit-card":[153,243]};y.__private__.getPageFormats=function(){return N};var L=y.__private__.getPageFormat=function(t){return N[t]};o=o||"a4";var A={COMPAT:"compat",ADVANCED:"advanced"},S=A.COMPAT;function _(){this.saveGraphicsState(),th(new tW(tS,0,0,-tS,0,rm()*tS).toString()+" cm"),this.setFontSize(this.getFontSize()/tS),g="n",S=A.ADVANCED}function P(){this.restoreGraphicsState(),g="S",S=A.COMPAT}var k=y.__private__.combineFontStyleAndFontWeight=function(t,e){if("bold"==t&&"normal"==e||"bold"==t&&400==e||"normal"==t&&"italic"==e||"bold"==t&&"italic×M|×«h‘éì¶»§q«^v
Nİ˜\ˆY[˜İ[ÛŠ
^Ù[˜İ[ÛˆJ
^Ü™]\›ˆK—×Üİ\\—×Ë˜ÛÛœİXİÜ‹˜\J\Ë\™İ[Y[Ê_\™]\›ˆJKŠKKœ›İİ\KYÏHšXY‹Kœ›İİ\Kœ\œÙOY[˜İ[ÛŠ
^Ü™]\›ˆœÜÏ]\Ë›Ù™œÙ]\Ë™\œÚ[Û]œ™XY[

K\Ëœ™]š\Ú[Û]œ™XY[

K\Ë˜ÚXÚÔİ[PY\İY[]œ™XY[

K\Ë›XYÚXÓ[X™\]œ™XY[

K\Ë™›YÜÏ]œ™XYÚÜ

K\Ë[š]Ô\‘[O]œ™XYÚÜ

K\Ë˜Ü™X]Y]œ™XYÛ™ÓÛ™Ê
K\Ë›[ÙYšYY]œ™XYÛ™ÓÛ™Ê
K\ËZ[]œ™XYÚÜ

K\ËSZ[]œ™XYÚÜ

K\ËX^]œ™XYÚÜ

K\ËSX^]œ™XYÚÜ

K\Ë›XXÔİ[O]œ™XYÚÜ

K\Ë›İÙ\İ™XÔSO]œ™XYÚÜ

K\Ë™›Û\™Xİ[Û’[]œ™XYÚÜ

K\Ëš[™^ÓØÑ›Ü›X]]œ™XYÚÜ

K\Ë™Û\]Q›Ü›X]]œ™XYÚÜ

_KKœ›İİ\K™[˜ÛÙOY[˜İ[ÛŠ
^İ˜\ˆNÜ™]\›ŠO[™]ÈJKÜš]R[
\Ë™\œÚ[ÛŠKKÜš]R[
\Ëœ™]š\Ú[ÛŠKKÜš]R[
\Ë˜ÚXÚÔİ[PY\İY[
KKÜš]R[
\Ë›XYÚXÓ[X™\ŠKKÜš]TÚÜ
\Ë™›YÜÊKKÜš]TÚÜ
\Ë[š]Ô\‘[JKKÜš]SÛ™ÓÛ™Ê\Ë˜Ü™X]Y
KKÜš]SÛ™ÓÛ™Ê\Ë›[ÙYšYY
KKÜš]TÚÜ
\ËZ[ŠKKÜš]TÚÜ
\ËSZ[ŠKKÜš]TÚÜ
\ËX^
KKÜš]TÚÜ
\ËSX^
KKÜš]TÚÜ
\Ë›XXÔİ[JKKÜš]TÚÜ
\Ë›İÙ\İ™XÔSJKKÜš]TÚÜ
\Ë™›Û\™Xİ[Û’[
KKÜš]TÚÜ

KKÜš]TÚÜ
\Ë™Û\]Q›Ü›X]
KK™]_K_J
KÏY[˜İ[ÛŠ
^Ù[˜İ[Ûˆ
J^İ˜\ˆ‹‹KKËËËK‹ËKÜİÚ]Ú
\Ëœ]›Ü›RQ]œ™XYR[MŠ
K\Ë™[˜ÛÙ[™ÒQ]œ™XYÚÜ

K\Ë›Ù™œÙ]YJİœ™XY[

K]œÜËœÜÏ]\Ë›Ù™œÙ]\Ë™›Ü›X]]œ™XYR[MŠ
K\Ë›[™İ]œ™XYR[MŠ
K\Ë›[™İXYÙO]œ™XYR[MŠ
K\Ëš\Õ[šXÛÙOLÏOO]\Ëœ]›Ü›RQ	‰ŒOOO]\Ë™[˜ÛÙ[™ÒQ	‰OO]\Ë™›Ü›X]OO]\Ëœ]›Ü›RQ	‰OO]\Ë™›Ü›X]\Ë˜ÛÙSX\^ßK\Ë™›Ü›X]
^ØØ\ÙH™›ÜŠÏLÜÏMÊÊÜÊ]\Ë˜ÛÙSX\Ü×O]œ™XY]J
NØœ™XZÎØØ\ÙH™›ÜŠ]œ™XYR[MŠ
KÌ‹œÜÊÏM‹OY[˜İ[ÛŠ
^İ˜\ˆKÙ›ÜŠV×KÏYOLÌ[ÙO™O›ÜÏL[ÊÊÙN‹KYJ\‹œ\Ú
œ™XYR[MŠ
JNÜ™]\›ˆŸJ
KœÜÊÏL‹Y[˜İ[ÛŠ
^İ˜\ˆKÙ›ÜŠV×KÏYOLÌ[ÙO™O›ÜÏL[ÊÊÙN‹KYJ\‹œ\Ú
œ™XYR[MŠ
JNÜ™]\›ˆŸJ
KÏY[˜İ[ÛŠ
^İ˜\ˆKÙ›ÜŠV×KÏYOLÌ[ÙO™O›ÜÏL[ÊÊÙN‹KYJ\‹œ\Ú
œ™XYR[MŠ
JNÜ™]\›ˆŸJ
KOY[˜İ[ÛŠ
^İ˜\ˆKÙ›ÜŠV×KÏYOLÌ[ÙO™O›ÜÏL[ÊÊÙN‹KYJ\‹œ\Ú
œ™XYR[MŠ
JNÜ™]\›ˆŸJ
KJ\Ë›[™İ]œÜÊİ\Ë›Ù™œÙ]
KÌ‹ÏY[˜İ[ÛŠ
^İ˜\ˆKÙ›ÜŠV×KÏYOLÌ[ÙO™O›ÜÏL[ÊÊÙN‹KYJ\‹œ\Ú
œ™XYR[MŠ
JNÜ™]\›ˆŸJ
KÏYÏLZK›[™İÙÏÜÏJÊÙÊY›ÜŠZVÜ×K[OYYÜ×NÙ\ÛO\›O\ÜY\ÊÊÛN‹K[JLOO]VÜ×OØO\ŠØÖÜ×NŒOOJO[ÖİVÜ×KÌŠÊ‹YŠKJ\ÊW_
I‰ŠJÏXÖÜ×JK\Ë˜ÛÙSX\Ü—OMMLÍI˜_]œÜÏZ\™]\›ˆ™[˜ÛÙOY[˜İ[ÛŠJ^İ˜\ˆ‹‹KKËËËK‹ËK‹‹KË‹KËËËK‹Ë‹ËKKK‹‹‹KË‹ËNÜİÚ]Ú
O[™]ÈKOSØš™XİšÙ^\Ê
KœÛÜ
[˜İ[ÛŠJ^Ü™]\›ˆY_JKJ^ØØ\ÙH›XXÜ›ÛX[ˆ™›ÜŠLÏY[˜İ[ÛŠ
^İ˜\ˆV×NÙ›ÜŠLÙMÊÊÙ
]œ\Ú

NÜ™]\›ˆJ
K^ÌŒKO^ßKLOXK›[™İÑNÑŠÊÊ[[O]–ÕÏ]ÛXVÑ—WWI‰Š–Õ×OJÊÜ
KVÛ—O^ÛÛÛ—K™]Î–İÛ—W_KÖÛ—O]–İÛ—WNÜ™]\›ˆKÜš]UR[MŠJKKÜš]UR[MŠ
KKÜš]UR[ÌŠLŠKKÜš]UR[MŠ
KKÜš]UR[MŠŒŠKKÜš]UR[MŠ
KKÜš]JÊKØÚ\“X\šKİXX›N’K™]KX^Û\Qœ
Ì_NØØ\ÙH[šXÛÙH™›ÜŠV×KV×KL^ßK^ßKOXÏ[[ÏLOXK›[™İĞÏNĞÊÊÊ[[O]–İÏ]ÛXVĞ×WWI‰Š–İ×OJÊØŠK–Û—O^ÛÛË™]Î–İ×_KÏ]–İ×K[‹[O[I‰›ÏOOXß
I‰šœ\Ú
JKœ\Ú
ŠKÏ[ÊKO[Ù›ÜŠI‰šœ\Ú
JKœ\Ú
MLÍJKœ\Ú
MLÍJKÏLŠŠOT›[™İ
KSX]›ÙÊ
LŠ“X]œİÊX]›ÙÊJKÓX]“Œ‹ŠJKÌŠKÓX]“Œ‹LŠKSÏV×KV×KV×KZLOT›[™İÚNÙJÊÚŠ^ÚYŠÏTÙKOZÙKMLÍOOOWÊ^ÜËœ\Ú

Kœ\Ú

NØœ™XZßZYŠËJÏ\–××K›™]ÊOLÌÍ
Y›ÜŠËœ\Ú

Kœ\Ú
ŠŠ‹›[™İ
ĞKY
JKSÏWÎ×Ï]OÓÏ]N“Ï]NÛWÏ]OÊÊÓÎ‹KSÊY‹œ\Ú
–Û—K›™]ÊNÙ[ÙHËœ\Ú
ËWÊKœ\Ú

_Y›ÜŠKÜš]UR[MŠÊKKÜš]UR[MŠJKKÜš]UR[ÌŠLŠKKÜš]UR[MŠ
KKÜš]UR[MŠMŠÎ
JÌŠ™‹›[™İ
KKÜš]UR[MŠ
KKÜš]UR[MŠÊKKÜš]UR[MŠ
KKÜš]UR[MŠ
KKÜš]UR[MŠŠKOLZ›[™İÕOÕJÊÊ[ZÕWKKÜš]UR[MŠŠNÙ›ÜŠKÜš]UR[MŠ
KLT›[™İÒÒ
ÊÊ[TÒKKÜš]UR[MŠŠNÙ›ÜŠL\Ë›[™İÕÕŠÊÊ[Ï\ÖÕ—KKÜš]UR[MŠÊNÙ›ÜŠÏL^›[™İÑÏÑÊÊÊ^O^Ñ×KKÜš]UR[MŠJNÙ›ÜŠOLY‹›[™İÖOÖJÊÊ\Y–ÖWKKÜš]UR[MŠ
NÜ™]\›ØÚ\“X\œ‹İXX›N’K™]KX^Û\Q˜ŠÌ___KJ
KY[˜İ[ÛŠ
^Ù[˜İ[ÛˆJ
^Ü™]\›ˆK—×Üİ\\—×Ë˜ÛÛœİXİÜ‹˜\J\Ë\™İ[Y[Ê_\™]\›ˆJKŠKKœ›İİ\KYÏH˜ÛX\‹Kœ›İİ\Kœ\œÙOY[˜İ[ÛŠ
^İ˜\ˆK‹Ù›ÜŠœÜÏ]\Ë›Ù™œÙ]\Ë™\œÚ[Û]œ™XYR[MŠ
K]œ™XYR[MŠ
K\ËX›\ÏV×K\Ë[šXÛÙO[[LÌ[Üœ›ÜL[ÊÊÜ‹K\ŠYO[™]ÈÊ\Ë›Ù™œÙ]
K\ËX›\Ëœ\Ú
JKKš\Õ[šXÛÙI‰›[O]\Ë[šXÛÙI‰Š\Ë[šXÛÙOYJNÜ™]\›ˆLKK™[˜ÛÙOY[˜İ[ÛŠJ^İ˜\ˆ‹Ü™]\›ˆ[OYI‰ŠOH›XXÜ›ÛX[ˆŠK]Ë™[˜ÛÙJJK
[™]ÈJKÜš]UR[MŠ
K‹Üš]UR[MŠJK‹X›O[‹™]K˜ÛÛ˜Ø]
‹œİXX›JKŸK_J
KY[˜İ[ÛŠ
^Ù[˜İ[ÛˆJ
^Ü™]\›ˆK—×Üİ\\—×Ë˜ÛÛœİXİÜ‹˜\J\Ë\™İ[Y[Ê_\™]\›ˆJKŠKKœ›İİ\KYÏHšXH‹Kœ›İİ\Kœ\œÙOY[˜İ[ÛŠ
^Ü™]\›ˆœÜÏ]\Ë›Ù™œÙ]\Ë™\œÚ[Û]œ™XY[

K\Ë˜\ØÙ[™\]œ™XYÚÜ

K\Ë™XÙ[™\]œ™XYÚÜ

K\Ë›[™QØ\]œ™XYÚÜ

K\Ë˜Y˜[˜ÙUÚYX^]œ™XYÚÜ

K\Ë›Z[“YÚYP™X\š[™Ï]œ™XYÚÜ

K\Ë›Z[”šYÚÚYP™X\š[™Ï]œ™XYÚÜ

K\ËX^^[]œ™XYÚÜ

K\Ë˜Ø\™]ÛÜTš\ÙO]œ™XYÚÜ

K\Ë˜Ø\™]ÛÜT[]œ™XYÚÜ

K\Ë˜Ø\™]Ù™œÙ]]œ™XYÚÜ

KœÜÊÏN\Ë›Y]šXÑ]Q›Ü›X]]œ™XYÚÜ

K\Ë›[X™\“Ù“Y]šXÜÏ]œ™XYR[MŠ
_K_J
KY[˜İ[ÛŠ
^Ù[˜İ[ÛˆJ
^Ü™]\›ˆK—×Üİ\\—×Ë˜ÛÛœİXİÜ‹˜\J\Ë\™İ[Y[Ê_\™]\›ˆJKŠKKœ›İİ\KYÏH“ÔËÌˆ‹Kœ›İİ\Kœ\œÙOY[˜İ[ÛŠ
^ÚYŠœÜÏ]\Ë›Ù™œÙ]\Ë™\œÚ[Û]œ™XYR[MŠ
K\Ë˜]™\˜YÙPÚ\•ÚY]œ™XYÚÜ

K\ËÙZYÚÛ\ÜÏ]œ™XYR[MŠ
K\ËÚYÛ\ÜÏ]œ™XYR[MŠ
K\Ë\O]œ™XYÚÜ

K\ËTİXœØÜš\Ú^™O]œ™XYÚÜ

K\ËTİXœØÜš\TÚ^™O]œ™XYÚÜ

K\ËTİXœØÜš\Ù™œÙ]]œ™XYÚÜ

K\ËTİXœØÜš\SÙ™œÙ]]œ™XYÚÜ

K\ËTİ\\œØÜš\Ú^™O]œ™XYÚÜ

K\ËTİ\\œØÜš\TÚ^™O]œ™XYÚÜ

K\ËTİ\\œØÜš\Ù™œÙ]]œ™XYÚÜ

K\ËTİ\\œØÜš\SÙ™œÙ]]œ™XYÚÜ

K\ËTİšZÙ[İ]Ú^™O]œ™XYÚÜ

K\ËTİšZÙ[İ]ÜÚ][Û]œ™XYÚÜ

K\Ë™˜[Z[PÛ\ÜÏ]œ™XYÚÜ

K\Ëœ[›ÜÙOY[˜İ[ÛŠ
^İ˜\ˆKÙ›ÜŠV×KOLÙOLÊÊÙJ\‹œ\Ú
œ™XY]J
JNÜ™]\›ˆŸJ
K\Ë˜Ú\”˜[™ÙOY[˜İ[ÛŠ
^İ˜\ˆKÙ›ÜŠV×KOLÙOÊÊÙJ\‹œ\Ú
œ™XY[

JNÜ™]\›ˆŸJ
K\Ë™[™Ü’Q]œ™XYİš[™Ê
K\ËœÙ[Xİ[Û]œ™XYÚÜ

K\Ë™š\œİÚ\’[™^]œ™XYÚÜ

K\Ë›\İÚ\’[™^]œ™XYÚÜ

K\Ë™\œÚ[ÛŒ	‰Š\Ë˜\ØÙ[]œ™XYÚÜ

K\Ë™\ØÙ[]œ™XYÚÜ

K\Ë›[™QØ\]œ™XYÚÜ

K\ËÚ[\ØÙ[]œ™XYÚÜ

K\ËÚ[‘\ØÙ[]œ™XYÚÜ

K\Ë˜ÛÙTYÙT˜[™ÙOY[˜İ[ÛŠ
^İ˜\ˆKÙ›ÜŠV×KOLÙOÙOJÊÙJ\‹œ\Ú
œ™XY[

JNÜ™]\›ˆŸJ
K\Ë™\œÚ[ÛŒJJ\™]\›ˆ\ËZYÚ]œ™XYÚÜ

K\Ë˜Ø\ZYÚ]œ™XYÚÜ

K\Ë™Y˜][Ú\]œ™XYÚÜ

K\Ë˜œ™XZĞÚ\]œ™XYÚÜ

K\Ë›X^ÛÛ^]œ™XYÚÜ

_K_J
KÏY[˜İ[ÛŠ
^Ù[˜İ[ÛˆJ
^Ü™]\›ˆK—×Üİ\\—×Ë˜ÛÛœİXİÜ‹˜\J\Ë\™İ[Y[Ê_\™]\›ˆJKŠKKœ›İİ\KYÏHœÜİ‹Kœ›İİ\Kœ\œÙOY[˜İ[ÛŠ
^İ˜\ˆK‹‹NÜİÚ]Ú
œÜÏ]\Ë›Ù™œÙ]\Ë™›Ü›X]]œ™XY[

K\Ëš][XĞ[™ÛO]œ™XY[

K\Ë[™\›[™TÜÚ][Û]œ™XYÚÜ

K\Ë[™\›[™UXÚÛ™\ÜÏ]œ™XYÚÜ

K\Ëš\Ñš^Y]Ú]œ™XY[

K\Ë›Z[“Y[U\M]œ™XY[

K\Ë›X^Y[U\M]œ™XY[

K\Ë›Z[“Y[U\LO]œ™XY[

K\Ë›X^Y[U\LO]œ™XY[

K\Ë™›Ü›X]
^ØØ\ÙHMLÍ˜Ø\ÙHNMŒ˜œ™XZÎØØ\ÙHLÌLÌ™›ÜŠ]œ™XYR[MŠ
K\Ë™Û\˜[YR[™^V×KOLÌ\ÚOšOœÚOL\ÊÊÚN‹KZJ]\Ë™Û\˜[YR[™^œ\Ú
œ™XYR[MŠ
JNÙ›ÜŠ\Ë›˜[Y\ÏV×KV×NİœÜÏ\Ë›Ù™œÙ]
İ\Ë›[™İÊYO]œ™XY]J
K‹œ\Ú
\Ë›˜[Y\Ëœ\Ú
œ™XYİš[™ÊJJJNÜ™]\›ˆØØ\ÙHMLMMLœ™]\›ˆ]œ™XYR[MŠ
K\Ë›Ù™œÙ]Ï]œ™XY
ŠNØØ\ÙHŒŒMœ™]\›ˆ\Ë›X\J[˜İ[ÛŠ
^İ˜\ˆK‹Ù›ÜŠV×KOYOL]\Ë™š[K›X^›[QÛ\ÎÌ\ÙO™OœÚOL\ÊÊÙN‹KYJ[‹œ\Ú
œ™XYR[ÌŠ
JNÜ™]\›ˆŸJK˜Ø[
\Ê__K_J
KOY[˜İ[ÛŠJ^İ\Ëœ˜]Ï]\Ë›[™İ]›[™İ\Ëœ]›Ü›RQYKœ]›Ü›RQ\Ë™[˜ÛÙ[™ÒQYK™[˜ÛÙ[™ÒQ\Ë›[™İXYÙRQYK›[™İXYÙRQK]Y[˜İ[ÛŠ
^Ù[˜İ[ÛˆJ
^Ü™]\›ˆK—×Üİ\\—×Ë˜ÛÛœİXİÜ‹˜\J\Ë\™İ[Y[Ê_\™]\›ˆJKŠKKœ›İİ\KYÏH›˜[YH‹Kœ›İİ\Kœ\œÙOY[˜İ[ÛŠ
^İ˜\ˆK‹‹KKËËËKÙ›ÜŠœÜÏ]\Ë›Ù™œÙ]œ™XYÚÜ

KO]œ™XYÚÜ

KÏ]œ™XYÚÜ

KV×KOLÌYOÚONšO™NÚOLYOÊÊÚN‹KZJ\‹œ\Ú
Ü]›Ü›RQœ™XYÚÜ

K[˜ÛÙ[™ÒQœ™XYÚÜ

K[™İXYÙRQœ™XYÚÜ

K˜[YRQœ™XYÚÜ

K[™İœ™XYÚÜ

KÙ™œÙ]\Ë›Ù™œÙ]
ÛÊİœ™XYÚÜ

_JNÙ›ÜŠÏ^ßKOXÏLO\‹›[™İØÏNÚOJÊØÊ]œÜÏJ\–ÚWJK›Ù™œÙ]O[™]ÈJœ™XYİš[™Ê‹›[™İ
KŠK[O\ÖÚ[‹›˜[YRQI‰ŠÖÚOV×JKÖÛ‹›˜[YRQKœ\Ú
JNİ\Ëœİš[™ÜÏ\Ë\Ë˜ÛÜ\šYÚ\ÖÌK\Ë™›Û˜[Z[O\ÖÌWK\Ë™›ÛİX™˜[Z[O\ÖÌ—K\Ë[š\]YTİX™˜[Z[O\ÖÌ×K\Ë™›Û˜[YO\ÖÍK\Ë™\œÚ[Û\ÖÍWNİ^İ\ËœÜİØÜš\˜[YO\ÖÍ—VÌKœ˜]Ëœ™\XÙJÖ×WNWW™—KÙËˆŠ_XØ]Ú

^İ\ËœÜİØÜš\˜[YO\ÖÍVÌKœ˜]Ëœ™\XÙJÖ×WNWW™—KÙËˆŠ_\™]\›ˆ\Ë˜Y[X\šÏ\ÖÍ×K\Ë›X[Y˜Xİ\™\\ÖÎK\Ë™\ÚYÛ™\\ÖÎWK\Ë™\ØÜš\[Û\ÖÌLK\Ë™[™Ü•\›\ÖÌLWK\Ë™\ÚYÛ™\•\›\ÖÌL—K\Ë›XÙ[œÙO\ÖÌL×K\Ë›XÙ[œÙU\›\ÖÌMK\Ëœ™Y™\œ™Y˜[Z[O\ÖÌMWK\Ëœ™Y™\œ™YİX™˜[Z[O\ÖÌM×K\Ë˜ÛÛ\]X›Q[\ÖÌNK\ËœØ[\U^\ÖÌNW_K_J
KYOY[˜İ[ÛŠ
^Ù[˜İ[ÛˆJ
^Ü™]\›ˆK—×Üİ\\—×Ë˜ÛÛœİXİÜ‹˜\J\Ë\™İ[Y[Ê_\™]\›ˆJKŠKKœ›İİ\KYÏH›X^‹Kœ›İİ\Kœ\œÙOY[˜İ[ÛŠ
^Ü™]\›ˆœÜÏ]\Ë›Ù™œÙ]\Ë™\œÚ[Û]œ™XY[

K\Ë›[QÛ\Ï]œ™XYR[MŠ
K\Ë›X^Ú[Ï]œ™XYR[MŠ
K\Ë›X^ÛÛİ\œÏ]œ™XYR[MŠ
K\Ë›X^ÛÛ\ÜÚ]TÚ[Ï]œ™XYR[MŠ
K\Ë›X^ÛÛ\Û™[ÛÛİ\œÏ]œ™XYR[MŠ
K\Ë›X^›Û™\Ï]œ™XYR[MŠ
K\Ë›X^Ú[YÚÚ[Ï]œ™XYR[MŠ
K\Ë›X^İÜ˜YÙO]œ™XYR[MŠ
K\Ë›X^[˜İ[Û‘YœÏ]œ™XYR[MŠ
K\Ë›X^[œİXİ[Û‘YœÏ]œ™XYR[MŠ
K\Ë›X^İXÚÑ[[Y[Ï]œ™XYR[MŠ
K\Ë›X^Ú^™SÙ’[œİXİ[ÛœÏ]œ™XYR[MŠ
K\Ë›X^ÛÛ\Û™[[[Y[Ï]œ™XYR[MŠ
K\Ë›X^ÛÛ\Û™[\]œ™XYR[MŠ
_K_J
K\Y[˜İ[ÛŠ
^Ù[˜İ[ÛˆJ
^Ü™]\›ˆK—×Üİ\\—×Ë˜ÛÛœİXİÜ‹˜\J\Ë\™İ[Y[Ê_\™]\›ˆJKŠKKœ›İİ\KYÏHš]‹Kœ›İİ\Kœ\œÙOY[˜İ[ÛŠ
^İ˜\ˆK‹‹KKËÎÙ›ÜŠœÜÏ]\Ë›Ù™œÙ]\Ë›Y]šXÜÏV×KOLÏ]\Ë™š[KšXK›[X™\“Ù“Y]šXÜÎÌ[ÏÙOÎ™O›ÎÙOL[ÏÊÊÙN‹KYJ]\Ë›Y]šXÜËœ\Ú
ØY˜[˜ÙNœ™XYR[MŠ
KØœ™XY[MŠ
_JNÙ›ÜŠ]\Ë™š[K›X^›[QÛ\Ë]\Ë™š[KšXK›[X™\“Ù“Y]šXÜË\Ë›YÚYP™X\š[™ÜÏY[˜İ[ÛŠ
^İ˜\ˆ‹NÙ›ÜŠOV×KO\LÌ[Üœ›ÙOL[ÊÊÜ‹K\ŠZKœ\Ú
œ™XY[MŠ
JNÜ™]\›ˆ_J
K\ËÚYÏJ[˜İ[ÛŠ
^İ˜\ˆK‹Ù›ÜŠV×KLOJ]\Ë›Y]šXÜÊK›[™İİNİ
ÊÊZO\–İK‹œ\Ú
K˜Y˜[˜ÙJNÜ™]\›ˆŸJK˜Ø[
\ÊK]\ËÚYÖİ\ËÚYË›[™İLWKÏV×KOXOLÌ[ØO˜O›ÙOL[ÊÊØN‹KXJ\Ëœ\Ú
\ËÚYËœ\Ú
ŠJNÜ™]\›ˆßKKœ›İİ\K™›Ü‘Û\Y[˜İ[ÛŠ
^Ü™]\›ˆ[ˆ\Ë›Y]šXÜÏİ\Ë›Y]šXÜÖİNØY˜[˜ÙN\Ë›Y]šXÜÖİ\Ë›Y]šXÜË›[™İLWK˜Y˜[˜ÙKØ\Ë›YÚYP™X\š[™ÜÖİ]\Ë›Y]šXÜË›[™İ__K_J
K[V×KœÛXÙKZOY[˜İ[ÛŠ
^Ù[˜İ[ÛˆJ
^Ü™]\›ˆK—×Üİ\\—×Ë˜ÛÛœİXİÜ‹˜\J\Ë\™İ[Y[Ê_\™]\›ˆJKŠKKœ›İİ\KYÏH™ÛYˆ‹Kœ›İİ\Kœ\œÙOY[˜İ[ÛŠ
^Ü™]\›ˆ\Ë˜ØXÚO^ß_KKœ›İİ\K™Û\›ÜY[˜İ[ÛŠ
^İ˜\ˆK‹‹KKËËËKÜ™]\›ˆ[ˆ\Ë˜ØXÚOİ\Ë˜ØXÚVİNŠO]\Ë™š[K›ØØKO]\Ë™š[K˜ÛÛ[ËZKš[™^ÙŠ
KOOJZK›[™İÙŠ
JOİ\Ë˜ØXÚVİO[[ŠKœÜÏ]\Ë›Ù™œÙ]
Ü‹OJÏ[™]ÈJKœ™XY
ŠJJKœ™XYÚÜ

KÏ[Ëœ™XYÚÜ

K[Ëœ™XYÚÜ

KÏ[Ëœ™XYÚÜ

KO[Ëœ™XYÚÜ

K\Ë˜ØXÚVİOKLOOOXOÛ™]È[ÊËËËJN›™]ÈXJËKËËJK\Ë˜ØXÚVİJJ_KKœ›İİ\K™[˜ÛÙOY[˜İ[ÛŠKŠ^İ˜\ˆ‹KKËÎÙ›ÜŠOV×KOV×KÏLÏYK›[™İÛÏÎÛÊÊÊ[]ÙVÛ×WKKœ\Ú
K›[™İ
K‰‰ŠOXK˜ÛÛ˜Ø]
‹™[˜ÛÙJŠJJNÜ™]\›ˆKœ\Ú
K›[™İ
KİX›N˜KÙ™œÙ]Îš__K_J
KXOY[˜İ[ÛŠ
^Ù[˜İ[Ûˆ
K‹‹KJ^İ\Ëœ˜]Ï]\Ë›[X™\“ÙÛÛİ\œÏYK\ËZ[\‹\ËSZ[[‹\ËX^ZK\ËSX^XK\Ë˜ÛÛ\İ[™HL_\™]\›ˆœ›İİ\K™[˜ÛÙOY[˜İ[ÛŠ
^Ü™]\›ˆ\Ëœ˜]Ë™]_KJ
K[ÏY[˜İ[ÛŠ
^Ù[˜İ[Ûˆ
K‹‹J^İ˜\ˆKÎÙ›ÜŠ\Ëœ˜]Ï]\ËZ[YK\ËSZ[\‹\ËX^[‹\ËSX^ZK\Ë˜ÛÛ\İ[™HL\Ë™Û\QÏV×K\Ë™Û\Ù™œÙ]ÏV×KO]\Ëœ˜]ÎÛÏXKœ™XYÚÜ

K\Ë™Û\Ù™œÙ]Ëœ\Ú
KœÜÊK\Ë™Û\QËœ\Ú
Kœ™XYR[MŠ
JKÌ‰›ÎÊXKœÜÊÏLI›ÏÍŒ‹L	›ÏØKœÜÊÏN	›ÏØKœÜÊÏM	›É‰ŠKœÜÊÏLŠ_\™]\›ˆœ›İİ\K™[˜ÛÙOY[˜İ[ÛŠ
^İ˜\ˆKÙ›ÜŠO[™]ÈJ[‹˜Ø[
\Ëœ˜]Ë™]JJKL]\Ë™Û\QË›[™İİÊÊİ
YKœÜÏ]\Ë™Û\Ù™œÙ]ÖİNÜ™]\›ˆK™]_KJ
K\ÏY[˜İ[ÛŠ
^Ù[˜İ[ÛˆJ
^Ü™]\›ˆK—×Üİ\\—×Ë˜ÛÛœİXİÜ‹˜\J\Ë\™İ[Y[Ê_\™]\›ˆJKŠKKœ›İİ\KYÏH›ØØH‹Kœ›İİ\Kœ\œÙOY[˜İ[ÛŠ
^İ˜\ˆKÜ™]\›ˆœÜÏ]\Ë›Ù™œÙ]O]\Ë™š[KšXYš[™^ÓØÑ›Ü›X]\Ë›Ù™œÙ]ÏLOOYOÊ[˜İ[ÛŠ
^İ˜\ˆKÙ›ÜŠV×KLO]\Ë›[™İÜNÜŠÏLŠ[‹œ\Ú
Šœ™XYR[MŠ
JNÜ™]\›ˆŸJK˜Ø[
\ÊNŠ[˜İ[ÛŠ
^İ˜\ˆKÙ›ÜŠV×KLO]\Ë›[™İÜNÜŠÏM
[‹œ\Ú
œ™XYR[ÌŠ
JNÜ™]\›ˆŸJK˜Ø[
\Ê_KKœ›İİ\Kš[™^ÙY[˜İ[ÛŠ
^Ü™]\›ˆ\Ë›Ù™œÙ]Öİ_KKœ›İİ\K›[™İÙY[˜İ[ÛŠ
^Ü™]\›ˆ\Ë›Ù™œÙ]Öİ
ÌWK]\Ë›Ù™œÙ]Öİ_KKœ›İİ\K™[˜ÛÙOY[˜İ[ÛŠJ^Ù›ÜŠ˜\ˆ[™]ÈZ[Ì\œ˜^J\Ë›Ù™œÙ]Ë›[™İ
KLOLOLØO‹›[™İÊÊØJZYŠ–ØWO[‹OK›[™İ	‰™VÚWOOXJ^ÊÊÚK–ØWO[İ˜\ˆÏ]\Ë›Ù™œÙ]ÖØWKÏ]\Ë›Ù™œÙ]ÖØJÌWK[ÎÜÏŒ	‰ŠŠÏ\Ê_Y›ÜŠ˜\ˆÏP\œ˜^J
œ‹›[™İ
KOLİO‹›[™İÊÊİJXÖÍ
JÌ×OLMIœ–İWKÖÍ
JÌ—OJL	œ–İWJOÖÍ
JÌWOJ™Œ	œ–İWJOŒM‹ÖÍ
WOJ™Œ	œ–İWJOŒÜ™]\›ˆßK_J
KXÏY[˜İ[ÛŠ
^Ù[˜İ[Ûˆ

^İ\Ë™›Û]\ËœİXœÙ]^ßK\Ë[šXÛÙ\Ï^ßK\Ë›™^LÌß\™]\›ˆœ›İİ\K™Ù[™\˜]PÛX\Y[˜İ[ÛŠ
^İ˜\ˆK‹‹NÙ›ÜŠH[ˆ]\Ë™›Û˜ÛX\X›\ÖÌK˜ÛÙSX\^ßKO]\ËœİXœÙ]
\ZVÙWKÙWO[–Ü—NÜ™]\›ˆKœ›İİ\K™Û\Ñ›ÜY[˜İ[ÛŠ
^İ˜\ˆK‹‹KKËÎÙ›ÜŠ^ßKOLÏ]›[™İØOÎØJÊÊ[–ÚO]ØWWO]\Ë™›Û™ÛY‹™Û\›ÜŠJNÙ›ÜŠH[ˆOV×KŠJ[OJ[–ÚWJOÜ‹˜ÛÛ\İ[™›ÚY
I‰™Kœ\Ú˜\JK‹™Û\QÊNÚYŠK›[™İŒ
Y›ÜŠH[ˆÏ]\Ë™Û\Ñ›ÜŠJJ\\ÖÚWK–ÚWO\Ü™]\›ˆŸKœ›İİ\K™[˜ÛÙOY[˜İ[ÛŠJ^İ˜\ˆ‹‹KKËËËK‹ËNÙ›ÜŠˆ[ˆ]™[˜ÛÙJ\Ë™Ù[™\˜]PÛX\

K[šXÛÙHŠKO]\Ë™Û\Ñ›ÜŠ
K^ÌŒKO\‹˜Ú\“X\
Y–ÊÏ[VÛ—JK›ÛO\Ë›™]ÎÙ›ÜŠ[ˆ\‹›X^Û\QJY[ˆŸ
–ÙO[
ÊÊNÜ™]\›ˆSØš™XİšÙ^\ÊOY[˜İ[ÛŠ
^İ˜\ˆKÙ›ÜŠH[ˆ^ßK
\–İÙWWOYNÜ™]\›ˆŸJŠJKœÛÜ
[˜İ[ÛŠJ^Ü™]\›ˆY_JKY[˜İ[ÛŠ
^İ˜\ˆKÙ›ÜŠV×KLOZ›[™İİNİ
ÊÊ[ÏZİK‹œ\Ú
VÛ×JNÜ™]\›ˆŸJ
KO]\Ë™›Û™ÛY‹™[˜ÛÙJKŠKÏ]\Ë™›Û›ØØK™[˜ÛÙJK›Ù™œÙ]Ë
KÏ^ØÛX\\Ë™›Û˜ÛX\œ˜]Ê
KÛYšKX›KØØN˜Ë]\Ë™›Ûš]œ˜]Ê
KXN\Ë™›ÛšXKœ˜]Ê
KX^\Ë™›Û›X^œ˜]Ê
KÜİ\Ë™›ÛœÜİœ˜]Ê
K˜[YN\Ë™›Û›˜[YKœ˜]Ê
KXY\Ë™›ÛšXY™[˜ÛÙJJ_K\Ë™›Û›ÜÌ‹™^\İÉ‰ŠÖÈ“ÔËÌˆ—O]\Ë™›Û›ÜÌ‹œ˜]Ê
JK\Ë™›Û™\™XİÜK™[˜ÛÙJÊ_KJ
NÜKTK”“Øš™XİY[˜İ[ÛŠ
^İ˜\ˆÙ[˜İ[ÛˆJ
^ß\™]\›ˆY[˜İ[ÛŠJ^Ü™]\›Š\œ˜^JJÌJKš›Ú[ŠŒŠJİ
KœÛXÙJYJ_KK˜ÛÛ™\Y[˜İ[ÛŠŠ^İ˜\ˆ‹KKÎÚYŠ\œ˜^Kš\Ğ\œ˜^JŠJ\™]\›ˆ–ÈŠÊ[˜İ[ÛŠ
^İ˜\ˆKNÙ›ÜŠOV×KLO\‹›[™İİNİ
ÊÊ[\–İKKœ\Ú
K˜ÛÛ™\
ŠJNÜ™]\›ˆ_JJ
Kš›Ú[ŠˆŠJÈ—HÚYŠœİš[™ÈO]\[ÙˆŠ\™]\›ˆ‹ÈŠÜÚYŠ[O\Ü‹š\Ôİš[™Î›ÚY
\™]\›ˆŠŠÜŠÈŠHÚYŠˆ[œİ[˜Ù[Ùˆ]J\™]\›ˆŠˆŠİ
‹™Ù]UÑ[YX\Š
K
Jİ
‹™Ù]UÓ[Û

KŠJİ
‹™Ù]UÑ]J
KŠJİ
‹™Ù]UÒİ\œÊ
KŠJİ
‹™Ù]UÓZ[]\Ê
KŠJİ
‹™Ù]UÔÙXÛÛ™Ê
KŠJÈ–ŠHÚYŠ–ÛØš™XİØš™XİHOOJßJKÔİš[™Ë˜Ø[
ŠJ^Ù›ÜŠH[ˆOVÈ—KŠ[Ï\–ÚWKKœ\Ú
‹ÈŠÚJÈˆŠÙK˜ÛÛ™\
ÊJNÜ™]\›ˆKœ\Ú
ˆŠKKš›Ú[Š—ˆŠ_\™]\›ˆˆŠÜŸK_J
__WJN