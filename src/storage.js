// Decided to instead rewrite this cuz the last one was too annoying to edit / debug, and my IT teacher showed me an easier way that I could approch this system, you could call him Human Intelegence (HI)
const Saugykla = (() => {
    const raktas = (url) => "webedit:page" + url;
    async function getpagerecord(url) {

        const rak = raktas(url);
        const stalcius = await browser.storage.local.get(rak);


        return stalcius[rak] || {
            active: null,
            versions: []
        };
    }


    async function saveVersion(url, title, html){
        const book = await getpagerecord(url);

        const latest = book.versions[0]


        if (latest?.html === html) {
            book.active = latest.id;
        } else {
            const kopija = {
                id: crypto.randomUUID(),
                title,
                html,
                timestamp: Date.now()
            };
            book.versions.unshift(kopija);
            book.active = kopija.id;
        }
        // limituosim iki 20 versiju per viena puslapi kad nebutu storage problemu ar pns.
        book.versions = book.versions.slice(0, 20);
        await browser.storage.local.set({
            [raktas(url)]: book
        });
        return book.active;
    }
    async function switchVersion(url, numeris) {
        const book = await getpagerecord(url);
        if (numeris !== null) {
            const exists = book.versions.some(
                v => v.id === numeris
            );
            if (!exists) throw new Error("Version not found");
        }
        book.active = numeris;

        await browser.storage.local.set({
            [raktas(url)]: book
        });
    }
    async function getactivesnapshot(url) {
        const book = await getpagerecord(url);
        return book.versions.find(
            v => v.id === book.active
        ) || null;
    }
    return {
        getpagerecord,
        saveVersion,
        getactivesnapshot,
        switchVersion
    };
})();