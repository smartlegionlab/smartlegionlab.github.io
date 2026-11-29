/**
 * StatsManager v2
 *
 * All counts are derived from CONFIG arrays, so adding an entry to any
 * collection updates every matching badge with no code changes.
 * PROFILES_DATA is regenerated from the arrays on page load.
 *
 * data-smart-key="<key>"   renders a number on the element.
 * data-smart-profile="<id>" + data-smart-profile-field="<field>"
 *                           fills a profile block.
 * data-smart-version        writes CONFIG.VERSION.
 *
 * Count keys ("<number>+"):
 *   projects | libraries | applications | ecosystems | articles |
 *   research | interactive | publications | paradigms | repos |
 *   profiles | experience
 *
 * Profile-scoped keys (profile id or github handle):
 *   <profileId>.projects ... <profileId>.experience
 *   smartlegionlab.libraries  aixandrolab.applications ...
 *
 * Metric keys ("1.9K"/"12M"):
 *   <zenodoKey>.unique_views | total_views | unique_downloads |
 *   total_downloads
 *   paradigm.unique_views ... (aggregated, "+" appended)
 *
 * Profile blocks:
 *   <div data-smart-profile="alexander-suvorov-sr">
 *       <span data-smart-profile-field="name">..</span>
 *       <span data-smart-profile-field="github">..</span>
 *       <span data-smart-profile-field="orcid">..</span>
 *       <span data-smart-profile-field="career_start">..</span>
 *   </div>
 */

class StatsManager {
    constructor() {
        this.config = CONFIG;
        this.collectionKeys = ['projects', 'libraries', 'applications', 'ecosystems', 'articles', 'research', 'interactive'];
        this.profileCollections = {
            ecosystems: 'ECOSYSTEMS',
            publications: 'RESEARCH',
            articles: 'ARTICLES',
            applications: 'APPLICATIONS',
            projects: 'PROJECTS',
            libraries: 'LIBRARIES'
        };
        this.values = {};
        this.init();
    }

    async init() {
        this.buildValues();
        this.buildProfilesData();
        await this.loadRemoteData();
        this.updateAll();
    }

    getArray(key) {
        return (this.config && this.config[key]) ? this.config[key] : [];
    }

    getRecords() {
        return (this.config && this.config.ZENODO_RECORDS) ? this.config.ZENODO_RECORDS : {};
    }

    getDefaults() {
        return (this.config && this.config.DEFAULTS) ? (this.config.DEFAULTS.RESEARCH_STATS || {}) : {};
    }

    buildValues() {
        const v = this.values;
        const self = this;

        this.collectionKeys.forEach(function (key) {
            v[key] = self.getArray(key.toUpperCase()).length;
        });

        v.publications = v.research;
        v.repos = v.projects;
        v.profiles = this.getArray('PROFILES').length;
        v.experience = this.calcExperience(this.config.PROFILES[0]);
        v.paradigms = this.getArray('RESEARCH').filter(function (i) {
            return (i.type || '').toLowerCase() === 'paradigm';
        }).length;

        const records = this.getRecords();
        const defaults = this.getDefaults();
        let uv = 0, ud = 0, tv = 0, td = 0;

        Object.keys(records).forEach(function (key) {
            const d = defaults[key] || {};
            const unique_views = Number(d.unique_views) || 0;
            const unique_downloads = Number(d.unique_downloads) || 0;
            const total_views = Number(d.total_views) || 0;
            const total_downloads = Number(d.total_downloads) || 0;

            v[key + '.unique_views'] = unique_views;
            v[key + '.unique_downloads'] = unique_downloads;
            v[key + '.total_views'] = total_views;
            v[key + '.total_downloads'] = total_downloads;

            uv += unique_views;
            ud += unique_downloads;
            tv += total_views;
            td += total_downloads;
        });

        v['paradigm.unique_views'] = uv;
        v['paradigm.unique_downloads'] = ud;
        v['paradigm.total_views'] = tv;
        v['paradigm.total_downloads'] = td;

        (this.config.PROFILES || []).forEach(function (profile) {
            const aliases = [profile.id, profile.github];
            aliases.forEach(function (alias, ai) {
                const prefix = ai === 0 ? profile.id : profile.github;
                self.collectionKeys.forEach(function (key) {
                    v[prefix + '.' + key] = self.countOwned(profile, self.getArray(key.toUpperCase()));
                });
                v[prefix + '.publications'] = self.countOwned(profile, self.getArray('RESEARCH'));
                v[prefix + '.paradigms'] = self.countOwned(profile, self.getArray('RESEARCH').filter(function (i) {
                    return (i.type || '').toLowerCase() === 'paradigm';
                }));
                v[prefix + '.experience'] = self.calcExperience(profile);
            });
        });
    }

    buildProfilesData() {
        const self = this;
        const out = {};
        (this.config.PROFILES || []).forEach(function (profile) {
            const handle = (profile.github || '').toLowerCase();
            out[handle] = {};
            Object.keys(self.profileCollections).forEach(function (section) {
                out[handle][section] = self.getArray(self.profileCollections[section])
                    .filter(function (item) { return self.owned(profile, item); })
                    .map(function (item) {
                        return {
                            title: item.title,
                            href: item.viewLink || item.tryLink || '#',
                            desc: item.description || ''
                        };
                    });
            });
        });
        this.config.PROFILES_DATA = out;
    }

