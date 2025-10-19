/**
 * Functions for the Bypass toggle implementation
 *
 * @module js/AU4AdminBypassService
 */

import localStorage from 'js/localStorage';

export let bypassStateFromSoaToBoolean = result => {
    const value = {
        value: result.modelObjects[result.plain[0]].props['fnd0bypassflag'].dbValues[0] === '1'
    };
    return value;
};

// Change the value of awSession in local storage to trigger reload in all tabs
export let reloadTabs = () => {
    const currentAwSession = localStorage.get('awSession');
    localStorage.publish( 'awSession', currentAwSession.endsWith(' ') ? currentAwSession.slice(0, -1) : currentAwSession + ' ' );
    location.reload();
};

export default {
    bypassStateFromSoaToBoolean,
    reloadTabs
};
