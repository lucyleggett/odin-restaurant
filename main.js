/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./node_modules/css-loader/dist/cjs.js!./src/styles.css"
/*!**************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js!./src/styles.css ***!
  \**************************************************************/
(module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/noSourceMaps.js */ \"./node_modules/css-loader/dist/runtime/noSourceMaps.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/api.js */ \"./node_modules/css-loader/dist/runtime/api.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);\n// Imports\n\n\nvar ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));\n// Module\n___CSS_LOADER_EXPORT___.push([module.id, `html, body {\n    overflow-x: hidden;\n    scrollbar-width: none;\n    -ms-overflow-style: none;\n    margin: 0;\n}\n\nbody {\n    background-color: papayawhip;\n}\n\nhtml::-webkit-scrollbar,\nbody::-webkit-scrollbar {\n    display: none;\n}\n\n.container {\n    display: flex;\n    flex-direction: column;\n    position: relative;\n    width: 100vw;\n    height: 100vh;\n    margin: 0;\n}\n\n* {\n    font-family: \"Tajawal\", sans-serif;\n    font-size: 18px;\n    color: rgb(58, 39, 32);\n    line-height: 1.6;\n}\n\nheader {\n    display: flex;\n    justify-content: space-between;\n    padding: 0 30px 0 20px;\n}\n\nheader > h1 {\n    flex-shrink: 2;\n    font-family: \"Rammetto One\", sans-serif;\n    font-weight: 400;\n    text-transform: uppercase;\n    font-size: clamp(50px, 7vw, 80px);\n    margin: 0;\n    margin-right: 20px;\n}\n\nnav {\n    position: relative;\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    width: clamp(300px, 100%, 500px);\n    height: min-content;\n    align-self: center;\n}\n\nbutton {\n    display: inline-flex;\n    align-items: center;\n    justify-content: center; \n    padding-top: 7px;\n    height: 50px;\n    background-color: transparent;\n    border: transparent;\n    text-transform: uppercase;\n    font-size: 24px;\n    font-weight: 800;\n    cursor: pointer;\n    z-index: 2;\n    transition: color 0.3s ease;\n}\n\n.tab-indicator {\n  position: absolute;\n  bottom: -6px;\n  left: 0;\n  height: 3px;\n  background-color: rgb(58, 39, 32);\n  border-radius: 2px;\n  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), width 0.3s cubic-bezier(0.4, 0, 0.2, 1);\n  transform-origin: left center;\n}\n\nbutton.book {\n    background-color: rgb(58, 39, 32);\n    border-radius: 10px;\n    width: 100px;\n    color: white\n}\n\n.page {\n    display: flex;\n    flex-direction: column;\n    width: 100%;\n    box-sizing: border-box;\n}\n\n.page:not(#home) {\n    padding: 0 20px 0 20px;\n}\n\n#home > .img-wrapper > img {\n    width: 100%;\n}\n\np.credit {\n    font-size: 12px;\n    position: absolute;\n    bottom: 3px;\n    right: 10px;\n    color: white;\n    background-color: transparent;\n    z-index: 2;\n    margin: 0;\n}\n\na {\n    font-size: inherit;\n    text-decoration: none;\n    color: inherit;\n    background-color: transparent;\n}\n\ndiv.menu {\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    justify-content: center;\n    margin: 40px;\n}\n\n.menu > p,\n.current-menu > h3,\n.current-menu > p {\n    text-align: center;\n}\n\n.menu > h1 {\n    text-transform: uppercase;\n    font-weight: 1000;\n    font-size: 30px;\n    margin: 0;\n}\n\n.menu > h2 {\n    padding-bottom: 20px;\n    text-transform: uppercase;\n    font-weight: 400;\n    text-align: center;\n    width: 400px;\n    border-bottom: 1px solid rgb(58, 39, 32);\n}\n\nh3 {\n    font-family: \"Rammetto One\", sans-serif;\n    font-weight: 400;\n    font-size: 20px;\n    text-transform: uppercase;\n    margin: 0;\n    color: rgb(73, 95, 29);\n}\n\ndiv.current-menu {\n    width: 100%;\n    padding: 20px;\n}\n\n.current-menu > p {\n    font-style: italic;\n    text-transform: lowercase;\n    margin-top: 3px;\n}\n\n.disabled {\n    display: none;\n}\n\n#about:not(.disabled) {\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    justify-content: center;\n}\n\n#about:not(.disabled) > div.img-intro {\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    padding-left: 100px;\n}\n\np.olu-name,\np.aisling-name {\n    font-family: \"Rammetto One\", sans-serif;\n    font-size: clamp(30px, 4vw, 50px);\n    text-transform: uppercase;\n    align-self: center;\n    color: goldenrod;\n    margin: clamp(10px, 2vw, 40px);\n}\n\ndiv.img-intro > div.img-wrapper > img {\n    display: flex;\n    height: clamp(300px, 50vw, 500px);\n    width: auto;\n    z-index: 1;\n    border: 1px solid transparent;\n}\n\nimg:not(.hero) {\n    border-radius: 20px;\n}\n\n#about:not(.disabled) > p.intro {\n    width: clamp(150px, 100%, 700px);\n    text-align: center;\n}\n\n#events:not(.disabled) {\n    display: flex;\n    flex-direction: column;\n    gap: 30px;\n    align-items: center;\n}\n\n.flex-container {\n    display: flex;\n    flex-wrap: wrap;\n    width: clamp(300px, 70vw, 700px);\n    position: relative;\n}\n\n.flex-container > div.flex-text {\n    flex: 1 1 300px;\n    display: flex;\n    flex-direction: column;\n    min-width: 0;\n    padding: 5px;\n}\n\n.flex-text > h2 {\n    font-family: \"Rammetto One\", sans-serif;\n    font-weight: 400;\n    text-transform: uppercase;\n    font-size: 30px;\n    color: rgb(73, 95, 29);\n    margin-top: 20px;\n    margin-bottom: 10px;\n    text-align: center;\n}\n\n.flex-text > p {\n    margin-top: 0;\n}\n\ndiv.img-wrapper {\n    position: relative;\n    display: flex;\n}\n\ndiv.img-wrapper .restaurant,\ndiv.img-wrapper .forage,\ndiv.img-wrapper .chef  {\n    flex: 0 1 100%;\n}\n\n.flex-container > .img-wrapper > img {\n    width: 100%;\n    height: auto;\n    object-fit: contain;\n}`, \"\"]);\n// Exports\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);\n\n\n//# sourceURL=webpack://odin-restaurant/./src/styles.css?./node_modules/css-loader/dist/cjs.js\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/api.js"
/*!*****************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/api.js ***!
  \*****************************************************/
(module) {

eval("{\n\n/*\n  MIT License http://www.opensource.org/licenses/mit-license.php\n  Author Tobias Koppers @sokra\n*/\nmodule.exports = function (cssWithMappingToString) {\n  var list = [];\n\n  // return the list of modules as css string\n  list.toString = function toString() {\n    return this.map(function (item) {\n      var content = \"\";\n      var needLayer = typeof item[5] !== \"undefined\";\n      if (item[4]) {\n        content += \"@supports (\".concat(item[4], \") {\");\n      }\n      if (item[2]) {\n        content += \"@media \".concat(item[2], \" {\");\n      }\n      if (needLayer) {\n        content += \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\");\n      }\n      content += cssWithMappingToString(item);\n      if (needLayer) {\n        content += \"}\";\n      }\n      if (item[2]) {\n        content += \"}\";\n      }\n      if (item[4]) {\n        content += \"}\";\n      }\n      return content;\n    }).join(\"\");\n  };\n\n  // import a list of modules into the list\n  list.i = function i(modules, media, dedupe, supports, layer) {\n    if (typeof modules === \"string\") {\n      modules = [[null, modules, undefined]];\n    }\n    var alreadyImportedModules = {};\n    if (dedupe) {\n      for (var k = 0; k < this.length; k++) {\n        var id = this[k][0];\n        if (id != null) {\n          alreadyImportedModules[id] = true;\n        }\n      }\n    }\n    for (var _k = 0; _k < modules.length; _k++) {\n      var item = [].concat(modules[_k]);\n      if (dedupe && alreadyImportedModules[item[0]]) {\n        continue;\n      }\n      if (typeof layer !== \"undefined\") {\n        if (typeof item[5] === \"undefined\") {\n          item[5] = layer;\n        } else {\n          item[1] = \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\").concat(item[1], \"}\");\n          item[5] = layer;\n        }\n      }\n      if (media) {\n        if (!item[2]) {\n          item[2] = media;\n        } else {\n          item[1] = \"@media \".concat(item[2], \" {\").concat(item[1], \"}\");\n          item[2] = media;\n        }\n      }\n      if (supports) {\n        if (!item[4]) {\n          item[4] = \"\".concat(supports);\n        } else {\n          item[1] = \"@supports (\".concat(item[4], \") {\").concat(item[1], \"}\");\n          item[4] = supports;\n        }\n      }\n      list.push(item);\n    }\n  };\n  return list;\n};\n\n//# sourceURL=webpack://odin-restaurant/./node_modules/css-loader/dist/runtime/api.js?\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/noSourceMaps.js"
/*!**************************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/noSourceMaps.js ***!
  \**************************************************************/
(module) {

eval("{\n\nmodule.exports = function (i) {\n  return i[1];\n};\n\n//# sourceURL=webpack://odin-restaurant/./node_modules/css-loader/dist/runtime/noSourceMaps.js?\n}");

/***/ },

/***/ "./src/styles.css"
/*!************************!*\
  !*** ./src/styles.css ***!
  \************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ \"./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleDomAPI.js */ \"./node_modules/style-loader/dist/runtime/styleDomAPI.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertBySelector.js */ \"./node_modules/style-loader/dist/runtime/insertBySelector.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ \"./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertStyleElement.js */ \"./node_modules/style-loader/dist/runtime/insertStyleElement.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleTagTransform.js */ \"./node_modules/style-loader/dist/runtime/styleTagTransform.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);\n/* harmony import */ var _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../node_modules/css-loader/dist/cjs.js!./styles.css */ \"./node_modules/css-loader/dist/cjs.js!./src/styles.css\");\n\n      \n      \n      \n      \n      \n      \n      \n      \n      \n\nvar options = {};\n\noptions.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());\noptions.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());\noptions.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, \"head\");\noptions.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());\noptions.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());\n\nvar update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"], options);\n\n\n\n\n       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"] && _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals ? _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals : undefined);\n\n\n//# sourceURL=webpack://odin-restaurant/./src/styles.css?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js"
/*!****************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js ***!
  \****************************************************************************/
(module) {

eval("{\n\nvar stylesInDOM = [];\nfunction getIndexByIdentifier(identifier) {\n  var result = -1;\n  for (var i = 0; i < stylesInDOM.length; i++) {\n    if (stylesInDOM[i].identifier === identifier) {\n      result = i;\n      break;\n    }\n  }\n  return result;\n}\nfunction modulesToDom(list, options) {\n  var idCountMap = {};\n  var identifiers = [];\n  for (var i = 0; i < list.length; i++) {\n    var item = list[i];\n    var id = options.base ? item[0] + options.base : item[0];\n    var count = idCountMap[id] || 0;\n    var identifier = \"\".concat(id, \" \").concat(count);\n    idCountMap[id] = count + 1;\n    var indexByIdentifier = getIndexByIdentifier(identifier);\n    var obj = {\n      css: item[1],\n      media: item[2],\n      sourceMap: item[3],\n      supports: item[4],\n      layer: item[5]\n    };\n    if (indexByIdentifier !== -1) {\n      stylesInDOM[indexByIdentifier].references++;\n      stylesInDOM[indexByIdentifier].updater(obj);\n    } else {\n      var updater = addElementStyle(obj, options);\n      options.byIndex = i;\n      stylesInDOM.splice(i, 0, {\n        identifier: identifier,\n        updater: updater,\n        references: 1\n      });\n    }\n    identifiers.push(identifier);\n  }\n  return identifiers;\n}\nfunction addElementStyle(obj, options) {\n  var api = options.domAPI(options);\n  api.update(obj);\n  var updater = function updater(newObj) {\n    if (newObj) {\n      if (newObj.css === obj.css && newObj.media === obj.media && newObj.sourceMap === obj.sourceMap && newObj.supports === obj.supports && newObj.layer === obj.layer) {\n        return;\n      }\n      api.update(obj = newObj);\n    } else {\n      api.remove();\n    }\n  };\n  return updater;\n}\nmodule.exports = function (list, options) {\n  options = options || {};\n  list = list || [];\n  var lastIdentifiers = modulesToDom(list, options);\n  return function update(newList) {\n    newList = newList || [];\n    for (var i = 0; i < lastIdentifiers.length; i++) {\n      var identifier = lastIdentifiers[i];\n      var index = getIndexByIdentifier(identifier);\n      stylesInDOM[index].references--;\n    }\n    var newLastIdentifiers = modulesToDom(newList, options);\n    for (var _i = 0; _i < lastIdentifiers.length; _i++) {\n      var _identifier = lastIdentifiers[_i];\n      var _index = getIndexByIdentifier(_identifier);\n      if (stylesInDOM[_index].references === 0) {\n        stylesInDOM[_index].updater();\n        stylesInDOM.splice(_index, 1);\n      }\n    }\n    lastIdentifiers = newLastIdentifiers;\n  };\n};\n\n//# sourceURL=webpack://odin-restaurant/./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/insertBySelector.js"
/*!********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertBySelector.js ***!
  \********************************************************************/
(module) {

eval("{\n\nvar memo = {};\n\n/* istanbul ignore next  */\nfunction getTarget(target) {\n  if (typeof memo[target] === \"undefined\") {\n    var styleTarget = document.querySelector(target);\n\n    // Special case to return head of iframe instead of iframe itself\n    if (window.HTMLIFrameElement && styleTarget instanceof window.HTMLIFrameElement) {\n      try {\n        // This will throw an exception if access to iframe is blocked\n        // due to cross-origin restrictions\n        styleTarget = styleTarget.contentDocument.head;\n      } catch (e) {\n        // istanbul ignore next\n        styleTarget = null;\n      }\n    }\n    memo[target] = styleTarget;\n  }\n  return memo[target];\n}\n\n/* istanbul ignore next  */\nfunction insertBySelector(insert, style) {\n  var target = getTarget(insert);\n  if (!target) {\n    throw new Error(\"Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.\");\n  }\n  target.appendChild(style);\n}\nmodule.exports = insertBySelector;\n\n//# sourceURL=webpack://odin-restaurant/./node_modules/style-loader/dist/runtime/insertBySelector.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/insertStyleElement.js"
/*!**********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertStyleElement.js ***!
  \**********************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction insertStyleElement(options) {\n  var element = document.createElement(\"style\");\n  options.setAttributes(element, options.attributes);\n  options.insert(element, options.options);\n  return element;\n}\nmodule.exports = insertStyleElement;\n\n//# sourceURL=webpack://odin-restaurant/./node_modules/style-loader/dist/runtime/insertStyleElement.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js"
/*!**********************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js ***!
  \**********************************************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{\n\n/* istanbul ignore next  */\nfunction setAttributesWithoutAttributes(styleElement) {\n  var nonce =  true ? __webpack_require__.nc : 0;\n  if (nonce) {\n    styleElement.setAttribute(\"nonce\", nonce);\n  }\n}\nmodule.exports = setAttributesWithoutAttributes;\n\n//# sourceURL=webpack://odin-restaurant/./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/styleDomAPI.js"
/*!***************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleDomAPI.js ***!
  \***************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction apply(styleElement, options, obj) {\n  var css = \"\";\n  if (obj.supports) {\n    css += \"@supports (\".concat(obj.supports, \") {\");\n  }\n  if (obj.media) {\n    css += \"@media \".concat(obj.media, \" {\");\n  }\n  var needLayer = typeof obj.layer !== \"undefined\";\n  if (needLayer) {\n    css += \"@layer\".concat(obj.layer.length > 0 ? \" \".concat(obj.layer) : \"\", \" {\");\n  }\n  css += obj.css;\n  if (needLayer) {\n    css += \"}\";\n  }\n  if (obj.media) {\n    css += \"}\";\n  }\n  if (obj.supports) {\n    css += \"}\";\n  }\n  var sourceMap = obj.sourceMap;\n  if (sourceMap && typeof btoa !== \"undefined\") {\n    css += \"\\n/*# sourceMappingURL=data:application/json;base64,\".concat(btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))), \" */\");\n  }\n\n  // For old IE\n  /* istanbul ignore if  */\n  options.styleTagTransform(css, styleElement, options.options);\n}\nfunction removeStyleElement(styleElement) {\n  // istanbul ignore if\n  if (styleElement.parentNode === null) {\n    return false;\n  }\n  styleElement.parentNode.removeChild(styleElement);\n}\n\n/* istanbul ignore next  */\nfunction domAPI(options) {\n  if (typeof document === \"undefined\") {\n    return {\n      update: function update() {},\n      remove: function remove() {}\n    };\n  }\n  var styleElement = options.insertStyleElement(options);\n  return {\n    update: function update(obj) {\n      apply(styleElement, options, obj);\n    },\n    remove: function remove() {\n      removeStyleElement(styleElement);\n    }\n  };\n}\nmodule.exports = domAPI;\n\n//# sourceURL=webpack://odin-restaurant/./node_modules/style-loader/dist/runtime/styleDomAPI.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/styleTagTransform.js"
/*!*********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleTagTransform.js ***!
  \*********************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction styleTagTransform(css, styleElement) {\n  if (styleElement.styleSheet) {\n    styleElement.styleSheet.cssText = css;\n  } else {\n    while (styleElement.firstChild) {\n      styleElement.removeChild(styleElement.firstChild);\n    }\n    styleElement.appendChild(document.createTextNode(css));\n  }\n}\nmodule.exports = styleTagTransform;\n\n//# sourceURL=webpack://odin-restaurant/./node_modules/style-loader/dist/runtime/styleTagTransform.js?\n}");

/***/ },

/***/ "./src/images/annie-spratt-htGAp5LIBhI-unsplash.jpg"
/*!**********************************************************!*\
  !*** ./src/images/annie-spratt-htGAp5LIBhI-unsplash.jpg ***!
  \**********************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"caf33bc0d72861407ae5.jpg\";\n\n//# sourceURL=webpack://odin-restaurant/./src/images/annie-spratt-htGAp5LIBhI-unsplash.jpg?\n}");

/***/ },

/***/ "./src/images/darko-pribeg-vHHWs06SiPk-unsplash.jpg"
/*!**********************************************************!*\
  !*** ./src/images/darko-pribeg-vHHWs06SiPk-unsplash.jpg ***!
  \**********************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"d8d8baa7a77e470b5ebb.jpg\";\n\n//# sourceURL=webpack://odin-restaurant/./src/images/darko-pribeg-vHHWs06SiPk-unsplash.jpg?\n}");

/***/ },

/***/ "./src/images/freddie-collins-A4sUasaE_VU-unsplash.jpg"
/*!*************************************************************!*\
  !*** ./src/images/freddie-collins-A4sUasaE_VU-unsplash.jpg ***!
  \*************************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"90c4119855a983b41dd1.jpg\";\n\n//# sourceURL=webpack://odin-restaurant/./src/images/freddie-collins-A4sUasaE_VU-unsplash.jpg?\n}");

/***/ },

/***/ "./src/images/madeline-liu-5mhiG8VQEqc-unsplash.jpg"
/*!**********************************************************!*\
  !*** ./src/images/madeline-liu-5mhiG8VQEqc-unsplash.jpg ***!
  \**********************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"cb9cceab7b6e905d765d.jpg\";\n\n//# sourceURL=webpack://odin-restaurant/./src/images/madeline-liu-5mhiG8VQEqc-unsplash.jpg?\n}");

/***/ },

/***/ "./src/images/rc-cf-FMh5o5m5N9E-unsplash.jpg"
/*!***************************************************!*\
  !*** ./src/images/rc-cf-FMh5o5m5N9E-unsplash.jpg ***!
  \***************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{module.exports = __webpack_require__.p + \"dbdc45cea39293ed97c4.jpg\";\n\n//# sourceURL=webpack://odin-restaurant/./src/images/rc-cf-FMh5o5m5N9E-unsplash.jpg?\n}");

/***/ },

/***/ "./src/about.js"
/*!**********************!*\
  !*** ./src/about.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   loadAbout: () => (/* binding */ loadAbout)\n/* harmony export */ });\n/* harmony import */ var _images_freddie_collins_A4sUasaE_VU_unsplash_jpg__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./images/freddie-collins-A4sUasaE_VU-unsplash.jpg */ \"./src/images/freddie-collins-A4sUasaE_VU-unsplash.jpg\");\n\n\nfunction loadAbout() {\n    const aboutDiv = document.querySelector(\"#about\");\n        \n        const imgIntroDiv = document.createElement(\"div\");\n        imgIntroDiv.classList.add(\"img-intro\");\n    \n        const imgWrapper = document.createElement(\"div\");\n        imgWrapper.classList.add(\"img-wrapper\");\n        const imgFounders = document.createElement(\"img\");\n        imgFounders.src = _images_freddie_collins_A4sUasaE_VU_unsplash_jpg__WEBPACK_IMPORTED_MODULE_0__;\n        imgFounders.alt = \"Two chefs smiling, one black and femme with orange hair, and the other white and androgynous with black hair\";\n        const foundersImgCredit = document.createElement(\"p\");\n        foundersImgCredit.classList.add(\"credit\");\n        foundersImgCredit.innerHTML = 'Photo by <a href=\"https://unsplash.com/@visuals_by_fred?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText\">Freddie Collins</a> on <a href=\"https://unsplash.com/photos/a-couple-of-women-in-uniform-A4sUasaE_VU?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText\">Unsplash</a>';\n        imgWrapper.append(imgFounders, foundersImgCredit);\n    \n        const name1 = document.createElement(\"p\");\n        name1.textContent = \"Olu\";\n        name1.classList.add(\"olu-name\");\n        const name2 = document.createElement(\"p\");\n        name2.textContent = \"Aisling\";\n        name2.classList.add(\"aisling-name\");\n        imgIntroDiv.append(name1, imgWrapper, name2);\n        \n        const introText = document.createElement(\"p\");\n        introText.classList.add(\"intro\");\n        introText.innerHTML = \"Cove was born in 2018, the brain child of Olu and Aisling, who met while in the same cohort at Le Cordon Bleu.<br>Cove's philosophy is simple: nature is not something other, something apart. Cove endeavours to break down the barrier between inside and outside, to remind you that behind every plate are myriad tales of growth, symbiosis and sacrifice.<br>At Cove more than anywhere, entering the restaurant doesn't mean leaving the natural world at the door. Expect to connect with the ecosytem using every sense.\";\n        \n        aboutDiv.append(imgIntroDiv, introText);\n}\n\n//# sourceURL=webpack://odin-restaurant/./src/about.js?\n}");