    calcExperience(profile) {
        if (!profile || !profile.career_start) return 1;
        const start = Number(profile.career_start);
        if (!start) return 1;
        const now = new Date();
        let years = now.getFullYear() - start;
        if (now.getMonth() < 5) years -= 1;
        return Math.max(years, 1);
    }

    owned(profile, item) {
        const gh = (profile.github || '').toLowerCase();
        const name = (profile.name || '').toLowerCase();
        const owner = (item.owner || '').toLowerCase();
        if (owner === gh || owner === '@' + gh) return true;
        return (item.author || '').toLowerCase() === name;
    }

    countOwned(profile, list) {
        return list.filter(function (item) { return this.owned(profile, item); }, this).length;
    }

    getRequiredKeys() {
        const keys = [];
        document.querySelectorAll('[data-smart-key]').forEach(function (el) {
            keys.push(el.getAttribute('data-smart-key'));
        });
        return keys;
    }

    async loadRemoteData() {
        const keys = this.getRequiredKeys();
        const roots = new Set(keys.map(function (k) { return k.split('.')[0]; }));
        const tasks = [];

        if (roots.has('projects') || roots.has('repos') || roots.has('libraries')) {
            tasks.push(this.loadRepos());
        }

        const records = Object.keys(this.getRecords());
        if (roots.has('paradigm') || keys.some(function (k) { return records.indexOf(k.split('.')[0]) !== -1; })) {
            tasks.push(this.loadZenodo());
        }

        if (tasks.length > 0) {
            await Promise.allSettled(tasks);
        }
        this.updateAll();
    }

    async loadRepos() {
        try {
            const res = await fetch('/data/repos.json');
            if (!res.ok) throw new Error();
            const repos = await res.json();
            const valid = repos.filter(function (r) { return !r.archived; });
            if (valid.length > 0) {
                this.values.projects = valid.length;
                this.values.repos = valid.length;
                const libraries = valid.filter(function (r) { return r.pypi_url && r.pypi_url !== ''; });
                if (libraries.length > 0) {
                    this.values.libraries = libraries.length;
                }
            }
        } catch (e) {
            /* keep CONFIG-derived values */
        }
    }

    async loadZenodo() {
        try {
            const res = await fetch('/data/zenodo.json');
            if (!res.ok) throw new Error();
            const zenodo = await res.json();
            const records = this.getRecords();
            let uv = 0, ud = 0, tv = 0, td = 0;

            Object.keys(records).forEach(function (key) {
                const hit = zenodo[key] || {};
                const unique_views = Number(hit.unique_views) || 0;
                const unique_downloads = Number(hit.unique_downloads) || 0;
                const total_views = Number(hit.total_views) || 0;
                const total_downloads = Number(hit.total_downloads) || 0;

                this.values[key + '.unique_views'] = unique_views;
                this.values[key + '.unique_downloads'] = unique_downloads;
                this.values[key + '.total_views'] = total_views;
                this.values[key + '.total_downloads'] = total_downloads;

                uv += unique_views;
                ud += unique_downloads;
                tv += total_views;
                td += total_downloads;
            }, this);

            if (uv > 0) {
                this.values['paradigm.unique_views'] = uv;
                this.values['paradigm.unique_downloads'] = ud;
                this.values['paradigm.total_views'] = tv;
                this.values['paradigm.total_downloads'] = td;
            }
        } catch (e) {
            /* keep CONFIG-derived defaults */
        }
    }

    resolve(key) {
        return (this.values[key] !== undefined) ? this.values[key] : undefined;
    }

    isMetricKey(key) {
        return /(unique_views|unique_downloads|total_views|total_downloads)$/.test(key);
    }

    formatMetric(num) {
        if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
        if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
        return String(num);
    }

    formatKey(key, val) {
        const num = Number(val) || 0;
        if (this.isMetricKey(key)) {
            const out = this.formatMetric(num);
            return key.indexOf('paradigm.') === 0 ? out + '+' : out;
        }
        return num + '+';
    }

    updateAll() {
        const self = this;
        document.querySelectorAll('[data-smart-key]').forEach(function (el) {
            const key = el.getAttribute('data-smart-key');
            const val = self.resolve(key);
            if (val === undefined) return;
            el.textContent = self.formatKey(key, val);
        });
        this.updateProfiles();
        this.updateVersion();
    }

    updateProfiles() {
        const self = this;
        (this.config.PROFILES || []).forEach(function (profile) {
            const container = document.querySelector('[data-smart-profile="' + profile.id + '"]');
            if (!container) return;

            const name = container.querySelector('[data-smart-profile-field="name"]');
            const github = container.querySelector('[data-smart-profile-field="github"]');
            const orcid = container.querySelector('[data-smart-profile-field="orcid"]');
            const career = container.querySelector('[data-smart-profile-field="career_start"]');

            if (name) name.textContent = profile.name;
            if (github) github.textContent = profile.github;
            if (orcid) orcid.textContent = profile.orcid;
            if (career) career.textContent = self.calcExperience(profile) + '+ years';
        });
    }

    updateVersion() {
        const version = this.config.VERSION;
        if (!version) return;
        document.querySelectorAll('[data-smart-version]').forEach(function (el) {
            el.textContent = version;
        });
    }
}

document.addEventListener('DOMContentLoaded', function () {
    window.statsManager = new StatsManager();
});