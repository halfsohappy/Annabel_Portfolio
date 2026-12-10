// Syntax highlighting for code blocks in the page editor.
//
// A small tokenizer for C/C++/Arduino and Python that wraps tokens in spans
// with the same class names Rouge gives them on the built site (k, kt, nf,
// s, mi, c1 …), so the editor and the site share one colour theme
// (_sass/_includes/_syntax.scss). Other languages come back as plain,
// escaped text.
//
// Pure functions only (no DOM), so it runs in the browser and under Node:
//   node test/editor-doc.test.js
(function (root, factory) {
	if (typeof module === 'object' && module.exports) {
		module.exports = factory();
	} else {
		root.EditorHighlight = factory();
	}
}(typeof self !== 'undefined' ? self : this, function () {
	'use strict';

	function words(s) {
		var o = Object.create(null);
		s.split(/\s+/).forEach(function (w) { if (w) o[w] = true; });
		return o;
	}

	var C_KEYWORDS = words('if else for while do switch case default break continue return goto ' +
		'struct union enum class typedef sizeof static const volatile extern inline register auto ' +
		'public private protected virtual override final template typename namespace using new delete ' +
		'this operator friend explicit constexpr static_cast dynamic_cast reinterpret_cast const_cast ' +
		'try catch throw noexcept mutable decltype static_assert alignas alignof thread_local co_await co_return co_yield');
	var C_TYPES = words('void bool char short int long float double signed unsigned wchar_t char16_t char32_t ' +
		'size_t ssize_t ptrdiff_t int8_t int16_t int32_t int64_t uint8_t uint16_t uint32_t uint64_t ' +
		'byte boolean word String');
	var C_CONSTANTS = words('true false nullptr NULL');
	var C_NAME_NEXT = words('class struct enum union typename namespace');

	var PY_KEYWORDS = words('def class if elif else for while return with try except finally raise pass ' +
		'break continue lambda yield global nonlocal assert del async await match case as');
	var PY_IMPORT = words('import from');
	var PY_WORD_OPS = words('and or not in is');
	var PY_CONSTANTS = words('True False None NotImplemented Ellipsis');
	var PY_BUILTINS = words('print len range int str float bool list dict set tuple open enumerate zip map ' +
		'filter sum min max abs round sorted reversed isinstance issubclass type super input iter next ' +
		'any all repr hash id format getattr setattr hasattr callable chr ord hex bin oct divmod pow');

	var LANGS = {
		c: 'c', h: 'c', cpp: 'c', 'c++': 'c', cc: 'c', cxx: 'c', hpp: 'c', arduino: 'c', ino: 'c',
		python: 'py', py: 'py', python3: 'py'
	};

	function escape(s) {
		return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
	}

	// Collects [class, text] tokens, merging neighbours of the same class
	function Out() { this.t = []; }
	Out.prototype.add = function (cls, text) {
		if (!text) return;
		var last = this.t[this.t.length - 1];
		if (last && last[0] === cls) last[1] += text;
		else this.t.push([cls, text]);
	};
	Out.prototype.html = function () {
		return this.t.map(function (x) {
			return x[0] ? '<span class="' + x[0] + '">' + escape(x[1]) + '</span>' : escape(x[1]);
		}).join('');
	};

	// A quoted string with its escapes (\n, \") picked out
	function addString(out, text, cls) {
		var re = /\\(?:x[0-9a-fA-F]{1,2}|u[0-9a-fA-F]{4}|[0-7]{1,3}|[\s\S])/g, at = 0, m;
		while ((m = re.exec(text))) {
			out.add(cls, text.slice(at, m.index));
			out.add('se', m[0]);
			at = m.index + m[0].length;
		}
		out.add(cls, text.slice(at));
	}

	function number(text) {
		if (/^0[xX]/.test(text)) return 'mh';
		if (/^0[bB]/.test(text)) return 'mb';
		if (/[.eE]/.test(text) && !/^0[xX]/.test(text)) return 'mf';
		return 'mi';
	}

	// - - - - - - - - - - - - - - - - - - - - C, C++, Arduino

	var C_RULES = /(\/\*[\s\S]*?(?:\*\/|$))|(\/\/[^\n]*)|("(?:\\[\s\S]|[^"\\\n])*"?)|('(?:\\[\s\S]|[^'\\\n])*'?)|((?:0[xX][0-9a-fA-F']+|0[bB][01']+|(?:\d[\d']*\.?[\d']*|\.\d[\d']*)(?:[eE][+-]?\d+)?)[uUlLfF]*)|([A-Za-z_]\w*)|(\s+)|([\s\S])/g;

	function highlightC(src) {
		var out = new Out();
		var lines = src.split('\n');
		var prev = '';      // class of the last non-space token
		var prevText = '';
		lines.forEach(function (line, i) {
			if (i) out.add('', '\n');
			// Preprocessor lines: #include <file> splits like Rouge; the rest is one token
			var pp = /^(\s*)(#\s*include)(\s*)(<[^>\n]*>?|"[^"\n]*"?)?(.*)$/.exec(line);
			if (pp) {
				out.add('', pp[1]);
				out.add('cp', pp[2]);
				out.add('', pp[3]);
				out.add('cpf', pp[4] || '');
				lex(pp[5]);
				prev = 'cp';
				return;
			}
			if (/^\s*#/.test(line)) {
				var lead = /^\s*/.exec(line)[0];
				out.add('', lead);
				out.add('cp', line.slice(lead.length));
				prev = 'cp';
				return;
			}
			lex(line);
		});

		function lex(text) {
			C_RULES.lastIndex = 0;
			var m;
			while (C_RULES.lastIndex < text.length && (m = C_RULES.exec(text))) {
				var t = m[0], cls = '';
				if (m[1]) cls = 'cm';
				else if (m[2]) cls = 'c1';
				else if (m[3]) { addString(out, t, 's'); prev = 's'; prevText = t; continue; }
				else if (m[4]) cls = 'sc';
				else if (m[5]) cls = number(t);
				else if (m[6]) {
					if (C_KEYWORDS[t]) cls = 'k';
					else if (C_TYPES[t]) cls = 'kt';
					else if (C_CONSTANTS[t]) cls = 'nb';
					else if (prev === 'k' && C_NAME_NEXT[prevText]) cls = 'nc';
					// A definition: a name after a type or name, followed by "("
					else if ((prev === 'kt' || prev === 'n' || prev === 'nc' || prevText === '*' || prevText === '&') &&
						/^\s*\(/.test(text.slice(C_RULES.lastIndex))) cls = 'nf';
					else cls = 'n';
				}
				if (m[7]) { out.add('', t); continue; }
				out.add(cls === 'n' ? '' : cls, t);
				prev = cls;
				prevText = t;
			}
		}
		return out.html();
	}

	// - - - - - - - - - - - - - - - - - - - - Python

	var PY_RULES = /(#[^\n]*)|((?:[rRbBuUfF]{1,2})?(?:"""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$)|"(?:\\[\s\S]|[^"\\\n])*"?|'(?:\\[\s\S]|[^'\\\n])*'?))|((?:0[xX][0-9a-fA-F_]+|0[bB][01_]+|0[oO][0-7_]+|(?:\d[\d_]*\.?[\d_]*|\.\d[\d_]*)(?:[eE][+-]?\d+)?)[jJ]?)|(@[A-Za-z_][\w.]*)|([A-Za-z_]\w*)|(\s+)|([\s\S])/g;

	function addPyString(out, t) {
		var pre = /^[rRbBuUfF]*/.exec(t)[0];
		out.add('sa', pre);
		var body = t.slice(pre.length);
		var q = /^("""|'''|"|')/.exec(body)[0];
		var end = body.length >= q.length * 2 && body.slice(-q.length) === q ? q : '';
		var inner = body.slice(q.length, body.length - end.length);
		var cls = 's';
		out.add('sh', q);
		var raw = /[rR]/.test(pre);
		var fmt = /[fF]/.test(pre);
		var re = fmt ? /\{\{|\}\}|\{[^{}\n]*\}?/g : null, at = 0, m;
		var plain = function (s) { if (raw) out.add(cls, s); else addString(out, s, cls); };
		if (re) {
			while ((m = re.exec(inner))) {
				plain(inner.slice(at, m.index));
				if (m[0] === '{{' || m[0] === '}}') out.add(cls, m[0]);
				else {
					out.add('si', '{');
					out.add('', m[0].slice(1).replace(/\}$/, ''));
					if (/\}$/.test(m[0])) out.add('si', '}');
				}
				at = m.index + m[0].length;
			}
		}
		plain(inner.slice(at));
		out.add('sh', end);
	}

	function highlightPy(src) {
		var out = new Out();
		var prevText = '';
		var lineStart = true;
		PY_RULES.lastIndex = 0;
		var m;
		while (PY_RULES.lastIndex < src.length && (m = PY_RULES.exec(src))) {
			var t = m[0], cls = '';
			if (m[6]) {
				out.add('', t);
				if (t.indexOf('\n') > -1) lineStart = true;
				continue;
			}
			if (m[1]) cls = 'c1';
			else if (m[2]) { addPyString(out, t); prevText = t; lineStart = false; continue; }
			else if (m[3]) cls = number(t.replace(/[jJ]$/, ''));
			else if (m[4]) cls = lineStart ? 'nd' : '';
			else if (m[5]) {
				if (prevText === 'def') cls = 'nf';
				else if (prevText === 'class') cls = 'nc';
				else if (PY_IMPORT[t]) cls = 'kn';
				else if (PY_WORD_OPS[t]) cls = 'ow';
				else if (PY_KEYWORDS[t]) cls = 'k';
				else if (PY_CONSTANTS[t]) cls = 'bp';
				else if (PY_BUILTINS[t] && prevText !== '.' && /^\s*\(/.test(src.slice(PY_RULES.lastIndex))) cls = 'nf';
			}
			// "@" mid-line is matrix multiply, not a decorator
			if (m[4] && !lineStart) { out.add('', '@'); PY_RULES.lastIndex -= t.length - 1; prevText = '@'; continue; }
			out.add(cls, t);
			prevText = t;
			lineStart = false;
		}
		return out.html();
	}

	// - - - - - - - - - - - - - - - - - - - -

	function language(info) {
		return LANGS[String(info || '').trim().split(/\s+/)[0].toLowerCase()] || null;
	}

	function html(code, info) {
		var lang = language(info);
		if (lang === 'c') return highlightC(code || '');
		if (lang === 'py') return highlightPy(code || '');
		return escape(code || '');
	}

	return { html: html, language: language, escape: escape };
}));