/***/ },

/***/ "./src/events.js"
/*!***********************!*\
  !*** ./src/events.js ***!
  \***********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   loadEvents: () => (/* binding */ loadEvents)\n/* harmony export */ });\n/* harmony import */ var _images_darko_pribeg_vHHWs06SiPk_unsplash_jpg__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./images/darko-pribeg-vHHWs06SiPk-unsplash.jpg */ \"./src/images/darko-pribeg-vHHWs06SiPk-unsplash.jpg\");\n/* harmony import */ var _images_annie_spratt_htGAp5LIBhI_unsplash_jpg__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./images/annie-spratt-htGAp5LIBhI-unsplash.jpg */ \"./src/images/annie-spratt-htGAp5LIBhI-unsplash.jpg\");\n/* harmony import */ var _images_rc_cf_FMh5o5m5N9E_unsplash_jpg__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./images/rc-cf-FMh5o5m5N9E-unsplash.jpg */ \"./src/images/rc-cf-FMh5o5m5N9E-unsplash.jpg\");\n\n\n\n\nfunction loadEvents() {\n        const eventsDiv = document.querySelector(\"#events\");\n    const imageInfo = [\n        {\n            class: \"restaurant\",\n            source: _images_darko_pribeg_vHHWs06SiPk_unsplash_jpg__WEBPACK_IMPORTED_MODULE_0__,\n            credit: 'Photo by <a href=\"https://unsplash.com/@dpribeg?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText\">Darko Pribeg</a> on <a href=\"https://unsplash.com/photos/people-are-dining-outside-a-restaurant-vHHWs06SiPk?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText\">Unsplash</a>',\n            heading: \"Large parties\",\n            body: \"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec non blandit est, in rutrum erat. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec dapibus eros at tortor pharetra, non gravida ligula malesuada. Integer viverra magna quis massa vestibulum, efficitur convallis mauris pellentesque. Etiam lectus dui.\",\n        },\n        {\n            class: \"forage\",\n            source: _images_annie_spratt_htGAp5LIBhI_unsplash_jpg__WEBPACK_IMPORTED_MODULE_1__,\n            credit: 'Photo by <a href=\"https://unsplash.com/@anniespratt?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText\">Annie Spratt</a> on <a href=\"https://unsplash.com/photos/brown-mushroom-on-white-paper-htGAp5LIBhI?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText\">Unsplash</a>',\n            heading: \"Forage with us\",\n            body: \"Morbi viverra et velit at dignissim. Nulla varius auctor neque, sed suscipit magna sagittis at. Pellentesque quis nibh eros. Praesent et eleifend felis, vitae sagittis turpis. Quisque scelerisque auctor felis, eu maximus mauris tempor ac. Aenean vehicula sollicitudin nibh. Maecenas eleifend nec magna ac lacinia. Quisque auctor lobortis ligula, a.\",\n        },\n        {\n            class: \"chef\",\n            source: _images_rc_cf_FMh5o5m5N9E_unsplash_jpg__WEBPACK_IMPORTED_MODULE_2__,\n            credit: 'Photo by <a href=\"https://unsplash.com/@rccf?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText\">Rc Cf</a> on <a href=\"https://unsplash.com/photos/man-in-white-button-up-shirt-and-black-vest-FMh5o5m5N9E?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText\">Unsplash</a>',\n            heading: \"Andy Ng residency 14-28 Nov\",\n            body: \"Donec laoreet massa faucibus, tempor magna et, luctus est. Ut non nunc feugiat, pharetra enim id, pretium elit. Nam sagittis malesuada est, a feugiat quam rhoncus vel. Sed eu metus pretium, fermentum lorem in, consequat urna. Praesent elementum urna vitae sagittis posuere. Ut finibus sodales dui consequat porttitor. Sed turpis.\",\n        }\n    ]\n\n    for (let i = 0; i < imageInfo.length; i++) {\n        const newDiv = document.createElement(\"div\");\n        const newFlexCont = document.createElement(\"div\");\n        newFlexCont.classList.add(\"flex-container\");\n        const newWrapper = document.createElement(\"div\");\n        newWrapper.classList.add(\"img-wrapper\", imageInfo[i].class);\n        const newImg = document.createElement(\"img\");\n        newImg.src = imageInfo[i].source;\n        const newCredit = document.createElement(\"p\");\n        newCredit.classList.add(\"credit\");\n        newCredit.innerHTML = imageInfo[i].credit;\n        const newFlexText = document.createElement(\"div\");\n        newFlexText.classList.add(\"flex-text\");\n        const newH2 = document.createElement(\"h2\");\n        newH2.textContent = imageInfo[i].heading;\n        const newBodyText = document.createElement(\"p\");\n        newBodyText.textContent = imageInfo[i].body;\n\n        newFlexText.append(newH2, newBodyText);\n        newWrapper.append(newImg, newCredit);\n        newFlexCont.append(newWrapper, newFlexText);\n        newDiv.append(newFlexCont);\n        eventsDiv.append(newDiv);\n    }\n}\n\n//# sourceURL=webpack://odin-restaurant/./src/events.js?\n}");

