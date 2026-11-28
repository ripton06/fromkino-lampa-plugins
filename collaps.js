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
                                return [2, __assign({ id: id, embedUrl: url }, catalog)];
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
                embedUrl: catalog === null || catalog === void 0 ? void 0 : catalog.embedUrl,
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
        var _a, _b, _c, _d, _e, _f;
        var _g = __read(portableUrls(item), 2), url = _g[0], reserve = _g[1];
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
        if (item.hls && !externalPlayer() && supportsHlsJs()) {
            data.hls_type = "hlsjs";
            data.hls_manifest_timeout = 15e3;
        }
        if (reserve && reserve !== url && (externalPlayer() || reserve !== item.dash || supportsDash() || ((_f = (_e = document.createElement("video")).canPlayType) === null || _f === void 0 ? void 0 : _f.call(_e, "application/dash+xml"))))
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
            playing.info.declaredLevel = { tier: chosen.tier, width: chosen.width, height: chosen.height };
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
                    playing.info.declaredLevel = selection.quality;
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
    var collapsHasTestLog = false;
    function followCollapsBuffer() {
        var _a, _b;
        var player = Lampa.Player, video = Lampa.PlayerVideo;
        if (!((_a = player === null || player === void 0 ? void 0 : player.listener) === null || _a === void 0 ? void 0 : _a.follow) || !((_b = video === null || video === void 0 ? void 0 : video.listener) === null || _b === void 0 ? void 0 : _b.follow) || !video.video || !video.play)
            return;
        var session, traceNext = true;
        function stop() {
            if (session)
                session.stop();
            session = null;
        }
        player.listener.follow("ready", function (data) {
            stop();
            if ((data === null || data === void 0 ? void 0 : data.collapsStandalone) && player.opened() && player.playdata() === data && !externalPlayer()) {
                var trace = traceNext ? collapsStartupTrace() : null;
                traceNext = false;
                session = watchCollapsBuffer(player, video, data, trace);
            }
        });
        player.listener.follow("destroy", stop);
        video.listener.follow("destroy", function () {
            if (session)
                session.detached();
        });
        video.listener.follow("pause", function () {
            if (session)
                session.userPause();
        });
        video.listener.follow("error", function (e) {
            if (session && e)
                session.error(e);
        });
    }
    function streamKind(url) {
        return /\.mpd(?:$|[?#])/i.test(url || "") ? "DASH" : /\.m3u8(?:$|[?#])/i.test(url || "") ? "HLS" : "—";
    }
    function collapsStartupTrace() {
        var started = Date.now();
        var lines = [];
        var print = typeof console !== "undefined" && typeof console.log === "function" ? console.log.bind(console) : null;
        function write(event, kind, media, seconds) {
            var elapsed = Date.now() - started;
            if (elapsed > 12e4 || lines.length >= 20 || !print)
                return;
            var state = media ? " · t=" + Number(media.currentTime || 0).toFixed(1) + " с · буфер=" + seconds.toFixed(1) + " с · ready=" + Number(media.readyState || 0) + " · pause=" + (media.paused ? 1 : 0) + (media.videoWidth ? " · кадр=" + Number(media.videoWidth) + "×" + Number(media.videoHeight || 0) : "") : "";
            var line = "тест +" + (elapsed / 1e3).toFixed(1) + " с · " + kind + " · " + event + state;
            lines.push(line);
            try {
                print("Collaps", line);
                collapsHasTestLog = true;
            }
            catch (_) {
            }
        }
        write.flush = function () {
            var e_9, _a;
            var _b, _c;
            try {
                if (print && typeof ((_b = Lampa.Console) === null || _b === void 0 ? void 0 : _b.export) === "function") {
                    var saved = ((_c = Lampa.Console.export()) === null || _c === void 0 ? void 0 : _c.Collaps) || [];
                    var _loop_2 = function (line) {
                        if (!saved.some(function (entry) { return Array.isArray(entry.message) && entry.message[1] === line; }))
                            console.log("Collaps", line);
                    };
                    try {
                        for (var lines_1 = __values(lines), lines_1_1 = lines_1.next(); !lines_1_1.done; lines_1_1 = lines_1.next()) {
                            var line = lines_1_1.value;
                            _loop_2(line);
                        }
                    }
                    catch (e_9_1) { e_9 = { error: e_9_1 }; }
                    finally {
                        try {
                            if (lines_1_1 && !lines_1_1.done && (_a = lines_1.return)) _a.call(lines_1);
                        }
                        finally { if (e_9) throw e_9.error; }
                    }
                }
            }
            catch (_) {
            }
            lines.length = 0;
        };
        return write;
    }
    function watchCollapsBuffer(player, video, data, trace) {
        var _a, _b;
        var targetSeconds = 5, idleLimit = 18e3, holdLimit = 8e3;
        var media, timer, label, phase, since, lastProgress, lastPosition, lastEnd;
        var heldAt = null, pausedReadyAt = null, askedForPlay = false, triedHold = false, ownPause = false, pausedByUser = false;
        var resumeAt = 0, stopped = false, slowReported = false, reportedFrame = "";
        var kind = streamKind(data.url), nativeReserve, switchedTo;
        var originalUrl = data.url, originalReserve = data.url_reserve;
        var reportedErrors = {};
        function owns() {
            return !stopped && player.opened() && player.playdata() === data;
        }
        function arm() {
            if (timer == null)
                timer = setInterval(check, 300);
        }
        function quiet() {
            if (timer != null)
                clearInterval(timer);
            timer = null;
        }
        function hide() {
            if (label && label.parentNode)
                label.parentNode.removeChild(label);
            label = null;
        }
        function show(text) {
            if (!label && player.render) {
                var rendered = player.render(true);
                var root = (rendered === null || rendered === void 0 ? void 0 : rendered.appendChild) ? rendered : rendered === null || rendered === void 0 ? void 0 : rendered[0];
                if (!(root === null || root === void 0 ? void 0 : root.appendChild))
                    return;
                label = document.createElement("div");
                label.setAttribute("role", "status");
                label.style.cssText = "position:absolute;top:64%;left:0;right:0;text-align:center;color:#fff;text-shadow:0 1px 3px #000;pointer-events:none;z-index:5";
                root.appendChild(label);
            }
            if (label && label.textContent !== text)
                label.textContent = text;
        }
        function ahead() {
            var ranges = media.buffered, at = media.currentTime;
            if (!ranges || !ranges.start || !ranges.end)
                return 0;
            for (var i = 0; i < ranges.length; i++) {
                if (ranges.start(i) <= at + 0.15 && ranges.end(i) > at)
                    return ranges.end(i) - at;
            }
            return 0;
        }
        function log(event) {
            if (trace)
                trace(event, kind, media, media ? ahead() : 0);
        }
        function selectedQuality() {
            var _a;
            var level = data.collapsStandalone.declaredLevel || ((_a = data.collapsStandalone.selection) === null || _a === void 0 ? void 0 : _a.quality);
            var tier = Number((level === null || level === void 0 ? void 0 : level.tier) || Lampa.Storage.field("video_quality_default"));
            return "выбор=" + (tier > 0 && tier <= 8640 ? tier + "p" : "авто") + ((level === null || level === void 0 ? void 0 : level.width) && (level === null || level === void 0 ? void 0 : level.height) ? " (" + Number(level.width) + "×" + Number(level.height) + ")" : "");
        }
        function reportFrame() {
            if (!trace || !media || media.paused || !media.videoWidth || media.currentTime < 0.05)
                return;
            var size = media.videoWidth + "x" + media.videoHeight;
            if (reportedFrame === size)
                return;
            log((reportedFrame ? "смена размера" : "первый кадр, время видео идёт") + " · " + selectedQuality());
            reportedFrame = size;
            media.removeEventListener("timeupdate", reportFrame);
        }
        function phaseStart(name) {
            phase = name;
            since = lastProgress = Date.now();
            lastPosition = (media === null || media === void 0 ? void 0 : media.currentTime) || 0;
            lastEnd = -1;
            triedHold = false;
            slowReported = false;
            arm();
        }
        function userPause() {
            if (!pausedByUser)
                log("пауза плеера");
            pausedByUser = true;
            heldAt = null;
            pausedReadyAt = null;
            hide();
            quiet();
        }
        function waiting() {
            if (!owns() || !media || pausedByUser || media.ended || heldAt !== null)
                return;
            if (phase === "flow") {
                phaseStart("waiting");
                log("ожидание данных");
            }
        }
        function error(e) {
            var _a, _b;
            if (!owns())
                return;
            var match = /\bdetails\s*\[([a-zA-Z][a-zA-Z0-9]{0,40})\]/.exec(String(e.error || ""));
            var known = ((_a = window.Hls) === null || _a === void 0 ? void 0 : _a.ErrorDetails) || {};
            var detail = match && (match[1] === "bufferStalledError" || Object.keys(known).some(function (key2) { return known[key2] === match[1]; })) ? match[1] : "mediaError";
            var fatal = typeof e.fatal === "boolean" ? String(e.fatal) : "?";
            var key = kind + " " + detail + " " + fatal;
            if (trace && !reportedErrors[key]) {
                reportedErrors[key] = true;
                var code = Number(((_b = media === null || media === void 0 ? void 0 : media.error) === null || _b === void 0 ? void 0 : _b.code) || 0);
                log("ошибка " + detail + " fatal=" + fatal + (code >= 1 && code <= 4 ? " mediaCode=" + code : ""));
            }
            if (!e.fatal && detail === "bufferStalledError")
                waiting();
        }
        function restorePosition() {
            if (!resumeAt || media.readyState < 1)
                return;
            if (media.currentTime >= 1) {
                resumeAt = 0;
                return;
            }
            if (media.seeking)
                return;
            var wanted = resumeAt;
            try {
                media.currentTime = Number.isFinite(media.duration) && media.duration > 0 ? Math.min(wanted, Math.max(0, media.duration - 0.1)) : wanted;
                resumeAt = 0;
            }
            catch (_) {
            }
        }
        var handlers = {
            play: function () {
                if (!owns())
                    return;
                var resuming = pausedByUser;
                pausedByUser = false;
                heldAt = null;
                hide();
                if (resuming)
                    phaseStart("waiting");
                else if (phase !== "flow")
                    arm();
            },
            pause: function () {
                if (ownPause)
                    ownPause = false;
                else
                    userPause();
            },
            playing: function () {
                check();
            },
            waiting: waiting,
            stalled: waiting,
            progress: function () {
                if (phase !== "flow" && !pausedByUser)
                    check();
            },
            seeking: function () {
                if (!pausedByUser && media && !media.ended)
                    phaseStart("waiting");
            },
            seeked: function () {
                restorePosition();
                if (!pausedByUser && media && !media.ended)
                    phaseStart("waiting");
            },
            loadedmetadata: restorePosition,
            canplay: restorePosition,
            ended: function () {
                hide();
                quiet();
            }
        };
        function unbind() {
            var e_10, _a;
            if (media) {
                try {
                    for (var _b = __values(Object.keys(handlers)), _c = _b.next(); !_c.done; _c = _b.next()) {
                        var type = _c.value;
                        media.removeEventListener(type, handlers[type]);
                    }
                }
                catch (e_10_1) { e_10 = { error: e_10_1 }; }
                finally {
                    try {
                        if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
                    }
                    finally { if (e_10) throw e_10.error; }
                }
                if (trace)
                    media.removeEventListener("timeupdate", reportFrame);
                if (trace)
                    media.removeEventListener("resize", reportFrame);
            }
            media = null;
            ownPause = false;
            heldAt = null;
        }
        function bind(el) {
            var e_11, _a;
            unbind();
            if (!el || el.tagName !== "VIDEO" || !el.addEventListener || !el.removeEventListener)
                return false;
            media = el;
            media.preload = "auto";
            pausedByUser = false;
            pausedReadyAt = null;
            askedForPlay = false;
            try {
                for (var _b = __values(Object.keys(handlers)), _c = _b.next(); !_c.done; _c = _b.next()) {
                    var type = _c.value;
                    media.addEventListener(type, handlers[type]);
                }
            }
            catch (e_11_1) { e_11 = { error: e_11_1 }; }
            finally {
                try {
                    if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
                }
                finally { if (e_11) throw e_11.error; }
            }
            reportedFrame = "";
            if (trace) {
                media.addEventListener("timeupdate", reportFrame);
                media.addEventListener("resize", reportFrame);
            }
            phaseStart("startup");
            if (nativeReserve && !data.url_reserve) {
                kind = nativeReserve;
                log("штатный переход на резерв");
            }
            nativeReserve = null;
            restorePosition();
            return true;
        }
        function stop() {
            if (stopped)
                return;
            log("выход");
            stopped = true;
            quiet();
            hide();
            unbind();
            if (switchedTo && data.url === switchedTo && !data.url_reserve) {
                data.url = originalUrl;
                data.url_reserve = originalReserve;
            }
            if (trace)
                trace.flush();
        }
        function detached() {
            if (data.url_reserve)
                nativeReserve = streamKind(data.url_reserve);
            unbind();
            hide();
            if (owns())
                arm();
        }
        function noData() {
            var alt = data.url_reserve;
            if (alt && alt !== data.url && video.destroy && video.url) {
                resumeAt = media.currentTime || 0;
                log("18 с без прогресса, переход на " + streamKind(alt));
                delete data.url_reserve;
                data.url = alt;
                switchedTo = alt;
                kind = streamKind(alt);
                unbind();
                try {
                    video.destroy(true);
                    video.url(alt, true);
                    if (bind(video.video())) {
                        Lampa.Noty.show(/\.mpd(?:$|[?#])/i.test(alt) ? "Collaps: переключение на DASH." : "Collaps: переключение на HLS.");
                        return;
                    }
                }
                catch (_) {
                }
            }
            log("нет доступного потока");
            stop();
            player.close();
            Lampa.Noty.show("Collaps не получил данные для воспроизведения. Откройте источник заново или выберите другое качество.");
        }
        function requestPlay() {
            var _a;
            askedForPlay = true;
            quiet();
            hide();
            log("буфер готов, ожидается нажатие Play");
            if (!((_a = Lampa.Select) === null || _a === void 0 ? void 0 : _a.show) || !player.toggle) {
                show("Collaps: нажмите Play для воспроизведения.");
                return;
            }
            Lampa.Select.show({ title: "Видео загружено", nomark: true, items: [
                    { title: "Воспроизвести", play: true, selected: true },
                    { title: "Вернуться к источнику" }
                ], onBack: function () {
                    if (owns())
                        player.close();
                }, onSelect: function (item) {
                    if (!owns())
                        return;
                    if (!item.play) {
                        player.close();
                        return;
                    }
                    player.toggle();
                    lastProgress = Date.now();
                    arm();
                    video.play();
                } });
        }
        function check() {
            var _a;
            if (!owns()) {
                stop();
                return;
            }
            var el = video.video();
            if (el !== media && !bind(el)) {
                stop();
                return;
            }
            if (!media || pausedByUser || media.ended)
                return;
            var now = Date.now(), pos = media.currentTime || 0;
            if (document.hidden || typeof ((_a = Lampa.Select) === null || _a === void 0 ? void 0 : _a.opened) === "function" && Lampa.Select.opened()) {
                lastProgress = now;
                since = now;
                pausedReadyAt = null;
                hide();
                return;
            }
            var seconds = ahead();
            var goal = Number.isFinite(media.duration) && media.duration > 0 ? Math.min(targetSeconds, Math.max(0, media.duration - pos)) : targetSeconds;
            var moved = Math.abs(pos - lastPosition) > 0.08;
            if (moved || seconds > 0 && pos + seconds > lastEnd + 0.1) {
                lastProgress = now;
                lastPosition = pos;
                lastEnd = pos + seconds;
            }
            if (heldAt !== null) {
                if (!media.seeking && (seconds + 0.05 >= goal || now - heldAt >= holdLimit)) {
                    heldAt = null;
                    log(seconds + 0.05 >= goal ? "буфер готов" : "лимит ожидания буфера");
                    if (media.paused)
                        video.play();
                }
            }
            else if (phase !== "flow" && !triedHold && !media.paused && !media.seeking && seconds > 0.03 && seconds + 0.05 < goal && (phase === "startup" || now - since >= 1200)) {
                triedHold = true;
                ownPause = true;
                heldAt = now;
                try {
                    media.pause();
                }
                catch (_) {
                    ownPause = false;
                    heldAt = null;
                }
                if (heldAt !== null)
                    log("накопление до " + Math.ceil(goal) + " с");
            }
            if (phase !== "flow" && heldAt === null && !media.paused && !media.seeking && moved && (seconds > 0 || media.readyState >= 3)) {
                if (phase === "waiting" && reportedFrame)
                    log("воспроизведение продолжилось");
                else
                    reportFrame();
                phase = "flow";
                hide();
                quiet();
                return;
            }
            if (phase === "flow")
                return;
            if (heldAt === null && media.paused && !media.seeking && media.readyState >= 2 && seconds > 0) {
                if (pausedReadyAt === null)
                    pausedReadyAt = now;
                if (!askedForPlay && now - pausedReadyAt >= 5e3) {
                    requestPlay();
                    return;
                }
            }
            else
                pausedReadyAt = null;
            if (!slowReported && now - since >= 5e3) {
                slowReported = true;
                log("ожидание данных или кадра");
            }
            if (now - lastProgress >= idleLimit) {
                if (media.paused && heldAt === null && media.readyState >= 2 && seconds > 0) {
                    log("данные готовы, ожидается Play");
                    show("Collaps: нажмите Play для воспроизведения.");
                    quiet();
                    return;
                }
                noData();
                return;
            }
            if (heldAt !== null || now - since >= 1e3)
                show("Буферизация Collaps · " + Math.min(Math.floor(seconds), Math.ceil(goal)) + " / " + Math.ceil(goal) + " с");
        }
        var version = String(((_a = Lampa.Manifest) === null || _a === void 0 ? void 0 : _a.app_version) || "");
        var device = ["webos", "tizen", "android", "browser", "apple", "orsay"].find(function (name) { var _a, _b; return (_b = (_a = Lampa.Platform) === null || _a === void 0 ? void 0 : _a.is) === null || _b === void 0 ? void 0 : _b.call(_a, name); }) || "другой";
        var ua = String(((_b = window.navigator) === null || _b === void 0 ? void 0 : _b.userAgent) || "");
        var browser = ua.match(/\b(?:Edg|Firefox|OPR|YaBrowser)\/\d{1,3}\b/) || ua.match(/\b(?:Chrome|Version)\/\d{1,3}\b/);
        log("старт · ядро=" + (/^\d+(?:\.\d+){1,3}$/.test(version) ? version : "?") + " · клиент=" + device + (browser ? " " + browser[0] : "") + " · резерв=" + streamKind(data.url_reserve) + " · " + selectedQuality());
        if (!bind(video.video()))
            stop();
        return { stop: stop, detached: detached, userPause: userPause, error: error };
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
        var consoleButton, providerButton, closeProvider;
        var rows = new Map();
        var rowKey, last, closed = false, menuRequest = 0;
        var active = function () { var _a; return !closed && ((_a = Lampa.Activity.active()) === null || _a === void 0 ? void 0 : _a.activity) === _this.activity; };
        var contentActive = function () { var _a; return active() && !Lampa.Player.opened() && ((_a = Lampa.Controller.enabled()) === null || _a === void 0 ? void 0 : _a.name) === "content"; };
        var source = new CollapsSource(movie, function (signal) { return externalIds(movie, signal); }, function () { return render(); }, portableUrls);
        function openProvider() {
            var _this = this;
            var url = source.view().embedUrl;
            if (!url || !contentActive() || closeProvider)
                return;
            var viewer = Lampa.Iframe;
            var root = viewer.render()[0];
            var original = root.querySelector("iframe");
            if (!original)
                return;
            var frame = document.createElement("iframe");
            frame.className = original.className;
            frame.title = "Плеер Collaps";
            frame.allow = "autoplay; fullscreen; picture-in-picture";
            frame.setAttribute("allowfullscreen", "");
            frame.style.pointerEvents = "auto";
            var back = document.createElement("button");
            back.type = "button";
            back.className = "collaps-standalone-provider-back";
            back.textContent = "Назад";
            back.style.cssText = "position:absolute;top:0;left:2em;height:2em;padding:0 1em;background:#222;color:white;border:0;font:inherit;cursor:pointer;z-index:1";
            closeProvider = function () { return viewer.close(); };
            back.onclick = closeProvider;
            original.parentNode.replaceChild(frame, original);
            root.appendChild(back);
            viewer.show({ url: url, onBack: function () {
                    closeProvider = null;
                    if (frame.parentNode)
                        frame.parentNode.replaceChild(original, frame);
                    if (back.parentNode)
                        back.parentNode.removeChild(back);
                    if (active()) {
                        last = providerButton[0];
                        _this.start();
                    }
                } });
            frame.focus();
        }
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
            var e_12, _a;
            var _b;
            if (focusRows === void 0) { focusRows = false; }
            if (closed)
                return;
            var view = source.view();
            if (consoleButton)
                consoleButton.toggle(collapsHasTestLog);
            if (providerButton)
                providerButton.toggle(Boolean(view.embedUrl));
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
                    var _loop_3 = function (id) {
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
                            _loop_3(id);
                        }
                    }
                    catch (e_12_1) { e_12 = { error: e_12_1 }; }
                    finally {
                        try {
                            if (_d && !_d.done && (_a = _c.return)) _a.call(_c);
                        }
                        finally { if (e_12) throw e_12.error; }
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
            var e_13, _a;
            var _b, _c;
            var _loop_4 = function (kind) {
                var button = $("<div></div>").addClass("simple-button selector collaps-standalone-" + kind).css({ "margin-right": ".6em", "white-space": "nowrap" }).hide();
                button.on("hover:enter", function () { return choose(kind); });
                button.on("hover:focus", function () {
                    last = button[0];
                });
                buttons[kind] = button;
                header.append(button);
            };
            try {
                for (var _d = __values(["season", "voice", "quality"]), _e = _d.next(); !_e.done; _e = _d.next()) {
                    var kind = _e.value;
                    _loop_4(kind);
                }
            }
            catch (e_13_1) { e_13 = { error: e_13_1 }; }
            finally {
                try {
                    if (_e && !_e.done && (_a = _d.return)) _a.call(_d);
                }
                finally { if (e_13) throw e_13.error; }
            }
            if (((_b = Lampa.Iframe) === null || _b === void 0 ? void 0 : _b.show) && Lampa.Iframe.render && Lampa.Iframe.close) {
                providerButton = $('<div class="simple-button selector collaps-standalone-provider"></div>').text("Плеер источника").hide();
                providerButton.on("hover:focus", function () {
                    last = providerButton[0];
                });
                providerButton.on("hover:enter", openProvider.bind(_this));
                header.append(providerButton);
            }
            if (typeof ((_c = Lampa.Console) === null || _c === void 0 ? void 0 : _c.export) === "function") {
                consoleButton = $('<div class="simple-button selector collaps-standalone-console"></div>').text("Консоль").hide();
                consoleButton.on("hover:focus", function () {
                    last = consoleButton[0];
                });
                consoleButton.on("hover:enter", function () {
                    if (active())
                        Lampa.Controller.toggle("console");
                });
                header.append(consoleButton);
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
            if (closeProvider)
                closeProvider();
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
        followCollapsBuffer();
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
