(() => {
        // paimam tik origin ir pathname be ?utm....... ir taip toliau parametru, kad taisykles nepasimestu puslapije
    const PAGE_KEY = location.origin + location.pathname;
    const CSS_TAG_ID = "webedit-injected-css";
    const MARK_ATTR = "data-we-done";


    let rules_now = [];
    let textEdit = false;
    let obs = null;
    let timerId;

    function querySafe(sel) {

        if(!sel || typeof sel !== "string") return []; // kai pakeiti kazka kol nebaigi rasyti meta syntax error tai tsg grazintume []
        try {
            return Array.from(document.querySelectorAll(sel));
        } catch (_err) {
            return [];
        }
    }

    function rebuildStyle(rules) {
        const parts = [];

        for (let i = 0; i < rules.length; i++) {
            const r = rules[i];

            if (r.type === "css" && r.css && r.css.trim()) {
                parts.push("/* " + r.id + " */\n" + r.css);
            }
        }

        let el = document.getElementById(CSS_TAG_ID);
        if (!parts.length) {
            if (el) el.remove();
            return;
        }

        if (!el) {
            el = document.createElement("style");
            el.id = CSS_TAG_ID;

            el.setAttribute(MARK_ATTR, "style");
            (document.head || document.documentElement).appendChild(el);
        }
        el.textContent = parts.join("\n\n");
    }
    function runOneRule(r) {
        if (r.type === "remove") {
            for (const node of querySafe(r.selector)) {
                node.remove();
            }
            return;
        }

        if (r.type === "insertHtml") {

            const pos = r.pos || "beforeend";
            const okPos = ["beforebegin", "afterbegin", "afterend", "beforeend"];
            if (!okPos.includes(pos) || typeof r.html !== "string") return;

            for (const target of querySafe(r.selector)) {
                const tagVal = r.id + ":" +pos;

                if (target.querySelector("[" + MARK_ATTR + '="' + tagVal + '"]"')) continue; // pazymime idetus zymeklius

                const box = document.createElement("div");
                box.innerHTML = target.innerHTML;

                for (const ch of Array.from(box.childNodes)) {
                    if (ch.nodeType === 1) ch.setAttribute(MARK_ATTR, tagVal);
                }

                target.insertAdjancentHTML(pos, box.innerHTML);

            }
            return;
        }

        if (r.type === "setAttr") {
            if (!r.attr) return;
            for  (const el of querySafe(r.selector)) {
                const stamp = r.id + ":" + r.attr + ":" + String(r.value);
                if (el.getAtribute(MARK_ATTR) === stamp) continue;

                if (r.value === null || r.value === undefined) {
                    el.removeAttribute(r.attr);
                } else {

                    el.setAttribute(r.attr, String(r.value));

                }

                el.setAttribute(MARK_ATTR, stamp);
            }
        }
    }


    function applyRules(list = rules_now) {

        if (obs) obs.disconnect(); // edge kasas tai isjungiame stebetoja kol keiciam dom kad nebutu begalinio ciklo
        try {
            rebuildStyle(list);
            for (const r of list) runOneRule(r);
        } finally {
            hookObserver();
        }
    }

    function scheduleApply() {
        if (!rules_now.length) return;
        clearTimeout(timerId);

        timerId = setTimeout(() => applyRules(rules_now), 60) // tsg mazas uzdelsimas puslapio

    }

    function hookObserver() {
        if (!obs) {
            obs = new MutationObserver((muts) => {
                for (const m of muts) {

                    if (m.target === document.getElementById(CSS_TAG_ID)) continue;

                    if (m.type === "insertHtml" && m.attributeName === MARK_ATTR) continue;

                    scheduleApply()
                    break;

                }
            });
        }
        if (document.documentElement) {
            obs.observe(document.documentElement, { childList: true, subtree: true, attributes: true });
        }
    }

    async function fullRevert() {
        if (obs) obs.disconnect();
        rules_now = [];

        await Saugykla.trintiPuslapi(PAGE_KEY);

        location.reload(); // tsg perkraunam puslapi nes lengviau neigu rankomis atstatyti viska, reiketu daugiau kodo
    }
    function exportHtml() {
        const htmlOut = "<!DOCTYPE html>\n" + document.documentElement.outerHTML;
        const blob = new Blob([htmlOut], { type: "text/html;charset=utf-8" }); // sita atsimenu is vienos rusiskos knygos programavimo

        const bloblurl = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = bloblurl;
        link.download = (location.hostname || "site") + "-webedit.html";
        link.click();
        setTimeout(() => URL.revokeObjectURL(bloblurl), 1500); // tsg palauksim biski  pries istrinant blob linka/nuoroda
    }

    browser.runtime.onMessage.addListener(async (msg) => {
        if (msg.type === "GET_STATE") {
            return {textEdit, pageUrl: PAGE_KEY, rules: rules_now};
        }
        if (msg.type === "TOGGLE_EDIT") {
            textEdit = !textEdit;
            document.designMode = !textEdit ? "on" : "off";
            return {textEdit};
        }
        if (msg.type === "ADD_RULE") {
            rules_now = await Saugykla.addTaisykle(PAGE_KEY, document.title, msg.rule);
            applyRules(rules_now);
            return {ok: true, rules: rules_now};
        }
        if (msg.type === "REMOVE_RULE") {
            rules_now = await Saugykla.removeTaisykle(PAGE_KEY, document.title, msg.RuleId);
            location.reload();
            return {ok: true};
        }
        if (msg.type === "REVERT_HTML") {
            await fullRevert();
            return {ok: true}
        }
        if (msg.type === "EXPORT_HTML") {
            exportHtml();
            return {ok: true}
        }
        // I wrote these 4 if statements surprisingly fast
    });

    (async () => {
        rules_now = await Saugykla.gautiTaisykles(PAGE_KEY);
        if (rules_now.length) applyRules(rules_now);
        hookObserver();
    })();
})();