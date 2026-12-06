const Saugykla = (() => {
    const IDX = "webedit:index";
    const raktas_url = (u) => "webedit:rules:" + u;
    async function getIdx() {
        const d = await browser.storage.local.get(IDX);
        return d[IDX] || {};
    }

    async function gautiTaisykles(url) {

        const k = raktas_url(url);

        const res = await browser.storage.local.get(k);

        const arr = res[k]?.taisykles;

        if (!Array.isArray(arr)) return [];
        return arr;
    }

    async function save_rules(url, title, rules) {

        const idx = await getIdx();

        const ts = Date.now();

        if (rules.length === 0) {
            await trintiPuslapi(url);
            return;
        }

        idx[url] = { title: title || url, updatedAt: ts, count: rules.length };

        await browser.storage.local.set({
            [IDX]: idx,
            [raktas_url(url)]: { taisykles: rules, updateAt: ts }
        });
    }

    async function addTaisykle(url, title, item) {
        const list = await gautiTaisykles(url);

        // sitas egzistuoja tik del to jeigu butu edge case kai zmogus paspaudzia 2-3 mygtukus per viena ms
        const newRule = {
            id: "r_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 6),
            ...item
        };

        list.push(newRule);
        await save_rules(url, title, list);

        return list;

    }
    async function removeTaisykle(url, title, ruleId) {

        const cur = await gautiTaisykles(url);
        const after = cur.filter((item) => item.id !== ruleId)

        await save_rules(url, title, after);

        return after;

    }
    async function trintiPuslapi(url) {

        const idx = await getIdx();
        delete idx[url];

        await browser.storage.local.set({ [IDX]: idx });
        await browser.storage.local.remove(raktas_url())
    }

    return {getIdx, addTaisykle, removeTaisykle, trintiPuslapi, save_rules, gautiTaisykles};

})();