/***/ },

/***/ "./src/home.js"
/*!*********************!*\
  !*** ./src/home.js ***!
  \*********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   loadHome: () => (/* binding */ loadHome)\n/* harmony export */ });\n/* harmony import */ var _images_madeline_liu_5mhiG8VQEqc_unsplash_jpg__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./images/madeline-liu-5mhiG8VQEqc-unsplash.jpg */ \"./src/images/madeline-liu-5mhiG8VQEqc-unsplash.jpg\");\n\n\nfunction loadHome() {\n    const homeDiv = document.querySelector(\"#home\");\n\n    const heroDiv = document.createElement(\"div\");\n    heroDiv.classList.add(\"img-wrapper\");\n    const heroImg = document.createElement(\"img\");\n    heroImg.src = _images_madeline_liu_5mhiG8VQEqc_unsplash_jpg__WEBPACK_IMPORTED_MODULE_0__;\n    heroImg.alt = 'Fine dining dish decorated with edible flowers on a white, leaf-shaped plate';\n    heroImg.classList.add(\"hero\");\n    const heroImgCredit = document.createElement(\"p\");\n    heroImgCredit.classList.add(\"credit\");\n    heroImgCredit.innerHTML = \"Photo by <a href='https://unsplash.com/@madeline_sd?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText'>Madeline Liu</a> on <a href='https://unsplash.com/photos/gourmet-appetizer-on-a-leaf-shaped-plate-5mhiG8VQEqc?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText'>Unsplash</a>\";\n    heroDiv.append(heroImg, heroImgCredit);\n\n    const menuDiv = document.createElement(\"div\");\n    menuDiv.classList.add(\"menu\");\n    const menuTitle = document.createElement(\"h1\");\n    menuTitle.textContent = \"Menu\";\n    const menuDesc = document.createElement(\"p\");\n    menuDesc.innerHTML = \"Crafted to excite, to challenge, to explore. <br>A connection between foraged ingredients, local growers and a sustainable outlook.\"\n    const weeklyTitle = document.createElement(\"h2\");\n    weeklyTitle.textContent = \"Sample menu w/c 15th June:\"\n\n    menuDiv.append(menuTitle, menuDesc, weeklyTitle);\n\n    const currentMenuDiv = document.createElement(\"div\");\n    currentMenuDiv.classList.add(\"current-menu\");\n    const content = [\"Sun\", \"Heirloom tomatoes, butterbeans, ancient seeds\", \"Sea\", \"Laver, miso, cucumber\", \"Soil\", \"Squash, quail egg, gremolata\"];\n    for (let i = 0; i < content.length; i++) {\n        let newEle;\n        if (i % 2 === 0) {\n            newEle = document.createElement(\"h3\");\n        } else {\n            newEle = document.createElement(\"p\");\n        }\n        newEle.textContent = content[i];\n        currentMenuDiv.appendChild(newEle);    \n    }\n    menuDiv.appendChild(currentMenuDiv);\n    homeDiv.append(heroDiv, menuDiv);\n}\n\n//# sourceURL=webpack://odin-restaurant/./src/home.js?\n}");

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _styles_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./styles.css */ \"./src/styles.css\");\n/* harmony import */ var _load_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./load.js */ \"./src/load.js\");\n\n\n\n(0,_load_js__WEBPACK_IMPORTED_MODULE_1__.loadContent)();\n\nconst tabs = document.querySelectorAll('.tab-btn');\nconst indicator = document.querySelector('.tab-indicator');\nconst pages = document.querySelectorAll('.page');\n\nconst showOnly = (activeId) => {\n    pages.forEach(page => {\n        if (page.id === activeId) {\n            page.classList.remove(\"disabled\");\n            page.classList.add(\"active\");\n        } else {\n            page.classList.remove(\"active\");\n            page.classList.add(\"disabled\");\n        }\n    });\n};\n\nfunction updateIndicator(activeTab) {\n    if (!activeTab) return;\n    indicator.style.width = `${activeTab.offsetWidth}px`;\n    indicator.style.transform = `translateX(${activeTab.offsetLeft}px)`;\n}\n\nfunction initTabs() {\n    const initialActive = document.querySelector('.tab-btn.active');\n    \n    setTimeout(() => {\n        updateIndicator(initialActive);\n    }, 0);\n\n    tabs.forEach(currentTab => {\n        currentTab.addEventListener(\"click\", (e) => {\n            tabs.forEach(t => t.classList.remove(\"active\"));\n            currentTab.classList.add(\"active\");\n            updateIndicator(currentTab);\n            const targetId = currentTab.classList[1];\n            showOnly(targetId);\n        });\n    });\n}\n\ninitTabs();\n\nwindow.addEventListener('resize', () => {\n    const currentActive = document.querySelector('.tab-btn.active');\n    updateIndicator(currentActive);\n});\n\n\n//# sourceURL=webpack://odin-restaurant/./src/index.js?\n}");

