// Collaps for Lampa. Install this file via its HTTPS URL.
(function () {
"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __values = (this && this.__values) || function(o) {
    var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
    if (m) return m.call(o);
    if (o && typeof o.length === "number") return {
        next: function () {
            if (o && i >= o.length) o = void 0;
            return { value: o && o[i++], done: !o };
        }
    };
    throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
};
var __read = (this && this.__read) || function (o, n) {
    var m = typeof Symbol === "function" && o[Symbol.iterator];
    if (!m) return o;
    var i = m.call(o), r, ar = [], e;
    try {
        while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
    }
    catch (error) { e = { error: error }; }
    finally {
        try {
            if (r && !r.done && (m = i["return"])) m.call(i);
        }
        finally { if (e) throw e.error; }
    }
    return ar;
};
(function () {
    var AbortController = window.AbortController || function RequestController() {
        var _this = this;
        var observers = [];
        this.signal = {
            aborted: false,
            addEventListener: function (type, fn) {
                if (type === "abort")
                    observers.push(fn);
            },
            removeEventListener: function (type, fn) {
                if (type === "abort")
                    observers = observers.filter(function (f) { return f !== fn; });
            }
        };
        this.abort = function () {
            if (_this.signal.aborted)
                return;
            _this.signal.aborted = true;
            var pending = observers.slice();
            observers = [];
            pending.forEach(function (fn) { return fn(); });
        };
    };
    function fetch(url, options) {
        if (window.fetch && window.AbortController)
            return window.fetch(url, options);
        return new Promise(function (resolve, reject) {
            var xhr = new XMLHttpRequest();
            var signal = options === null || options === void 0 ? void 0 : options.signal;
            var fail = function () {
                detach();
                reject(new Error("Ошибка загрузки Collaps."));
            };
            var abort = function () {
                xhr.abort();
                fail();
            };
            var detach = function () {
                if (signal)
                    signal.removeEventListener("abort", abort);
            };
            if (signal === null || signal === void 0 ? void 0 : signal.aborted) {
                fail();
                return;
            }
            xhr.open("GET", url, true);
            xhr.withCredentials = false;
            xhr.onerror = xhr.ontimeout = xhr.onabort = fail;
            xhr.onload = function () {
                detach();
                var body = xhr.responseText;
                resolve({
                    ok: xhr.status >= 200 && xhr.status < 300,
                    status: xhr.status,
                    url: xhr.responseURL || url,
                    text: function () { return Promise.resolve(body); },
                    json: function () { return Promise.resolve().then(function () { return JSON.parse(body); }); }
                });
            };
            if (signal)
                signal.addEventListener("abort", abort);
            try {
                xhr.send();
            }
            catch (_) {
                fail();
            }
        });
    }
    function externalIds(movie, signal) {
        return __awaiter(this, void 0, void 0, function () {
            var imdb, numeric, imdbId, kp, kind, path, response, _a;
            var _b;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        imdb = function (value) { return typeof value === "string" && /^tt\d{7,12}$/.test(value) ? value : ""; };
                        numeric = function (value) { return /^[1-9]\d*$/.test(String(value)) ? String(value) : ""; };
                        imdbId = imdb(movie.imdb_id) || imdb((_b = movie.external_ids) === null || _b === void 0 ? void 0 : _b.imdb_id);
                        kp = numeric(movie.kinopoisk_id) || numeric(movie.kinopoiskId) || numeric(movie.kp_id) || (movie.source === "kp" ? numeric(movie.id) : "");
                        if (!(!imdbId && !kp && movie.source === "tmdb" && numeric(movie.id))) return [3, 3];
                        kind = movie.media_type === "tv" || movie.original_name || movie.first_air_date ? "tv" : "movie";
                        path = kind + "/" + movie.id + "/external_ids?api_key=" + encodeURIComponent(Lampa.TMDB.key());
                        return [4, fetch(Lampa.TMDB.api(path), { signal: signal, credentials: "omit" })];
                    case 1:
                        response = _c.sent();
                        if (!response.ok) return [3, 3];
                        _a = imdb;
                        return [4, response.json()];
                    case 2:
                        imdbId = _a.apply(void 0, [(_c.sent()).imdb_id]);
                        _c.label = 3;
                    case 3:
                        if (!imdbId && !kp)
                            throw new Error("Для этой карточки не удалось определить IMDb ID или ID Кинопоиска.");
                        return [2, { imdbId: imdbId, kp: kp }];
                }
            });
        });
    }
    var Collaps = (function () {
        var host = "https://api.tobaco.ws";
        function json(text, fallback) {
            try {
                return JSON.parse(text);
            }
            catch (_a) {
                return fallback;
            }
        }
        function plain(value) {
            return typeof value === "string" ? value.replace(/[<>\u0000-\u001f]/g, "").trim() : "";
        }
        function quoted(value) {
            if (!value)
                return "";
            if (value[0] === '"')
                return json(value, "");
            if (value[0] === "'" && value[value.length - 1] === "'") {
                return value.slice(1, -1).replace(/\\u([\da-f]{4})|\\(['"\\/])/gi, function (_, hex, char) { return hex ? String.fromCharCode(parseInt(hex, 16)) : char; });
            }
            return "";
        }
        function fields(text, opening) {
            if (opening === void 0) { opening = 0; }
            var values = new Map();
            var key = /^\s*(?:([\w$]+)|"([^"]+)"|'([^']+)')\s*:\s*/;
            var trivia = /^(?:\s+|\/\/[^\n]*(?:\n|$)|\/\*[\s\S]*?\*\/)*/;
            var at = opening + 1;
            while (text[opening] === "{" && at < text.length) {
                at += trivia.exec(text.slice(at))[0].length;
                if (text[at] === "}")
                    break;
                var match = key.exec(text.slice(at));
                if (!match)
                    break;
                var start = at + match[0].length;
                var depth = 0, quote = "";
                for (at = start; at < text.length; at++) {
                    var c = text[at];
                    if (quote) {
                        if (c === "\\")
                            at++;
                        else if (c === quote)
                            quote = "";
                    }
                    else if (c === '"' || c === "'" || c === "`") {
                        quote = c;
                    }
                    else if (c === "/" && text[at + 1] === "/") {
                        var end = text.indexOf("\n", at + 2);
                        at = end < 0 ? text.length : end;
                    }
                    else if (c === "/" && text[at + 1] === "*") {
                        var end = text.indexOf("*/", at + 2);
                        at = end < 0 ? text.length : end + 1;
                    }
                    else if (!depth && (c === "," || c === "}"))
                        break;
                    else if ("{[(".includes(c))
                        depth++;
                    else if ("}])".includes(c))
                        depth--;
                }
                values.set(match[1] || match[2] || match[3], text.slice(start, at).trim());
                if (text[at] !== ",")
                    break;
                at++;
            }
            return values;
        }
        function mediaUrl(value, base) {
            if (typeof value !== "string" || !/^(?:https?:\/\/|\/|\.{1,2}\/)/i.test(value) || /[\u0000-\u001f]/.test(value))
                return "";
            try {
                var url = new URL(value, base);
                return /^(http|https):$/.test(url.protocol) && !url.username && !url.password ? url.href : "";
            }
            catch (_a) {
                return "";
            }
        }
        function blocked(flag) {
            return flag === true || flag === 1 || typeof flag === "string" && /^(true|1)$/i.test(quoted(flag) || flag);
        }
        function record(data, page, episode) {
            var e_1, _a;
            var _b;
            if (episode === void 0) { episode = null; }
            if (!data || blocked(data.blocked))
                return null;
            var dash = mediaUrl(data.dash, page) || mediaUrl(data.dasha, page);
            var hls = mediaUrl(data.hls, page);
            if (!dash && !hls)
                return null;
            var subtitles = [];
            try {
                for (var _c = __values(Array.isArray(data.cc) ? data.cc : []), _d = _c.next(); !_d.done; _d = _c.next()) {
                    var sub = _d.value;
                    var url = mediaUrl(sub === null || sub === void 0 ? void 0 : sub.url, page);
                    if (url)
                        subtitles.push({ url: url, label: plain(sub.name) || "Субтитры" });
                }
            }
            catch (e_1_1) { e_1 = { error: e_1_1 }; }
            finally {
                try {
                    if (_d && !_d.done && (_a = _c.return)) _a.call(_c);
                }
                finally { if (e_1) throw e_1.error; }
            }
            return {
                episode: episode,
                dash: dash,
                hls: hls,
                subtitles: subtitles,
                voices: Array.isArray((_b = data.audio) === null || _b === void 0 ? void 0 : _b.names) ? data.audio.names.map(plain) : []
            };
        }
        function catalogue(html, page) {
            var e_2, _a, e_3, _b, e_4, _c;
            var calls = /\bmakePlayer\s*\(\s*\{/g;
            var call;
            while (call = calls.exec(html)) {
                var config = fields(html, call.index + call[0].length - 1);
                if (blocked(config.get("blocked")))
                    throw new Error("Collaps ограничил просмотр этой записи.");
                var byWidth = {};
                var tiers = json(config.get("qualityByWidth"), {}) || {};
                try {
                    for (var _d = (e_2 = void 0, __values(Object.keys(tiers))), _e = _d.next(); !_e.done; _e = _d.next()) {
                        var width = _e.value;
                        var tier = tiers[width];
                        if (/^\d+$/.test(width) && Number.isInteger(tier) && tier > 0 && tier <= 8640)
                            byWidth[width] = tier;
                    }
                }
                catch (e_2_1) { e_2 = { error: e_2_1 }; }
                finally {
                    try {
                        if (_e && !_e.done && (_a = _d.return)) _a.call(_d);
                    }
                    finally { if (e_2) throw e_2.error; }
                }
                if (config.has("playlist")) {
                    var list = fields(config.get("playlist"));
                    if (blocked(list.get("blocked")))
                        throw new Error("Collaps ограничил просмотр этого сериала.");
                    var raw = json(list.get("seasons"), null);
                    if (!Array.isArray(raw))
                        throw new Error("Не удалось прочитать список сезонов Collaps.");
                    var seasons = [];
                    try {
                        for (var raw_1 = (e_3 = void 0, __values(raw)), raw_1_1 = raw_1.next(); !raw_1_1.done; raw_1_1 = raw_1.next()) {
                            var group = raw_1_1.value;
                            if (!group || blocked(group.blocked) || !Array.isArray(group.episodes) || !/^\d+$/.test(String(group.season)))
                                continue;
                            var episodes = [];
                            try {
                                for (var _f = (e_4 = void 0, __values(group.episodes)), _g = _f.next(); !_g.done; _g = _f.next()) {
                                    var ep = _g.value;
                                    if ((ep === null || ep === void 0 ? void 0 : ep.episode) == null || !String(ep.episode).trim())
                                        continue;
                                    var item = record(ep, page, plain(String(ep.episode)));
                                    if (item)
                                        episodes.push(item);
                                }
                            }
                            catch (e_4_1) { e_4 = { error: e_4_1 }; }
                            finally {
                                try {
                                    if (_g && !_g.done && (_c = _f.return)) _c.call(_f);
                                }
                                finally { if (e_4) throw e_4.error; }
                            }
                            episodes.sort(function (a, b) { return a.episode.localeCompare(b.episode, "ru", { numeric: true }); });
                            if (episodes.length)
                                seasons.push({ number: Number(group.season), episodes: episodes });
                        }
                    }
                    catch (e_3_1) { e_3 = { error: e_3_1 }; }
                    finally {
                        try {
                            if (raw_1_1 && !raw_1_1.done && (_b = raw_1.return)) _b.call(raw_1);
                        }
                        finally { if (e_3) throw e_3.error; }
                    }
                    seasons.sort(function (a, b) { return a.number - b.number; });
                    if (!seasons.length)
                        throw new Error("У Collaps сейчас нет доступных серий.");
                    return { seasons: seasons, byWidth: byWidth };
                }
                if (config.has("source")) {
                    var source = fields(config.get("source"));
                    var movie = record({
                        hls: quoted(source.get("hls")),
                        dash: quoted(source.get("dash")),
                        dasha: quoted(source.get("dasha")),
                        blocked: source.get("blocked"),
                        audio: json(source.get("audio"), null),
                        cc: json(source.get("cc"), [])
                    }, page);
                    if (movie)
                        return { seasons: [{ number: null, episodes: [movie] }], byWidth: byWidth };
                }
            }
            return null;
        }
        function load(movie, signal, idsForCard) {
            return __awaiter(this, void 0, void 0, function () {
                var _a, imdbId, kp, _b, ids, ids_1, ids_1_1, id, url, response, catalog, _c, e_5_1;
                var e_5, _d;
                return __generator(this, function (_e) {
                    switch (_e.label) {
                        case 0:
                            _b = idsForCard;
                            if (_b) return [3, 2];
                            return [4, externalIds(movie, signal)];
                        case 1:
                            _b = (_e.sent());
                            _e.label = 2;
                        case 2:
                            _a = _b, imdbId = _a.imdbId, kp = _a.kp;
                            ids = [];
                            if (imdbId)
                                ids.push("imdb/" + imdbId);
                            if (kp)
                                ids.push("kp/" + kp);
                            _e.label = 3;
                        case 3:
                            _e.trys.push([3, 9, 10, 11]);
                            ids_1 = __values(ids), ids_1_1 = ids_1.next();
                            _e.label = 4;
                        case 4:
                            if (!!ids_1_1.done) return [3, 8];
                            id = ids_1_1.value;
                            url = host + "/embed/" + id;
                            return [4, fetch(url, { signal: signal, credentials: "omit", cache: "no-store" })];
                        case 5:
                            response = _e.sent();
                            if (response.status === 404)
                                return [3, 7];
                            if (!response.ok)
                                throw new Error("Collaps вернул HTTP " + response.status + ".");
                            _c = catalogue;
                            return [4, response.text()];
                        case 6:
                            catalog = _c.apply(void 0, [_e.sent(), response.url || url]);
                            if (catalog)
                                return [2, __assign({ id: id }, catalog)];
                            _e.label = 7;
                        case 7:
                            ids_1_1 = ids_1.next();
                            return [3, 4];
                        case 8: return [3, 11];
                        case 9:
                            e_5_1 = _e.sent();
                            e_5 = { error: e_5_1 };
                            return [3, 11];
                        case 10:
                            try {
                                if (ids_1_1 && !ids_1_1.done && (_d = ids_1.return)) _d.call(ids_1);
                            }
                            finally { if (e_5) throw e_5.error; }
                            return [7];
                        case 11: throw new Error("Collaps не нашёл доступного видео для этой карточки.");
                    }
                });
            });
        }
        function streamUrls(item) {
            return item.dash && (window.dashjs || !item.hls) ? [item.dash, item.hls] : [item.hls, item.dash];
        }
        function sizes(item_1, byWidth_1, signal_1) {
            return __awaiter(this, arguments, void 0, function (item, byWidth, signal, urls) {
                var _a, _b, url, response, source, levels, doc, resolutions, match, available, error_1, e_6_1;
                var e_6, _c;
                if (urls === void 0) { urls = streamUrls(item); }
                return __generator(this, function (_d) {
                    switch (_d.label) {
                        case 0:
                            _d.trys.push([0, 8, 9, 10]);
                            _a = __values(urls.filter(Boolean)), _b = _a.next();
                            _d.label = 1;
                        case 1:
                            if (!!_b.done) return [3, 7];
                            url = _b.value;
                            _d.label = 2;
                        case 2:
                            _d.trys.push([2, 5, , 6]);
                            return [4, fetch(url, { signal: signal, credentials: "omit" })];
                        case 3:
                            response = _d.sent();
                            if (!response.ok)
                                return [3, 6];
                            return [4, response.text()];
                        case 4:
                            source = _d.sent();
                            levels = void 0;
                            if (url === item.dash) {
                                doc = new DOMParser().parseFromString(source, "application/xml");
                                levels = Array.prototype.map.call(doc.getElementsByTagNameNS("*", "Representation"), function (rep) { return ({
                                    width: rep.getAttribute("width") || rep.parentNode.getAttribute("width"),
                                    height: rep.getAttribute("height") || rep.parentNode.getAttribute("height")
                                }); });
                            }
                            else {
                                resolutions = /^#EXT-X-STREAM-INF:[^\r\n]*?\bRESOLUTION=(\d+)x(\d+)/gmi;
                                levels = [];
                                match = void 0;
                                while (match = resolutions.exec(source))
                                    levels.push({ width: match[1], height: match[2] });
                            }
                            available = videoSizes(levels, byWidth);
                            if (available.length)
                                return [2, available];
                            return [3, 6];
                        case 5:
                            error_1 = _d.sent();
                            if (signal.aborted)
                                throw error_1;
                            return [3, 6];
                        case 6:
                            _b = _a.next();
                            return [3, 1];
                        case 7: return [3, 10];
                        case 8:
                            e_6_1 = _d.sent();
                            e_6 = { error: e_6_1 };
                            return [3, 10];
                        case 9:
                            try {
                                if (_b && !_b.done && (_c = _a.return)) _c.call(_a);
                            }
                            finally { if (e_6) throw e_6.error; }
                            return [7];
                        case 10: throw new Error("Collaps не вернул список разрешений. Попробуйте ещё раз.");
                    }
                });
            });
        }
        return { load: load, catalogue: catalogue, sizes: sizes, streamUrls: streamUrls };
    })();
    function videoSizes(levels, byWidth) {
        var e_7, _a;
        var sizes = new Map();
        var _loop_1 = function (level) {
            var width = Number(level.width), height = Number(level.height);
            if (!Number.isInteger(width) || !Number.isInteger(height) || width <= 0 || height <= 0)
                return "continue";
            var label = width + "×" + height;
            var tier = Number(byWidth === null || byWidth === void 0 ? void 0 : byWidth[width]) || [4320, 2160, 1440, 1080, 720, 576, 540, 480, 360, 240].find(function (p) { return height === p || height <= p && height >= p / 3 && Math.abs(width * 9 - p * 16) <= 72; }) || height;
            var rate = Number(level.bitrate || level.bandwidth) || 0;
            if (!sizes.has(label) || sizes.get(label).rate < rate)
                sizes.set(label, { width: width, height: height, label: label, tier: tier, rate: rate, level: level });
        };
        try {
            for (var levels_1 = __values(levels), levels_1_1 = levels_1.next(); !levels_1_1.done; levels_1_1 = levels_1.next()) {
                var level = levels_1_1.value;
                _loop_1(level);
            }
        }
        catch (e_7_1) { e_7 = { error: e_7_1 }; }
        finally {
            try {
                if (levels_1_1 && !levels_1_1.done && (_a = levels_1.return)) _a.call(levels_1);
            }
            finally { if (e_7) throw e_7.error; }
        }
        var result = [];
        sizes.forEach(function (size) { return result.push(size); });
        return result.sort(function (a, b) { return a.tier - b.tier || a.width - b.width || a.rate - b.rate; });
    }
    function lampaQuality() {
        return Number(Lampa.Storage.field("video_quality_default")) || 1080;
    }
    function preferredSize(sizes, choice) {
        var exact = choice && sizes.find(function (size) { return size.width === choice.width && size.height === choice.height; });
        var tier = (choice === null || choice === void 0 ? void 0 : choice.tier) || lampaQuality();
        return exact || sizes.filter(function (size) { return size.tier <= tier; }).pop() || sizes[0];
    }
    function voiceName(track, index, tracks, voices) {
        var code = [track.lang, track.name, track.label, track.id].find(function (value) { return typeof value === "string" && /^[a-z]{2,3}\d+$/i.test(value); });
        var n = code ? Number(code.match(/\d+$/)[0]) : tracks.length === voices.length ? index : -1;
        return voices[n] || "";
    }
    function CollapsSource(movie, resolveIds, changed, urlsFor) {
        var _this = this;
        if (urlsFor === void 0) { urlsFor = Collaps.streamUrls; }
        var sizesByItem = new Map();
        var selection = { quality: null, voice: "" };
        var catalog, season, item, request, sizeJob, focusTimer, closed = false;
        var position = {}, error = "";
        function cancelSizes() {
            clearTimeout(focusTimer);
            sizeJob === null || sizeJob === void 0 ? void 0 : sizeJob.controller.abort();
            sizeJob = null;
        }
        function sizesFor(record) {
            var _this = this;
            if (sizesByItem.has(record))
                return Promise.resolve(sizesByItem.get(record));
            if ((sizeJob === null || sizeJob === void 0 ? void 0 : sizeJob.record) === record)
                return sizeJob.promise;
            var controller = new AbortController();
            var job = { record: record, controller: controller };
            sizeJob = job;
            var timer = setTimeout(function () { return controller.abort(); }, 1e4);
            job.promise = (function () { return __awaiter(_this, void 0, void 0, function () {
                var sizes;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            _a.trys.push([0, , 2, 3]);
                            return [4, Collaps.sizes(record, catalog.byWidth, controller.signal, urlsFor === null || urlsFor === void 0 ? void 0 : urlsFor(record))];
                        case 1:
                            sizes = _a.sent();
                            if (closed || sizeJob !== job)
                                return [2, []];
                            sizesByItem.set(record, sizes);
                            changed();
                            return [2, sizes];
                        case 2:
                            clearTimeout(timer);
                            if (sizeJob === job)
                                sizeJob = null;
                            return [7];
                        case 3: return [2];
                    }
                });
            }); })();
            return job.promise;
        }
        var focus = function (record) {
            if (!record || record === item)
                return;
            cancelSizes();
            item = record;
            position = { season: season.number, episode: record.episode };
            if (!sizesByItem.has(record))
                focusTimer = setTimeout(function () { return sizesFor(record).catch(function () {
                }); }, 160);
            changed();
        };
        this.align = function (target) {
            position = __assign({}, target);
            if (!catalog)
                return;
            season = catalog.seasons.find(function (s) { return String(s.number) === String(target.season); }) || catalog.seasons[0];
            focus(season.episodes.find(function (e) { return String(e.episode) === String(target.episode); }) || season.episodes[0]);
        };
        this.position = function () { return item ? { season: season.number, episode: item.episode } : position; };
        this.focus = function (id) { return focus(season === null || season === void 0 ? void 0 : season.episodes.find(function (e) { return (e.episode || "") === id; })); };
        this.load = function () { return __awaiter(_this, void 0, void 0, function () {
            var controller, timer, ids, result, e_8;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        request === null || request === void 0 ? void 0 : request.abort();
                        cancelSizes();
                        sizesByItem.clear();
                        catalog = season = item = null;
                        error = "";
                        controller = new AbortController();
                        request = controller;
                        timer = setTimeout(function () { return controller.abort(); }, 18e3);
                        changed();
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 4, 5, 6]);
                        return [4, resolveIds(controller.signal)];
                    case 2:
                        ids = _a.sent();
                        if (closed || controller !== request)
                            return [2];
                        return [4, Collaps.load(movie, controller.signal, ids)];
                    case 3:
                        result = _a.sent();
                        if (closed || controller !== request)
                            return [2];
                        catalog = result;
                        this.align(position);
                        return [3, 6];
                    case 4:
                        e_8 = _a.sent();
                        if (closed || controller !== request)
                            return [2];
                        error = controller.signal.aborted ? "Истекло время ожидания Collaps." : /^(Collaps |У Collaps |Не удалось прочитать |Для этой карточки )/.test(e_8.message) ? e_8.message : "Не удалось получить ответ Collaps.";
                        changed();
                        return [3, 6];
                    case 5:
                        clearTimeout(timer);
                        return [7];
                    case 6: return [2];
                }
            });
        }); };
        this.view = function () {
            var voices = (item === null || item === void 0 ? void 0 : item.voices.filter(Boolean)) || [];
            var size = preferredSize(item ? sizesByItem.get(item) || [] : [], selection.quality);
            return {
                record: item,
                rows: (season === null || season === void 0 ? void 0 : season.episodes.map(function (e) { return e.episode || ""; })) || [],
                selected: (item === null || item === void 0 ? void 0 : item.episode) || "",
                season: season === null || season === void 0 ? void 0 : season.number,
                voice: voices.includes(selection.voice) ? selection.voice : voices[0],
                quality: item ? size ? size.tier + "p" : "" : null,
                error: error
            };
        };
        this.choices = function (kind) { return __awaiter(_this, void 0, void 0, function () {
            var names, current2_1, record, sizes, current;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!item)
                            return [2, []];
                        if (kind === "season")
                            return [2, catalog.seasons.map(function (s) { return ({ title: "Сезон " + s.number, value: s.number, selected: s === season }); })];
                        if (kind === "voice") {
                            names = item.voices.filter(function (name, i, list) { return name && list.indexOf(name) === i; });
                            current2_1 = names.includes(selection.voice) ? selection.voice : names[0];
                            return [2, names.map(function (name) { return ({ title: name, value: name, selected: name === current2_1 }); })];
                        }
                        if (kind !== "quality")
                            return [2, []];
                        clearTimeout(focusTimer);
                        record = item;
                        return [4, sizesFor(record)];
                    case 1:
                        sizes = _a.sent();
                        if (record !== item || closed)
                            return [2, []];
                        current = preferredSize(sizes, selection.quality);
                        return [2, sizes.slice().reverse().map(function (size) { return ({
                                title: size.tier + "p · " + size.label,
                                value: size,
                                selected: size === current,
                                record: record
                            }); })];
                }
            });
        }); };
        this.choose = function (kind, option) {
            if (kind === "season")
                _this.align({ season: option.value });
            if (kind === "voice")
                selection.voice = option.value;
            if (kind === "quality" && option.record === item)
                selection.quality = option.value;
            changed();
        };
        this.play = function (id, resume) {
            var index = season ? season.episodes.map(function (e) { return e.episode || ""; }).indexOf(id) : -1;
            if (index < 0)
                return;
            var list = season.episodes.map(function (e) { return playbackData(movie, catalog.id, season.number, e, selection, catalog.byWidth); });
            Lampa.Player.play(__assign(__assign({}, list[index]), { playlist: list }));
            Lampa.Player.playlist(list);
            Lampa.Player.callback(resume);
        };
        this.destroy = function () {
            closed = true;
            request === null || request === void 0 ? void 0 : request.abort();
            cancelSizes();
            sizesByItem.clear();
        };
    }
    function externalPlayer() {
        var mode = Lampa.Storage.field("player");
        return mode && mode !== "inner" && mode !== "lampa";
    }
    function supportsHlsJs() {
        return !!(window.Hls && window.Hls.isSupported && window.Hls.isSupported());
    }
    function supportsDash() {
        var dash = window.dashjs;
        if (typeof (dash === null || dash === void 0 ? void 0 : dash.MediaPlayer) !== "function")
            return false;
        if (typeof dash.supportsMediaSource === "function")
            return dash.supportsMediaSource();
        return !!(window.MediaSource || window.WebKitMediaSource);
    }
    function portableUrls(item) {
        if (item.dash && (!item.hls || !externalPlayer() && supportsDash()))
            return [item.dash, item.hls];
        return [item.hls, item.dash];
    }
    function selectableLevels(item) {
        var _a, _b, _c;
        if (!item || externalPlayer() || !((_b = (_a = Lampa.PlayerVideo) === null || _a === void 0 ? void 0 : _a.listener) === null || _b === void 0 ? void 0 : _b.follow) || !((_c = Lampa.PlayerPanel) === null || _c === void 0 ? void 0 : _c.setLevels) || !Lampa.PlayerPanel.quality)
            return false;
        return !!(item.hls && supportsHlsJs() || item.dash && supportsDash());
    }
    function selectableTracks(item) {
        var _a, _b, _c, _d;
        if (!item || externalPlayer() || !((_b = (_a = Lampa.PlayerVideo) === null || _a === void 0 ? void 0 : _a.listener) === null || _b === void 0 ? void 0 : _b.follow) || !((_c = Lampa.PlayerPanel) === null || _c === void 0 ? void 0 : _c.setTracks))
            return false;
        return selectableLevels(item) || ((_d = Lampa.Platform) === null || _d === void 0 ? void 0 : _d.is("webos")) || "audioTracks" in document.createElement("video");
    }
    function asHtml(text) {
        return $("<span>").text(String(text)).html();
    }
    function playbackData(movie, id, season, item, selection, byWidth) {
        var _a, _b, _c, _d;
        var _e = __read(portableUrls(item), 2), url = _e[0], reserve = _e[1];
        var title = String(movie.title || movie.name || "Collaps");
        var series = season !== null;
        var key = "fromkino:collaps:" + id + (series ? ":" + season + ":" + item.episode : "");
        var data = {
            url: url,
            card: movie,
            title: series ? title + " · С" + season + " · Э" + item.episode : title,
            subtitles: item.subtitles,
            translate: { tracks: item.voices.map(function (label) { return label ? { name: asHtml(label) } : null; }) },
            collapsStandalone: { voices: item.voices, byWidth: byWidth, selection: selection }
        };
        if (((_a = Lampa.Timeline) === null || _a === void 0 ? void 0 : _a.view) && ((_b = Lampa.Utils) === null || _b === void 0 ? void 0 : _b.hash)) {
            data.timeline = Lampa.Timeline.view(Lampa.Utils.hash(key), (_d = (_c = Lampa.Timeline).link) === null || _d === void 0 ? void 0 : _d.call(_c, movie, season, item.episode));
        }
        if (item.hls && !externalPlayer() && supportsHlsJs())
            data.hls_type = "hlsjs";
        if (reserve && reserve !== url)
            data.url_reserve = reserve;
        if (series) {
            data.season = season;
            data.episode = item.episode;
        }
        return data;
    }
    function followStockPlayer() {
        var _a;
        var video = Lampa.PlayerVideo;
        var panel = Lampa.PlayerPanel;
        if (!((_a = video === null || video === void 0 ? void 0 : video.listener) === null || _a === void 0 ? void 0 : _a.follow) || !panel)
            return;
        var session;
        function current() {
            var data = Lampa.Player.playdata();
            if (!(data === null || data === void 0 ? void 0 : data.collapsStandalone) || !Lampa.Player.opened())
                return null;
            var media = video.video();
            if (!session || session.data !== data || session.media !== media) {
                session = { data: data, media: media, info: data.collapsStandalone };
            }
            return session;
        }
        function bindTracks(event, webos) {
            var _a;
            var playing = current();
            if (!playing || !((_a = event.tracks) === null || _a === void 0 ? void 0 : _a.length) || !(panel === null || panel === void 0 ? void 0 : panel.setTracks))
                return;
            var _b = playing.info, voices = _b.voices, selection = _b.selection;
            var tracks = Array.prototype.slice.call(event.tracks);
            if (!tracks.every(function (track) { return "enabled" in track; }))
                return;
            var names = tracks.map(function (track, i) { return voiceName(track, i, tracks, voices); });
            var first = voices.find(function (name) { return name && names.includes(name); });
            if (!first)
                return;
            var initial = names.indexOf(selection.voice && names.includes(selection.voice) ? selection.voice : first);
            if (playing.audio !== tracks[initial] || !tracks[initial].selected) {
                tracks.forEach(function (track, i) {
                    if (i !== initial && track.enabled === true)
                        track.enabled = false;
                    track.selected = i === initial;
                });
                if (tracks[initial].enabled !== true)
                    tracks[initial].enabled = true;
                playing.audio = tracks[initial];
            }
            var menu = tracks.map(function (track, i) { return ({
                name: asHtml(names[i] || track.label || track.name || track.language || track.lang || "Дорожка " + (i + 1)),
                ignore_translate: true,
                selected: i === initial,
                set enabled(on) {
                    if (current() !== playing || playing.tracksMenu !== menu)
                        return;
                    track.enabled = on;
                    track.selected = on;
                    if (on) {
                        playing.audio = track;
                        selection.voice = names[i] || "";
                    }
                }
            }); });
            playing.tracksMenu = menu;
            var show = function () {
                if (current() === playing && playing.tracksMenu === menu)
                    panel.setTracks(menu);
            };
            if (webos)
                setTimeout(show, 0);
            else
                show();
        }
        function bindLevels(event) {
            var _a;
            var playing = current();
            if (!playing || !((_a = event.levels) === null || _a === void 0 ? void 0 : _a.length) || !(panel === null || panel === void 0 ? void 0 : panel.setLevels) || !panel.quality)
                return;
            var raw = Array.prototype.slice.call(event.levels);
            if (!raw.every(function (level) { return "enabled" in level && !level.change_quality; }))
                return;
            var _b = playing.info, byWidth = _b.byWidth, selection = _b.selection;
            var sizes = videoSizes(raw, byWidth);
            var chosen = preferredSize(sizes, selection.quality);
            if (!chosen)
                return;
            if (playing.level !== chosen.level)
                chosen.level.enabled = true;
            playing.level = chosen.level;
            var menu = sizes.slice().reverse().map(function (size) { return ({
                title: size.tier + "p · " + size.label,
                quality: size.tier + "p",
                selected: size === chosen,
                set enabled(on) {
                    if (!on || current() !== playing || playing.levelsMenu !== menu)
                        return;
                    size.level.enabled = true;
                    playing.level = size.level;
                    selection.quality = { tier: size.tier, width: size.width, height: size.height };
                }
            }); });
            playing.levelsMenu = menu;
            panel.quality([], "");
            panel.setLevels(menu, chosen.tier + "p");
        }
        video.listener.follow("tracks", function (e) { return bindTracks(e, false); });
        video.listener.follow("webos_tracks", function (e) { return bindTracks(e, true); });
        video.listener.follow("levels", bindLevels);
        video.listener.follow("destroy", function () {
            session = null;
        });
    }
    var collapsComponent = "collaps_standalone";
    function addCollapsButton(activity, movie, cardSource) {
        if (!activity || !movie)
            return;
        var root = activity.render();
        var row = root.find(".full-start-new__buttons").first();
        if (!row.length)
            row = root.find(".full-start__buttons").first();
        if (!row.length || root.find(".view--collaps-standalone").length)
            return;
        var button = $('<div class="full-start__button selector view--collaps-standalone"></div>').append('<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 3v18l14-9z"/></svg>', $("<span></span>").text("Collaps"));
        button.on("hover:enter", function (_event, context) {
            var _a;
            if (((_a = Lampa.Activity.active()) === null || _a === void 0 ? void 0 : _a.component) === collapsComponent)
                return;
            var card = movie.source || !cardSource ? movie : __assign(__assign({}, movie), { source: cardSource });
            Lampa.Activity.push({
                component: collapsComponent,
                title: "Collaps",
                url: "",
                movie: card,
                season: context === null || context === void 0 ? void 0 : context.season,
                episode: context === null || context === void 0 ? void 0 : context.episode
            });
        });
        var play = row.children(".button--play").first();
        if (play.length)
            play.before(button);
        else
            row.append(button);
    }
    function CollapsScreen(object) {
        var _this = this;
        var movie = object.movie;
        var explorer = new Lampa.Explorer(object);
        var scroll = new Lampa.Scroll({ mask: true, over: true });
        var header = $("<div></div>").css({ display: "flex", flexWrap: "wrap" });
        var captions = { season: "Сезон", voice: "Озвучка", quality: "Качество" };
        var buttons = {};
        var rows = new Map();
        var rowKey, last, closed = false, menuRequest = 0;
        var active = function () { var _a; return !closed && ((_a = Lampa.Activity.active()) === null || _a === void 0 ? void 0 : _a.activity) === _this.activity; };
        var contentActive = function () { var _a; return active() && !Lampa.Player.opened() && ((_a = Lampa.Controller.enabled()) === null || _a === void 0 ? void 0 : _a.name) === "content"; };
        var source = new CollapsSource(movie, function (signal) { return externalIds(movie, signal); }, function () { return render(); }, portableUrls);
        function row(title, detail) {
            var el = $('<div class="torrent-item selector collaps-standalone-row"></div>');
            el.append($('<div class="torrent-item__title"></div>').text(title));
            if (detail)
                el.append($('<div class="torrent-item__details"></div>').text(detail));
            el.on("hover:focus", function () {
                last = el[0];
                scroll.update(el, true);
            });
            scroll.append(el);
            return el;
        }
        var render = function (focusRows) {
            var e_9, _a;
            var _b;
            if (focusRows === void 0) { focusRows = false; }
            if (closed)
                return;
            var view = source.view();
            buttons.season.toggle(view.season != null).text("Сезон " + ((_b = view.season) !== null && _b !== void 0 ? _b : ""));
            buttons.voice.toggle(Boolean(view.voice) && selectableTracks(view.record)).text("Озвучка · " + (view.voice || ""));
            buttons.quality.toggle(view.quality != null && selectableLevels(view.record)).text(view.quality ? "Качество · " + view.quality : "Качество");
            var key = JSON.stringify([view.rows, view.error]);
            var changed = key !== rowKey;
            if (changed) {
                rowKey = key;
                scroll.clear();
                rows.clear();
                last = null;
                if (view.error) {
                    last = row("Повторить", view.error).on("hover:enter", function () { return source.load(); })[0];
                }
                else if (!view.rows.length) {
                    scroll.append($('<div class="torrent-item" role="status"></div>').text("Загрузка Collaps…"));
                }
                else {
                    var _loop_2 = function (id) {
                        var el = row(id ? "Серия " + id : "Смотреть фильм");
                        rows.set(id, el[0]);
                        el.on("hover:focus", function () { return source.focus(id); });
                        el.on("hover:enter", function () {
                            if (active())
                                source.play(id, function () {
                                    if (active())
                                        _this.start();
                                });
                        });
                    };
                    try {
                        for (var _c = __values(view.rows), _d = _c.next(); !_d.done; _d = _c.next()) {
                            var id = _d.value;
                            _loop_2(id);
                        }
                    }
                    catch (e_9_1) { e_9 = { error: e_9_1 }; }
                    finally {
                        try {
                            if (_d && !_d.done && (_a = _c.return)) _a.call(_c);
                        }
                        finally { if (e_9) throw e_9.error; }
                    }
                }
            }
            if ((focusRows || changed) && view.rows.length)
                last = rows.get(view.selected) || rows.get(view.rows[0]);
            if ((focusRows || changed) && contentActive())
                _this.activity.toggle();
        };
        var choose = function (kind) { return __awaiter(_this, void 0, void 0, function () {
            var ticket, options, _1;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        ticket = ++menuRequest;
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 3, , 4]);
                        return [4, source.choices(kind)];
                    case 2:
                        options = _a.sent();
                        return [3, 4];
                    case 3:
                        _1 = _a.sent();
                        if (ticket === menuRequest && contentActive())
                            Lampa.Noty.show("Не удалось получить варианты Collaps.");
                        return [2];
                    case 4:
                        if (ticket !== menuRequest || !contentActive() || !options.length)
                            return [2];
                        Lampa.Select.show({
                            title: captions[kind],
                            items: options.map(function (o) { return (__assign(__assign({}, o), { title: asHtml(o.title) })); }),
                            onBack: function () { return _this.start(); },
                            onSelect: function (option) {
                                if (!active())
                                    return;
                                source.choose(kind, option);
                                render(kind === "season");
                                _this.start();
                            }
                        });
                        return [2];
                }
            });
        }); };
        this.create = function () {
            var e_10, _a;
            var _loop_3 = function (kind) {
                var button = $("<div></div>").addClass("simple-button selector collaps-standalone-" + kind).css({ "margin-right": ".6em", "white-space": "nowrap" }).hide();
                button.on("hover:enter", function () { return choose(kind); });
                button.on("hover:focus", function () {
                    last = button[0];
                });
                buttons[kind] = button;
                header.append(button);
            };
            try {
                for (var _b = __values(["season", "voice", "quality"]), _c = _b.next(); !_c.done; _c = _b.next()) {
                    var kind = _c.value;
                    _loop_3(kind);
                }
            }
            catch (e_10_1) { e_10 = { error: e_10_1 }; }
            finally {
                try {
                    if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
                }
                finally { if (e_10) throw e_10.error; }
            }
            explorer.appendHead(header);
            scroll.body().addClass("torrent-list");
            explorer.appendFiles(scroll.render());
            scroll.minus(explorer.render().find(".explorer__files-head"));
            source.align({ season: object.season, episode: object.episode });
            source.load();
        };
        this.start = function () {
            if (!active())
                return;
            render();
            var root = explorer.render();
            Lampa.Controller.add("content", {
                toggle: function () {
                    Lampa.Controller.collectionSet(root.find(".explorer__files"));
                    if (last)
                        Lampa.Controller.collectionFocus(last, root);
                },
                up: function () {
                    if (Navigator.canmove("up"))
                        Navigator.move("up");
                    else
                        Lampa.Controller.toggle("head");
                },
                down: function () {
                    Navigator.move("down");
                },
                left: function () {
                    if (Navigator.canmove("left"))
                        Navigator.move("left");
                    else
                        Lampa.Controller.toggle("menu");
                },
                right: function () {
                    Navigator.move("right");
                },
                back: function () {
                    Lampa.Activity.backward();
                }
            });
            Lampa.Controller.toggle("content");
        };
        this.render = function (js) { return explorer.render(js); };
        this.pause = this.stop = function () {
            ++menuRequest;
        };
        this.destroy = function () {
            closed = true;
            ++menuRequest;
            source.destroy();
            scroll.destroy();
            explorer.destroy();
        };
    }
    function installCollaps() {
        if (window.collapsStandaloneInstalled)
            return;
        Lampa.Component.add(collapsComponent, CollapsScreen);
        followStockPlayer();
        Lampa.Listener.follow("full", function (e) {
            var _a, _b, _c;
            if (e.type === "complite")
                addCollapsButton((_a = e.object) === null || _a === void 0 ? void 0 : _a.activity, (_b = e.data) === null || _b === void 0 ? void 0 : _b.movie, (_c = e.object) === null || _c === void 0 ? void 0 : _c.source);
        });
        var current = Lampa.Activity.active();
        if ((current === null || current === void 0 ? void 0 : current.component) === "full")
            addCollapsButton(current.activity, current.card || current.movie, current.source);
        window.collapsStandaloneInstalled = true;
    }
    if (window.Lampa && !window.collapsStandaloneInstalled) {
        if (window.appready)
            installCollaps();
        else
            Lampa.Listener.follow("app", function (e) {
                if (e.type === "ready")
                    installCollaps();
            });
    }
})();

})();
