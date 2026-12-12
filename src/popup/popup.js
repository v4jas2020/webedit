(() => {

    const el = (id) => document.getElementById(id);
    const save_btn = el("btn-save");
    const revert_btn = el("btn-revert");
    const export_btn = el("btn-export");
    const history_btn = el("btn-history");
    const hist =el("history-panel");
    const hist_list = el("history-list");
    const statusmsg = el("status-msg");


    let busy = false;

    function pranesti(txt) {

        statusmsg.textContent = txt;
    }
    async function sendMsg(msg) {
        const tabs = await browser.tabs.query({
            currentWindow: true,
            active: true
        });

        const tab = tabs[0];

        if (!tab || tab.id == null) {
            throw new Error("No active tab");
        }
        return await browser.tabs.sendMessage(tab.id, msg);
    }

    async function runaction(msg, txt) { // arguments where reversed

        if (busy) return false;
        busy = true;


        try {
            const res = await sendMsg(msg);

            console.log("Sent:", msg);
            console.log("Received:", res);

            if (!res?.ok) {
                throw new Error("Response:" + JSON.stringify(res));
            }
            pranesti(txt);
            return true;
        } catch (err) {
            pranesti(err.message); // temporary debug
            console.error(err);
            return false;
        } finally {
            busy = false;
        }
    }

    async function loadhistory() {
        hist_list.innerHTML = "";

        const arch = await sendMsg({type: "GET_HISTORY"});

        if (!arch || !arch.versions.length) {
            const li = document.createElement("li");
            li.textContent = "No versions available.";
            hist_list.appendChild(li);

            return;
        }

        for (const v of arch.versions) {
            const li = document.createElement("li");
            const btn = document.createElement("button");
            const laikas = new Date(v.timestamp).toLocaleString(); // laikas is time in english

            li.textContent = laikas + " ";
            if (v.id === arch.active) {
                btn.textContent = "Active";
                btn.disabled = true;
            } else {
                btn.textContent = "Restore";

                btn.onclick = async () => {
                    const restored = await runaction({
                        type: "RESTORE_VERSION",
                        versionId: v.id
                    }, "Restoring previous version...");

                    if (restored) {
                        toggleHistory(false);
                        document.body.classList.remove("history-open");
                    }
                };
            }
            li.appendChild(btn);
            hist_list.appendChild(li);
        }
    }
    save_btn.onclick = async () => {
        const saved = await runaction(
            {type: "SAVE_HTML"}, "Changes saved"
        );

        if (saved && !hist.hidden) {
            await loadhistory().catch(console.error);
        }
    };


    revert_btn.onclick = async () => {

        const reverted = await runaction(
            {type: "REVERT_HTML"}, "Changes reverting..."
        );

        if (reverted) hist.hidden = true;
    };

    export_btn.onclick = async () => {
        runaction({type: "EXPORT_HTML"}, "Exporting as .html...");
    }

    function toggleHistory(open) {
        hist.hidden = !open;
        document.body.classList.toggle("history-open", open);
        history_btn.setAttribute("aria-expanded", String(open));
        save_btn.disabled = open;
        revert_btn.disabled = open;
        export_btn.disabled = open;
    }
    history_btn.onclick = async () => {
        const open = hist.hidden;
        toggleHistory(open);
        if (!open) return;

        try {
            await loadhistory();
        } catch (err) {
            hist_list.textContent = "Could not load history.";
            console.error(err);
        }
    };
})();