/***/ },

/***/ "./src/load.js"
/*!*********************!*\
  !*** ./src/load.js ***!
  \*********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   loadContent: () => (/* binding */ loadContent)\n/* harmony export */ });\n/* harmony import */ var _images_madeline_liu_5mhiG8VQEqc_unsplash_jpg__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./images/madeline-liu-5mhiG8VQEqc-unsplash.jpg */ \"./src/images/madeline-liu-5mhiG8VQEqc-unsplash.jpg\");\n/* harmony import */ var _images_freddie_collins_A4sUasaE_VU_unsplash_jpg__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./images/freddie-collins-A4sUasaE_VU-unsplash.jpg */ \"./src/images/freddie-collins-A4sUasaE_VU-unsplash.jpg\");\n/* harmony import */ var _images_darko_pribeg_vHHWs06SiPk_unsplash_jpg__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./images/darko-pribeg-vHHWs06SiPk-unsplash.jpg */ \"./src/images/darko-pribeg-vHHWs06SiPk-unsplash.jpg\");\n/* harmony import */ var _images_annie_spratt_htGAp5LIBhI_unsplash_jpg__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./images/annie-spratt-htGAp5LIBhI-unsplash.jpg */ \"./src/images/annie-spratt-htGAp5LIBhI-unsplash.jpg\");\n/* harmony import */ var _images_rc_cf_FMh5o5m5N9E_unsplash_jpg__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./images/rc-cf-FMh5o5m5N9E-unsplash.jpg */ \"./src/images/rc-cf-FMh5o5m5N9E-unsplash.jpg\");\n/* harmony import */ var _home_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./home.js */ \"./src/home.js\");\n/* harmony import */ var _about_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./about.js */ \"./src/about.js\");\n/* harmony import */ var _events_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./events.js */ \"./src/events.js\");\n\n\n\n\n\n\n\n\n\nfunction preloadCriticalAsset(url) {\n    const link = document.createElement(\"link\");\n    link.rel = \"preload\";\n    link.as = \"image\";\n    link.href = url;\n    document.head.appendChild(link);\n};\n\nfunction loadContent() {\n    preloadCriticalAsset(_images_madeline_liu_5mhiG8VQEqc_unsplash_jpg__WEBPACK_IMPORTED_MODULE_0__);\n    (0,_home_js__WEBPACK_IMPORTED_MODULE_5__.loadHome)();\n    (0,_about_js__WEBPACK_IMPORTED_MODULE_6__.loadAbout)();\n    (0,_events_js__WEBPACK_IMPORTED_MODULE_7__.loadEvents)();\n};\n\n\n\n//# sourceURL=webpack://odin-restaurant/./src/load.js?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/global */
