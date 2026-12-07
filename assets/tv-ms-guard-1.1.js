/* tvmsguard 1.1 (7 Dec 2026; 1.0 6 Dec). 1.1: Memberstack loads twice on /login, /signup-redirect and /verification, and the second
   copy replaced the wrapped one about 0.3 s later (pre-publish review 7 Dec), so the guard now keeps re-wrapping for 20 s; the member
   lookup gives up after 4 s. Memberstack resets the 'marketing-opt-in' checkbox field to false whenever a member is updated
   with only some custom fields (opted in: 63-67% of sign-ups without a quiz re-save, 28% on 13-21 Nov and 0% since 5 Dec with one).
   /login, /signup-redirect and /verification save the quiz that way. This wraps $memberstackDom.updateMember on every page: when an
   update leaves out 'marketing-opt-in', the member's current custom fields are sent back with it, so nothing they chose changes.
   An update that includes 'marketing-opt-in' (the account settings page) goes through untouched. */
(function () {
  function wrap() {
    var M = window.$memberstackDom;
    if (!M || typeof M.updateMember !== 'function') return false;
    if (M.__tvGuard) return true;
    var orig = M.updateMember.bind(M);
    M.updateMember = function (p) {
      try {
        if (p && p.customFields && !Object.prototype.hasOwnProperty.call(p.customFields, 'marketing-opt-in')) {
          return Promise.race([Promise.resolve(typeof M.getCurrentMember === 'function' ? M.getCurrentMember() : null), new Promise(function (res) { setTimeout(function () { res(null); }, 4000); })])
            .catch(function () { return null; })
            .then(function (r) {
              var cf = (r && r.data && r.data.customFields) || {}, o = {}, q = {}, k;
              for (k in cf) if (Object.prototype.hasOwnProperty.call(cf, k) && cf[k] !== null && cf[k] !== undefined) o[k] = cf[k];
              for (k in p.customFields) if (Object.prototype.hasOwnProperty.call(p.customFields, k)) o[k] = p.customFields[k];
              for (k in p) if (Object.prototype.hasOwnProperty.call(p, k)) q[k] = p[k];
              q.customFields = o;
              return orig(q);
            });
        }
      } catch (e) {}
      return orig(p);
    };
    M.__tvGuard = true;
    return true;
  }
  wrap(); var n = 0, t = setInterval(function () { wrap(); if (++n > 400) clearInterval(t); }, 50);
})();
