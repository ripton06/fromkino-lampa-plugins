// FromKino | Резервная копия Lampa
(function () {
'use strict';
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
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
function portableEntries(object) { return Object.keys(object).map(function (key) { return [key, object[key]]; }); }
function portableValues(object) { return Object.keys(object).map(function (key) { return object[key]; }); }
function portableMatches(value, pattern) {
    var result = [];
    var match;
    while ((match = pattern.exec(value)) !== null)
        result.push(match);
    return result;
}
function portableQuery(url) {
    var query = url.search.slice(1);
    if (!query)
        return [];
    var decode = function (s) { return decodeURIComponent(s.replace(/\+/g, ' ')); };
    return query.split('&').map(function (part) {
        var pos = part.indexOf('=');
        return pos < 0 ? [decode(part), ''] : [decode(part.slice(0, pos)), decode(part.slice(pos + 1))];
    });
}
var packagedSettings = ["ANIME_fix", "BUTTONS_fix", "Collections", "Cub_off", "Feedback", "Mult", "NavyBar", "New_cat", "New_source", "NoTimeNoDate", "NoTrailerMainPage", "Online_Mod", "Rating", "Record", "Reload", "Reloadbutton", "Rezka_comments", "Select_Weapon", "SettingsItems", "Showy", "Sort_mainmenu", "Start", "Style_interface_fix", "Switch_Parser", "TMDB", "TORRENT_fix", "Touch_off", "Tricks", "Want", "YouTubeStyle", "acc_sync", "active_balanser", "advanced_animation", "animation", "back_menu", "back_plug", "background", "background_type", "bind_but", "black_style", "buttonOrder", "buttonOrderRenamed", "cancelBut", "card_buttons_editor", "card_buttons_hide", "card_buttons_item_order", "card_buttons_order", "card_buttons_original_icons", "card_buttons_original_titles", "card_buttons_show_names", "card_interfice_reactions", "card_interfice_type", "card_quality", "card_views_type", "cinema_online_ignoreCat", "continue_all", "cub_domain", "cub_screensaver", "desc", "device_name", "drm_play", "durex_ignoreCat", "durex_online", "eps", "eps_and_seas", "exit", "fork_player", "ganr", "glass_opacity", "glass_style", "head_filter", "head_filter_show_blackfriday", "head_filter_show_broadcast", "head_filter_show_feed", "head_filter_show_fullscreen", "head_filter_show_notice", "head_filter_show_premium", "head_filter_show_profile", "head_filter_show_reload", "head_filter_show_search", "head_filter_show_settings", "head_filter_show_split", "head_filter_show_time", "hiddenButtons", "hide_outside_the_screen", "in_qual", "int_plug", "inter_movie", "interface_size", "interface_sound_level", "internal_torrclient", "jack", "jackett_interview", "jackett_url", "jackett_urltwo", "keyboard_type", "kp_source", "language", "light_version", "logo_card", "logo_card_style", "logo_title", "mask", "menu_always", "menu_hide", "menu_sort", "my_iptv_epg", "my_iptv_launch_menu", "my_iptv_list_name_0", "my_iptv_list_name_1", "my_iptv_list_url_0", "my_iptv_list_url_1", "my_iptv_max_ch_in_group", "my_iptv_square_icons", "navigation_type", "nc_cartoon", "old_cards_status", "online_balanser", "online_cinema", "online_mod_balanser", "online_mod_filter", "online_mod_ignoreCat", "online_mod_proxy_alloha", "online_mod_proxy_animelib", "online_mod_proxy_cdnmovies", "online_mod_proxy_collaps", "online_mod_proxy_fancdn", "online_mod_proxy_fancdn2", "online_mod_proxy_fanserials", "online_mod_proxy_filmix", "online_mod_proxy_hdvb", "online_mod_proxy_kinobase", "online_mod_proxy_kinopub", "online_mod_proxy_kp", "online_mod_proxy_lumex", "online_mod_proxy_redheadsound", "online_mod_proxy_reset", "online_mod_proxy_rezka2", "online_mod_proxy_vibix", "online_mod_proxy_videodb", "online_mod_proxy_videoseed", "online_mod_proxy_zetflix", "online_mod_rezka2_status", "online_mod_use_stream_proxy", "pages_save_total", "parse_in_search", "parse_lang", "parser_torrent_type", "parser_use", "player", "player_iptv", "player_normalization", "player_normalization_power", "player_normalization_smooth", "player_nw_path", "player_rewind", "player_subs_shift_time", "player_timecode", "player_torrent", "porborki_ivi", "porborki_kach", "porborki_mult12", "porborki_mult13", "porborki_mult14", "porborki_rus", "poster_size", "protocol", "rat", "rate_bylampa", "rate_lampa", "rate_on_main", "rating_source", "reyohoho_mod_balanser", "reyohoho_mod_filter", "reyohoho_mod_ignoreCat", "reyohoho_mod_proxy_alloha", "reyohoho_mod_proxy_anilibria", "reyohoho_mod_proxy_cdnmovies", "reyohoho_mod_proxy_collaps", "reyohoho_mod_proxy_fancdn", "reyohoho_mod_proxy_hdvb", "reyohoho_mod_proxy_kinobase", "reyohoho_mod_proxy_kinopub", "reyohoho_mod_proxy_kodik", "reyohoho_mod_proxy_kp", "reyohoho_mod_proxy_redheadsound", "reyohoho_mod_proxy_reset", "reyohoho_mod_proxy_rezka", "reyohoho_mod_proxy_rezka2", "reyohoho_mod_proxy_videocdn", "reyohoho_mod_proxy_videodb", "reyohoho_mod_proxy_zetflix", "reyohoho_mod_rezka2_mirror", "reyohoho_mod_use_stream_proxy", "rus_movie", "rus_movie_main", "rutube", "screensaver", "screensaver_type", "seas", "second_but_torrents", "ser_clarifys", "set", "settingsDimention", "showy_ignoreCat", "sisi_durex", "sisi_preview", "smotret_4k", "smotret_eu", "source", "speedtest", "start_page", "subtitles_backdrop", "subtitles_start", "switch_server", "timetable", "tmdb_lang", "torrents_filter", "torrents_sort", "torrserver_preload", "torrserver_url", "torrserver_url_two", "torrserver_use_link", "ts_del", "twitch", "video_quality_default", "vremya", "weapon_choised", "wide_post", "year_ogr", "youtube", "Онлайн_BWA_Cloud"];
// packagedSettings contains only key names from the shipped preset.
var format = 'fromkino-lampa-preset';
var generator = 'fromkino-lampa-backup';
var journalKey = 'fromkino.backup.journal.v1';
var knownKey = 'fromkino.backup.settings.v1';
var localPlugins = ['http://localhost/plugins/online.js', 'http://localhost/plugins/backup.js'];
var maxBytes = 8 * 1024 * 1024;
var invalid = function () { return new Error('Файл не соответствует формату резервной копии Lampa.'); };
var object = function (value) { return value !== null && typeof value === 'object' && !Array.isArray(value); };
var reserved = function (key) { return Object.prototype.hasOwnProperty.call(Object.prototype, key) || key === 'prototype'; };
function privateName(key) {
    var words = key.replace(/([a-z])([A-Z])/g, '$1_$2').toLowerCase();
    return /(?:token|password|passwd|secret|credential|api[_-]?key|session[_-]?id|bearer|authorization|oauth|apikey)/.test(words) ||
        /(?:^|[_.-])(?:account|auth|login|email|pass|pin|key|uid|uuid|cookie|session|sid|signature|sig|access|terminal|device_id|user_id)(?:$|[_.-])/.test(words);
}
function settingsKey(key) {
    return typeof key === 'string' && key.length > 0 && key.length <= 256 && !reserved(key) && !privateName(key) &&
        !/[\u0000-\u001f<>]/.test(key) && !/^(?:fromkino[.:]|dashjs_|lampac_initiale$|plugins$|app\.js$|device_uid$)/i.test(key) &&
        !/^(?:cache$|favorite(?:s)?$|bookmarks?$|search_history$|online_view$|torrents_view$|file_view(?:$|_)|timeline(?:$|_))/i.test(key);
}
function privateUrl(url, depth) {
    var e_1, _a;
    if (depth === void 0) { depth = 0; }
    if (url.username || url.password)
        return true;
    var privatePart = function (part) {
        var decoded;
        try {
            decoded = decodeURIComponent(part);
        }
        catch (_a) {
            return true;
        }
        return /(?:^|[/?#&;,])(?:token|auth|access[_-]?token|api[_-]?key|password|sig|signature|session|uid|email)(?:[=/:]|$)/i.test(decoded) ||
            /(?:^|[/#=])eyJ[\w-]+\.[\w-]+\.[\w-]+(?:$|[/?&#])/.test(decoded);
    };
    if (privatePart(url.pathname + url.search + url.hash))
        return true;
    try {
        for (var _b = __values(portableQuery(url)), _c = _b.next(); !_c.done; _c = _b.next()) {
            var _d = __read(_c.value, 2), name = _d[0], value = _d[1];
            if (privateName(name) || /^eyJ[\w-]+\.[\w-]+\.[\w-]+$/.test(value))
                return true;
            if (/^https?:\/\//i.test(value)) {
                try {
                    if (depth >= 3 || privateUrl(new URL(value), depth + 1))
                        return true;
                }
                catch (_e) {
                    return true;
                }
            }
        }
    }
    catch (e_1_1) { e_1 = { error: e_1_1 }; }
    finally {
        try {
            if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
        }
        finally { if (e_1) throw e_1.error; }
    }
    return false;
}
function safeValue(value, depth) {
    var e_2, _a;
    if (depth === void 0) { depth = 0; }
    if (depth > 32)
        return false;
    if (typeof value === 'string') {
        if (/^\s*(?:Bearer\s+\S|eyJ[\w-]+\.[\w-]+\.[\w-]+$|-----BEGIN .*PRIVATE KEY-----)/i.test(value))
            return false;
        try {
            for (var _b = __values(portableMatches(value, /https?:\/\/[^\s"'<>]+/gi)), _c = _b.next(); !_c.done; _c = _b.next()) {
                var match = _c.value;
                try {
                    if (privateUrl(new URL(match[0])))
                        return false;
                }
                catch (_d) {
                    return false;
                }
            }
        }
        catch (e_2_1) { e_2 = { error: e_2_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_2) throw e_2.error; }
        }
        // Some plugins store a settings object as a string inside their main settings.
        var first = value.trim()[0];
        if (first === '{' || first === '[') {
            var nested = void 0;
            try {
                nested = JSON.parse(value);
            }
            catch (_e) {
                return true;
            }
            return safeValue(nested, depth + 1);
        }
        return true;
    }
    if (value === null || typeof value === 'boolean' || typeof value === 'number')
        return true;
    if (Array.isArray(value))
        return value.every(function (v) { return safeValue(v, depth + 1); });
    return object(value) && portableEntries(value).every(function (_a) {
        var _b = __read(_a, 2), key = _b[0], v = _b[1];
        return !reserved(key) && !privateName(key) && safeValue(v, depth + 1);
    });
}
function decodeSetting(raw) {
    if (typeof raw !== 'string' || !raw)
        return raw;
    try {
        var parsed = JSON.parse(raw);
        if (parsed !== null && (typeof parsed === 'object' || typeof parsed !== 'string' && String(parsed) === raw))
            return parsed;
    }
    catch ( /* Free text is also a setting. */_a) { /* Free text is also a setting. */ }
    return raw;
}
function pluginEntry(item) {
    var e_3, _a;
    if (typeof item === 'string')
        item = { url: item };
    if (!object(item) || typeof item.url !== 'string' || /[\s<>"'\\\u0000-\u001f]/.test(item.url))
        throw invalid();
    var url;
    try {
        url = new URL(item.url);
    }
    catch (_b) {
        throw invalid();
    }
    if (!/^https?:$/.test(url.protocol))
        throw invalid();
    if (privateUrl(url))
        return null;
    var status = Object.prototype.hasOwnProperty.call(item, 'status') ? item.status : 1;
    if ([0, 1, '0', '1', false, true].indexOf(status) < 0)
        throw invalid();
    var entry = { url: item.url, status: Number(status) };
    try {
        for (var _c = __values(['name', 'author']), _d = _c.next(); !_d.done; _d = _c.next()) {
            var key = _d.value;
            if (typeof item[key] === 'string' && item[key])
                entry[key] = item[key].replace(/[<>\u0000-\u001f]/g, '').slice(0, 256);
        }
    }
    catch (e_3_1) { e_3 = { error: e_3_1 }; }
    finally {
        try {
            if (_d && !_d.done && (_a = _c.return)) _a.call(_c);
        }
        finally { if (e_3) throw e_3.error; }
    }
    return entry;
}
// The core loads enabled account extensions before enabled local ones.
function uniquePlugins(list) {
    var e_4, _a;
    var chosen = new Map();
    try {
        for (var list_1 = __values(list), list_1_1 = list_1.next(); !list_1_1.done; list_1_1 = list_1.next()) {
            var entry = list_1_1.value;
            var url = new URL(entry.url).href;
            var old = chosen.get(url);
            if (!old || !old.status && entry.status)
                chosen.set(url, entry);
        }
    }
    catch (e_4_1) { e_4 = { error: e_4_1 }; }
    finally {
        try {
            if (list_1_1 && !list_1_1.done && (_a = list_1.return)) _a.call(list_1);
        }
        finally { if (e_4) throw e_4.error; }
    }
    return list.filter(function (entry) { return chosen.get(new URL(entry.url).href) === entry; });
}
function readPreset(data) {
    var e_5, _a;
    if (!object(data) || data.format !== format || data.version !== 1 || !object(data.settings) || !Array.isArray(data.plugins))
        throw invalid();
    var settings = Object.create(null);
    try {
        for (var _b = __values(portableEntries(data.settings)), _c = _b.next(); !_c.done; _c = _b.next()) {
            var _d = __read(_c.value, 2), key = _d[0], value = _d[1];
            if (reserved(key))
                throw invalid();
            if (settingsKey(key) && safeValue(value))
                settings[key] = value;
        }
    }
    catch (e_5_1) { e_5 = { error: e_5_1 }; }
    finally {
        try {
            if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
        }
        finally { if (e_5) throw e_5.error; }
    }
    var plugins = uniquePlugins(data.plugins.map(pluginEntry).filter(Boolean));
    return { format: format, version: 1, generator: data.generator === generator ? generator : undefined, settings: settings, plugins: plugins };
}
function storedList(storage, key) {
    var raw = storage.value(key);
    if (!raw)
        return [];
    var list = JSON.parse(raw);
    if (!Array.isArray(list))
        throw invalid();
    return list;
}
function registeredSettings(lampa) {
    var e_6, _a, e_7, _b;
    var names = new Set(Object.keys(lampa.Params.defaults));
    try {
        for (var _c = __values(portableValues(lampa.SettingsApi.allParams())), _d = _c.next(); !_d.done; _d = _c.next()) {
            var params = _d.value;
            try {
                for (var params_1 = (e_7 = void 0, __values(params)), params_1_1 = params_1.next(); !params_1_1.done; params_1_1 = params_1.next()) {
                    var param = params_1_1.value.param;
                    if (param.name)
                        names.add(param.name);
                }
            }
            catch (e_7_1) { e_7 = { error: e_7_1 }; }
            finally {
                try {
                    if (params_1_1 && !params_1_1.done && (_b = params_1.return)) _b.call(params_1);
                }
                finally { if (e_7) throw e_7.error; }
            }
        }
    }
    catch (e_6_1) { e_6 = { error: e_6_1 }; }
    finally {
        try {
            if (_d && !_d.done && (_a = _c.return)) _a.call(_c);
        }
        finally { if (e_6) throw e_6.error; }
    }
    return names;
}
// Remember names while an extension is active, so disabling it before a
// later export does not discard its previously saved preferences.
function rememberSettings(lampa, local) {
    var registered = registeredSettings(lampa);
    var saved = storedList(lampa.Storage, knownKey);
    var known = new Set(__spreadArray(__spreadArray([], __read(packagedSettings), false), __read(saved), false));
    var added = lampa.Storage.keys().filter(function (key) { return registered.has(key) && !known.has(key) && settingsKey(key); });
    if (added.length)
        local.setItem(knownKey, JSON.stringify(__spreadArray(__spreadArray([], __read(saved), false), __read(added), false)));
}
function capture(lampa, origin) {
    var e_8, _a;
    var _b, _c;
    var storage = lampa.Storage;
    var names = new Set(__spreadArray(__spreadArray(__spreadArray([], __read(packagedSettings), false), __read(registeredSettings(lampa)), false), __read(storedList(storage, knownKey)), false));
    var settings = Object.create(null);
    try {
        for (var _d = __values(storage.keys()), _e = _d.next(); !_e.done; _e = _d.next()) {
            var key = _e.value;
            var pluginSetting = /^card_buttons_/i.test(key) || /(?:^|[._-])(?:settings|options|preferences|layout|sort|order|filter)$/i.test(key);
            if (!settingsKey(key) || !names.has(key) && !pluginSetting)
                continue;
            var value = decodeSetting(storage.value(key));
            if (safeValue(value))
                settings[key] = value;
        }
    }
    catch (e_8_1) { e_8 = { error: e_8_1 }; }
    finally {
        try {
            if (_e && !_e.done && (_a = _d.return)) _a.call(_d);
        }
        finally { if (e_8) throw e_8.error; }
    }
    var cloud = ((_c = (_b = lampa.Account) === null || _b === void 0 ? void 0 : _b.Permit) === null || _c === void 0 ? void 0 : _c.access) ? storedList(storage, 'account_plugins') : [];
    var plugins = uniquePlugins(__spreadArray(__spreadArray([], __read(cloud), false), __read(lampa.Plugins.get()), false).map(pluginEntry).filter(Boolean));
    return { format: format, version: 1, generator: generator, origin: origin, exportedAt: new Date().toISOString(), settings: settings, plugins: plugins };
}
function restoreList(preset, installed) {
    var e_9, _a;
    var list = preset.plugins.slice();
    var included = new Set(list.map(function (entry) { return new URL(entry.url).href; }));
    try {
        for (var installed_1 = __values(installed), installed_1_1 = installed_1.next(); !installed_1_1.done; installed_1_1 = installed_1.next()) {
            var item = installed_1_1.value;
            // A credentialed local URL stays on its own device. Older presets also
            // predate the two built-in tools, so retain them if present locally.
            var url = typeof item === 'string' ? item : item === null || item === void 0 ? void 0 : item.url;
            var key = void 0, entry = void 0;
            try {
                key = new URL(url).href;
                entry = pluginEntry(item);
            }
            catch (_b) {
                continue;
            }
            if (included.has(key))
                continue;
            if (!entry || preset.generator !== generator && localPlugins.indexOf(key) >= 0) {
                list.push(entry || item);
                included.add(key);
            }
        }
    }
    catch (e_9_1) { e_9 = { error: e_9_1 }; }
    finally {
        try {
            if (installed_1_1 && !installed_1_1.done && (_a = installed_1.return)) _a.call(installed_1);
        }
        finally { if (e_9) throw e_9.error; }
    }
    return list;
}
// The file, undo values and write plan stay in this origin's IndexedDB.
// The small localStorage flag avoids opening a database on ordinary cold starts.
function withJournal(factory, action) {
    return __awaiter(this, void 0, void 0, function () {
        var db;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, new Promise(function (resolve, reject) {
                        var request = factory.open('fromkino-lampa-backup', 1);
                        request.onupgradeneeded = function () { return request.result.createObjectStore('state'); };
                        request.onsuccess = function () { return resolve(request.result); };
                        request.onerror = function () { return reject(request.error); };
                    })];
                case 1:
                    db = _a.sent();
                    _a.label = 2;
                case 2:
                    _a.trys.push([2, , 4, 5]);
                    return [4 /*yield*/, action(db)];
                case 3: return [2 /*return*/, _a.sent()];
                case 4:
                    db.close();
                    return [7 /*endfinally*/];
                case 5: return [2 /*return*/];
            }
        });
    });
}
function editJournal(db, edit) {
    return new Promise(function (resolve, reject) {
        var tx = db.transaction('state', 'readwrite');
        var store = tx.objectStore('state');
        var request = store.get('pending');
        var failure;
        tx.oncomplete = function () { return resolve(); };
        tx.onabort = function () { return reject(failure || tx.error || new Error('Не удалось записать резервную копию.')); };
        request.onsuccess = function () {
            try {
                var next = edit(request.result);
                if (next === null)
                    store.delete('pending');
                else if (next !== undefined)
                    store.put(next, 'pending');
            }
            catch (error) {
                failure = error;
                tx.abort();
            }
        };
    });
}
function prepareChanges(record, storage) {
    var e_10, _a, e_11, _b;
    var preset = readPreset(record.preset);
    var values = new Map();
    try {
        for (var _c = __values(portableEntries(preset.settings)), _d = _c.next(); !_d.done; _d = _c.next()) {
            var _e = __read(_d.value, 2), key = _e[0], value = _e[1];
            if (safeValue(decodeSetting(storage.getItem(key)))) {
                values.set(key, typeof value === 'string' ? value : JSON.stringify(value));
            }
        }
    }
    catch (e_10_1) { e_10 = { error: e_10_1 }; }
    finally {
        try {
            if (_d && !_d.done && (_a = _c.return)) _a.call(_c);
        }
        finally { if (e_10) throw e_10.error; }
    }
    var known = JSON.parse(storage.getItem(knownKey) || '[]');
    values.set(knownKey, JSON.stringify(__spreadArray([], __read(new Set(__spreadArray(__spreadArray([], __read(known), false), __read(values.keys()), false))), false)));
    var local = storage.getItem('plugins');
    values.set('plugins', JSON.stringify(restoreList(preset, local === null ? record.pluginsFallback : JSON.parse(local))));
    var changes = [];
    try {
        for (var values_1 = __values(values), values_1_1 = values_1.next(); !values_1_1.done; values_1_1 = values_1.next()) {
            var _f = __read(values_1_1.value, 2), key = _f[0], after = _f[1];
            var before = storage.getItem(key);
            if (before !== after)
                changes.push({ key: key, before: before, after: after });
        }
    }
    catch (e_11_1) { e_11 = { error: e_11_1 }; }
    finally {
        try {
            if (values_1_1 && !values_1_1.done && (_b = values_1.return)) _b.call(values_1);
        }
        finally { if (e_11) throw e_11.error; }
    }
    // Release space first, even when the previous use of the profile was near quota.
    var growth = function (change) { var _a; return change.after.length - (((_a = change.before) === null || _a === void 0 ? void 0 : _a.length) || 0); };
    return changes.sort(function (a, b) { return growth(a) - growth(b); });
}
function writeChanges(changes, storage) {
    var e_12, _a, e_13, _b, e_14, _c;
    try {
        try {
            for (var changes_1 = __values(changes), changes_1_1 = changes_1.next(); !changes_1_1.done; changes_1_1 = changes_1.next()) {
                var _d = changes_1_1.value, key = _d.key, after = _d.after;
                storage.setItem(key, after);
            }
        }
        catch (e_12_1) { e_12 = { error: e_12_1 }; }
        finally {
            try {
                if (changes_1_1 && !changes_1_1.done && (_a = changes_1.return)) _a.call(changes_1);
            }
            finally { if (e_12) throw e_12.error; }
        }
        return 'restored';
    }
    catch (_e) {
        var modified = changes.filter(function (_a) {
            var key = _a.key, before = _a.before;
            return storage.getItem(key) !== before;
        });
        try {
            for (var modified_1 = __values(modified), modified_1_1 = modified_1.next(); !modified_1_1.done; modified_1_1 = modified_1.next()) {
                var key = modified_1_1.value.key;
                storage.removeItem(key);
            }
        }
        catch (e_13_1) { e_13 = { error: e_13_1 }; }
        finally {
            try {
                if (modified_1_1 && !modified_1_1.done && (_b = modified_1.return)) _b.call(modified_1);
            }
            finally { if (e_13) throw e_13.error; }
        }
        try {
            for (var modified_2 = __values(modified), modified_2_1 = modified_2.next(); !modified_2_1.done; modified_2_1 = modified_2.next()) {
                var _f = modified_2_1.value, key = _f.key, before = _f.before;
                if (before !== null)
                    storage.setItem(key, before);
            }
        }
        catch (e_14_1) { e_14 = { error: e_14_1 }; }
        finally {
            try {
                if (modified_2_1 && !modified_2_1.done && (_c = modified_2.return)) _c.call(modified_2);
            }
            finally { if (e_14) throw e_14.error; }
        }
        return 'failed';
    }
}
// This entry runs as a normal Lampa extension, after its storage has been opened.
// The extension owns its journal. The page loader never needs to call it.
var portableComponent = 'fromkino_backup_portable';
var lgPresetUrl = 'https://ripton06.github.io/fromkino-lampa-plugins/lg-webos.json';
var scriptAddress = document.currentScript && document.currentScript.src;
var restoring = false;
function client(lampa, local) {
    var storage = lampa.Storage || {};
    var settings = lampa.SettingsApi;
    var raw = function (key) { return typeof storage.value === 'function' ? storage.value(key) : local.getItem(key) || ''; };
    return {
        Storage: {
            keys: function () { return typeof storage.keys === 'function' ? storage.keys() : Object.keys(local); },
            value: raw
        },
        Params: { defaults: lampa.Params && lampa.Params.defaults || {} },
        SettingsApi: { allParams: function () { return settings && settings.allParams ? settings.allParams() : {}; } },
        Account: lampa.Account,
        bundledToolRegistered: function (url) {
            if (url === localPlugins[0])
                return window.fromkinoOnlineInstalled === true &&
                    (!lampa.Component || !lampa.Component.get || !!lampa.Component.get('fromkino_online'));
            return url === localPlugins[1] && !!(settings && settings.getComponent && settings.getComponent('fromkino_backup'));
        },
        Plugins: { get: function () {
                var current = lampa.Plugins && lampa.Plugins.get && lampa.Plugins.get();
                if (Array.isArray(current))
                    return current;
                var list = JSON.parse(raw('plugins') || '[]');
                return Array.isArray(list) ? list : [];
            } }
    };
}
// Lampa appends per-device query parameters when loading an extension. Only
// an address from the installation list, or the clean script path, is portable.
function publishedAddress(installed) {
    var urls = installed.map(function (p) { return new URL(p.url); });
    var script;
    try {
        script = new URL(scriptAddress);
    }
    catch (_) { }
    if (script && /^https?:$/.test(script.protocol)) {
        script.search = '';
        script.hash = '';
        if (privateUrl(script))
            return null;
        var exact = urls.filter(function (u) { return u.origin === script.origin && u.pathname === script.pathname; });
        return exact.length === 1 ? exact[0] : script;
    }
    var matches = urls.filter(function (u) { return /\/backup\.js$/i.test(u.pathname) && localPlugins.indexOf(u.href) === -1; });
    return matches.length === 1 ? matches[0] : null;
}
function portableImport(data, lampa) {
    var e_15, _a;
    var preset = readPreset(data);
    var legacy = !preset.generator;
    var needsMapping = preset.plugins.some(function (p) { return localPlugins.indexOf(p.url) !== -1; });
    if (!needsMapping && !legacy)
        return preset;
    var installed = lampa.Plugins.get().concat(lampa.Account && lampa.Account.Permit && lampa.Account.Permit.access
        ? storedList(lampa.Storage, 'account_plugins') : []).map(pluginEntry).filter(Boolean);
    var self = publishedAddress(installed);
    var sources = self ? [new URL('collaps.js', self.href).href, self.href] : [];
    // A copied loopback URL can also be present on a TV. A bundled extension
    // is usable here when both its enabled installation and its live API agree.
    var bundled = new Set(installed.filter(function (p) { return p.status === 1 && lampa.bundledToolRegistered(p.url); }).map(function (p) { return p.url; }));
    var translate = function (p) {
        var i = localPlugins.indexOf(p.url);
        if (i >= 0 && !bundled.has(p.url)) {
            if (!self)
                throw new Error('Не удалось определить адрес плагина для переноса локальных ссылок FromKino.');
            p.url = sources[i];
        }
        return p;
    };
    var list = preset.plugins.map(translate);
    if (legacy) {
        // Backups from before the versioned plugin list preserve the currently
        // installed backup and player if the file has no entry for them.
        var included = new Set(list.map(function (p) { return new URL(p.url).href; }));
        try {
            for (var installed_2 = __values(installed), installed_2_1 = installed_2.next(); !installed_2_1.done; installed_2_1 = installed_2.next()) {
                var p = installed_2_1.value;
                if (localPlugins.indexOf(p.url) >= 0 && !bundled.has(p.url) && !self)
                    continue;
                translate(p);
                var url = new URL(p.url).href;
                if ((sources.indexOf(url) >= 0 || bundled.has(url)) && !included.has(url)) {
                    list.push(p);
                    included.add(url);
                }
            }
        }
        catch (e_15_1) { e_15 = { error: e_15_1 }; }
        finally {
            try {
                if (installed_2_1 && !installed_2_1.done && (_a = installed_2.return)) _a.call(installed_2);
            }
            finally { if (e_15) throw e_15.error; }
        }
        // Legacy merging is complete in the destination's URL space.
        preset.generator = generator;
    }
    preset.plugins = uniquePlugins(list);
    return preset;
}
function portableStore(action) {
    if (!window.indexedDB)
        throw new Error('Хранилище IndexedDB недоступно.');
    var factory = { open: function (_name, version) { return window.indexedDB.open('fromkino-lampa-portable-backup', version); } };
    return withJournal(factory, action);
}
function deviceCopy(preset) {
    return portableStore(function (db) { return new Promise(function (resolve, reject) {
        var tx = db.transaction('state', preset ? 'readwrite' : 'readonly');
        var store = tx.objectStore('state');
        var req = preset ? store.put(preset, 'copy') : store.get('copy');
        tx.oncomplete = function () { return resolve(req.result); };
        tx.onabort = function () { return reject(tx.error || new Error('Не удалось открыть копию на устройстве.')); };
    }); });
}
function restorePortable(preset, lampa, local) {
    return __awaiter(this, void 0, void 0, function () {
        var id;
        var _this = this;
        return __generator(this, function (_a) {
            id = preset ? Date.now() + '-' + Math.random() : null;
            return [2 /*return*/, portableStore(function (db) { return __awaiter(_this, void 0, void 0, function () {
                    var result;
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0:
                                if (!preset) return [3 /*break*/, 2];
                                return [4 /*yield*/, editJournal(db, function (record) {
                                        var e_16, _a;
                                        if (record && record.changes)
                                            throw new Error('В другом окне уже применяется копия.');
                                        var clean = readPreset(preset);
                                        try {
                                            for (var _b = __values(Object.keys(clean.settings)), _c = _b.next(); !_c.done; _c = _b.next()) {
                                                var key = _c.value;
                                                if (!safeValue(decodeSetting(lampa.Storage.value(key))))
                                                    delete clean.settings[key];
                                            }
                                        }
                                        catch (e_16_1) { e_16 = { error: e_16_1 }; }
                                        finally {
                                            try {
                                                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
                                            }
                                            finally { if (e_16) throw e_16.error; }
                                        }
                                        var changes = prepareChanges({ preset: clean, pluginsFallback: lampa.Plugins.get() }, local);
                                        // An import can legitimately disable or remove this very plugin.
                                        // Until the last write it must remain loadable to recover a crash.
                                        return { id: id, changes: changes.filter(function (c) { return c.key !== 'plugins'; }).concat(changes.filter(function (c) { return c.key === 'plugins'; })) };
                                    })];
                            case 1:
                                _a.sent();
                                _a.label = 2;
                            case 2:
                                result = '';
                                return [4 /*yield*/, editJournal(db, function (record) {
                                        if (!record)
                                            return;
                                        if (id && record.id !== id)
                                            throw new Error('Копия изменилась в другом окне.');
                                        if (!record.changes) {
                                            if (id)
                                                result = record.result;
                                            return;
                                        }
                                        result = writeChanges(record.changes, local);
                                        return { id: record.id, result: result };
                                    })];
                            case 3:
                                _a.sent();
                                return [2 /*return*/, result];
                        }
                    });
                }); })];
        });
    });
}
function installPortableBackup(lampa) {
    var e_17, _a;
    if (!lampa || !lampa.SettingsApi || window.fromkinoPortableBackupInstalled)
        return;
    if (lampa.SettingsApi.getComponent && lampa.SettingsApi.getComponent(portableComponent))
        return;
    var local = window.localStorage;
    var api = client(lampa, local);
    var notify = function (message) { return lampa.Noty.show(message); };
    var back = function () { return lampa.Controller.toggle('settings_component'); };
    var busy = true;
    var lgRequest = null;
    var confirmName = 'Применить и перезапустить';
    function finish(result) {
        restoring = result === 'restored';
        if (restoring)
            window.location.reload();
        else if (result === 'failed')
            notify('Не удалось восстановить настройки. Прежние значения возвращены.');
    }
    function confirm(preset, title) {
        var _this = this;
        if (title === void 0) { title = 'Восстановить резервную копию?'; }
        var settings = Object.keys(preset.settings).length;
        lampa.Select.show({
            title: title,
            nomark: true,
            items: [
                { title: confirmName, subtitle: 'Настроек — ' + settings + ', расширений — ' + preset.plugins.length, apply: true, selected: true },
                { title: 'Отмена' }
            ],
            onBack: back,
            onSelect: function (item) { return __awaiter(_this, void 0, void 0, function () {
                var _a, _1;
                return __generator(this, function (_b) {
                    switch (_b.label) {
                        case 0:
                            back();
                            if (!item.apply || busy)
                                return [2 /*return*/];
                            busy = true;
                            _b.label = 1;
                        case 1:
                            _b.trys.push([1, 3, 4, 5]);
                            _a = finish;
                            return [4 /*yield*/, restorePortable(preset, api, local)];
                        case 2:
                            _a.apply(void 0, [_b.sent()]);
                            return [3 /*break*/, 5];
                        case 3:
                            _1 = _b.sent();
                            notify('Не удалось применить копию. Проверьте доступ к хранилищу устройства.');
                            return [3 /*break*/, 5];
                        case 4:
                            busy = false;
                            return [7 /*endfinally*/];
                        case 5: return [2 /*return*/];
                    }
                });
            }); }
        });
    }
    function encoded(data) {
        var text = JSON.stringify(data, null, 2) + '\n';
        if (new Blob([text]).size > maxBytes)
            throw invalid();
        return text;
    }
    function preparePreset(value, fromText) {
        if (fromText) {
            if (typeof value !== 'string' || value.length > maxBytes || new Blob([value]).size > maxBytes)
                throw invalid();
            value = JSON.parse(value.replace(/^\uFEFF/, ''));
        }
        return portableImport(value, api);
    }
    function downloadJson(value, success, failure) {
        var url;
        try {
            url = new URL(value.trim());
            if (!/^https?:$/.test(url.protocol) || url.username || url.password)
                throw invalid();
        }
        catch (_) {
            failure('Введите полный HTTP- или HTTPS-адрес JSON-файла.');
            return null;
        }
        var xhr, done = false;
        var fail = function (message) {
            if (done)
                return;
            done = true;
            failure(message);
        };
        var networkError = function () { return fail('Не удалось загрузить копию. Проверьте адрес и доступ к файлу с телевизора.'); };
        try {
            xhr = new XMLHttpRequest();
            xhr.open('GET', url.href, true);
            xhr.withCredentials = false;
            xhr.timeout = 20000;
            xhr.onerror = xhr.ontimeout = networkError;
            xhr.onabort = function () { done = true; };
            xhr.onprogress = function (e) {
                if (!done && (e.loaded > maxBytes || e.total > maxBytes)) {
                    fail('Файл больше 8 МиБ.');
                    xhr.abort();
                }
            };
            xhr.onload = function () {
                if (done)
                    return;
                if (xhr.status < 200 || xhr.status >= 300) {
                    networkError();
                    return;
                }
                done = true;
                success(xhr.responseText);
            };
            xhr.send();
            notify('Загружаю резервную копию…');
        }
        catch (_) {
            networkError();
        }
        return xhr;
    }
    function cancelLgRequest() {
        var pending = lgRequest;
        lgRequest = null;
        if (pending && pending.xhr)
            pending.xhr.abort();
    }
    function restoreLg() {
        if (busy || lgRequest)
            return;
        var pending = {};
        lgRequest = pending;
        pending.xhr = downloadJson(lgPresetUrl, function (text) {
            if (lgRequest !== pending)
                return;
            lgRequest = null;
            var preset;
            try {
                preset = preparePreset(text, true);
            }
            catch (_) {
                notify('Не удалось прочитать готовую копию LG.');
                return;
            }
            confirm(preset, 'Применить готовую копию LG?');
        }, function (message) {
            if (lgRequest !== pending)
                return;
            lgRequest = null;
            notify(message);
        });
    }
    function save(method) {
        return __awaiter(this, void 0, void 0, function () {
            var data, text, link;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        rememberSettings(api, local);
                        data = capture(api, window.location.origin);
                        text = encoded(data);
                        if (!(method === 'device')) return [3 /*break*/, 2];
                        return [4 /*yield*/, deviceCopy(data)];
                    case 1:
                        _a.sent();
                        notify('Копия сохранена на этом устройстве.');
                        return [2 /*return*/];
                    case 2:
                        if (method === 'text') {
                            lampa.Utils.copyTextToClipboard(text, function () { return notify('JSON скопирован.'); }, function () { return notify('Буфер обмена недоступен.'); });
                            return [2 /*return*/];
                        }
                        link = document.createElement('a');
                        link.href = URL.createObjectURL(new Blob([text], { type: 'application/json;charset=utf-8' }));
                        link.download = 'Lampa-settings-' + data.exportedAt.slice(0, 19).replace(/:/g, '-') + '.json';
                        document.body.appendChild(link);
                        try {
                            link.click();
                        }
                        finally {
                            document.body.removeChild(link);
                            setTimeout(function () { return URL.revokeObjectURL(link.href); }, 30000);
                        }
                        return [2 /*return*/];
                }
            });
        });
    }
    function saveMenu() {
        var _this = this;
        if (busy)
            return;
        cancelLgRequest();
        var items = [{ title: 'На этом устройстве', method: 'device' }];
        if (typeof URL.createObjectURL === 'function' && 'download' in document.createElement('a'))
            items.unshift({ title: 'Скачать JSON-файл', method: 'file' });
        if (lampa.Utils && lampa.Utils.copyTextToClipboard)
            items.push({ title: 'Скопировать JSON', method: 'text' });
        lampa.Select.show({ title: 'Сохранить копию', nomark: true, items: items, onBack: back,
            onSelect: function (item) { return __awaiter(_this, void 0, void 0, function () {
                var _2;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            back();
                            if (busy)
                                return [2 /*return*/];
                            busy = true;
                            _a.label = 1;
                        case 1:
                            _a.trys.push([1, 3, 4, 5]);
                            return [4 /*yield*/, save(item.method)];
                        case 2:
                            _a.sent();
                            return [3 /*break*/, 5];
                        case 3:
                            _2 = _a.sent();
                            notify('Не удалось сохранить копию.');
                            return [3 /*break*/, 5];
                        case 4:
                            busy = false;
                            return [7 /*endfinally*/];
                        case 5: return [2 /*return*/];
                    }
                });
            }); }
        });
    }
    function restoreMenu() {
        var _this = this;
        if (busy)
            return;
        cancelLgRequest();
        var webos = lampa.Platform && lampa.Platform.is && lampa.Platform.is('webos');
        var fileLabel = 'Выбрать JSON-файл';
        var active = true, generation = 0, input, request;
        function next() {
            ++generation;
            if (request) {
                request.abort();
                request = null;
            }
            return generation;
        }
        function leave() {
            active = false;
            next();
            if (input && input.parentNode)
                input.parentNode.removeChild(input);
        }
        function preview(value, fromText, id) {
            if (!active || id !== generation)
                return;
            var preset;
            try {
                preset = preparePreset(value, fromText);
            }
            catch (_) {
                notify('Выберите JSON-копию Lampa версии 1 до 8 МиБ.');
                return;
            }
            leave();
            lampa.Select.hide();
            back();
            confirm(preset);
        }
        function fileControl() {
            if (input)
                return input;
            input = document.createElement('input');
            input.type = 'file';
            input.tabIndex = -1;
            input.setAttribute('aria-label', fileLabel);
            if (!webos)
                input.accept = '.json,application/json';
            // Older shells may ignore clicks on display:none inputs. The fallback
            // is used only by Lampa versions that do not draw custom menu rows.
            input.style.cssText = 'position:absolute;width:1px;height:1px;opacity:0;pointer-events:none';
            input.onclick = function (event) { event.stopPropagation(); next(); };
            input.onchange = function () {
                var file = input.files && input.files[0];
                if (!active || !file)
                    return;
                var id = next();
                input.value = '';
                if (file.size > maxBytes) {
                    notify('Файл больше 8 МиБ.');
                    return;
                }
                var reader = new FileReader();
                reader.onload = function () { return preview(reader.result, true, id); };
                reader.onerror = function () { if (active && id === generation)
                    notify('Не удалось прочитать файл.'); };
                try {
                    reader.readAsText(file);
                }
                catch (_) {
                    reader.onerror();
                }
            };
            return input;
        }
        function drawFile(row) {
            // A Magic Remote pointer can activate the native control directly.
            // Directional focus and OK remain on the ordinary Lampa menu row.
            var el = fileControl();
            row[0].style.position = 'relative';
            el.style.cssText = 'position:absolute;top:0;left:0;width:100%;height:100%;opacity:0;cursor:pointer';
            row[0].appendChild(el);
        }
        function readUrl(value, id) {
            request = downloadJson(value, function (text) {
                if (!active || id !== generation)
                    return;
                request = null;
                preview(text, true, id);
            }, function (message) {
                if (!active || id !== generation)
                    return;
                request = null;
                notify(message);
            });
        }
        var items = [];
        if (typeof FileReader === 'function' && 'files' in document.createElement('input'))
            items.push({ title: fileLabel, method: 'file', onDraw: drawFile,
                subtitle: 'Если окно выбора не открылось, используйте другой способ в этом меню.' });
        if (lampa.Input && lampa.Input.edit && typeof XMLHttpRequest === 'function')
            items.push({ title: 'По ссылке на JSON', method: 'url' });
        items.push({ title: 'С этого устройства', method: 'device' });
        if (lampa.Input && lampa.Input.edit)
            items.push({ title: 'Вставить JSON', method: 'text' });
        var sourceMenu = { title: 'Восстановить копию', items: items, nomark: true, nohide: true,
            onBack: function () { leave(); back(); },
            onSelect: function (item) { return __awaiter(_this, void 0, void 0, function () {
                var id, el, copy, _3, link_1, params;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            if (!active || busy)
                                return [2 /*return*/];
                            // Some clients dismiss Select before dispatching OK despite nohide.
                            if (typeof lampa.Select.opened === 'function' && !lampa.Select.opened())
                                lampa.Select.show(sourceMenu);
                            id = next();
                            if (!(item.method === 'file')) return [3 /*break*/, 1];
                            el = fileControl();
                            if (!el.parentNode)
                                document.body.appendChild(el);
                            if (typeof el.showPicker === 'function') {
                                try {
                                    el.showPicker();
                                    return [2 /*return*/];
                                }
                                catch (_) { /* Try the standard file control on older shells. */ }
                            }
                            try {
                                el.click();
                            }
                            catch (_) {
                                notify('Выбор файла недоступен. Используйте другой способ в этом меню.');
                            }
                            return [3 /*break*/, 7];
                        case 1:
                            if (!(item.method === 'device')) return [3 /*break*/, 6];
                            _a.label = 2;
                        case 2:
                            _a.trys.push([2, 4, , 5]);
                            return [4 /*yield*/, deviceCopy()];
                        case 3:
                            copy = _a.sent();
                            if (!active || id !== generation)
                                return [2 /*return*/];
                            if (copy)
                                preview(copy, false, id);
                            else
                                notify('На этом устройстве ещё нет сохранённой копии.');
                            return [3 /*break*/, 5];
                        case 4:
                            _3 = _a.sent();
                            if (active && id === generation)
                                notify('Не удалось открыть копию.');
                            return [3 /*break*/, 5];
                        case 5: return [3 /*break*/, 7];
                        case 6:
                            link_1 = item.method === 'url';
                            params = { title: link_1 ? 'Введите ссылку на JSON-файл' : 'Вставьте JSON резервной копии',
                                value: '', free: true, nosave: true, password: true };
                            if (webos || link_1)
                                params.keyboard = 'integrate';
                            lampa.Input.edit(params, function (value) {
                                if (!active || id !== generation)
                                    return;
                                lampa.Controller.toggle('select');
                                if (value) {
                                    if (link_1)
                                        readUrl(value, id);
                                    else
                                        preview(value, true, id);
                                }
                            });
                            _a.label = 7;
                        case 7: return [2 /*return*/];
                    }
                });
            }); }
        };
        lampa.Select.show(sourceMenu);
    }
    var settings = lampa.SettingsApi;
    var title = settings.getComponent && settings.getComponent('fromkino_backup') ? 'Резервная копия (переносимая)' : 'Резервная копия';
    settings.addComponent({ component: portableComponent, name: title,
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 14v5h16v-5M12 3v11m-4-4 4 4 4-4"/></svg>' });
    var actions = [['Сохранить копию', saveMenu], ['Восстановить копию', restoreMenu]];
    if (typeof XMLHttpRequest === 'function')
        actions.unshift(['Готовая копия LG', restoreLg]);
    try {
        for (var actions_1 = __values(actions), actions_1_1 = actions_1.next(); !actions_1_1.done; actions_1_1 = actions_1.next()) {
            var pair = actions_1_1.value;
            settings.addParam({ component: portableComponent, param: { type: 'button' }, field: { name: pair[0] }, onChange: pair[1] });
        }
    }
    catch (e_17_1) { e_17 = { error: e_17_1 }; }
    finally {
        try {
            if (actions_1_1 && !actions_1_1.done && (_a = actions_1.return)) _a.call(actions_1);
        }
        finally { if (e_17) throw e_17.error; }
    }
    var events = lampa.Settings && lampa.Settings.listener;
    if (events && events.follow) {
        events.follow('open', function (e) { if (e.name !== portableComponent)
            cancelLgRequest(); });
        events.follow('close', cancelLgRequest);
    }
    window.fromkinoPortableBackupInstalled = true;
    window.addEventListener('pagehide', function () {
        if (!restoring) {
            try {
                rememberSettings(api, local);
            }
            catch (_) { }
        }
    });
    // After an interrupted import, a normal extension load completes the journal
    // and reloads once so the running core sees the fully restored configuration.
    restorePortable(null, api, local).then(finish).catch(function () { }).then(function () { busy = false; });
}
if (window.Lampa)
    installPortableBackup(window.Lampa);
})();