/******/ 	(() => {
/******/ 		__webpack_require__.g = (function() {
/******/ 			if (typeof globalThis === 'object') return globalThis;
/******/ 			try {
/******/ 				return this || new Function('return this')();
/******/ 			} catch (e) {
/******/ 				if (typeof window === 'object') return window;
/******/ 			}
/******/ 		})();
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		var scriptUrl;
/******/ 		if (__webpack_require__.g.importScripts) scriptUrl = __webpack_require__.g.location + "";
/******/ 		var document = __webpack_require__.g.document;
/******/ 		if (!scriptUrl && document) {
/******/ 			if (document.currentScript && document.currentScript.tagName.toUpperCase() === 'SCRIPT')
/******/ 				scriptUrl = document.currentScript.src;
/******/ 			if (!scriptUrl) {
/******/ 				var scripts = document.getElementsByTagName("script");
/******/ 				if(scripts.length) {
/******/ 					var i = scripts.length - 1;
/******/ 					while (i > -1 && (!scriptUrl || !/^http(s?):/.test(scriptUrl))) scriptUrl = scripts[i--].src;
/******/ 				}
/******/ 			}
/******/ 		}
/******/ 		// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 		// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 		if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 		scriptUrl = scriptUrl.replace(/^blob:/, "").replace(/#.*$/, "").replace(/\?.*$/, "").replace(/\/[^\/]+$/, "/");
/******/ 		__webpack_require__.p = scriptUrl;
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/nonce */
/******/ 	(() => {
/******/ 		__webpack_require__.nc = undefined;
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;